# Nostalgic Childhood Memory Retro 4:3 Short Clip

> **ID**: `mv2-103` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `4:3` · **Duration**: `14s` · **Date**: `2026-12-19` · **Author**: [@ozansihay](https://x.com/ozansihay/status/2134292250146615458)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-103) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-103) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-103) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-103) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-103) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/ozansihay/status/2134292250146615458)

<a href="https://x.com/ozansihay/status/2134292250146615458"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-103-ozansihay-f22419da7eaf.webp" alt="Nostalgic Childhood Memory Retro 4:3 Short Clip" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (4:3, 14s) with native synced audio for $0.14 (vs $1.12 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 14s 4:3 720p sequence inspired by 'Nostalgic Childhood Memory Retro 4:3 Short Clip': warm nostalgic 4:3 home-video style clip capturing a relatable childhood memory with soft film grain, cozy household lighting, and authentic period room audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Turkish creator 4:3 nostalgic childhood vignette generated with Muse Video 2 capturing a relatable family memory.

— [@ozansihay on X](https://x.com/ozansihay/status/2134292250146615458), 2026-12-19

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
  "prompt": "Cinematic 14s 4:3 720p sequence inspired by '"'"'Nostalgic Childhood Memory Retro 4:3 Short Clip'"'"': warm nostalgic 4:3 home-video style clip capturing a relatable childhood memory with soft film grain, cozy household lighting, and authentic period room audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 14,
  "aspect_ratio": "4:3"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
