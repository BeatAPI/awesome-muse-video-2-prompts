# High Value-to-Quality Photorealistic Portrait Showcase

> **ID**: `mi2-73` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Photorealism` · **Aspect Ratio**: `3:4` · **Date**: `2026-12-17` · **Author**: [@largoRomance](https://x.com/largoRomance/status/2133422425862021512)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-73-high-value-to-quality-photorealistic-portrait-showcase) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-73-high-value-to-quality-photorealistic-portrait-showcase) · [Original X Post](https://x.com/largoRomance/status/2133422425862021512)

<a href="https://x.com/largoRomance/status/2133422425862021512"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-73-largoromance-8de028cc4309.webp" alt="High Value-to-Quality Photorealistic Portrait Showcase" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Photorealism). Reproducible on BeatAPI `muse-image-2` (3:4) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 3:4 visual inspired by 'High Value-to-Quality Photorealistic Portrait Showcase': 3:4 photorealistic editorial portrait featuring soft natural window light, realistic fabric weave, and clean shallow depth of field. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Summary

> Creator showcase (2026-12-17, Photorealism) demonstrating Muse Image 2 (3:4) — High Value-to-Quality Photorealistic Portrait Showcase. Original non-English X post summarized in English for the BeatAPI catalog.

— [@largoRomance on X](https://x.com/largoRomance/status/2133422425862021512), 2026-12-17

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
  "prompt": "High-resolution 3:4 visual inspired by '"'"'High Value-to-Quality Photorealistic Portrait Showcase'"'"': 3:4 photorealistic editorial portrait featuring soft natural window light, realistic fabric weave, and clean shallow depth of field. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "3:4"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
