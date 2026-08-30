---
name: service-website
description: Produce or update a standardized, independently-owned four-page website for a local service business using Indy CoCreator's fixed-template method. Use when building a new client site, regenerating one from an updated content-config, running pre-launch QA, or handing a finished site off to the client.
---

Produce a four-page website (Home, Services, About, Contact) for a local service business that ships to the client as an **independently owned** site: plain HTML/CSS/JS, no platform lock-in, no ongoing dependency on the person who built it.

Every site is rendered from one `content-config.json` through a fixed template, so builds stay fast and consistent. The engine and reference docs ship with this skill, alongside this file: `template/` (the generator), `intake/` (questionnaire and config template), `docs/` (QA and local SEO), `handoff/` (the ownership package), and `METHOD.md` (the full SOP). `METHOD.md` is authoritative; this skill is the operating summary and defers to it where they differ. Paths below are relative to this skill's own folder.

## Rules that bind every decision

Breaking one of these breaks the product. They are the reason the site is "independently owned, no dependency."

1. **The client owns every account.** Domain, hosting, form endpoint, analytics, email, all in the client's own name and login. Never wire a form or analytics to the builder's account.
2. **No proprietary lock-in.** Plain HTML/CSS/JS only: no CMS, no page builder.
3. **The source is the deliverable.** The client receives the full site files, not just a login.
4. **Editable by a non-technical owner.** Phone, hours, prices, text, and photos must be changeable without a developer.
5. **The template is fixed; only the config changes.** Never hand-edit generated HTML in a way that cannot be reproduced from the client's config.
6. **Support is optional and paid**, never a required dependency.

## Process

The method has six phases. A typical site moves through all six in a few focused hours spread across one to two weeks of client back-and-forth.

```
1. INTAKE -> 2. CONFIGURE -> 3. GENERATE -> 4. QA -> 5. HANDOFF -> 6. CLOSE OUT
```

### 1. Intake

Capture everything in the client's own words in one pass.

- Walk the client through `intake/client-intake-questionnaire.md`.
- Collect brand assets: logo, two brand colors, and photos the client owns or has licensed. Every image and copy block must be something the client can keep and republish.
- Confirm the facts that must be accurate: legal name, license number, service area, phone, email, hours.
- Agree a service list of 3 to 6 services (the template is built for that range).

Complete when: questionnaire filled, photos received, service list agreed.

### 2. Configure

Turn the answers into one `content-config.json`.

```bash
cp intake/content-config.template.json intake/clients/<client-slug>.json
```

- Fill every field, using `intake/content-config.example.json` (a worked HVAC build) as the reference for tone, length, and structure.
- Set the two brand colors (`brand.primaryColor`, `brand.accentColor`). These theme the whole site; no CSS editing.
- Write a unique SEO title and description per page (`seo.pages.*`). Put the city and primary service in the home title.
- Set `form.action` to the client's own Formspree or Web3Forms key. If it is not ready, leave the placeholder and the form falls back to a `mailto:` addressed to the client. Never point it at the builder's account.
- Drop client photos into `template/src/assets/img/` and set `hero.image` to the hero filename, replacing the placeholder `hero.svg`.

Write for the homeowner, not the search engine: short sentences, concrete promises (same-day, upfront pricing, licensed), a clear call to action on every page.

Complete when: the config is valid JSON and every field is filled or intentionally blank.

### 3. Generate

Node only. No `npm install`, no dependencies, no internet.

```bash
cd template
node build.js --config ../intake/clients/<client-slug>.json --out ../dist/<client-slug>
```

This renders `index.html`, `services.html`, `about.html`, `contact.html`, the `assets/` folder, `robots.txt`, `sitemap.xml`, and `LocalBusiness` JSON-LD in every page.

If something is wrong, edit the config and regenerate. Never hand-patch the output (rule 5).

Complete when: all four pages generate with no unresolved `{{ }}` tokens.

### 4. QA

Work through `docs/QUALITY-CHECKLIST.md` in full. The essentials: facts correct; every link works, including `tel:`, `mailto:`, and the nav on all pages; the form submits (real endpoint or mailto fallback); mobile hamburger nav works and nothing overflows; keyboard-navigable with visible focus, alt text, and good contrast; unique title and description per page with JSON-LD present; images compressed and fast on a phone. Then set up the local-SEO foundations from `docs/LOCAL-SEO-SETUP.md`, in the client's accounts.

Complete when: the checklist passes top to bottom.

### 5. Handoff

Follow `handoff/handoff-checklist.md`:

1. Deploy to the client's own hosting and domain, or hand them the folder and walk them through it (`handoff/HOSTING-DEPLOYMENT-GUIDE.md`).
2. Deliver the source (a zip of the generated site and their `content-config.json`) to a location the client controls.
3. Transfer or confirm ownership of every account, and give the client `handoff/OWNERSHIP-TRANSFER.md` as the record.
4. Give them `handoff/CLIENT-EDITING-GUIDE.md` and do a short walkthrough.
5. Set expectations: the site is theirs, and support is optional and paid.

Complete when: the client can reach every account with their own login, has the source, and has made one test edit themselves.

### 6. Close out

Archive the client's config and photos so a rebuild is trivial, remove any temporary builder access, optionally offer a paid care plan, and record the finished site in the project log.

Complete when: no lingering builder dependencies, and the archive is stored.

## Template engine reference

`template/build.js` renders `template/src/` with a small token syntax (see `template/README.md`):

- `{{ dotted.path }}`: HTML-escaped substitution.
- `{{{ dotted.path }}}`: raw (unescaped) substitution, used for JSON-LD.
- `{{> partialName }}`: include a partial from `src/partials/`.
- `<!-- LOOP items --> ... <!-- ENDLOOP items -->`: repeat the block per array element. Inside, use `{{ item.field }}`, `{{ loop.index }}`, and `{{ loop.number }}`.
- `<!-- IF path --> ... <!-- ENDIF path -->`: include the block only when `path` is truthy or a non-empty array.

Processing order is loops first, then conditionals, then value tokens. Edit the template only to improve every site; per-client changes belong in the config.
