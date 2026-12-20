# Rainforest Verbatim-JSON Structured Prompt Visual Proof

> **ID**: `mi2-54` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Infographic & Text` · **Aspect Ratio**: `3:4` · **Date**: `2026-12-20` · **Author**: [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134535703241638097)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-54-rainforest-verbatim-json-structured-prompt-visual-proof) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-54-rainforest-verbatim-json-structured-prompt-visual-proof) · [Original X Post](https://x.com/SSGREAPER_/status/2134535703241638097)

<a href="https://x.com/SSGREAPER_/status/2134535703241638097"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-54-ssgreaper_-e49b1046a90c.webp" alt="Rainforest Verbatim-JSON Structured Prompt Visual Proof" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-20, category: Infographic & Text). Reproducible on BeatAPI `muse-image-2` (3:4) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 3:4 visual inspired by 'Rainforest Verbatim-JSON Structured Prompt Visual Proof': lush 3:4 tropical rainforest scene rendered from a verbatim JSON specification with volumetric sunbeams, misty canopy layers, and rich botanical detail. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> How did this do using Muse Image 2? Rainforest verbatim-JSON proof — full prompt in the replies. [KJ-2133909434849980476]

— [SSG REAPER (@SSGREAPER_) on X](https://x.com/SSGREAPER_/status/2134535703241638097), 2026-12-20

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
  "prompt": "High-resolution 3:4 visual inspired by '"'"'Rainforest Verbatim-JSON Structured Prompt Visual Proof'"'"': lush 3:4 tropical rainforest scene rendered from a verbatim JSON specification with volumetric sunbeams, misty canopy layers, and rich botanical detail. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "3:4"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
