# Honest Stress Test: 3D Blockout vs Text-to-Video Boundaries

> **ID**: `mv2-128` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Physics & VFX` · **Aspect Ratio**: `16:9` · **Duration**: `20s` · **Date**: `2026-12-17` · **Author**: [@DerekAustin33](https://x.com/DerekAustin33/status/2133634514358255670)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-128) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-128) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-128) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-128) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-128) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/DerekAustin33/status/2133634514358255670)

<a href="https://x.com/DerekAustin33/status/2133634514358255670"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-128-derekaustin33-e7d31392854f.webp" alt="Honest Stress Test: 3D Blockout vs Text-to-Video Boundaries" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Physics & VFX). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 20s) with native synced audio for $0.20 (vs $1.60 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 20s 16:9 720p sequence inspired by 'Honest Stress Test: 3D Blockout vs Text-to-Video Boundaries': 20-second widescreen technical stress test evaluating spatial geometry fidelity and motion coherence on structured architectural camera moves. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Muse Video 2 is HORRIBLE at Blender blockouts. Really impressed by a lot of text to video results on here but extremely disappointed at its Blender performance

— [@DerekAustin33 on X](https://x.com/DerekAustin33/status/2133634514358255670), 2026-12-17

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
  "prompt": "Cinematic 20s 16:9 720p sequence inspired by '"'"'Honest Stress Test: 3D Blockout vs Text-to-Video Boundaries'"'"': 20-second widescreen technical stress test evaluating spatial geometry fidelity and motion coherence on structured architectural camera moves. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 20,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
