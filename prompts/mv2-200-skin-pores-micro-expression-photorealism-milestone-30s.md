# Skin Pores & Micro-Expression Photorealism Milestone (30s)

> **ID**: `mv2-200` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Character Consistency` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-20` · **Author**: [@ziyouzhixu](https://x.com/ziyouzhixu/status/2134499891334558118)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-200) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-200) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-200) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-200) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-200) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/ziyouzhixu/status/2134499891334558118)

<a href="https://x.com/ziyouzhixu/status/2134499891334558118"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-200-ziyouzhixu-fb7f3fe71329.webp" alt="Skin Pores &amp; Micro-Expression Photorealism Milestone (30s)" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-20, Character Consistency) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 30s = $0.30). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p Muse Video 2 shot inspired by 'Skin Pores & Micro-Expression Photorealism Milestone (30s)': 30-second widescreen tight portrait close-up displaying authentic skin pores, delicate blinking, realistic eye reflections, and subtle breathing audio, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Creator photorealism benchmark demonstrating how Muse Video 2 renders believable skin texture and human micro-expressions in a 30-second clip.

— [@ziyouzhixu on X](https://x.com/ziyouzhixu/status/2134499891334558118), 2026-12-20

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
  "prompt": "Cinematic 30s 16:9 720p Muse Video 2 shot inspired by '"'"'Skin Pores & Micro-Expression Photorealism Milestone (30s)'"'"': 30-second widescreen tight portrait close-up displaying authentic skin pores, delicate blinking, realistic eye reflections, and subtle breathing audio, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
