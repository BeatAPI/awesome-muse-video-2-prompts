# Physics Coherence & Native SFX Launch Showcase

> **ID**: `mv2-68` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Physics & VFX` · **Aspect Ratio**: `4:3` · **Duration**: `30s` · **Date**: `2026-12-17` · **Author**: [@ilexax](https://x.com/ilexax/status/2133537176004796548)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-68) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-68) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-68) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-68) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-68) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/ilexax/status/2133537176004796548)

<a href="https://x.com/ilexax/status/2133537176004796548"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-68-ilexax-9008020baa57.webp" alt="Physics Coherence &amp; Native SFX Launch Showcase" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Physics & VFX). Reproducible on BeatAPI `muse-video-2` at 720p (4:3, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
High-coherence 30s 4:3 720p motion study inspired by 'Physics Coherence & Native SFX Launch Showcase': realistic material weight, fluid/fur dynamics, grounded contact physics, and crisp camera tracking with matched directional foley audio.
~~~~

## Source Post Summary

> Meta just launched Muse Video 2 (+ Muse Image 2). From single clips to whole stories: - Up to 30s per clip from one prompt, with synced sound - Extend any clip from its last frame, no visible cut - Edit look, camera, motion or sound - API: $0.08/sec video, $0.01/image

— [@ilexax on X](https://x.com/ilexax/status/2133537176004796548), 2026-12-17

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
  "prompt": "High-coherence 30s 4:3 720p motion study inspired by '"'"'Physics Coherence & Native SFX Launch Showcase'"'"': realistic material weight, fluid/fur dynamics, grounded contact physics, and crisp camera tracking with matched directional foley audio.",
  "duration": 30,
  "aspect_ratio": "4:3"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
