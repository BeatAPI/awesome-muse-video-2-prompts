# Festive Holiday Scene Adaptation Portrait Study

> **ID**: `mi2-42` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Photorealism` · **Aspect Ratio**: `9:16` · **Date**: `2026-12-18` · **Author**: [@glum_ai](https://x.com/glum_ai/status/2133917521170629022)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-42-festive-holiday-scene-adaptation-portrait-study) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-42-festive-holiday-scene-adaptation-portrait-study) · [Original X Post](https://x.com/glum_ai/status/2133917521170629022)

<a href="https://x.com/glum_ai/status/2133917521170629022"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-42-glum_ai-c66059605a90.webp" alt="Festive Holiday Scene Adaptation Portrait Study" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Photorealism). Reproducible on BeatAPI `muse-image-2` (9:16) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 9:16 visual inspired by 'Festive Holiday Scene Adaptation Portrait Study': cozy vertical winter holiday portrait bathed in warm fairy-light bokeh, soft knit textures, and delicate cinematic color grading. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Summary

> Creator showcase (2026-12-18, Photorealism) demonstrating Muse Image 2 (9:16) — Festive Holiday Scene Adaptation Portrait Study. Original non-English X post summarized in English for the BeatAPI catalog.

— [@glum_ai on X](https://x.com/glum_ai/status/2133917521170629022), 2026-12-18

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
  "prompt": "High-resolution 9:16 visual inspired by '"'"'Festive Holiday Scene Adaptation Portrait Study'"'"': cozy vertical winter holiday portrait bathed in warm fairy-light bokeh, soft knit textures, and delicate cinematic color grading. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
