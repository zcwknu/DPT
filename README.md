# Digital Palpation Technologies website

A plain static website for **GitHub Pages**. There is no build step: every page is an ordinary HTML file, so you upload this folder's contents as-is and GitHub serves them.

Live address once published: `https://<your-github-username>.github.io/<repository-name>/`
(The current social-preview tags point to `https://zcwknu.github.io/DPT/`. If you use a different repository name, see "After uploading" below.)

---

## Upload in 5 steps (no command line needed)

1. **Open the repository** on github.com (or create one: top-right **+** → **New repository**, name it e.g. `DPT`, set it to **Public**, click **Create repository**).
2. Click **Add file → Upload files**.
3. **Drag in everything inside this folder** (not the folder itself): all the `.html` files, `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-*.png`, `site.webmanifest`, `.nojekyll` and the whole `assets` folder.
   - Tip: `.nojekyll` is a hidden file. On a Mac press `Cmd + Shift + .` in Finder to show it; on Windows turn on **View → Show → Hidden items**. If it gets left out the site still works; it just tells GitHub not to process the files.
   - `index.html` must end up at the **top level** of the repository, not inside a sub-folder.
4. Scroll down, write a note such as "Website update", and click **Commit changes**.
5. Go to **Settings → Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**. After a minute or two the page shows your live link.

To update the site later, repeat steps 2–4 with the changed files; uploading a file with the same name replaces it. Changes go live a minute or two after each commit.

---

## What's in this folder

```
index.html              Home
endocrinology.html      DP Clinical (nav label "Clinical")
veterinary.html         DP Veterinary
research.html           DP Research
technologies.html       Technologies
commitment.html         Commitment to Caring (integrity, open data, publications, sustainability)
who-we-are.html         Founders
adopt.html              "Adopt our technology" inquiry form
404.html                Not-found page (GitHub Pages uses it automatically)
favicon.ico, favicon.svg, apple-touch-icon.png, icon-*.png, site.webmanifest, .nojekyll
assets/
  css/site.css          All styles (colors and themes at the top of the file)
  js/site.js            Menu, newsletter sign-up and inquiry form settings
  img/
    photos/             PHOTOS: placeholders you replace (see below)
    brand/              DP logos and marks (from the brand guide; don't edit)
    favicons/           Small favicon PNGs
```

### Favicons (already wired into every page)
`favicon.ico` (16/32/48 px), `favicon.svg`, `assets/img/favicon-16.png`, `assets/img/favicon-32.png`, `apple-touch-icon.png` (180 px), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` and `site.webmanifest`. They all use the DP app icon (white mark on Charcoal), as the brand guide requires below 24 px. Browsers cache favicons hard: if you don't see the new one, open the site in a private window.

---

## Forms

**Newsletter sign-up (Home and Who we are).** Posts `firstName`, `lastName`, `email`, `source=dpt-landing` and `ts` to your Google Apps Script (`APPS_SCRIPT_URL` at the top of `assets/js/site.js`), so sign-ups keep landing in the same Google Sheet.

**Inquiry form (`adopt.html`).** Emailed to **bmu@digitalpalpation.com** through FormSubmit (https://formsubmit.co), free, no account:
1. After the site is live, submit one test inquiry.
2. FormSubmit emails that inbox an activation link; click **Activate Form** once.
3. Every inquiry after that arrives as a formatted email.

To change the inbox, edit `INQUIRY_EMAIL` at the top of `assets/js/site.js`. Links can preselect a line: `adopt.html?line=endocrinology`, `?line=veterinary`, `?line=research`, or several: `?line=veterinary,research`.

---

## After uploading

- **Different repository name or a custom domain?** Search the HTML for `zcwknu.github.io/DPT` and replace it with your address (it's only used for link previews on social media).
- **Custom domain** (e.g. `www.digitalpalpation.com`): Settings → Pages → **Custom domain**, enter it, then add the DNS records GitHub shows you at your domain registrar. Tick **Enforce HTTPS** once it's available.

## Editing guide

### 1. Replace a photo (no code)
Every photo on the site is a grey placeholder image in `assets/img/photos/`. Each one says its own file name and recommended size. To use your photo, give it **exactly the same file name** (including `.jpg`) and upload it to `assets/img/photos/` on GitHub; it replaces the placeholder everywhere it is used.

| File | Where it appears | Recommended size |
|---|---|---|
| `handheld-probe.jpg` | Technologies, "A handheld probe" | 1600 × 1120 px |
| `veterinary-exam.jpg` | Veterinary, top of page | 1000 × 1100 px |
| `research-instrument.jpg` | Research, top of page | 1600 × 1100 px |
| `founder-1.jpg` | Who we are, Brendan M. Unikewicz | 800 × 1000 px (portrait) |
| `founder-2.jpg` | Who we are, second founder | 800 × 1000 px |
| `founder-3.jpg` | Who we are, third founder (delete that block if there are two founders) | 800 × 1000 px |

Photos are cropped to fill their box, so keep the subject near the centre. Keep each file under about 500 KB so pages load fast.

### 2. Change text
Open the page's `.html` file on GitHub, click the pencil icon (**Edit this file**), use **Ctrl/Cmd + F** to find the sentence, change it, then **Commit changes**. Each page section starts with a comment such as `<!-- ============ PUBLICATIONS ============ -->` and each photo has a `<!-- PHOTO: ... -->` comment above it, so you can find your place quickly.

### 3. Fill in the yellow placeholders
Anything highlighted yellow on the site is a placeholder: search the HTML for `class="placeholder"`. Replace the whole `<span class="placeholder">[...]</span>` with your text. Main ones:
- `who-we-are.html`: founder names, titles, bios and LinkedIn links.
- `commitment.html`: the publications list (copy one `<li> ... </li>` line per paper, newest first) and the optional Google Scholar link.
- `research.html`: instrument specifications and per-sample efficiency figures.
- `technologies.html`: device specifications.
- `index.html`: patent numbers.

### 4. Change a menu link
The header and footer are repeated in each HTML file. If you rename or add a menu link, change it in all nine `.html` files (GitHub search, or find-and-replace in any text editor before uploading).

### 5. Change colors
Brand colors are set once at the top of `assets/css/site.css` (company), and in the `theme-clinical`, `theme-vet`, `theme-research` and `theme-eco` (Commitment to Caring page) blocks. Use only the colors in the brand guide.
