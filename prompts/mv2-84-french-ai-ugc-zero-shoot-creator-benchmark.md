# French AI UGC Zero-Shoot Creator Benchmark (74-Clip Test)

> **ID**: `mv2-84` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `9:16` · **Duration**: `30s` · **Date**: `2026-12-19` · **Author**: [@Mattioo81](https://x.com/Mattioo81/status/2134345126852059329)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-84) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-84) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-84) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-84) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-84) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/Mattioo81/status/2134345126852059329)

<a href="https://x.com/Mattioo81/status/2134345126852059329"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-84-mattioo81-5f973c9aa1dd.webp" alt="French AI UGC Zero-Shoot Creator Benchmark (74-Clip Test)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 9:16 720p sequence inspired by 'French AI UGC Zero-Shoot Creator Benchmark (74-Clip Test)': vertical European lifestyle UGC clip filmed like a casual smartphone story with synchronized spoken voice, natural gestures, and clean indoor daylight. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> French creator benchmark summarizing 74 Muse Video 2 UGC tests filmed with zero actors, zero physical shoots, and native synchronized speech.

— [@Mattioo81 on X](https://x.com/Mattioo81/status/2134345126852059329), 2026-12-19

## Reproduce via BeatAPI (cURL)

> Optional multi-reference conditioning: add `"reference_images": ["https://..."]` (1–10 public HTTPS URLs, ≤40 MB each, `$0` surcharge). Output is `720p` with native synchronized spatial audio.

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/videos/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
  "model": "muse-video-2",
  "prompt": "Cinematic 30s 9:16 720p sequence inspired by '"'"'French AI UGC Zero-Shoot Creator Benchmark (74-Clip Test)'"'"': vertical European lifestyle UGC clip filmed like a casual smartphone story with synchronized spoken voice, natural gestures, and clean indoor daylight. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
