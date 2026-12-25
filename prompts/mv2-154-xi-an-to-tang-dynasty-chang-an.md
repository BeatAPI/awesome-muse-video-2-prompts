# Xi'an to Tang Dynasty Chang'an Time-Travel Transition (15s)

> **ID**: `mv2-154` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `9:16` · **Duration**: `15s` · **Date**: `2026-12-20` · **Author**: [@Xiemaimai610](https://x.com/Xiemaimai610/status/2134482485874737365)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-154) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-154) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-154) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-154) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-154) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/Xiemaimai610/status/2134482485874737365)

<a href="https://x.com/Xiemaimai610/status/2134482485874737365"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-154-xiemaimai610-ae7dbc7c5efd.webp" alt="Xi'an to Tang Dynasty Chang'an Time-Travel Transition (15s)" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-20, Cinematic Audio) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 15s = $0.15). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 15s 9:16 720p Muse Video 2 shot inspired by 'Xi'an to Tang Dynasty Chang'an Time-Travel Transition (15s)': 15-second vertical 9:16 continuous POV walk through an ancient city gate transitioning from modern bicycles into a bustling Tang Dynasty caravan market and a warm tea stall, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> 15-second vertical historical time-travel shot walking through Xi'an's city gate directly into a lively Tang Dynasty Chang'an market with synchronized crowd audio.

— [@Xiemaimai610 on X](https://x.com/Xiemaimai610/status/2134482485874737365), 2026-12-20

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
  "prompt": "Cinematic 15s 9:16 720p Muse Video 2 shot inspired by '"'"'Xi'"'"'an to Tang Dynasty Chang'"'"'an Time-Travel Transition (15s)'"'"': 15-second vertical 9:16 continuous POV walk through an ancient city gate transitioning from modern bicycles into a bustling Tang Dynasty caravan market and a warm tea stall, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 15,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
