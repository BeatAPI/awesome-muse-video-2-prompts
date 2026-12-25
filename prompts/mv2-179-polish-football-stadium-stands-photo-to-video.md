# Polish Football Stadium Stands Photo-to-Video Test (10s)

> **ID**: `mv2-179` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `10s` · **Date**: `2026-12-17` · **Author**: [@swiat_ai](https://x.com/swiat_ai/status/2133633820075372658)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-179) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-179) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-179) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-179) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-179) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/swiat_ai/status/2133633820075372658)

<a href="https://x.com/swiat_ai/status/2133633820075372658"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-179-swiat_ai-ef88498dc024.webp" alt="Polish Football Stadium Stands Photo-to-Video Test (10s)" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-17, Cinematic Audio) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 10s = $0.10). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 10s 16:9 720p Muse Video 2 shot inspired by 'Polish Football Stadium Stands Photo-to-Video Test (10s)': 10-second widescreen live-action clip animating a spectator portrait in packed football stadium stands with realistic crowd motion and stadium chants, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Polish creator first test animating a stadium spectator reference photo into a 10-second match-day clip with natural crowd atmosphere.

— [@swiat_ai on X](https://x.com/swiat_ai/status/2133633820075372658), 2026-12-17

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
  "prompt": "Cinematic 10s 16:9 720p Muse Video 2 shot inspired by '"'"'Polish Football Stadium Stands Photo-to-Video Test (10s)'"'"': 10-second widescreen live-action clip animating a spectator portrait in packed football stadium stands with realistic crowd motion and stadium chants, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 10,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
