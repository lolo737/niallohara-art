#!/usr/bin/env python3
"""Pull your best Instagram posts into the site.

Reads INSTAGRAM_TOKEN from the environment, fetches recent media from the
Instagram API (Instagram Login), keeps the posts you flagged, downloads and
resizes the images, and writes data/insta.js.

Which posts get in:
  * a caption containing #site AND one of #comics / #maps / #drawing
    (add #ink, #lifedrawing or #sketchbook to tag a drawing)
  * if nothing is tagged, the FALLBACK_TOP most-liked image posts go to #drawing
"""
import json, os, re, sys, urllib.request, urllib.parse, io

API = "https://graph.instagram.com"
OUT_JS = "data/insta.js"
OUT_DIR = "images/insta"
FALLBACK_TOP = 12
MAX_PX = 1600
SECTIONS = {"comics": "comics", "maps": "maps", "drawing": "drawing"}
DRAW_TAGS = {"ink": "Ink", "lifedrawing": "Life drawing", "sketchbook": "Sketchbook"}


def get_json(url):
    with urllib.request.urlopen(url, timeout=30) as r:
        return json.load(r)


def get_bytes(url):
    with urllib.request.urlopen(url, timeout=60) as r:
        return r.read()


def fetch_media(token):
    fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,like_count"
    url = "%s/me/media?%s" % (API, urllib.parse.urlencode({"fields": fields, "limit": 50, "access_token": token}))
    items = []
    while url and len(items) < 200:
        d = get_json(url)
        items += d.get("data", [])
        url = d.get("paging", {}).get("next")
    return items


def tags_of(caption):
    return set(t.lower() for t in re.findall(r"#(\w+)", caption or ""))


def image_url(m):
    # carousels: first image; videos: thumbnail
    if m.get("media_type") == "VIDEO":
        return m.get("thumbnail_url")
    return m.get("media_url")


def title_of(caption):
    line = re.sub(r"#\w+", "", (caption or "").strip().split("\n")[0]).strip()
    return line[:80] or "Instagram post"


def choose(media):
    picked = []
    for m in media:
        t = tags_of(m.get("caption"))
        if "site" not in t or not image_url(m):
            continue
        for sec in SECTIONS:
            if sec in t:
                picked.append((sec, m, t))
                break
    if not picked:
        pool = [m for m in media if image_url(m) and m.get("media_type") != "VIDEO"]
        pool.sort(key=lambda m: m.get("like_count", 0), reverse=True)
        picked = [("drawing", m, tags_of(m.get("caption"))) for m in pool[:FALLBACK_TOP]]
    return picked


def save_image(data, path):
    try:
        from PIL import Image
    except ImportError:
        open(path, "wb").write(data)
        return
    im = Image.open(io.BytesIO(data)).convert("RGB")
    im.thumbnail((MAX_PX, MAX_PX))
    im.save(path, "JPEG", quality=84, optimize=True)


def build(picked, download=get_bytes):
    os.makedirs(OUT_DIR, exist_ok=True)
    out = {"comics": [], "maps": [], "drawing": []}
    keep = set()
    for sec, m, t in picked:
        fn = "%s.jpg" % m["id"]
        path = os.path.join(OUT_DIR, fn)
        if not os.path.exists(path):
            save_image(download(image_url(m)), path)
        keep.add(fn)
        item = {
            "title": title_of(m.get("caption")),
            "medium": "From Instagram",
            "year": (m.get("timestamp") or "")[:4],
            "img": "images/insta/" + fn,
            "link": m.get("permalink"),
        }
        if sec == "drawing":
            item["tags"] = [DRAW_TAGS[k] for k in DRAW_TAGS if k in t] or ["Ink"]
        out[sec].append(item)
    for f in os.listdir(OUT_DIR):  # tidy images that dropped out
        if f.endswith(".jpg") and f not in keep:
            os.remove(os.path.join(OUT_DIR, f))
    return out


def main():
    token = os.environ.get("INSTAGRAM_TOKEN")
    if not token:
        print("INSTAGRAM_TOKEN not set; nothing to do.")
        return 0
    try:  # refresh the long-lived token (keeps it alive; valid 60 days)
        get_json("%s/refresh_access_token?grant_type=ig_refresh_token&access_token=%s" % (API, token))
    except Exception as e:
        print("token refresh failed:", e, file=sys.stderr)
    out = build(choose(fetch_media(token)))
    with open(OUT_JS, "w") as f:
        f.write("window.INSTA = " + json.dumps(out, indent=2, ensure_ascii=False) + ";\n")
    print({k: len(v) for k, v in out.items()})
    return 0


if __name__ == "__main__":
    sys.exit(main())
