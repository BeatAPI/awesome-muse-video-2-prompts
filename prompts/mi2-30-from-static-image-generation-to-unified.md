# From Static Image Generation to Unified Video Stories

> **ID**: `mi2-30` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Character Consistency` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@zabracloud](https://x.com/zabracloud/status/2133472737696026747)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-30-from-static-image-generation-to-unified) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-30-from-static-image-generation-to-unified) · [Original X Post](https://x.com/zabracloud/status/2133472737696026747)

<a href="https://x.com/zabracloud/status/2133472737696026747"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-30-zabracloud-392bc05797a0.webp" alt="From Static Image Generation to Unified Video Stories" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Character Consistency). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Multi-reference 16:9 character portrait inspired by 'From Static Image Generation to Unified Video Stories': strictly preserve facial structure, hairstyle, and wardrobe from the input images while rendering expressive natural lighting and crisp detail.
~~~~

## Source Post Context

> AI could make pictures.Then learned to make videos. Now it can keep the same character, add sound, and build scenes around your idea. 🎬 Meta's new Muse Image 2 & Video 2 are pushing AI creation further. the hardest part might soon be coming up with a good idea. 😂 #MetaAI #AI

— [Godly AI-Zabracloud (@zabracloud) on X](https://x.com/zabracloud/status/2133472737696026747), 2026-12-17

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
  "prompt": "Multi-reference 16:9 character portrait inspired by '"'"'From Static Image Generation to Unified Video Stories'"'"': strictly preserve facial structure, hairstyle, and wardrobe from the input images while rendering expressive natural lighting and crisp detail.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
