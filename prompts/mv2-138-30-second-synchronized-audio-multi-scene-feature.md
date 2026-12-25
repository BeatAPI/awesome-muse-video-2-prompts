# 30-Second Synchronized Audio & Multi-Scene Feature Review

> **ID**: `mv2-138` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `10s` · **Date**: `2026-12-17` · **Author**: [@MaoXuuwux](https://x.com/MaoXuuwux/status/2133434518006628627)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-138) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-138) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-138) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-138) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-138) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/MaoXuuwux/status/2133434518006628627)

<a href="https://x.com/MaoXuuwux/status/2133434518006628627"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-138-maoxuuwux-7833efcd9aac.webp" alt="30-Second Synchronized Audio &amp; Multi-Scene Feature Review" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 10s) with native synced audio for $0.10 (vs $0.80 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 10s 16:9 720p sequence inspired by '30-Second Synchronized Audio & Multi-Scene Feature Review': 10-second widescreen demonstration of synchronized speech, foley timing, and continuous camera lighting across scene beats. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Creator showcase (2026-12-17, Cinematic Audio) demonstrating Muse Video 2 (16:9, 10s) — 30-Second Synchronized Audio & Multi-Scene Feature Review. Original non-English X post summarized in English for the BeatAPI catalog.

— [@MaoXuuwux on X](https://x.com/MaoXuuwux/status/2133434518006628627), 2026-12-17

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
  "prompt": "Cinematic 10s 16:9 720p sequence inspired by '"'"'30-Second Synchronized Audio & Multi-Scene Feature Review'"'"': 10-second widescreen demonstration of synchronized speech, foley timing, and continuous camera lighting across scene beats. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 10,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
