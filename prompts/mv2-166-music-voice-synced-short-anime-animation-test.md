# Music & Voice-Synced Short Anime Animation Test

> **ID**: `mv2-166` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Anime & Stylized` · **Aspect Ratio**: `16:9` · **Duration**: `4s` · **Date**: `2026-12-19` · **Author**: [@circleback](https://x.com/circleback/status/2134436029407101113)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-166) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-166) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-166) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-166) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-166) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/circleback/status/2134436029407101113)

<a href="https://x.com/circleback/status/2134436029407101113"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-166-circleback-edb8f1d1c8b8.webp" alt="Music &amp; Voice-Synced Short Anime Animation Test" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-19, Anime & Stylized) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 4s = $0.04). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 4s 16:9 720p Muse Video 2 shot inspired by 'Music & Voice-Synced Short Anime Animation Test': widescreen stylized anime clip combining smooth character lip-sync, expressive cel shading, and cohesive original background music, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Japanese creator anime test noting that Muse Video 2's built-in music and voice synthesis make it a standout option for animated clips.

— [@circleback on X](https://x.com/circleback/status/2134436029407101113), 2026-12-19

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
  "prompt": "Cinematic 4s 16:9 720p Muse Video 2 shot inspired by '"'"'Music & Voice-Synced Short Anime Animation Test'"'"': widescreen stylized anime clip combining smooth character lip-sync, expressive cel shading, and cohesive original background music, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 4,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
