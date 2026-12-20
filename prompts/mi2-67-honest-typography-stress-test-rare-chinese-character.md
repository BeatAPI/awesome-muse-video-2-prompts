# Honest Typography Stress Test: Rare Chinese Character Rendering

> **ID**: `mi2-67` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Infographic & Text` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@Ralfhe0408](https://x.com/Ralfhe0408/status/2133541498633453743)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-67-honest-typography-stress-test-rare-chinese-character) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-67-honest-typography-stress-test-rare-chinese-character) · [Original X Post](https://x.com/Ralfhe0408/status/2133541498633453743)

<a href="https://x.com/Ralfhe0408/status/2133541498633453743"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-67-ralfhe0408-1b3d137b63ee.webp" alt="Honest Typography Stress Test: Rare Chinese Character Rendering" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Infographic & Text). Reproducible on BeatAPI `muse-image-2` (16:9) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 16:9 visual inspired by 'Honest Typography Stress Test: Rare Chinese Character Rendering': widescreen editorial poster test featuring bold East Asian calligraphy typography against a clean minimalist backdrop to evaluate complex glyph accuracy. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Summary

> Creator showcase (2026-12-17, Infographic & Text) demonstrating Muse Image 2 (16:9) — Honest Typography Stress Test: Rare Chinese Character Rendering. Original non-English X post summarized in English for the BeatAPI catalog.

— [@Ralfhe0408 on X](https://x.com/Ralfhe0408/status/2133541498633453743), 2026-12-17

## Reproduce via BeatAPI (cURL)

> Optional multi-reference editing: add `"images": ["https://..."]` (1–10 public HTTPS URLs, ≤40 MB each, `$0` surcharge). Note the field name is `images`, not `reference_images`.

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/images/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
  "model": "muse-image-2",
  "prompt": "High-resolution 16:9 visual inspired by '"'"'Honest Typography Stress Test: Rare Chinese Character Rendering'"'"': widescreen editorial poster test featuring bold East Asian calligraphy typography against a clean minimalist backdrop to evaluate complex glyph accuracy. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
