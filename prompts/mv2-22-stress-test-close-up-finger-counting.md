# Stress Test: Close-Up Finger Counting & Hand Physics

> **ID**: `mv2-22` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Physics & VFX` · **Aspect Ratio**: `9:16` · **Duration**: `15s` · **Date**: `2026-12-17` · **Author**: [@omidaziz](https://x.com/omidaziz/status/2133355297343504835)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-22) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-22) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-22) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-22) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-22) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/omidaziz/status/2133355297343504835)

<a href="https://x.com/omidaziz/status/2133355297343504835"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-22-omidaziz-a1ef974c0e41.webp" alt="Stress Test: Close-Up Finger Counting &amp; Hand Physics" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Physics & VFX). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 15s) with native synced audio for $0.15 (vs $1.20 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
High-coherence 15s 9:16 720p motion study inspired by 'Stress Test: Close-Up Finger Counting & Hand Physics': realistic material weight, fluid/fur dynamics, grounded contact physics, and crisp camera tracking with matched directional foley audio.
~~~~

## Source Post Summary

> Muse Video 2 fails the finger counting test.

— [@omidaziz on X](https://x.com/omidaziz/status/2133355297343504835), 2026-12-17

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
  "prompt": "High-coherence 15s 9:16 720p motion study inspired by '"'"'Stress Test: Close-Up Finger Counting & Hand Physics'"'"': realistic material weight, fluid/fur dynamics, grounded contact physics, and crisp camera tracking with matched directional foley audio.",
  "duration": 15,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
