#!/usr/bin/env python3
"""Builds the V1, V2 and V3 copies of the site from the base pages.

Run from the repo root after changing any base page:   python3 scripts/build_versions.py

  V1  neon cyberpunk (the Eriu blog look)
  V2  pirate (IM Fell fonts, parchment)
  V3  conservative animation-studio look
  V4  V3 darkened, heavier headline font
  V5  V3 with a comic-book font

Each copy is the same content with a different skin: assets/css/themes/vN.css.
Pages are copied into V1/, V2/, V3/ and use <base href="../"> so images, data and
scripts are shared with the base site (nothing is duplicated).
"""
import re, pathlib, shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ["index", "comics", "maps", "animation", "drawing", "about", "contact", "cv"]
VERSIONS = {
    "V1": dict(theme="dark", color="#06070d",
               extra=""),
    "V2": dict(theme="light", color="#e8d9b5", extra=""),
    "V3": dict(theme="light", color="#ffffff", extra="", css=["studio"], family="studio"),
    "V4": dict(theme="dark", color="#0a0d13", extra="", css=["studio", "v4"], family="studio"),
    "V5": dict(theme="light", color="#fff8e7", extra="", css=["studio", "v5"], family="studio"),
}

ver = re.search(r"style\.css\?v=(\w+)", (ROOT / "index.html").read_text()).group(1)

for v, cfg in VERSIONS.items():
    out = ROOT / v
    if out.exists():
        shutil.rmtree(out)
    out.mkdir()
    for page in PAGES:
        h = (ROOT / f"{page}.html").read_text()
        fam = f' data-family="{cfg["family"]}"' if cfg.get("family") else ""
        h = re.sub(r'<html lang="([^"]+)">', lambda m: f'<html lang="{m.group(1)}" data-version="{v.lower()}"{fam} data-theme="{cfg["theme"]}">', h, count=1)
        h = h.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="../">', 1)
        h = re.sub(r"<script>\(function\(\)\{try\{var t=localStorage.*?</script>\n?", "", h, flags=re.S)
        h = re.sub(r'<link rel="canonical"[^>]*>\n?', '<meta name="robots" content="noindex">\n', h)
        h = re.sub(r'<meta name="theme-color"[^>]*>', f'<meta name="theme-color" content="{cfg["color"]}">', h)
        h = re.sub(r"<link rel=\"stylesheet\" href=\"assets/css/reference.css[^>]*>\n?", "", h)
        css = re.search(r'<link rel="stylesheet" href="assets/css/style\.css[^>]*>', h).group(0)
        sheets = cfg.get("css", [v.lower()])
        links = "".join(f'\n<link rel="stylesheet" href="assets/css/themes/{n}.css?v={ver}">' for n in sheets)
        h = h.replace(css, css + cfg["extra"] + links, 1)
        h = h.replace('href="#main"', f'href="{v}/{page}.html#main"')
        (out / f"{page}.html").write_text(h)
    print("built", v)
