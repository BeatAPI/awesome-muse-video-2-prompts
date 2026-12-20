# Encyclopedia of Light: 75 Curated Muse Image 2 Lighting Prompts

> **ID**: `mi2-39` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Stylized Art` · **Aspect Ratio**: `3:4` · **Date**: `2026-12-18` · **Author**: [@uniyume](https://x.com/uniyume/status/2133767198573244791)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-39-encyclopedia-of-light-75-curated-muse-image) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-39-encyclopedia-of-light-75-curated-muse-image) · [Original X Post](https://x.com/uniyume/status/2133767198573244791)

<a href="https://x.com/uniyume/status/2133767198573244791"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-39-uniyume-e09a8dc619f2.webp" alt="Encyclopedia of Light: 75 Curated Muse Image 2 Lighting Prompts" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Stylized Art). Reproducible on BeatAPI `muse-image-2` (3:4) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 3:4 visual inspired by 'Encyclopedia of Light: 75 Curated Muse Image 2 Lighting Prompts': editorial photographic study of warm afternoon dappled window sunlight, soft seasonal sunset glow, iridescent water reflections, and cozy night lanterns rendered with delicate color harmony. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Summary

> Creator showcase (2026-12-18, Stylized Art) demonstrating Muse Image 2 (3:4) — Encyclopedia of Light: 75 Curated Muse Image 2 Lighting Prompts. Original non-English X post summarized in English for the BeatAPI catalog.

— [@uniyume on X](https://x.com/uniyume/status/2133767198573244791), 2026-12-18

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
  "prompt": "High-resolution 3:4 visual inspired by '"'"'Encyclopedia of Light: 75 Curated Muse Image 2 Lighting Prompts'"'"': editorial photographic study of warm afternoon dappled window sunlight, soft seasonal sunset glow, iridescent water reflections, and cozy night lanterns rendered with delicate color harmony. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "3:4"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
