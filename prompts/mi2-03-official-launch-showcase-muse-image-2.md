# Official Launch Showcase: Muse Image 2 & Video 2

> **ID**: `mi2-03` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Official Launch` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-16` · **Author**: [@hjshah9](https://x.com/hjshah9/status/2133344301606441077)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-03-official-launch-showcase-muse-image-2) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-03-official-launch-showcase-muse-image-2) · [Original X Post](https://x.com/hjshah9/status/2133344301606441077)

<a href="https://x.com/hjshah9/status/2133344301606441077"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-03-hjshah9-cd22de06ed6c.webp" alt="Official Launch Showcase: Muse Image 2 &amp; Video 2" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Official Launch). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Hero 16:9 visual showcase inspired by 'Official Launch Showcase: Muse Image 2 & Video 2': photorealistic commercial lighting, crisp detail fidelity, and clean composition ready for multi-turn editing or video animation.
~~~~

## Source Post Context

> Its finally out -- Meet Muse Image 2 and Muse Video 2. Try them on Muse or Muse API right now. We had a lot of fun building it, hoping you find the same joy! Here are some of my favorites

— [hjshah (@hjshah9) on X](https://x.com/hjshah9/status/2133344301606441077), 2026-12-16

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
  "prompt": "Hero 16:9 visual showcase inspired by '"'"'Official Launch Showcase: Muse Image 2 & Video 2'"'"': photorealistic commercial lighting, crisp detail fidelity, and clean composition ready for multi-turn editing or video animation.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
