# Continuous Shot Extension & 10-Reference Image Editing Overview

> **ID**: `mi2-71` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `3:4` · **Date**: `2026-12-17` · **Author**: [@langbenai](https://x.com/langbenai/status/2133595970030207226)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-71-continuous-shot-extension-10-reference-image-editing) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-71-continuous-shot-extension-10-reference-image-editing) · [Original X Post](https://x.com/langbenai/status/2133595970030207226)

<a href="https://x.com/langbenai/status/2133595970030207226"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-71-langbenai-6681d5dcb103.webp" alt="Continuous Shot Extension &amp; 10-Reference Image Editing Overview" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (3:4) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 3:4 visual inspired by 'Continuous Shot Extension & 10-Reference Image Editing Overview': 3:4 visual workflow diagram showing multi-reference character sheets feeding into continuous scene extension with matched lighting. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Summary

> Creator showcase (2026-12-17, Image -> Video Workflow) demonstrating Muse Image 2 (3:4) — Continuous Shot Extension & 10-Reference Image Editing Overview. Original non-English X post summarized in English for the BeatAPI catalog.

— [@langbenai on X](https://x.com/langbenai/status/2133595970030207226), 2026-12-17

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
  "prompt": "High-resolution 3:4 visual inspired by '"'"'Continuous Shot Extension & 10-Reference Image Editing Overview'"'"': 3:4 visual workflow diagram showing multi-reference character sheets feeding into continuous scene extension with matched lighting. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "3:4"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
