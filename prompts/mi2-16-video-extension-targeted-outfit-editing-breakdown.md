# Video Extension & Targeted Outfit Editing Breakdown

> **ID**: `mi2-16` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Infographic & Text` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@CrisSL0617](https://x.com/CrisSL0617/status/2133554484886265994)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-16-video-extension-targeted-outfit-editing-breakdown) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-16-video-extension-targeted-outfit-editing-breakdown) · [Original X Post](https://x.com/CrisSL0617/status/2133554484886265994)

<a href="https://x.com/CrisSL0617/status/2133554484886265994"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-16-crissl0617-f4d716273e20.webp" alt="Video Extension &amp; Targeted Outfit Editing Breakdown" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Infographic & Text). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Editorial 16:9 high-resolution infographic and typography render inspired by 'Video Extension & Targeted Outfit Editing Breakdown': razor-sharp legible lettering, structured visual hierarchy, accurate data labels, balanced margins, and crisp studio finish.
~~~~

## Source Post Summary

> Creator showcase (2026-12-17, Infographic & Text) demonstrating Muse Image 2 (16:9) — Video Extension & Targeted Outfit Editing Breakdown. Original non-English X post summarized in English for the BeatAPI catalog.

— [@CrisSL0617 on X](https://x.com/CrisSL0617/status/2133554484886265994), 2026-12-17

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
  "prompt": "Editorial 16:9 high-resolution infographic and typography render inspired by '"'"'Video Extension & Targeted Outfit Editing Breakdown'"'"': razor-sharp legible lettering, structured visual hierarchy, accurate data labels, balanced margins, and crisp studio finish.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
