# Stylized Illustration Polish & Color Harmony Test

> **ID**: `mi2-29` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Stylized Art` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@AI_Akari_AI](https://x.com/AI_Akari_AI/status/2133488127935426813)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-29-stylized-illustration-polish-color-harmony-test) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-29-stylized-illustration-polish-color-harmony-test) · [Original X Post](https://x.com/AI_Akari_AI/status/2133488127935426813)

<a href="https://x.com/AI_Akari_AI/status/2133488127935426813"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-29-ai_akari_ai-6c59ca1dd3c6.webp" alt="Stylized Illustration Polish &amp; Color Harmony Test" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Stylized Art). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
High-craft 16:9 stylized illustration inspired by 'Stylized Illustration Polish & Color Harmony Test': cohesive palette, refined brushwork, clean silhouettes, and balanced atmospheric lighting.
~~~~

## Source Post Summary

> Creator showcase (2026-12-17, Stylized Art) demonstrating Muse Image 2 (16:9) — Stylized Illustration Polish & Color Harmony Test. Original non-English X post summarized in English for the BeatAPI catalog.

— [@AI_Akari_AI on X](https://x.com/AI_Akari_AI/status/2133488127935426813), 2026-12-17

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
  "prompt": "High-craft 16:9 stylized illustration inspired by '"'"'Stylized Illustration Polish & Color Harmony Test'"'"': cohesive palette, refined brushwork, clean silhouettes, and balanced atmospheric lighting.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
