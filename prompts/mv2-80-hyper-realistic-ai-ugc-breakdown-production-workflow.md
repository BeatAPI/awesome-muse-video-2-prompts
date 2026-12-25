# Hyper-Realistic AI UGC Breakdown & Production Workflow

> **ID**: `mv2-80` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `1:1` · **Duration**: `30s` · **Date**: `2026-12-18` · **Author**: [@OriSilver](https://x.com/OriSilver/status/2133746525041758393)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-80) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-80) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-80) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-80) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-80) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/OriSilver/status/2133746525041758393)

<a href="https://x.com/OriSilver/status/2133746525041758393"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-80-orisilver-b23b5e639b9c.webp" alt="Hyper-Realistic AI UGC Breakdown &amp; Production Workflow" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (1:1, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 1:1 720p sequence inspired by 'Hyper-Realistic AI UGC Breakdown & Production Workflow': square-frame creator review clip shot in natural daylight with realistic handheld micro-shake, authentic speech cadence, and subtle room acoustics. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Creator breakdown demonstrating how to prompt hyper-realistic AI UGC commercials with Muse Video 2, noting a step-change jump in realism over prior video models.

— [@OriSilver on X](https://x.com/OriSilver/status/2133746525041758393), 2026-12-18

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
  "prompt": "Cinematic 30s 1:1 720p sequence inspired by '"'"'Hyper-Realistic AI UGC Breakdown & Production Workflow'"'"': square-frame creator review clip shot in natural daylight with realistic handheld micro-shake, authentic speech cadence, and subtle room acoustics. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "1:1"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
