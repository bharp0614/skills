# The Repeatable Method

**Producing a standardized, independently-owned four-page website for a local
service business, start to finish.**

This is the standard operating procedure (SOP) Indy CoCreator follows for every
site. It is designed so that the *outcome is the same every time* regardless of
who runs it, and so that the finished website belongs entirely to the client
with no ongoing dependency on Indy CoCreator.

The method has **six phases**. A typical site moves through all six in a few
focused hours of work spread across one to two weeks of client back-and-forth.

```
1. INTAKE  →  2. CONFIGURE  →  3. GENERATE  →  4. QA  →  5. HANDOFF  →  6. CLOSE OUT
```

---

## Guiding rules (do not break these)

These rules are what keep the product "independently owned, no dependency."
Every decision in the method defers to them.

1. **The client owns every account.** Domain, hosting, form endpoint, analytics,
   email, all created in the *client's* name and login, never Indy CoCreator's.
   If Indy CoCreator sets one up temporarily, it is transferred, not retained.
2. **No proprietary lock-in.** Plain HTML/CSS/JS only. No page builder, no CMS
   subscription, no closed platform the client can't leave.
3. **The source is the deliverable.** The client receives the full site files,
   not just a login. They can host it anywhere and hire anyone to change it.
4. **Editable by a non-technical owner.** Common edits (phone, hours, prices,
   text, photos) must be doable without Indy CoCreator.
5. **The template is fixed; only the config changes.** Never hand-edit one
   client's HTML in a way that can't be reproduced from their config. This is
   what makes the method repeatable and the sites consistent.
6. **Support is optional and paid.** After handoff, further help is a service the
   client may choose to buy, never something they are forced to depend on.

---

## Phase 1: Intake

**Goal:** capture everything needed to build the site, in the client's own words,
in one pass.

1. Send the client **`intake/client-intake-questionnaire.md`** (or walk through
   it live / on a call).
2. Collect their **brand assets**: logo (if any), brand colors, and **photos
   they own or have licensed** (see rule below).
3. Confirm the **business facts** that must be accurate: legal name, license
   number, service area, phone, email, hours.
4. Agree on the **service list** (aim for 3–6 services, the template is built
   for this range).

> **Photos & content ownership.** Because the site is handed off to the client
> to own outright, every image and every block of copy must be something the
> client can legally keep and republish: their own photos, royalty-free/licensed
> stock transferred to them, or original copy. Never embed an asset the client
> can't keep.

**Exit criteria:** questionnaire complete, photos received, service list agreed.

---

## Phase 2: Configure

**Goal:** turn the intake answers into one `content-config.json`.

1. Copy the blank template:
   ```bash
   cp intake/content-config.template.json intake/clients/<client-slug>.json
   ```
2. Fill every field from the questionnaire. Use the **example config**
   (`intake/content-config.example.json`) as a reference for tone, length, and
   structure.
3. Set the **two brand colors** (`brand.primaryColor`, `brand.accentColor`).
   These theme the entire site, no CSS editing required.
4. Write **SEO titles and descriptions** for each of the four pages
   (`seo.pages.*`). Include the city and primary service in the home title.
5. Set the **form endpoint** (`form.action`):
   - Preferred: the **client's own** Formspree / Web3Forms / provider key.
   - If not ready yet, leave the placeholder, the form falls back to opening
     the visitor's email app addressed to the client. Never wire it to an
     Indy CoCreator account.
6. Drop the client's photos into `template/src/assets/img/` and reference the
   hero filename in `hero.image` (replace the placeholder `hero.svg`).

**Copywriting standard.** Write for the homeowner, not the search engine. Short
sentences. Concrete promises (same-day, upfront pricing, licensed). Every page
ends with a clear call to action. Keep the reading level friendly.

**Exit criteria:** config validates as JSON and every field is filled or
intentionally left blank.

---

## Phase 3: Generate

**Goal:** render the site from the config.

```bash
cd template
node build.js --config ../intake/clients/<client-slug>.json --out ../dist/<client-slug>
```

The generator produces, in the output folder:

- `index.html`, `services.html`, `about.html`, `contact.html`
- `assets/` (css, js, images) copied verbatim
- `robots.txt` and `sitemap.xml`
- `LocalBusiness` JSON-LD embedded in every page (built from the config)

Requirements: **Node.js only.** No `npm install`, no internet, no dependencies , 
so the generator keeps working for years and can be re-run by anyone.

If a change is needed, **edit the config and regenerate.** Do not hand-patch the
output (rule 5).

**Exit criteria:** all four pages generate with no unresolved `{{ }}` tokens.

---

## Phase 4: Quality Assurance

**Goal:** confirm the site is correct, fast, accessible, and mobile-ready before
the client ever sees a "final."

Work through **`docs/QUALITY-CHECKLIST.md`** in full. The essentials:

- **Facts are correct:** phone, email, address, license #, hours, service area.
- **Every link works**, including `tel:` and `mailto:` and the nav on all pages.
- **The contact form submits** (test the real endpoint, or the mailto fallback).
- **Mobile:** open on a phone; the hamburger nav works; nothing overflows.
- **Accessibility:** keyboard-navigable, visible focus, alt text, good contrast.
- **SEO:** unique title + description per page; JSON-LD present; sitemap present.
- **Performance:** images compressed; page loads fast on a phone connection.

Then set up the **local SEO foundations** in `docs/LOCAL-SEO-SETUP.md`
(Google Business Profile, consistent NAP, etc.), in the client's accounts.

**Exit criteria:** the quality checklist passes top to bottom.

---

## Phase 5: Handoff (the part that makes it "independently owned")

**Goal:** transfer the site and everything needed to run it, so the client is
self-sufficient.

Follow **`handoff/handoff-checklist.md`**. In short:

1. **Deploy to the client's own hosting and domain**, or hand them the folder
   and walk them through deploying it (see
   `handoff/HOSTING-DEPLOYMENT-GUIDE.md`). Hosting is in the client's account.
2. **Deliver the source files** (a zip of the generated site *and* their
   `content-config.json`) to a location the client controls.
3. **Transfer/confirm ownership** of every account: domain, host, form endpoint,
   analytics, Google Business Profile. Give the client
   `handoff/OWNERSHIP-TRANSFER.md` as the record of what they now own.
4. **Give them the editing guide** (`handoff/CLIENT-EDITING-GUIDE.md`) and do a
   short walkthrough: how to change the phone number, hours, and text, and how
   to re-deploy.
5. **Set expectations:** the site is theirs; Indy CoCreator has no ongoing
   access requirement; optional support/updates are available if they want them.

**Exit criteria:** the client can reach every account with their own login, has
the source files, and has successfully made one test edit themselves.

---

## Phase 6: Close out

**Goal:** leave a clean, reproducible record and (optionally) offer ongoing help.

1. Archive the client's `content-config.json` and photos (so a future rebuild is
   trivial and reproducible).
2. Remove any temporary Indy CoCreator access that was only needed for setup.
3. Offer, but never require, an optional care plan (edits, hosting help, SEO,
   refreshes) as a separate paid service.
4. Record the finished site in your project log.

**Exit criteria:** no lingering Indy CoCreator dependencies; archive stored.

---

## Why this method stays repeatable

- **One template, many configs.** New client = new JSON, same engine. Quality and
  layout never drift between clients.
- **Deterministic generation.** The same config always produces the same site.
- **Portable output.** Because the deliverable is plain files, hosting and
  editing are commodity tasks the client (or anyone) can do.
- **Dependency-free tooling.** The generator needs only Node, nothing to break,
  subscribe to, or maintain.

The result: Indy CoCreator can produce a professional site quickly and
consistently, and then *walk away clean*: the client owns a real asset, not a
tenancy.
