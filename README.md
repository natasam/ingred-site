# ingred-app.com

The website at https://ingred-app.com/, published with GitHub Pages.

- `dist/` is the live site. Every push to `main` publishes it (Actions › "Publish site"), usually within a minute.
- Quick text fix: edit the file in `dist/` on github.com and commit; that's all.
- Bigger changes: edit `source/`, run `node source/build-e-numbers.mjs` to rebuild the three hand-written guides (E322, E330, E621), then commit both.
- The E-number library (every other additive page in 7 languages, the language hubs, the theme pages and `sitemap.xml`) is built from the app's own data by `scripts/website/build_ingred_app.py` in the Ingred app repo: `python3 scripts/website/build_ingred_app.py ../ingred-site`.
- `dist/llms.txt` is a plain summary of Ingred for AI assistants; keep its facts (price, platforms) current.
- `dist/CNAME` holds the domain; keep it.
