# Pre-Launch Quality Checklist

Run this in Phase 4 (QA) for every site, before the client sees a "final" and
before handoff. Check every box.

## Content accuracy (get these exactly right)
- [ ] Business name spelled correctly everywhere
- [ ] Phone number correct in the header, footer, and all buttons
- [ ] Email correct in footer and contact page
- [ ] Address / service area correct
- [ ] License number correct (if shown)
- [ ] Hours correct, including emergency note
- [ ] Service names, descriptions, and prices correct
- [ ] No placeholder text left (`REPLACE`, "Lorem", example values)

## Links & interactions
- [ ] Every nav link works on all four pages
- [ ] `tel:` links dial the correct number on a phone
- [ ] `mailto:` links open with the correct address
- [ ] "Learn more" links jump to the right service section
- [ ] Contact form submits and the message reaches the client's inbox
- [ ] Form validation works (required fields, email format)
- [ ] Map (if included) shows the correct area

## Mobile & responsive
- [ ] Open on a real phone (or emulator at 375px wide)
- [ ] Hamburger menu opens/closes and links work
- [ ] No horizontal scrolling; nothing overflows
- [ ] Text is readable without zooming
- [ ] Buttons are large enough to tap

## Accessibility
- [ ] Can navigate the whole site with the keyboard (Tab)
- [ ] Visible focus outline on links, buttons, and form fields
- [ ] "Skip to content" link works
- [ ] Images have meaningful `alt` text
- [ ] Color contrast passes (check the brand colors against white/dark)
- [ ] Form fields have associated labels

## SEO
- [ ] Each page has a **unique** `<title>` and meta description
- [ ] Home title includes the **city + primary service**
- [ ] `LocalBusiness` JSON-LD present and accurate (validate with Google's Rich
      Results Test)
- [ ] `sitemap.xml` and `robots.txt` present with the correct domain
- [ ] Canonical URLs use the client's real domain
- [ ] Open Graph tags present (title/description) for social sharing

## Performance
- [ ] Hero and all photos compressed (aim < 300 KB each; use JP/WebP)
- [ ] Page loads quickly on a phone connection
- [ ] No broken image references
- [ ] Run a Lighthouse pass; address anything red

## Final
- [ ] Viewed all four pages in at least two browsers
- [ ] Proofread every page for typos
- [ ] Client's real domain configured with HTTPS
- [ ] Ready for `handoff/handoff-checklist.md`
