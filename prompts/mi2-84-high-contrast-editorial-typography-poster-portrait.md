# High-Contrast Editorial Typography Poster Portrait

> **ID**: `mi2-84` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Photo Edit` · **Aspect Ratio**: `9:16` · **Date**: `2026-12-20` · **Author**: [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134522403627970562)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-84-high-contrast-editorial-typography-poster-portrait) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-84-high-contrast-editorial-typography-poster-portrait) · [Original X Post](https://x.com/SSGREAPER_/status/2134522403627970562)

<a href="https://x.com/SSGREAPER_/status/2134522403627970562"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-84-ssgreaper_-bb98a4a0eaca.webp" alt="High-Contrast Editorial Typography Poster Portrait" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-20, category: Photo Edit). Reproducible on BeatAPI `muse-image-2` (9:16) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 9:16 visual inspired by 'High-Contrast Editorial Typography Poster Portrait': vertical high-contrast monochrome-and-accent editorial portrait combining dramatic rim lighting with bold clean magazine poster typography. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> How did this do using Muse Image 2? Editorial portrait of me — YOUR SILENCE IS KILLING YOU. We Have Your SIX.

— [SSG REAPER (@SSGREAPER_) on X](https://x.com/SSGREAPER_/status/2134522403627970562), 2026-12-20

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
  "prompt": "High-resolution 9:16 visual inspired by '"'"'High-Contrast Editorial Typography Poster Portrait'"'"': vertical high-contrast monochrome-and-accent editorial portrait combining dramatic rim lighting with bold clean magazine poster typography. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
