# Sub-Cent Image Trial Economics & 720p Delivery Assessment

> **ID**: `mi2-91` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `4:3` · **Date**: `2026-12-18` · **Author**: [@chenYijl](https://x.com/chenYijl/status/2133825229302735319)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-91-sub-cent-image-trial-economics-720p-delivery) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-91-sub-cent-image-trial-economics-720p-delivery) · [Original X Post](https://x.com/chenYijl/status/2133825229302735319)

<a href="https://x.com/chenYijl/status/2133825229302735319"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-91-chenyijl-64c5a4277ff5.webp" alt="Sub-Cent Image Trial Economics &amp; 720p Delivery Assessment" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (4:3) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 4:3 visual inspired by 'Sub-Cent Image Trial Economics & 720p Delivery Assessment': 4:3 editorial review frame illustrating rapid low-cost visual iteration paired with downstream upscaling for final commercial delivery. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Summary

> Creator showcase (2026-12-18, Image -> Video Workflow) demonstrating Muse Image 2 (4:3) — Sub-Cent Image Trial Economics & 720p Delivery Assessment. Original non-English X post summarized in English for the BeatAPI catalog.

— [@chenYijl on X](https://x.com/chenYijl/status/2133825229302735319), 2026-12-18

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
  "prompt": "High-resolution 4:3 visual inspired by '"'"'Sub-Cent Image Trial Economics & 720p Delivery Assessment'"'"': 4:3 editorial review frame illustrating rapid low-cost visual iteration paired with downstream upscaling for final commercial delivery. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "4:3"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
