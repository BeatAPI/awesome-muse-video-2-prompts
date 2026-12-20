# Ad Creative Unit Economics & Performance Media Breakdown

> **ID**: `mi2-44` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Benchmark Leaderboard` · **Aspect Ratio**: `3:4` · **Date**: `2026-12-18` · **Author**: [@ArefBuilder](https://x.com/ArefBuilder/status/2133926255775093151)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-44-ad-creative-unit-economics-performance-media-breakdown) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-44-ad-creative-unit-economics-performance-media-breakdown) · [Original X Post](https://x.com/ArefBuilder/status/2133926255775093151)

<a href="https://x.com/ArefBuilder/status/2133926255775093151"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-44-arefbuilder-a6b4bdd299f0.webp" alt="Ad Creative Unit Economics &amp; Performance Media Breakdown" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Benchmark Leaderboard). Reproducible on BeatAPI `muse-image-2` (3:4) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 3:4 visual inspired by 'Ad Creative Unit Economics & Performance Media Breakdown': clean vertical marketing infographic comparing per-asset creative production costs for performance ad teams. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Summary

> Performance-ad unit economics breakdown highlighting Meta's $0.08/sec official video rate ($0.01/sec on BeatAPI) and $0.01/image official image rate ($0.008/img on BeatAPI) alongside top independent video benchmarks.

— [@ArefBuilder on X](https://x.com/ArefBuilder/status/2133926255775093151), 2026-12-18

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
  "prompt": "High-resolution 3:4 visual inspired by '"'"'Ad Creative Unit Economics & Performance Media Breakdown'"'"': clean vertical marketing infographic comparing per-asset creative production costs for performance ad teams. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "3:4"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
