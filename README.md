# Niall O'Hara – art portfolio

Portfolio site for Niall O'Hara, an artist and animator based in Skerries, Co. Dublin: comics and graphic novels, Admiralty-style charts (The Chart Room), drawing, and a career in feature and series animation.

**Version 0.1** · plain HTML, CSS and JavaScript · hosted on GitHub Pages · no build step, no dependencies, no cookies or trackers.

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
- Possible v0.2: alternating full-half-screen image layout, sitemap and `robots.txt` once the final web address is fixed, custom domain, more pages as projects finish.
