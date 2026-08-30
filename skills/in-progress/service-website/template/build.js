#!/usr/bin/env node
/**
 * Indy CoCreator, Standardized Service Website Generator
 * ------------------------------------------------------
 * Zero-dependency static-site generator. Reads a single client content
 * config (JSON) and renders a complete, self-contained four-page website
 * into an output folder that the client can host anywhere and fully owns.
 *
 * Usage:
 *   node build.js --config ../intake/content-config.example.json --out ../../dist-example
 *
 * Design goals (see METHOD.md):
 *   - No runtime dependencies (Node built-ins only) so it runs forever.
 *   - Output is plain HTML/CSS/JS with no build step required to view or host.
 *   - One config file per client; the template never changes per client.
 *
 * Template syntax:
 *   {{ dotted.path }}                      -> scalar substitution (HTML-escaped)
 *   {{{ dotted.path }}}                    -> raw substitution (no escaping)
 *   <!-- LOOP items --> ... <!-- ENDLOOP items -->
 *        repeat block for each element of an array; inside, use {{ item.field }}
 *        and {{ loop.index }} / {{ loop.number }}.
 *   <!-- IF path --> ... <!-- ENDIF path -->
 *        include block only when path is truthy / non-empty array.
 */

'use strict';

const fs = require('fs');
const path = require('path');

/* ----------------------------- arg parsing ----------------------------- */

function parseArgs(argv) {
  const args = { config: null, out: null };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--config' || a === '-c') args.config = argv[++i];
    else if (a === '--out' || a === '-o') args.out = argv[++i];
    else if (a === '--help' || a === '-h') args.help = true;
  }
  return args;
}

function usageAndExit(code) {
  console.log(
    'Usage: node build.js --config <content-config.json> --out <output-dir>\n' +
      '\n' +
      '  --config, -c   Path to a client content config JSON file.\n' +
      '  --out,    -o   Output directory for the generated site.\n'
  );
  process.exit(code);
}

/* --------------------------- helpers / lookup -------------------------- */

function htmlEscape(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Resolve a dotted path ("business.name", "item.title") against a scope stack.
function resolvePath(pathStr, scopes) {
  const parts = pathStr.trim().split('.');
  // Search scopes from innermost (loop item) to outermost (root config).
  for (let s = scopes.length - 1; s >= 0; s--) {
    let cur = scopes[s];
    let ok = true;
    for (const part of parts) {
      if (cur != null && Object.prototype.hasOwnProperty.call(cur, part)) {
        cur = cur[part];
      } else {
        ok = false;
        break;
      }
    }
    if (ok) return cur;
  }
  return undefined;
}

function isEmpty(value) {
  if (value == null) return true;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'string') return value.trim() === '';
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
}

/* ------------------------------ rendering ------------------------------ */

// Render IF blocks first (they can wrap loops and tokens).
function renderConditionals(tpl, scopes) {
  const ifRe = /<!--\s*IF\s+([\w.]+)\s*-->([\s\S]*?)<!--\s*ENDIF\s+\1\s*-->/g;
  let prev;
  do {
    prev = tpl;
    tpl = tpl.replace(ifRe, (m, p, body) => {
      const val = resolvePath(p, scopes);
      return isEmpty(val) ? '' : body;
    });
  } while (tpl !== prev); // resolve nested IFs
  return tpl;
}

// Expand LOOP blocks against arrays in scope.
function renderLoops(tpl, scopes) {
  const loopRe = /<!--\s*LOOP\s+([\w.]+)\s*-->([\s\S]*?)<!--\s*ENDLOOP\s+\1\s*-->/g;
  return tpl.replace(loopRe, (m, p, body) => {
    const arr = resolvePath(p, scopes);
    if (!Array.isArray(arr) || arr.length === 0) return '';
    return arr
      .map((entry, i) => {
        const itemScope =
          entry !== null && typeof entry === 'object' ? entry : { value: entry };
        const loopMeta = { loop: { index: i, number: i + 1, first: i === 0, last: i === arr.length - 1 } };
        const inner = [...scopes, loopMeta, { item: entry }, itemScope];
        // Recurse so nested IF/LOOP/tokens inside the item resolve too.
        return renderString(body, inner);
      })
      .join('');
  });
}

function renderTokens(tpl, scopes) {
  // Raw tokens {{{ path }}}
  tpl = tpl.replace(/\{\{\{\s*([\w.]+)\s*\}\}\}/g, (m, p) => {
    const v = resolvePath(p, scopes);
    return v == null ? '' : String(v);
  });
  // Escaped tokens {{ path }}
  tpl = tpl.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (m, p) => {
    const v = resolvePath(p, scopes);
    return v == null ? '' : htmlEscape(v);
  });
  return tpl;
}

function renderString(tpl, scopes) {
  // Loops MUST expand before conditionals: a loop body can contain an IF that
  // references a loop-local variable (e.g. `IF item.bullets`). Expanding the
  // loop first re-renders that body in the per-item scope so the conditional is
  // evaluated where its variable actually exists, instead of being stripped at
  // the outer scope where the variable is undefined.
  tpl = renderLoops(tpl, scopes);
  tpl = renderConditionals(tpl, scopes);
  tpl = renderTokens(tpl, scopes);
  return tpl;
}

/* ---------------------------- derived data ----------------------------- */

// Add computed convenience fields so templates stay simple.
function deriveConfig(cfg) {
  const c = JSON.parse(JSON.stringify(cfg)); // deep copy
  c.meta = c.meta || {};
  c.meta.year = new Date().getFullYear();

  c.contact = c.contact || {};
  if (c.contact.phone) {
    // tel: link, strip everything but digits and a leading +
    c.contact.phoneTel = String(c.contact.phone).replace(/[^\d+]/g, '');
    if (!c.contact.phoneDisplay) c.contact.phoneDisplay = c.contact.phone;
  }
  const addr = c.contact.address || {};
  c.contact.addressOneLine = [addr.street, addr.city, addr.state, addr.zip]
    .filter(Boolean)
    .join(', ');
  c.contact.mapsQuery = encodeURIComponent(
    [c.business && c.business.name, c.contact.addressOneLine].filter(Boolean).join(' ')
  );

  // Service-area cities as a display string.
  if (c.serviceArea && Array.isArray(c.serviceArea.cities)) {
    c.serviceArea.citiesText = c.serviceArea.cities.join(' • ');
  }

  return c;
}

/* -------------------------- JSON-LD (local SEO) ------------------------ */

function buildLocalBusinessSchema(c) {
  const addr = (c.contact && c.contact.address) || {};
  const schema = {
    '@context': 'https://schema.org',
    '@type': (c.business && c.business.schemaType) || 'LocalBusiness',
    name: c.business && c.business.name,
    description: c.seo && c.seo.metaDescription,
    telephone: c.contact && c.contact.phone,
    email: c.contact && c.contact.email,
    url: (c.seo && c.seo.siteUrl) || undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: addr.street,
      addressLocality: addr.city,
      addressRegion: addr.state,
      postalCode: addr.zip,
      addressCountry: addr.country || 'US',
    },
    areaServed: (c.serviceArea && c.serviceArea.cities) || undefined,
  };
  // Prune undefined so the JSON-LD stays clean.
  const prune = (o) => {
    if (Array.isArray(o)) return o.map(prune);
    if (o && typeof o === 'object') {
      const out = {};
      for (const k of Object.keys(o)) {
        const v = prune(o[k]);
        if (v !== undefined && v !== null && !(typeof v === 'string' && v === '')) out[k] = v;
      }
      return out;
    }
    return o;
  };
  return JSON.stringify(prune(schema), null, 2);
}

/* ------------------------------- main ---------------------------------- */

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function main() {
  const args = parseArgs(process.argv);
  if (args.help || !args.config || !args.out) usageAndExit(args.help ? 0 : 1);

  const configPath = path.resolve(args.config);
  const outDir = path.resolve(args.out);
  const srcDir = path.join(__dirname, 'src');
  const pagesDir = path.join(srcDir, 'pages');
  const partialsDir = path.join(srcDir, 'partials');

  let rawConfig;
  try {
    rawConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  } catch (e) {
    console.error(`ERROR: could not read/parse config "${configPath}": ${e.message}`);
    process.exit(1);
  }

  const cfg = deriveConfig(rawConfig);
  cfg.generated = { jsonLd: buildLocalBusinessSchema(cfg) };

  // Load partials and expose them for {{{ partials.x }}} style injection.
  const partials = {};
  for (const f of fs.readdirSync(partialsDir)) {
    if (f.endsWith('.html')) {
      partials[path.basename(f, '.html')] = fs.readFileSync(path.join(partialsDir, f), 'utf8');
    }
  }

  // First render partials (they contain tokens too), then inject into pages.
  const renderedPartials = {};
  for (const name of Object.keys(partials)) {
    // navActive is set per-page below; render base version now, re-render per page.
    renderedPartials[name] = partials[name];
  }

  fs.mkdirSync(outDir, { recursive: true });

  const pages = fs
    .readdirSync(pagesDir)
    .filter((f) => f.endsWith('.html'));

  for (const pageFile of pages) {
    const pageName = path.basename(pageFile, '.html');
    let tpl = fs.readFileSync(path.join(pagesDir, pageFile), 'utf8');

    // Inject partials by simple marker replacement: {{> header }} etc.
    tpl = tpl.replace(/\{\{>\s*([\w-]+)\s*\}\}/g, (m, name) =>
      renderedPartials[name] != null ? renderedPartials[name] : ''
    );

    // Per-page scope: expose current page name for nav highlighting + page SEO.
    const pageScope = {
      page: {
        name: pageName,
        isHome: pageName === 'index',
        isServices: pageName === 'services',
        isAbout: pageName === 'about',
        isContact: pageName === 'contact',
      },
    };
    // Page-specific SEO block, if present in config.seo.pages[pageName]
    if (cfg.seo && cfg.seo.pages && cfg.seo.pages[pageName]) {
      pageScope.pageSeo = cfg.seo.pages[pageName];
    }

    const html = renderString(tpl, [cfg, pageScope]);
    fs.writeFileSync(path.join(outDir, pageFile), html, 'utf8');
    console.log(`  rendered ${pageFile}`);
  }

  // Copy static assets (css/js/img) verbatim.
  const assetsSrc = path.join(srcDir, 'assets');
  if (fs.existsSync(assetsSrc)) {
    copyDir(assetsSrc, path.join(outDir, 'assets'));
    console.log('  copied assets/');
  }

  // Generate robots.txt + sitemap.xml for local SEO.
  const siteUrl = (cfg.seo && cfg.seo.siteUrl) || '';
  const urls = pages.map((p) => (p === 'index.html' ? '' : p));
  const sitemap =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls
      .map((u) => `  <url><loc>${siteUrl.replace(/\/$/, '')}/${u}</loc></url>`)
      .join('\n') +
    '\n</urlset>\n';
  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap, 'utf8');
  fs.writeFileSync(
    path.join(outDir, 'robots.txt'),
    `User-agent: *\nAllow: /\n${siteUrl ? `Sitemap: ${siteUrl.replace(/\/$/, '')}/sitemap.xml\n` : ''}`,
    'utf8'
  );
  console.log('  wrote robots.txt + sitemap.xml');

  console.log(`\nDone. Site generated at: ${outDir}\n`);
}

main();
