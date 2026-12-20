# Release Summary: Specs, Benchmarks & API Pricing

> **ID**: `mi2-38` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Infographic & Text` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@qinmeng827](https://x.com/qinmeng827/status/2133416906832891904)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-38-release-summary-specs-benchmarks-api-pricing) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-38-release-summary-specs-benchmarks-api-pricing) · [Original X Post](https://x.com/qinmeng827/status/2133416906832891904)

<a href="https://x.com/qinmeng827/status/2133416906832891904"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-38-qinmeng827-07fd38731b40.webp" alt="Release Summary: Specs, Benchmarks &amp; API Pricing" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Infographic & Text). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Editorial 16:9 high-resolution infographic and typography render inspired by 'Release Summary: Specs, Benchmarks & API Pricing': razor-sharp legible lettering, structured visual hierarchy, accurate data labels, balanced margins, and crisp studio finish.
~~~~

## Source Post Context

> Meta released Muse Video 2 and Muse Image 2 on Dec 16, and the early leaderboard results are strong for video. What Meta says is new: - Muse Video 2 makes clips up to 30 seconds with audio synced to the action. It can build a multi-scene video from one request, extend a clip while carrying on the motion, lighting, and audio, and edit video from plain-language instructions. - Muse Image 2 improves realism and editing, and Meta says it keeps a person's identity across multiple edit turns. The outside checks: - Arena: Muse Video 2 is #1 in Text-to-Video (1,595, 56 points ahead of other leading...

— [Meng AI (@qinmeng827) on X](https://x.com/qinmeng827/status/2133416906832891904), 2026-12-17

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
  "prompt": "Editorial 16:9 high-resolution infographic and typography render inspired by '"'"'Release Summary: Specs, Benchmarks & API Pricing'"'"': razor-sharp legible lettering, structured visual hierarchy, accurate data labels, balanced margins, and crisp studio finish.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
