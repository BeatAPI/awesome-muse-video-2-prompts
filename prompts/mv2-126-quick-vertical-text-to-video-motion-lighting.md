# Quick Vertical Text-to-Video Motion & Lighting Test (10s)

> **ID**: `mv2-126` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `9:16` · **Duration**: `10s` · **Date**: `2026-12-17` · **Author**: [@Salmaaboukarr](https://x.com/Salmaaboukarr/status/2133661659725959263)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-126) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-126) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-126) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-126) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-126) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/Salmaaboukarr/status/2133661659725959263)

<a href="https://x.com/Salmaaboukarr/status/2133661659725959263"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-126-salmaaboukarr-815f5c2a68cd.webp" alt="Quick Vertical Text-to-Video Motion &amp; Lighting Test (10s)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 10s) with native synced audio for $0.10 (vs $0.80 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 10s 9:16 720p sequence inspired by 'Quick Vertical Text-to-Video Motion & Lighting Test (10s)': 10-second vertical pure text-to-video scene featuring fluid motion, warm cinematic color grading, and matched environmental sound. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> quick tests w/meta muse video 2 T2V 🔥

— [@Salmaaboukarr on X](https://x.com/Salmaaboukarr/status/2133661659725959263), 2026-12-17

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
  "prompt": "Cinematic 10s 9:16 720p sequence inspired by '"'"'Quick Vertical Text-to-Video Motion & Lighting Test (10s)'"'"': 10-second vertical pure text-to-video scene featuring fluid motion, warm cinematic color grading, and matched environmental sound. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 10,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
