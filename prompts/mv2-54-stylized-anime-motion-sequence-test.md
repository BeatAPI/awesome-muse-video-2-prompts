# Stylized Anime Motion Sequence Test

> **ID**: `mv2-54` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Anime & Stylized` · **Aspect Ratio**: `9:16` · **Duration**: `30s` · **Date**: `2026-12-17` · **Author**: [@JakerJoe1](https://x.com/JakerJoe1/status/2133442402027205011)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-54) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-54) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-54) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-54) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-54) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/JakerJoe1/status/2133442402027205011)

<a href="https://x.com/JakerJoe1/status/2133442402027205011"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-54-jakerjoe1-20498224bd80.webp" alt="Stylized Anime Motion Sequence Test" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Anime & Stylized). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Hand-drawn stylized anime 30s 9:16 720p action sequence inspired by 'Stylized Anime Motion Sequence Test': crisp cel shading, expressive linework, fluid one-take choreography, and synchronized kinetic sound effects.
~~~~

## Source Post Summary

> Cost: $0. Tested Meta's new Muse Video 2 on Attack on Titan Ch.113 (Levi vs Beast Titan in the Giant Forest). 1 clean 2D keyframe + 1 long prompt → 30s one-shot anime with native audio, synced with original manga panels below. Free AI video is getting ridiculous. #MuseVideo2 #AIVideo #AttackOnTitan #AIAnime

— [@JakerJoe1 on X](https://x.com/JakerJoe1/status/2133442402027205011), 2026-12-17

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
  "prompt": "Hand-drawn stylized anime 30s 9:16 720p action sequence inspired by '"'"'Stylized Anime Motion Sequence Test'"'"': crisp cel shading, expressive linework, fluid one-take choreography, and synchronized kinetic sound effects.",
  "duration": 30,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
