# Expressive 20-Second Widescreen Motion Experiment

> **ID**: `mv2-194` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `20s` · **Date**: `2026-12-20` · **Author**: [@kai_ryo_mint](https://x.com/kai_ryo_mint/status/2134567905438384454)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-194) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-194) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-194) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-194) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-194) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/kai_ryo_mint/status/2134567905438384454)

<a href="https://x.com/kai_ryo_mint/status/2134567905438384454"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-194-kai_ryo_mint-3647218caca2.webp" alt="Expressive 20-Second Widescreen Motion Experiment" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-20, Cinematic Audio) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 20s = $0.20). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 20s 16:9 720p Muse Video 2 shot inspired by 'Expressive 20-Second Widescreen Motion Experiment': 20-second widescreen creative sequence demonstrating lively character motion, balanced lighting, and synchronized audio atmosphere, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Japanese creator hands-on test praising how expressive and fun 20-second video generation feels in Muse Video 2.

— [@kai_ryo_mint on X](https://x.com/kai_ryo_mint/status/2134567905438384454), 2026-12-20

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
  "prompt": "Cinematic 20s 16:9 720p Muse Video 2 shot inspired by '"'"'Expressive 20-Second Widescreen Motion Experiment'"'"': 20-second widescreen creative sequence demonstrating lively character motion, balanced lighting, and synchronized audio atmosphere, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 20,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
