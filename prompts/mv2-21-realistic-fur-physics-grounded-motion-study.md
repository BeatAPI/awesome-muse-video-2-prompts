# Realistic Fur Physics & Grounded Motion Study

> **ID**: `mv2-21` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Physics & VFX` · **Aspect Ratio**: `1:1` · **Duration**: `10s` · **Date**: `2026-12-17` · **Author**: [@mKLAPPEREN_](https://x.com/mKLAPPEREN_/status/2133483783529615777)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-21) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-21) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-21) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-21) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-21) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/mKLAPPEREN_/status/2133483783529615777)

<a href="https://x.com/mKLAPPEREN_/status/2133483783529615777"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-21-mklapperen_-2cfe71d55ab8.webp" alt="Realistic Fur Physics &amp; Grounded Motion Study" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Physics & VFX). Reproducible on BeatAPI `muse-video-2` at 720p (1:1, 10s) with native synced audio for $0.10 (vs $0.80 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
High-coherence 10s 1:1 720p motion study inspired by 'Realistic Fur Physics & Grounded Motion Study': realistic material weight, fluid/fur dynamics, grounded contact physics, and crisp camera tracking with matched directional foley audio.
~~~~

## Source Post Summary

> Same prompt. Muse Video 2 vs another video model 🎬 🔝 Top: Muse Video 2 ⬇️ Bottom: another video model 🧸 Muse goes for real fur, real weight and a natural step forward ✨ Astra keeps it cute 3D animated 🔋 Making the Muse clip didn't even use 1% of my usage My take: Muse Video 2 is a massive step up. A clip this real for under 1% is wild 🔥

— [@mKLAPPEREN_ on X](https://x.com/mKLAPPEREN_/status/2133483783529615777), 2026-12-17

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
  "prompt": "High-coherence 10s 1:1 720p motion study inspired by '"'"'Realistic Fur Physics & Grounded Motion Study'"'"': realistic material weight, fluid/fur dynamics, grounded contact physics, and crisp camera tracking with matched directional foley audio.",
  "duration": 10,
  "aspect_ratio": "1:1"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
