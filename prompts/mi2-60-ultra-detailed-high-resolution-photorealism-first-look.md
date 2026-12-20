# Ultra-Detailed High-Resolution Photorealism First Look

> **ID**: `mi2-60` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Photorealism` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-19` · **Author**: [@ianmiles](https://x.com/ianmiles/status/2134085425291522211)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-60-ultra-detailed-high-resolution-photorealism-first-look) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-60-ultra-detailed-high-resolution-photorealism-first-look) · [Original X Post](https://x.com/ianmiles/status/2134085425291522211)

<a href="https://x.com/ianmiles/status/2134085425291522211"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-60-ianmiles-6966ebcd4662.webp" alt="Ultra-Detailed High-Resolution Photorealism First Look" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Photorealism). Reproducible on BeatAPI `muse-image-2` (16:9) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 16:9 visual inspired by 'Ultra-Detailed High-Resolution Photorealism First Look': widescreen ultra-detailed photorealistic scene showcasing fine material textures, dramatic natural daylight, and cinematic depth of field. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> This is insane. The level of detail in Muse Image 2 is out of this world.

— [Ian Miles Cheong (@ianmiles) on X](https://x.com/ianmiles/status/2134085425291522211), 2026-12-19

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
  "prompt": "High-resolution 16:9 visual inspired by '"'"'Ultra-Detailed High-Resolution Photorealism First Look'"'"': widescreen ultra-detailed photorealistic scene showcasing fine material textures, dramatic natural daylight, and cinematic depth of field. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
