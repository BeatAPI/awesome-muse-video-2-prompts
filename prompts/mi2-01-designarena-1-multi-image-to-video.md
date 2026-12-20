# DesignArena #1 Multi-Image-to-Video & Benchmark Report

> **ID**: `mi2-01` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Benchmark Leaderboard` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-16` · **Author**: [@Intelligence_ai](https://x.com/Intelligence_ai/status/2133322075997983214)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-01-designarena-1-multi-image-to-video) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-01-designarena-1-multi-image-to-video) · [Original X Post](https://x.com/Intelligence_ai/status/2133322075997983214)

<a href="https://x.com/Intelligence_ai/status/2133322075997983214"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-01-intelligence_ai-455a0f5d7922.webp" alt="DesignArena #1 Multi-Image-to-Video &amp; Benchmark Report" width="100%" /></a>

## Technical Notes

Cross-model editorial adaptation: original X announcement (2026-12-16) covers Muse Video 2's DesignArena #1 multi-image-to-video leaderboard standing; adapted here as a Muse Image 2 (16:9) benchmark visual card reproducible on BeatAPI at $0.008/image flat (20% off Meta official $0.01/image, 1-10 `images` at $0 surcharge).

## Reproducible Prompt

~~~~text
High-precision 16:9 visual benchmark showcase inspired by 'DesignArena #1 Multi-Image-to-Video & Benchmark Report': photorealistic lighting, crisp text legibility, and accurate multi-object composition.
~~~~

## Source Post Summary

> Cross-model editorial adaptation of DesignArena's launch announcement reporting that Muse Video 2 ranked #1 overall with a 36s average generation speed; adapted here as a Muse Image 2 benchmark visual card.

— [@Intelligence_ai on X](https://x.com/Intelligence_ai/status/2133322075997983214), 2026-12-16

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
  "prompt": "High-precision 16:9 visual benchmark showcase inspired by '"'"'DesignArena #1 Multi-Image-to-Video & Benchmark Report'"'"': photorealistic lighting, crisp text legibility, and accurate multi-object composition.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
