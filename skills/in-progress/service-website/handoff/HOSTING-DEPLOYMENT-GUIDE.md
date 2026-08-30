# Hosting & Deploying Your Website

Your website is a folder of plain files, which means it can be hosted almost
anywhere, cheaply or free, **in your own account**. This guide covers the most
common options so you (or anyone you hire) can put the site online and point your
domain at it.

The goal of this method: **hosting lives in the client's account, on the
client's domain, with no dependency on Indy CoCreator.**

---

## What you're deploying

The generated site folder (`dist/<your-business>/`) containing:

```
index.html   services.html   about.html   contact.html
robots.txt   sitemap.xml
assets/  (css, js, images)
```

Because there's no database and no server code, this is called a **static site**
,  the simplest and most reliable kind to host.

---

## Option A: Netlify Drop (easiest, free tier)

Best for non-technical owners. No commands.

1. Go to **app.netlify.com/drop** and sign in (create a free account in *your*
   name).
2. **Drag the whole site folder** onto the page. It's live in seconds on a
   temporary address.
3. In **Site settings → Domain management**, add your custom domain and follow
   the DNS instructions (see "Pointing your domain" below).
4. To update later, drag the new folder again.

## Option B: Cloudflare Pages / GitHub Pages (free)

Good if you're comfortable with a little setup or want version history.

- **GitHub Pages:** put the files in a repository, enable Pages in the repo
  settings, and point your domain at it.
- **Cloudflare Pages:** connect a repository or upload the folder; add your
  custom domain in the dashboard.

## Option C: Traditional web host (cPanel, etc.)

If you already have hosting (e.g. Bluehost, SiteGround, HostGator):

1. Log in to your host's **File Manager** (or use FTP).
2. Upload the contents of the site folder into your **`public_html`** directory.
3. Your domain will serve `index.html` as the home page automatically.

---

## Pointing your domain at the site

Your domain (e.g. `yourbusiness.com`) is registered somewhere (GoDaddy,
Namecheap, Google Domains, etc.). To connect it:

1. In your **host** (Netlify/Cloudflare/etc.), choose **Add custom domain** and
   enter your domain.
2. The host gives you DNS records (usually an **A record** or a **CNAME**, plus
   sometimes a value for `www`).
3. Log in to your **domain registrar**, open **DNS settings**, and add the
   records the host gave you.
4. Wait for it to take effect (minutes to a few hours). The host will usually add
   a free **HTTPS certificate** automatically so your site loads securely.

> Keep both the **domain** and **hosting** accounts in your own name and email.
> That's what keeps you fully in control.

---

## Wiring up the contact form (so messages reach you)

Your contact form is set to send to your own form service so **you** receive the
messages, not Indy CoCreator.

1. Create a free account at **Formspree** (formspree.io) or **Web3Forms**
   (web3forms.com) in your name.
2. Create a form; they give you an **endpoint URL** or **access key**.
3. Put it in `content-config.json` under `form.action` and rebuild, **or** open
   `contact.html`, find `action="..."` on the form, and paste your endpoint
   there.
4. Submit a test message and confirm it lands in your inbox.

If you skip this, the form still works, it opens the visitor's email app
addressed to you as a fallback.

---

## Updating the site later

1. Make your change (see **CLIENT-EDITING-GUIDE.md**).
2. Re-upload the changed files (or drag the folder again on Netlify).

That's it. No rebuild pipeline, no platform lock-in, no one you must go through.
