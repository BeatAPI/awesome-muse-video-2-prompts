# Desert Sci-Fi Dune Cinematic Showcase

> **ID**: `mv2-03` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Official Launch` · **Aspect Ratio**: `16:9` · **Duration**: `20s` · **Date**: `2026-12-17` · **Author**: [@alexandr_wang](https://x.com/alexandr_wang/status/2133401467201687582)

[Back to Gallery](../README.md) · [Muse Video 2 video examples and prompts](https://beatapi.io/muse-video-2-prompts) · [Muse Video 2 API](https://beatapi.io/muse-video-2-api) · [API pricing](https://beatapi.io/pricing) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2) · [Get API Key](https://beatapi.io/dashboard) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/alexandr_wang/status/2133401467201687582)

<a href="https://x.com/alexandr_wang/status/2133401467201687582"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-03-alexandr_wang-de3a668f05fd.webp" alt="Desert Sci-Fi Dune Cinematic Showcase" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Official Launch). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 20s) with native synced audio for $0.20 (vs $1.60 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 20s 16:9 720p showcase inspired by 'Desert Sci-Fi Dune Cinematic Showcase': sweeping establishing shot transitioning into intimate character action with cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> he who controls the spice controls the timeline (muse video 2 is the spice)

Source: [@alexandr_wang on X](https://x.com/alexandr_wang/status/2133401467201687582), 2026-12-17

## Reproduce with the Muse Video 2 API (cURL)

> Optional multi-reference conditioning: add `"reference_images": ["https://..."]` (1–10 public HTTPS URLs, ≤40 MB each, `$0` surcharge). Output is `720p` with native synchronized spatial audio.

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/videos/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
  "model": "muse-video-2",
  "prompt": "Cinematic 20s 16:9 720p showcase inspired by '"'"'Desert Sci-Fi Dune Cinematic Showcase'"'"': sweeping establishing shot transitioning into intimate character action with cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 20,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
