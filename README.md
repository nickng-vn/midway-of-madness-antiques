# Midway of Madness: Antique Recipes

1. Download the images (needs internet), from midwaymadness.org only:
   `pip install playwright && playwright install chromium`  (one time)
   `python3 download_images.py --browser`
   midwaymadness.org builds its item lists with JavaScript, so `--browser` (a headless browser reading the live pages) is the reliable mode. Without it the script only reads the page HTML and JS files.
   It writes `midway_images_found.txt` (every image URL it saw). Items it can't find are listed at the end; send that file if some are missing.
   Other options: `--urls my.txt` (lines like `Phase Boots | https://...`), `--force`, `--list`, `--allow-esports` (fallback to esports.ru).
2. Open `index.html` in a browser.

- `index.html`: recipes. Hover a big antique card (desktop) to see its stats and abilities in a side panel; click a card to expand it. Press "+ Plan" on any antique or sub-recipe.
- `planner.html`: graphical build tree (antique on top, lines down to its components). Click an item to expand its components, click a component with its own recipe to expand that too; "Expand all" / "Collapse all" per item. Tick the corner box for parts you own. Hover an antique for its stats and abilities. Choose your hero at the top ("I'm playing") to list only the antiques that hero can build; the choice is remembered. To go the other way, every antique card (recipes page and planner) lists the heroes who can build it; clicking a hero name in the planner switches the hero filter to that hero. Also quantities, build options and an aggregated shopping list.

The plan is stored in the browser (localStorage) and shared by both pages. Chrome and Edge share it between local files.
If your plan doesn't carry over (Firefox treats each local file separately), run `python3 -m http.server` in this folder
and open http://localhost:8000 instead.
If an image is missing locally, the page falls back to the online copy, then to a letter placeholder.

## Patch 7.42b update (10 Dec 2026)
- New antiques: Apex, Arcanist's Armor, Vermillion Robe, Vindicator's Axe (and the recipes of their parts).
- Vambrace is now a sub-recipe that builds into Apex and Treads of Ermacor, and every hero can build it.
- New heroes: Dawnbreaker and Bex & Bogg. Their 13-antique pools come from their hero pages on midwaymadness.org (see `NEWPOOL` in `data.js`). Pools of the other 29 heroes were not republished, so they are unchanged; pool sizes shown for old antiques now include the two new heroes.
- Glimmer Cape now uses the current game recipe (Shadow Amulet + Shawl + 800g recipe) and the Desolator part is named Orb of Blight.
- Grove Bow and Imp Claw are no longer listed in the mode.
- New icons: run `py download_images.py --browser` again; it only downloads files you do not have yet.
