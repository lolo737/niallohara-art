# Niall O'Hara – art portfolio

Portfolio site for Niall O'Hara, an artist and animator based in Skerries, Co. Dublin: comics and graphic novels, Admiralty-style charts (The Chart Room), drawing, and a career in feature and series animation.

**Version 0.2** · plain HTML, CSS and JavaScript · hosted on GitHub Pages · no build step, no dependencies, no cookies or trackers.

## New in v0.2
- Half-screen cascade layout for Comics and Maps (image fills one half, text the other, alternating, drop shadow underneath).
- Dark mode toggle (remembers the choice, follows the device setting by default).
- Animated hero with a slowly turning compass rose that drifts as you scroll, plus a ticker band.
- "Slow on purpose" process strip, a timeline on About, and a rough-to-ink drag slider on Comics.
- Lightbox with next/previous, arrow keys and swipe. Filter chips on Drawing. Scroll reveals, progress bar, back-to-top.
- Printable CV page (`cv.html`) that saves cleanly as a PDF.
- Search and sharing: sitemap, robots.txt, structured data, favicon, social preview image.
- A small surprise: type "cat" on any page.

## What's in it
- **Seven pages and a 404:** Home, Comics, Maps, Animation, Drawing, About, Contact.
- **Data-driven galleries:** every image, caption and video comes from one file, `data/works.js`. Pages are built from it in the browser by `assets/js/site.js`.
- **Graceful gaps:** if an image file is missing, the site shows an "image coming soon" tile with the title, so the site never looks broken while it is being filled in.
- **Lightbox:** click or press Enter on any image to see it large; Esc closes it.
- **Animation reels:** YouTube videos load only when you press play (privacy-friendly, fast page).
- **Contact form without a server:** builds a ready-to-send email in the visitor's own mail app.
- **Accessibility and SEO basics:** skip link, keyboard-friendly controls, alt text from captions, per-page titles and descriptions, social-sharing tags, responsive layout, reduced-motion support.
- **Re-skinnable:** colours and fonts are variables at the top of `assets/css/style.css`.

## Structure
```
index.html comics.html maps.html animation.html drawing.html about.html contact.html 404.html
assets/css/style.css     design (paper, ink, red)
assets/js/site.js        header, footer, galleries, lightbox, videos, contact form
data/works.js            ALL content you normally edit
images/<section>/        drop images here: comics, maps, drawing, animation, about
```

## Adding work
1. Add an image to the matching `images/` folder (JPEG, about 1600px on the long side, under 500 KB).
2. In `data/works.js`, copy an existing entry, change `title`, `medium`, `year`, `img` and `note`.
3. Commit. GitHub Pages updates within a minute or two.

Extras: `featured: true` shows an item on the home page. Videos take a YouTube ID. Set `cv:` at the top of `works.js` once a PDF is in `assets/` to reveal the Download CV button.

## Still to do
- Real images (mostly from Instagram `@fstoptours`).
- Check the video titles on the Animation page (matched by order from the old WordPress site).
- Rough-to-ink slider needs two images of the same page (`images/comics/rough.jpg` and `ink.jpg`). Possible v0.3: custom domain, Stripe print sales, more pages as projects finish.

## Instagram bridge (v0.3)

A nightly GitHub Action (`.github/workflows/instagram.yml`) runs `scripts/instagram_sync.py`, which pulls flagged posts from Instagram into `data/insta.js` and `images/insta/`. The site merges them into Comics, Maps and Drawing automatically.

**One-time setup (you do this, I never see the token):**
1. Make `@fstoptours` a Professional (Creator) account in the Instagram app.
2. At developers.facebook.com create an app, add "Instagram API with Instagram Login", add yourself as a tester, and generate a long-lived access token.
3. In this repo: Settings > Secrets and variables > Actions > New secret named `INSTAGRAM_TOKEN`.
4. Actions tab > "Sync Instagram" > Run workflow.

**How you choose what goes on the site:** put `#site` plus `#comics`, `#maps` or `#drawing` in the caption. For drawings add `#ink`, `#lifedrawing` or `#sketchbook` to file them. With no tags at all it falls back to your 12 most-liked image posts. The token refreshes itself each night.

Status: logic tested against mocked API data only, not yet against the live API.

## Images

Inktober, life drawing, sketchbook and the panda slider are currently linked from the old WordPress site (see `WP` in `data/works.js`). Keep that site online, or swap in local copies later.
