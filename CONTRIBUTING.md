# Contributing to `awesome-muse-video-2-prompts`

We welcome verified **Meta Muse Video 2** and **Meta Muse Image 2** prompt cases with original X (`x.com`) creator attribution.

## How to Submit a Case
1. Follow [data/CASE-SCHEMA.md](./data/CASE-SCHEMA.md) and append your entry to `data/cases.json`.
2. Ensure `source.url` points directly to the creator's original `https://x.com/...` post.
3. Regenerate the gallery and verify CI cleanliness:
   ```bash
   node scripts/build.mjs
   node scripts/build.mjs --check
   ```
4. Never edit generated `README.md`, `README.zh-CN.md`, or `prompts/*.md` manually; always edit `data/cases.json` or `scripts/introduction.*.md` and run `node scripts/build.mjs`.
