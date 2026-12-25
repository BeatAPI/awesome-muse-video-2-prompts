# Pacing & Motion-Speed Stability Evaluation (4:3)

> **ID**: `mv2-150` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `4:3` · **Duration**: `10s` · **Date**: `2026-12-20` · **Author**: [@zhang_baoqing](https://x.com/zhang_baoqing/status/2134507190975393980)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-150) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-150) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-150) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-150) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-150) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/zhang_baoqing/status/2134507190975393980)

<a href="https://x.com/zhang_baoqing/status/2134507190975393980"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-150-zhang_baoqing-91df14bc26a4.webp" alt="Pacing &amp; Motion-Speed Stability Evaluation (4:3)" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-20, Cinematic Audio) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 10s = $0.10). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 10s 4:3 720p Muse Video 2 shot inspired by 'Pacing & Motion-Speed Stability Evaluation (4:3)': classic 4:3 reference-driven motion clip testing natural subject pacing, steady camera speed, and cohesive background lighting, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Creator evaluation testing Muse Video 2 motion pacing from an external reference keyframe, noting occasional mid-clip speed surges to watch for.

— [@zhang_baoqing on X](https://x.com/zhang_baoqing/status/2134507190975393980), 2026-12-20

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
  "prompt": "Cinematic 10s 4:3 720p Muse Video 2 shot inspired by '"'"'Pacing & Motion-Speed Stability Evaluation (4:3)'"'"': classic 4:3 reference-driven motion clip testing natural subject pacing, steady camera speed, and cohesive background lighting, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 10,
  "aspect_ratio": "4:3"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
