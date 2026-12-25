# 21:9 Widescreen Action Pacing & Ground-Fight Breakdown

> **ID**: `mv2-163` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Multi-Shot` · **Aspect Ratio**: `21:9` · **Duration**: `26s` · **Date**: `2026-12-20` · **Author**: [@wistudiopro](https://x.com/wistudiopro/status/2134440865594753126)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-163) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-163) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-163) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-163) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-163) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/wistudiopro/status/2134440865594753126)

<a href="https://x.com/wistudiopro/status/2134440865594753126"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-163-wistudiopro-57d70aea9968.webp" alt="21:9 Widescreen Action Pacing &amp; Ground-Fight Breakdown" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-20, Multi-Shot) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 26s = $0.26). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 26s 21:9 720p Muse Video 2 shot inspired by '21:9 Widescreen Action Pacing & Ground-Fight Breakdown': anamorphic 21:9 widescreen martial-arts sequence emphasizing grounded footwork, crisp per-shot framing, and punchy impact foley, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Anamorphic 21:9 sequence pacing analysis inspecting shot-by-shot visual polish and multi-beat timing inside Muse Video 2.

— [@wistudiopro on X](https://x.com/wistudiopro/status/2134440865594753126), 2026-12-20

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
  "prompt": "Cinematic 26s 21:9 720p Muse Video 2 shot inspired by '"'"'21:9 Widescreen Action Pacing & Ground-Fight Breakdown'"'"': anamorphic 21:9 widescreen martial-arts sequence emphasizing grounded footwork, crisp per-shot framing, and punchy impact foley, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 26,
  "aspect_ratio": "21:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
