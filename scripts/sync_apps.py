#!/usr/bin/env python3
"""Builds the site's app list from AppManagerAgent's registry.yaml.

For every live app on Google Play it fetches the public listing (title and short description), copies the icon
(from the developer-page icon set, or the app repo) and writes src/data/apps.json. It also exports a few real
Pixelots sprite strips from Pupppy's marketing sprites (read-only). Re-run whenever an app goes live:

  /Volumes/HP\ P900/AppManagerAgent/.venv/bin/python scripts/sync_apps.py
"""
import html
import json
import re
import sys
import urllib.request
from pathlib import Path

import yaml
from PIL import Image

SITE = Path(__file__).resolve().parent.parent
AGENT = Path("/Volumes/HP P900/AppManagerAgent")
ICONS_SRC = AGENT / "brand/developer-page/icons"
PUP = Path.home() / "Apps/Pupppy"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36"
CACHE = SITE / "scripts/.play-cache.json"

sys.path.insert(0, str(AGENT / "brand/developer-page"))


def play_listing(pkg, cache):
    """Title and short description from the public Play page (cached; refreshed on each run when online)."""
    url = f"https://play.google.com/store/apps/details?id={pkg}&hl=en_US&gl=US"
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "en-US"})
        page = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "replace")
        title = re.search(r"<title[^>]*>(.*?)</title>", page, re.S).group(1)
        title = html.unescape(title).replace(" - Apps on Google Play", "").strip()
        desc = re.search(r'<meta name="description"[^>]*content="([^"]*)"', page)
        cache[pkg] = {"title": title, "desc": html.unescape(desc.group(1)).strip() if desc else ""}
    except Exception as e:  # offline or not public: keep the last known listing
        print(f"  {pkg}: {e.__class__.__name__}, using cache" if pkg in cache else f"  {pkg}: not reachable ({e})")
    return cache.get(pkg)


def category(name):
    n = name.lower()
    if "launcher" in n:
        return "Launchers"
    if any(k in n for k in ["wallpaper", "widget", "icon", "bar", "island", "ring", "pet", "dock", "clock", "lock", "volume", "gif", "shortcut"]):
        return "Personalization"
    return "Tools"


def main():
    cache = json.loads(CACHE.read_text()) if CACHE.exists() else {}
    reg = yaml.safe_load((AGENT / "registry.yaml").read_text())["apps"]
    labels = yaml.safe_load((AGENT / "brand/developer-page/labels.yaml").read_text())
    # make sure the icon set covers every live app (copies icons from each app repo)
    import subprocess
    subprocess.run([sys.executable, str(AGENT / "brand/developer-page/build_apps.py")], check=False)
    apps_js = (AGENT / "brand/developer-page/apps.js").read_text()
    meta = {a["slug"]: a for a in json.loads(apps_js[apps_js.index("["):apps_js.rindex("]") + 1])}

    out = []
    for a in reg:
        if a.get("status") != "live" or not a.get("play"):
            continue
        listing = play_listing(a["package"], cache)
        if not listing:
            continue
        src = ICONS_SRC / f"{a['slug']}.png"
        if not src.exists():
            print(f"  {a['slug']}: no icon, skipped")
            continue
        Image.open(src).convert("RGBA").resize((256, 256), Image.LANCZOS).save(SITE / f"public/icons/{a['slug']}.webp", quality=90)
        full = listing["title"]
        name, _, sub = full.partition(":")
        if not sub and " - " in full:
            name, _, sub = full.partition(" - ")
        lab = labels.get(a["slug"], {})
        out.append({
            "slug": a["slug"],
            "name": lab.get("name") or name.strip(),
            "title": full,
            "tagline": lab.get("sub") or sub.strip(),
            "description": listing["desc"],
            "play": f"https://play.google.com/store/apps/details?id={a['package']}",
            "icon": f"/icons/{a['slug']}.webp",
            "color": meta.get(a["slug"], {}).get("color", "#C8A24A"),
            "priority": a.get("priority"),
            "category": category(full),
        })
    out.sort(key=lambda x: (x["priority"] is None, x["priority"] or 0, x["name"].lower()))
    (SITE / "src/data/apps.json").write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
    CACHE.write_text(json.dumps(cache, indent=1, ensure_ascii=False))
    print(f"{len(out)} live apps -> src/data/apps.json")

    # Pixelots sprite strips (one row of frames each, 16x20 px per frame)
    sys.path.insert(0, str(PUP / "marketing/tools"))
    try:
        import pixelpet as pp
    except Exception as e:
        print("pixelots sprites skipped:", e)
        return
    pets = [("cat", "mochi"), ("puppy", "party"), ("husky", "plain"), ("hamster", "ski"), ("panda", "royal"), ("bunny", "plain"), ("fox", "plain"), ("bear", "cozy")]
    for sp, outfit in pets:
        for anim in ["WALK", "IDLE", "DANCE", "SLEEP", "JUMP"]:
            n = pp.frame_count(sp, anim)
            strip = Image.new("RGBA", (16 * n, 20))
            for i in range(n):
                strip.alpha_composite(pp.frame(sp, anim, i, outfit, "none"), (16 * i, 0))
            strip.save(SITE / f"public/sprites/{sp}-{anim.lower()}.png")
    print("pixelots sprites -> public/sprites/")


if __name__ == "__main__":
    main()
