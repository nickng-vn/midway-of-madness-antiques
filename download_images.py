#!/usr/bin/env python3
"""Download every image the page uses into ./images (standard library only; --browser needs playwright).

Images come from midwaymadness.org ONLY (esports.ru is used only with --allow-esports).
midwaymadness.org builds its item lists with JavaScript, so the script finds images three ways:
  1. static HTML of the site's pages
  2. the site's JavaScript files (image paths inside the code)
  3. --browser: opens the pages in a real headless browser and reads the images the live page shows
     (needs:  pip install playwright && playwright install chromium)
Everything found is written to midway_images_found.txt so you can check what the site really serves.

Usage:  python3 download_images.py                  (skips files you already have)
        python3 download_images.py --browser        (most reliable: reads the rendered pages)
        python3 download_images.py --urls my.txt    (extra image URLs, one per line, optional "Item Name | URL")
        python3 download_images.py --force          (re-download everything)
        python3 download_images.py --allow-esports  (fall back to esports.ru for anything not found)
        python3 download_images.py --list           (only print what was found, download nothing)
"""
import json, re, sys, time, urllib.request, urllib.parse
from html.parser import HTMLParser
from pathlib import Path

SITE = "https://midwaymadness.org"
PAGES = ["/antiques", "/upgrade-planner", "/souvenirs", "/augments", "/builds", "/heroes/axe", "/"]
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36"}
IMG_EXT = (".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".avif")
SKIP = ("/heroes/icons/", "share.", "winged-eye", "/_a/icon.", "favicon", "logo")

root = Path(__file__).parent
out = root / "images"
out.mkdir(exist_ok=True)
force = "--force" in sys.argv
midway_only = "--allow-esports" not in sys.argv


def norm(s):
    s = s.lower().replace("&", "and")
    s = re.sub(r"['’`]", "", s)
    return re.sub(r"[^a-z0-9]+", "", s)


def get(url, binary=False):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=25) as r:
        data = r.read()
    return data if binary else data.decode("utf-8", "replace")


class Imgs(HTMLParser):
    """Collect (url, alt) pairs from <img>, <source>, og:image."""
    def __init__(self, base):
        super().__init__()
        self.base, self.found = base, []

    def add(self, u, alt=""):
        u = u.strip().split(" ")[0]
        if u and not u.startswith("data:"):
            self.found.append((urllib.parse.urljoin(self.base, u), alt or ""))

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("img", "source"):
            alt = a.get("alt", "") or a.get("title", "")
            for k in ("src", "data-src", "data-lazy-src"):
                if a.get(k): self.add(a[k], alt)
            for k in ("srcset", "data-srcset"):
                for part in (a.get(k) or "").split(","):
                    if part.strip(): self.add(part.strip(), alt)
        elif tag == "meta" and a.get("property") in ("og:image", "twitter:image"):
            self.add(a.get("content", ""))


def stem(url):
    """'.../Phase-Boots.1a2b3c4d5e.png' -> 'phaseboots'"""
    name = urllib.parse.unquote(urllib.parse.urlparse(url).path.rsplit("/", 1)[-1])
    name = re.sub(r"\.[0-9a-f]{6,}(?=\.)", "", name)
    name = re.sub(r"\.\w+$", "", name)
    name = re.sub(r"_?itemicon.*$", "", name, flags=re.I)
    return norm(name)


def keys_for(url, alt):
    return {k for k in (norm(alt), stem(url)) if k}


def usable(url):
    return urllib.parse.urlparse(url).path.lower().endswith(IMG_EXT) and not any(x in url for x in SKIP)


def crawl_static(found, seen):
    """Pages + the JavaScript files they load (item lists are often built from JS data)."""
    for p in PAGES:
        try:
            html = get(SITE + p)
        except Exception as e:
            print(f"  cannot read {SITE}{p}: {e}")
            continue
        pr = Imgs(SITE + p)
        pr.feed(html)
        blobs = [(html, SITE + p)]
        for js in set(re.findall(r'(?:src|href)=["\']([^"\']+\.m?js[^"\']*)["\']', html)):
            try:
                blobs.append((get(urllib.parse.urljoin(SITE + p, js)), js))
            except Exception:
                pass
        pairs = list(pr.found)
        for text, base in blobs:
            text = text.replace("\\/", "/")
            # any quoted string that looks like an image path or URL
            for m in re.findall(r'["\'`]((?:https?:)?//[^"\'`\s]+?\.(?:png|jpe?g|webp|gif|svg|avif)|/[^"\'`\s]+?\.(?:png|jpe?g|webp|gif|svg|avif))(?:\?[^"\'`\s]*)?["\'`]', text):
                pairs.append((urllib.parse.urljoin(SITE + p, m), ""))
        n = 0
        for url, alt in pairs:
            if usable(url):
                seen.add(url)
                n += 1
                for k in keys_for(url, alt):
                    found.setdefault(k, url)
        print(f"  {p}: {n} image refs ({len(blobs)-1} JS files read)")


def crawl_browser(found, seen):
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print("  --browser needs playwright:  pip install playwright && playwright install chromium")
        return
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(user_agent=UA["User-Agent"], viewport={"width": 1400, "height": 1000})
        for p in PAGES:
            page = ctx.new_page()
            net = []
            page.on("response", lambda r: net.append(r.url) if "image" in (r.headers.get("content-type") or "") else None)
            try:
                page.goto(SITE + p, wait_until="networkidle", timeout=60000)
                for _ in range(6):                      # scroll so lazy images load
                    page.mouse.wheel(0, 1500); page.wait_for_timeout(500)
                dom = page.evaluate("""() => [...document.querySelectorAll('img,[style*=background]')].map(e => ({
                    u: e.currentSrc || e.src || (getComputedStyle(e).backgroundImage.match(/url\\(["']?([^"')]+)/)||[])[1] || '',
                    a: e.alt || e.title || e.getAttribute('aria-label') || (e.closest('[title]')||{}).title || ''}))""")
            except Exception as e:
                print(f"  cannot render {p}: {e}")
                page.close(); continue
            n = 0
            for d in dom:
                if d["u"] and usable(d["u"]):
                    seen.add(d["u"]); n += 1
                    for k in keys_for(d["u"], d["a"]): found.setdefault(k, d["u"])
            for u in net:
                if usable(u):
                    seen.add(u)
                    for k in keys_for(u, ""): found.setdefault(k, u)
            print(f"  {p}: {n} images in page, {len(net)} image requests")
            page.close()
        b.close()


def crawl():
    """Return ({normalized item name: image url}, set of all urls) from midwaymadness.org."""
    found, seen = {}, set()
    if "--urls" in sys.argv:                            # manual list: "Item Name | URL" or just URL
        for line in Path(sys.argv[sys.argv.index("--urls") + 1]).read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if not line or line.startswith("#"): continue
            name, _, url = line.rpartition("|")
            url = url.strip(); seen.add(url)
            for k in keys_for(url, name.strip()): found[k] = url
    crawl_static(found, seen)
    if "--browser" in sys.argv:
        crawl_browser(found, seen)
    (root / "midway_images_found.txt").write_text("\n".join(sorted(seen)), encoding="utf-8")
    return found, seen


def item_names(it):
    if it.get("names"):
        return it["names"]
    # fall back to the file name, e.g. 2025_02_trickster_cloak_itemicon_dota2_gameasset.jpg
    f = re.sub(r"^\d{4}_\d{2}_", "", it["file"])
    return [re.sub(r"_?itemicon.*$|\.\w+$", "", f).replace("_", " ").replace("-", " ")]


items = json.loads((root / "images.json").read_text(encoding="utf-8"))
print("Reading images from", SITE)
found, seen = crawl()
print(f"  {len(seen)} image URLs found (saved to midway_images_found.txt)")
if "--list" in sys.argv:
    print("\n".join(sorted(seen)))
    sys.exit()
if len(seen) <= 2 and "--browser" not in sys.argv:
    print("  Only site logos found: the item icons are loaded by JavaScript. Re-run with --browser.")
print()

ok = skipped = 0
failed, from_esports, from_midway = [], [], 0
for it in items:
    dest = out / it["file"]
    if dest.exists() and dest.stat().st_size > 0 and not force:
        skipped += 1
        continue
    candidates = []
    for n in item_names(it):
        if norm(n) in found:
            candidates.append(("midway", found[norm(n)]))
            break
    if not midway_only:
        candidates.append(("esports", it["url"]))
    done = False
    for src, url in candidates:
        try:
            data = get(url, binary=True)
            if not data:
                raise ValueError("empty file")
            dest.write_bytes(data)
            ok += 1
            done = True
            if src == "midway": from_midway += 1
            else: from_esports.append(it["file"])
            print(f"saved {it['file']}  <- {src}")
            time.sleep(0.1)
            break
        except Exception as e:
            print(f"  {src} failed for {it['file']}: {e}")
    if not done:
        failed.append(it["file"])

print(f"\nDone: {ok} downloaded ({from_midway} from midwaymadness.org, {len(from_esports)} from esports.ru), "
      f"{skipped} already present, {len(failed)} failed.")
if failed:
    print("Failed (page falls back to a letter placeholder). Re-run to retry:")
    for f in failed: print("  ", f)
