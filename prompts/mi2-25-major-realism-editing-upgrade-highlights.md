# Major Realism & Editing Upgrade Highlights

> **ID**: `mi2-25` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@thestherfaith](https://x.com/thestherfaith/status/2133451027730890825)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-25-major-realism-editing-upgrade-highlights) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-25-major-realism-editing-upgrade-highlights) · [Original X Post](https://x.com/thestherfaith/status/2133451027730890825)

<a href="https://x.com/thestherfaith/status/2133451027730890825"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-25-thestherfaith-0bb793f85103.webp" alt="Major Realism &amp; Editing Upgrade Highlights" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Production-ready 16:9 hero keyframe inspired by 'Major Realism & Editing Upgrade Highlights': crisp subject framing, clean depth separation, and consistent lighting designed to pass directly into Muse Video 2 via reference_images.
~~~~

## Source Post Context

> Omooo! Meta is bringing some serious upgrades🔥 Muse Video 2 and Muse Image 2 are getting major advancements, including the ability to generate longer videos and improved video and image capabilities. I'm honestly excited to see what these updates bring

— [The Estherfaith (@thestherfaith) on X](https://x.com/thestherfaith/status/2133451027730890825), 2026-12-17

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
  "prompt": "Production-ready 16:9 hero keyframe inspired by '"'"'Major Realism & Editing Upgrade Highlights'"'"': crisp subject framing, clean depth separation, and consistent lighting designed to pass directly into Muse Video 2 via reference_images.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
