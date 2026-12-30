# High Prompt Adherence & Dramatic Action Test

> **ID**: `mv2-62` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-17` · **Author**: [@kodavid](https://x.com/kodavid/status/2133545027481551204)

[Back to Gallery](../README.md) · [Muse Video 2 video examples and prompts](https://beatapi.io/muse-video-2-prompts) · [Muse Video 2 API](https://beatapi.io/muse-video-2-api) · [API pricing](https://beatapi.io/pricing) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2) · [Get API Key](https://beatapi.io/dashboard) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/kodavid/status/2133545027481551204)

<a href="https://x.com/kodavid/status/2133545027481551204"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-62-kodavid-db581b0bb689.webp" alt="High Prompt Adherence &amp; Dramatic Action Test" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p sequence inspired by 'High Prompt Adherence & Dramatic Action Test': natural handheld camera movement, lifelike lighting and texture, paired with rich synchronized spatial sound effects and ambient atmosphere.
~~~~

## Source Post Summary

> i see your spice, and raise you spice muse video 2 vs other video models (early access)... muse video 2 has the best prompt adherence compared to any other model AND it made a better movie than Doomsday

Source: [@kodavid on X](https://x.com/kodavid/status/2133545027481551204), 2026-12-17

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
  "prompt": "Cinematic 30s 16:9 720p sequence inspired by '"'"'High Prompt Adherence & Dramatic Action Test'"'"': natural handheld camera movement, lifelike lighting and texture, paired with rich synchronized spatial sound effects and ambient atmosphere.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
