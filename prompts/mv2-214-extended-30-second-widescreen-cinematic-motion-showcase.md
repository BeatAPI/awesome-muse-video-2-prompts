# Extended 30-Second Widescreen Cinematic Motion Showcase

> **ID**: `mv2-214` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-19` · **Author**: [@kyrraviper3](https://x.com/kyrraviper3/status/2134291906960220607)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-214) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-214) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-214) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-214) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-214) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/kyrraviper3/status/2134291906960220607)

<a href="https://x.com/kyrraviper3/status/2134291906960220607"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-214-kyrraviper3-2cd96e16bdb4.webp" alt="Extended 30-Second Widescreen Cinematic Motion Showcase" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-19, Cinematic Audio) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 30s = $0.30). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p Muse Video 2 shot inspired by 'Extended 30-Second Widescreen Cinematic Motion Showcase': 30-second widescreen cinematic establishing and tracking sequence with natural lighting contrast, smooth motion, and spatial ambient sound, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> 30-second widescreen Muse Video 2 test clip showcasing extended motion continuity and native audio synthesis.

— [@kyrraviper3 on X](https://x.com/kyrraviper3/status/2134291906960220607), 2026-12-19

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
  "prompt": "Cinematic 30s 16:9 720p Muse Video 2 shot inspired by '"'"'Extended 30-Second Widescreen Cinematic Motion Showcase'"'"': 30-second widescreen cinematic establishing and tracking sequence with natural lighting contrast, smooth motion, and spatial ambient sound, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
