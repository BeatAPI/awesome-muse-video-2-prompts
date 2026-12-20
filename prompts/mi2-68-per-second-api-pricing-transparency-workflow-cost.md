# Per-Second API Pricing Transparency & Workflow Cost Guide

> **ID**: `mi2-68` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@AI_Wushuang](https://x.com/AI_Wushuang/status/2133570467529122075)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-68-per-second-api-pricing-transparency-workflow-cost) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-68-per-second-api-pricing-transparency-workflow-cost) · [Original X Post](https://x.com/AI_Wushuang/status/2133570467529122075)

<a href="https://x.com/AI_Wushuang/status/2133570467529122075"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-68-ai_wushuang-c38d84622bb0.webp" alt="Per-Second API Pricing Transparency &amp; Workflow Cost Guide" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (16:9) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 16:9 visual inspired by 'Per-Second API Pricing Transparency & Workflow Cost Guide': crisp widescreen financial breakdown diagram illustrating per-second video and per-image API unit economics for developer workflows. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Summary

> Creator showcase (2026-12-17, Image -> Video Workflow) demonstrating Muse Image 2 (16:9) — Per-Second API Pricing Transparency & Workflow Cost Guide. Original non-English X post summarized in English for the BeatAPI catalog.

— [@AI_Wushuang on X](https://x.com/AI_Wushuang/status/2133570467529122075), 2026-12-17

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
  "prompt": "High-resolution 16:9 visual inspired by '"'"'Per-Second API Pricing Transparency & Workflow Cost Guide'"'"': crisp widescreen financial breakdown diagram illustrating per-second video and per-image API unit economics for developer workflows. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
