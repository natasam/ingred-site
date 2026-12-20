# ingred-app.com

The website at https://ingred-app.com/, published with GitHub Pages.

- `dist/` is the live site. Every push to `main` publishes it (Actions › "Publish site"), usually within a minute.
- Quick text fix: edit the file in `dist/` on github.com and commit; that's all.
- Bigger changes: edit `source/`, run `node source/build-e-numbers.mjs` to rebuild the three hand-written guides (E322, E330, E621), then commit both.
- The E-number library (every other additive page in 7 languages, the language hubs, the theme pages and `sitemap.xml`) is built from the app's own data by `scripts/website/build_ingred_app.py` in the Ingred app repo: `python3 scripts/website/build_ingred_app.py ../ingred-site`.
- `dist/llms.txt` is a plain summary of Ingred for AI assistants; keep its facts (price, platforms) current.
- `dist/CNAME` holds the domain; keep it.

## Guides

Long-form guides (English `/guides/`, German `/de/ratgeber/`) are written in `source/guides-content.mjs` and built with `node source/build-guides.mjs`. Run it after the Ingred app repo's `build_ingred_app.py`, because that rewrites `sitemap.xml` and the theme pages; the guide script adds its pages to the sitemap and links `/e-numbers-to-avoid/` to its guide. Check facts against the linked sources and update `reviewed` when content changes.

## IndexNow

`dist/94790df4f1427d9621c9fcfc3d30273f.txt` is the IndexNow key (Bing and other search engines). After adding pages, submit the sitemap URLs: POST to https://api.indexnow.org/indexnow with host, key and urlList. Keep the key file.
