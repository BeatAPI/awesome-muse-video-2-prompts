# Vertical Motion Fidelity & Audio Realism First Test

> **ID**: `mv2-94` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `9:16` · **Duration**: `15s` · **Date**: `2026-12-17` · **Author**: [@otoide_a](https://x.com/otoide_a/status/2133506287694487738)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-94) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-94) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-94) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-94) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-94) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/otoide_a/status/2133506287694487738)

<a href="https://x.com/otoide_a/status/2133506287694487738"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-94-otoide_a-918f2492e8e3.webp" alt="Vertical Motion Fidelity &amp; Audio Realism First Test" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 15s) with native synced audio for $0.15 (vs $1.20 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 15s 9:16 720p sequence inspired by 'Vertical Motion Fidelity & Audio Realism First Test': vertical 15-second high-realism motion sequence with fluid subject dynamics, natural daylight exposure, and synchronized foley. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Hands-on vertical video test expressing strong surprise at Muse Video 2's motion fidelity and realism compared with other recent AI video models.

— [@otoide_a on X](https://x.com/otoide_a/status/2133506287694487738), 2026-12-17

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
  "prompt": "Cinematic 15s 9:16 720p sequence inspired by '"'"'Vertical Motion Fidelity & Audio Realism First Test'"'"': vertical 15-second high-realism motion sequence with fluid subject dynamics, natural daylight exposure, and synchronized foley. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 15,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
