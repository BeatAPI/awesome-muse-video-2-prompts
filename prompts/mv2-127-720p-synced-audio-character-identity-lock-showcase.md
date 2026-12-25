# 720p Synced-Audio Character Identity Lock Showcase (16s)

> **ID**: `mv2-127` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Character Consistency` · **Aspect Ratio**: `16:9` · **Duration**: `16s` · **Date**: `2026-12-17` · **Author**: [@HoneyBiu](https://x.com/HoneyBiu/status/2133385971836105157)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-127) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-127) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-127) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-127) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-127) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/HoneyBiu/status/2133385971836105157)

<a href="https://x.com/HoneyBiu/status/2133385971836105157"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-127-honeybiu-44e9ac3e9792.webp" alt="720p Synced-Audio Character Identity Lock Showcase (16s)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Character Consistency). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 16s) with native synced audio for $0.16 (vs $1.28 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 16s 16:9 720p sequence inspired by '720p Synced-Audio Character Identity Lock Showcase (16s)': 16-second widescreen sequence locking a single protagonist's facial features and wardrobe across multiple camera movements with synchronized audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Creator showcase (2026-12-17, Character Consistency) demonstrating Muse Video 2 (16:9, 16s) — 720p Synced-Audio Character Identity Lock Showcase (16s). Original non-English X post summarized in English for the BeatAPI catalog.

— [@HoneyBiu on X](https://x.com/HoneyBiu/status/2133385971836105157), 2026-12-17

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
  "prompt": "Cinematic 16s 16:9 720p sequence inspired by '"'"'720p Synced-Audio Character Identity Lock Showcase (16s)'"'"': 16-second widescreen sequence locking a single protagonist'"'"'s facial features and wardrobe across multiple camera movements with synchronized audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 16,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
