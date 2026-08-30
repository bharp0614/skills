# The Template & Generator

This folder is the **reusable engine**. It never changes per client, only the
content config does. That separation is what makes the production method
repeatable and the output consistent.

## Layout

```
template/
├── build.js            zero-dependency static-site generator (Node built-ins only)
└── src/
    ├── pages/          the four page templates (index, services, about, contact)
    ├── partials/       head.html, header.html, footer.html (shared chrome)
    └── assets/
        ├── css/styles.css   one themeable stylesheet
        ├── js/main.js       mobile nav + progressive contact form
        └── img/             placeholder hero (swap per client)
```

## Running it

```bash
node build.js --config <path/to/content-config.json> --out <output-dir>
```

- **Requires:** Node.js. Nothing else, no `npm install`, no network.
- **Produces:** the four HTML pages, `assets/` copied verbatim, plus
  `robots.txt` and `sitemap.xml`, with `LocalBusiness` JSON-LD injected into
  every page.

## Template syntax (for maintainers)

The generator supports a tiny, readable templating language:

| Syntax | Meaning |
|--------|---------|
| `{{ dotted.path }}` | Insert a value (HTML-escaped). e.g. `{{ business.name }}` |
| `{{{ dotted.path }}}` | Insert a value **raw** (no escaping): used for JSON-LD |
| `{{> partialName }}` | Include a partial from `src/partials/` (e.g. `{{> header }}`) |
| `<!-- LOOP items --> … <!-- ENDLOOP items -->` | Repeat the block for each array element |
| `<!-- IF path --> … <!-- ENDIF path -->` | Include the block only if the value is truthy / non-empty |

Inside a `LOOP`:
- For an **array of objects**, use `{{ item.field }}` (or just `{{ field }}`).
- For an **array of strings**, use `{{ value }}`.
- `{{ loop.number }}` / `{{ loop.index }}` give the 1-based / 0-based position.

**Processing order (important):** loops expand first, then conditionals, then
value tokens. Loops re-render their body in the per-item scope, so a conditional
that references a loop-local variable (e.g. `IF item.bullets`) is evaluated where
that variable actually exists.

## Derived values the generator adds

`build.js` computes a few convenience fields so templates stay simple:

- `contact.phoneTel`, digits-only phone for `tel:` links
- `contact.addressOneLine`, the address joined into one line
- `contact.mapsQuery`, URL-encoded query for a Google Maps link
- `serviceArea.citiesText`, cities joined for display
- `meta.year`, current year (footer copyright)
- `generated.jsonLd`, the `LocalBusiness` structured-data block

## Design notes

- **Theming** is driven by two config values (`brand.primaryColor`,
  `brand.accentColor`), injected as CSS variables **after** the stylesheet so
  they override the defaults. No per-client CSS editing.
- **The contact form** posts to the client's own endpoint (`form.action`); with
  no endpoint set it falls back to a `mailto:` to the client, so it always
  works and never depends on Indy CoCreator infrastructure.
- Output is **plain static files**, no build step is required to view or host
  the result, which is what lets the client own and move it freely.
