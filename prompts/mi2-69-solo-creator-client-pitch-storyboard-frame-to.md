# Solo Creator Client Pitch: Storyboard Frame to Synced Video

> **ID**: `mi2-69` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `3:4` · **Date**: `2026-12-19` · **Author**: [@nusagain](https://x.com/nusagain/status/2134109210409402432)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-69-solo-creator-client-pitch-storyboard-frame-to) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-69-solo-creator-client-pitch-storyboard-frame-to) · [Original X Post](https://x.com/nusagain/status/2134109210409402432)

<a href="https://x.com/nusagain/status/2134109210409402432"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-69-nusagain-06ee5378ed4e.webp" alt="Solo Creator Client Pitch: Storyboard Frame to Synced Video" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (3:4) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 3:4 visual inspired by 'Solo Creator Client Pitch: Storyboard Frame to Synced Video': polished 3:4 commercial hero storyboard keyframe with clean studio product lighting ready to animate across multiple matching scenes. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> The message every solo creator dreams of sending a client: Client: Can you storyboard the concept, shoot the hero scene, add sound design, and cut a matching Scene 2 by tomorrow? You: Already done. Generated the frame in Muse Image 2, brought it to life with motion and audio in Muse Video 2, and extended the sequence scene by scene.

— [NUS (@nusagain) on X](https://x.com/nusagain/status/2134109210409402432), 2026-12-19

## Reproduce via BeatAPI (cURL)

> Optional multi-reference editing: add `"images": ["https://..."]` (1–10 public HTTPS URLs, ≤40 MB each, `$0` surcharge). Note the field name is `images`, not `reference_images`.

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/images/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
  "model": "muse-image-2",
  "prompt": "High-resolution 3:4 visual inspired by '"'"'Solo Creator Client Pitch: Storyboard Frame to Synced Video'"'"': polished 3:4 commercial hero storyboard keyframe with clean studio product lighting ready to animate across multiple matching scenes. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "3:4"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
