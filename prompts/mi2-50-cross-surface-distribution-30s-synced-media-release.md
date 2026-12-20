# Cross-Surface Distribution & 30s Synced Media Release Summary

> **ID**: `mi2-50` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@MarcoCerux](https://x.com/MarcoCerux/status/2133688699460211017)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-50-cross-surface-distribution-30s-synced-media-release) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-50-cross-surface-distribution-30s-synced-media-release) · [Original X Post](https://x.com/MarcoCerux/status/2133688699460211017)

<a href="https://x.com/MarcoCerux/status/2133688699460211017"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-50-marcocerux-6a095c68ee73.webp" alt="Cross-Surface Distribution &amp; 30s Synced Media Release Summary" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (16:9) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 16:9 visual inspired by 'Cross-Surface Distribution & 30s Synced Media Release Summary': crisp widescreen editorial showcase frame highlighting character reference consistency and natural cinematic lighting for multi-scene video extensions. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> Meta's new video model makes clips up to 30 seconds long, with audio synced to what's happening on screen. Muse Video 2 and Muse Image 2 launched Wednesday, per Meta and The Verge. One prompt can become a multi-scene video, clips can be extended while keeping motion, lighting and audio, and reference images help hold characters steady. The bigger story is distribution: Instagram and Edits get effects built on it, the image model lands in WhatsApp, and developers get both through Meta's API. In AI video, does clip length or distribution win?

— [Marco Cerux (@MarcoCerux) on X](https://x.com/MarcoCerux/status/2133688699460211017), 2026-12-17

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
  "prompt": "High-resolution 16:9 visual inspired by '"'"'Cross-Surface Distribution & 30s Synced Media Release Summary'"'"': crisp widescreen editorial showcase frame highlighting character reference consistency and natural cinematic lighting for multi-scene video extensions. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
