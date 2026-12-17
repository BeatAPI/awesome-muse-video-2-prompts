# Generate, Extend & Edit With Synchronized Audio

> **ID**: `mv2-04` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Official Launch` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-16` · **Author**: [@alexandr_wang](https://x.com/alexandr_wang/status/2133321672648524212)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-04-generate-extend-edit-with-synchronized-audio) · [API Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-04-generate-extend-edit-with-synchronized-audio) · [Original X Post](https://x.com/alexandr_wang/status/2133321672648524212)

<a href="https://x.com/alexandr_wang/status/2133321672648524212"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-04-alexandr_wang-a7e82e449f3b.webp" alt="Generate, Extend &amp; Edit With Synchronized Audio" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Official Launch). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p showcase inspired by 'Generate, Extend & Edit With Synchronized Audio': sweeping establishing shot transitioning into intimate character action with cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Context

> 🚨 MODEL LAUNCH 🚨 1/ muse video 2 & muse image 2 are here! the model now generates, extends & edits, with audio made alongside the picture. taking video generation from single clips to whole stories. check out this video that @henrydaubrez made:

— [Alexandr Wang (@alexandr_wang) on X](https://x.com/alexandr_wang/status/2133321672648524212), 2026-12-16

## Reproduce via BeatAPI (cURL)

> Optional multi-reference conditioning: add `"reference_images": ["https://..."]` (1–10 public HTTPS URLs, ≤40 MB each, `$0` surcharge). Video output is 720p with native synced audio.

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/videos/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
  "model": "muse-video-2",
  "prompt": "Cinematic 30s 16:9 720p showcase inspired by '"'"'Generate, Extend & Edit With Synchronized Audio'"'"': sweeping establishing shot transitioning into intimate character action with cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
