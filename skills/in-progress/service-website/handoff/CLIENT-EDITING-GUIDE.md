# How to Edit Your Website Yourself

Your website is just a set of plain files, so you can make common changes on your
own, no special software, no monthly platform, no waiting on anyone. This guide
covers the edits business owners make most often.

**You do not need to be technical.** If you can use a word processor, you can do
these.

---

## Two ways to edit

There are two "levels." Most owners only ever need Level 1.

### Level 1: Quick text edits (easiest)

Your pages are the files `index.html`, `services.html`, `about.html`, and
`contact.html`. You can open any of them in a plain text editor (Notepad on
Windows, TextEdit on Mac, or a free editor like VS Code) and change the words
you see.

**To change your phone number, an address, hours, or any sentence:**

1. Open the file where the text appears (e.g. `contact.html`).
2. Use **Find** (Ctrl+F / Cmd+F) to search for the current text, for example
   your old phone number.
3. Type the new text in its place. Don't touch the symbols around it
   (the `<` and `>` tags), just change the words.
4. **Save** the file.
5. Re-upload the changed file to your host (see the Hosting guide), or if you
   edit directly on your host's file manager, just save there.

> Your phone number appears in a few places (the top menu, the footer, the
> buttons). Use Find to update each one, or ask whoever hosts your site to do a
> "find and replace."

### Level 2: Rebuild from your content file (cleaner for bigger changes)

Your site was generated from a single file called **`content-config.json`**.
For larger changes, new services, new testimonials, a color change, it's
cleanest to edit that file and regenerate the site.

1. Open `content-config.json` in a text editor. It's a list of labeled fields
   (your name, phone, services, and so on).
2. Change the values inside the quotes. For example:
   ```json
   "phone": "+1-317-555-0142",
   "phoneDisplay": "(317) 555-0142",
   ```
   becomes your new number in both places.
3. Save the file.
4. Regenerate the site (this needs the free **Node.js** tool installed once):
   ```bash
   node build.js --config content-config.json --out ./site
   ```
5. Upload the new `site` folder to your host.

Any web person can do this for you in minutes if you'd rather not, and because
it's standard technology, you're not limited to Indy CoCreator.

---

## Common edits, cheat-sheet

| I want to change… | Easiest way |
|-------------------|-------------|
| Phone number | Level 1: Find & replace the number in each `.html` file (and in `content-config.json`) |
| Business hours | Edit the `hours` section of `content-config.json`, or the Contact page text |
| Prices / service descriptions | Edit the `services` section of `content-config.json` and rebuild |
| Add a customer review | Add a new entry to `testimonials` in `content-config.json` and rebuild |
| Brand colors | Change `primaryColor` / `accentColor` in `content-config.json` and rebuild |
| Swap a photo | Replace the image file in the `assets/img` folder (keep the same filename), re-upload |
| Add a new service | Add an item to `services.items` in `content-config.json` and rebuild |

---

## Golden rules (so nothing breaks)

1. **Keep a backup.** Before editing, copy the file (or the whole folder) so you
   can undo. Your original files are also archived by Indy CoCreator.
2. **Only change the words, not the tags.** In the `.html` files, leave anything
   inside `< >` alone.
3. **In `content-config.json`, keep the quotes and commas.** Change what's
   *inside* the quotes. If a change breaks the file, compare it to your backup.
4. **Test on your phone** after any change to a page.

---

## If you get stuck

You own this site and can hire **any** web developer to help, it's built on
standard web technology that every developer knows. Indy CoCreator is also
available for optional paid help whenever you'd like it. Either way, the choice
is yours.
