# Continuity-First Production Pipeline: Image Keyframes to 30s Video

> **ID**: `mi2-46` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-19` · **Author**: [@vipxpf](https://x.com/vipxpf/status/2134250409451815149)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-46-continuity-first-production-pipeline-image-keyframes-to) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-46-continuity-first-production-pipeline-image-keyframes-to) · [Original X Post](https://x.com/vipxpf/status/2134250409451815149)

<a href="https://x.com/vipxpf/status/2134250409451815149"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-46-vipxpf-0341bd80d85a.webp" alt="Continuity-First Production Pipeline: Image Keyframes to 30s Video" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (16:9) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 16:9 visual inspired by 'Continuity-First Production Pipeline: Image Keyframes to 30s Video': clean widescreen storyboard frame establishing a consistent protagonist, lighting setup, and wardrobe ready for downstream 30-second video animation. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> The real bottleneck in AI video was never generating a pretty 5-second clip. It was keeping the same character, lighting, and sound alive past cut #2. On Dec 16, Meta rolled out Muse Video 2 and Muse Image 2 across Muse, Meta AI, Instagram, Edits, WhatsApp, Messenger, Ads Creative Studio, and the Meta Model API / Muse Code. Looking strictly at what Meta actually announced, four native capabilities stand out: - Individual clips up to 30 seconds long with synchronized audio (dialogue, motion, and sound effects) - Clip extension that carries forward motion, lighting, and audio from existing fo...

— [MaNia (@vipxpf) on X](https://x.com/vipxpf/status/2134250409451815149), 2026-12-19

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
  "prompt": "High-resolution 16:9 visual inspired by '"'"'Continuity-First Production Pipeline: Image Keyframes to 30s Video'"'"': clean widescreen storyboard frame establishing a consistent protagonist, lighting setup, and wardrobe ready for downstream 30-second video animation. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
