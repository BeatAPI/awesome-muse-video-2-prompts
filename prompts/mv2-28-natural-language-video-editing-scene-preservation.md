# Natural-Language Video Editing & Scene Preservation

> **ID**: `mv2-28` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `16:9` · **Duration**: `22s` · **Date**: `2026-12-17` · **Author**: [@techhalla](https://x.com/techhalla/status/2133522947214041441)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-28) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-28) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-28) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-28) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-28) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/techhalla/status/2133522947214041441)

<a href="https://x.com/techhalla/status/2133522947214041441"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-28-techhalla-19990bde8e87.webp" alt="Natural-Language Video Editing &amp; Scene Preservation" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 22s) with native synced audio for $0.22 (vs $1.76 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Commercial 22s 16:9 720p product showcase inspired by 'Natural-Language Video Editing & Scene Preservation': crisp studio and lifestyle lighting preserving packaging details and talent continuity across smooth camera sweeps, paired with punchy synchronized SFX and voice ambience.
~~~~

## Source Post Summary

> Muse Video 2 is insane at video editing here are the prompts I've used 👇 · Original video: [STYLE + CAMERA + ATMOSPHERE] Real live-action skate footage in a public park on a clear late afternoon. One continuous take, smooth and level, with the camera moving beside the skater at her speed and staying close: her body fills almost the full height of the frame from helmet to board. Natural skin and cotton texture, soft real sunlight, clean image, real speed from start to finish. [CAST + PROPS — LOCKED] One skateboarder in her 20s: yellow helmet, long dark braid, plain white cotton T-shirt with...

— [@techhalla on X](https://x.com/techhalla/status/2133522947214041441), 2026-12-17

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
  "prompt": "Commercial 22s 16:9 720p product showcase inspired by '"'"'Natural-Language Video Editing & Scene Preservation'"'"': crisp studio and lifestyle lighting preserving packaging details and talent continuity across smooth camera sweeps, paired with punchy synchronized SFX and voice ambience.",
  "duration": 22,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
