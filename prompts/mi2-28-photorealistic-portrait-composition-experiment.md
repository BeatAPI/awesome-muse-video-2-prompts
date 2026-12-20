# Photorealistic Portrait Composition Experiment

> **ID**: `mi2-28` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Photorealism` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@burakbuilds](https://x.com/burakbuilds/status/2133392150469689717)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-28-photorealistic-portrait-composition-experiment) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-28-photorealistic-portrait-composition-experiment) · [Original X Post](https://x.com/burakbuilds/status/2133392150469689717)

<a href="https://x.com/burakbuilds/status/2133392150469689717"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-28-burakbuilds-578c6611558f.webp" alt="Photorealistic Portrait Composition Experiment" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Photorealism). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Photorealistic 16:9 editorial photograph inspired by 'Photorealistic Portrait Composition Experiment': natural skin texture, authentic lens depth of field, physically plausible light falloff, and true-to-life material reflections.
~~~~

## Source Post Context

> i used zuck’s own image model to give him another co-founder to screw over some of my Muse Image 2 experiments 🎬

— [Burak Builds (@burakbuilds) on X](https://x.com/burakbuilds/status/2133392150469689717), 2026-12-17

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
  "prompt": "Photorealistic 16:9 editorial photograph inspired by '"'"'Photorealistic Portrait Composition Experiment'"'"': natural skin texture, authentic lens depth of field, physically plausible light falloff, and true-to-life material reflections.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
