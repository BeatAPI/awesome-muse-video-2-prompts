# Poolside Verbatim-JSON Photorealism Proof

> **ID**: `mi2-57` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Infographic & Text` · **Aspect Ratio**: `9:16` · **Date**: `2026-12-20` · **Author**: [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134532919591137493)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-57-poolside-verbatim-json-photorealism-proof) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-57-poolside-verbatim-json-photorealism-proof) · [Original X Post](https://x.com/SSGREAPER_/status/2134532919591137493)

<a href="https://x.com/SSGREAPER_/status/2134532919591137493"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-57-ssgreaper_-0cbdb1ccaf40.webp" alt="Poolside Verbatim-JSON Photorealism Proof" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-20, category: Infographic & Text). Reproducible on BeatAPI `muse-image-2` (9:16) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 9:16 visual inspired by 'Poolside Verbatim-JSON Photorealism Proof': sun-drenched vertical poolside lifestyle photograph generated from a structured JSON prompt featuring shimmering turquoise water reflections and natural summer sunlight. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> How did this do using Muse Image 2? Poolside verbatim-JSON proof — full prompt in the replies. [PJ-2134261702250156428]

— [SSG REAPER (@SSGREAPER_) on X](https://x.com/SSGREAPER_/status/2134532919591137493), 2026-12-20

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
  "prompt": "High-resolution 9:16 visual inspired by '"'"'Poolside Verbatim-JSON Photorealism Proof'"'"': sun-drenched vertical poolside lifestyle photograph generated from a structured JSON prompt featuring shimmering turquoise water reflections and natural summer sunlight. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
