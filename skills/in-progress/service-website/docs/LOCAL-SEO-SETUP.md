# Local SEO Setup

A local service business is found mostly through **local search** ("plumber near
me", the map pack, "HVAC repair Indianapolis"). This site ships with the
technical basics built in; this guide covers the rest, all set up in the
**client's** accounts so there's no dependency on Indy CoCreator.

## What the site already does for you
- **`LocalBusiness` structured data (JSON-LD)** on every page, tells Google the
  business name, phone, address, and service area. (Generated from the config;
  set `business.schemaType` to the most specific type, e.g. `Plumber`,
  `Electrician`, `HVACBusiness`.)
- **Unique title + meta description per page**, city and service in the home
  title.
- **`sitemap.xml` and `robots.txt`** generated with the client's domain.
- **Semantic, fast, mobile-friendly HTML**, all ranking factors.

## Set these up at launch (in the client's accounts)

1. **Google Business Profile** (highest impact for local).
   - Claim/verify the profile at business.google.com.
   - Categories, hours, service area, phone, and website URL must **exactly
     match** the website.
   - Add real photos; ask happy customers for reviews.

2. **Consistent NAP** (Name, Address, Phone).
   - Keep NAP identical across the website, Google Business Profile, Facebook,
     and any directories (Yelp, Angi, BBB, etc.). Inconsistency hurts rankings.

3. **Google Search Console** (business.google.com → Search Console).
   - Verify the domain and **submit the `sitemap.xml`**.
   - Watch for coverage errors.

4. **Analytics** (optional, client's account).
   - Add a lightweight analytics tag if the client wants visitor stats. Keep it
     in the client's own account.

5. **Validate structured data.**
   - Run the live pages through Google's **Rich Results Test** and fix warnings.

## Ongoing (optional, client's choice)
- Collect and respond to Google reviews regularly.
- Keep hours and services current (especially holidays).
- Add city/neighborhood names naturally in service descriptions.
- Consider a simple blog or FAQ later if they want more organic reach, but the
  four-page site is a complete, rankable foundation on its own.

> Everything here is set up under the client's logins. If Indy CoCreator assists
> with setup, access is handed back to the client afterward.
