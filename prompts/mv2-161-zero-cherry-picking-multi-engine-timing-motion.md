# Zero Cherry-Picking Multi-Engine Timing & Motion Benchmark

> **ID**: `mv2-161` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Multi-Shot` · **Aspect Ratio**: `9:16` · **Duration**: `26s` · **Date**: `2026-12-20` · **Author**: [@wistudiopro](https://x.com/wistudiopro/status/2134444280009863459)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-161) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-161) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-161) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-161) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-161) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/wistudiopro/status/2134444280009863459)

<a href="https://x.com/wistudiopro/status/2134444280009863459"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-161-wistudiopro-b2a566df0aca.webp" alt="Zero Cherry-Picking Multi-Engine Timing &amp; Motion Benchmark" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-20, Multi-Shot) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 26s = $0.26). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 26s 9:16 720p Muse Video 2 shot inspired by 'Zero Cherry-Picking Multi-Engine Timing & Motion Benchmark': vertical 9:16 controlled benchmark prompt testing multi-beat timing accuracy, fluid subject kinematics, and native sound synchronization, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Controlled vertical side-by-side test comparing Muse Video 2 against two other AI video engines on identical prompt timing and motion coherence.

— [@wistudiopro on X](https://x.com/wistudiopro/status/2134444280009863459), 2026-12-20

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
  "prompt": "Cinematic 26s 9:16 720p Muse Video 2 shot inspired by '"'"'Zero Cherry-Picking Multi-Engine Timing & Motion Benchmark'"'"': vertical 9:16 controlled benchmark prompt testing multi-beat timing accuracy, fluid subject kinematics, and native sound synchronization, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 26,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
