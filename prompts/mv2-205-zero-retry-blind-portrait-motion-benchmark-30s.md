# Zero-Retry Blind Portrait Motion Benchmark (30s)

> **ID**: `mv2-205` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `3:4` · **Duration**: `30s` · **Date**: `2026-12-19` · **Author**: [@itsphotogptai](https://x.com/itsphotogptai/status/2134310290195992922)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-205) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-205) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-205) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-205) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-205) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/itsphotogptai/status/2134310290195992922)

<a href="https://x.com/itsphotogptai/status/2134310290195992922"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-205-itsphotogptai-d32cc13c7f4b.webp" alt="Zero-Retry Blind Portrait Motion Benchmark (30s)" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-19, Cinematic Audio) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 30s = $0.30). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 30s 3:4 720p Muse Video 2 shot inspired by 'Zero-Retry Blind Portrait Motion Benchmark (30s)': 30-second vertical 3:4 unedited single-take portrait motion clip evaluating prompt accuracy, natural gestures, and native audio, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> No-retry head-to-head vertical prompt comparison evaluating Muse Video 2 against another AI video model without cherry-picking.

— [@itsphotogptai on X](https://x.com/itsphotogptai/status/2134310290195992922), 2026-12-19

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
  "prompt": "Cinematic 30s 3:4 720p Muse Video 2 shot inspired by '"'"'Zero-Retry Blind Portrait Motion Benchmark (30s)'"'"': 30-second vertical 3:4 unedited single-take portrait motion clip evaluating prompt accuracy, natural gestures, and native audio, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "3:4"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
