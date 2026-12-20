# Generational Leap: Same-Prompt Layout & Quality Upgrade

> **ID**: `mi2-19` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@eiji_who](https://x.com/eiji_who/status/2133535242778780126)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-19-generational-leap-same-prompt-layout-quality) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-19-generational-leap-same-prompt-layout-quality) · [Original X Post](https://x.com/eiji_who/status/2133535242778780126)

<a href="https://x.com/eiji_who/status/2133535242778780126"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-19-eiji_who-29274de83e0c.webp" alt="Generational Leap: Same-Prompt Layout &amp; Quality Upgrade" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Production-ready 16:9 hero keyframe inspired by 'Generational Leap: Same-Prompt Layout & Quality Upgrade': crisp subject framing, clean depth separation, and consistent lighting designed to pass directly into Muse Video 2 via reference_images.
~~~~

## Source Post Summary

> Creator showcase (2026-12-17, Image -> Video Workflow) demonstrating Muse Image 2 (16:9) — Generational Leap: Same-Prompt Layout & Quality Upgrade. Original non-English X post summarized in English for the BeatAPI catalog.

— [@eiji_who on X](https://x.com/eiji_who/status/2133535242778780126), 2026-12-17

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
  "prompt": "Production-ready 16:9 hero keyframe inspired by '"'"'Generational Leap: Same-Prompt Layout & Quality Upgrade'"'"': crisp subject framing, clean depth separation, and consistent lighting designed to pass directly into Muse Video 2 via reference_images.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
