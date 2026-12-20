# API Cost Breakdown for Video & Image Production

> **ID**: `mi2-26` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Photo Edit` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@lis1091fu](https://x.com/lis1091fu/status/2133527376583709067)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-26-api-cost-breakdown-for-video-image) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-26-api-cost-breakdown-for-video-image) · [Original X Post](https://x.com/lis1091fu/status/2133527376583709067)

<a href="https://x.com/lis1091fu/status/2133527376583709067"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-26-lis1091fu-2eaff800ec6f.webp" alt="API Cost Breakdown for Video &amp; Image Production" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Photo Edit). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Precision 16:9 photo edit inspired by 'API Cost Breakdown for Video & Image Production': apply the requested targeted visual change while strictly preserving the subject's identity, lighting continuity, background geometry, and fine textures from the input images.
~~~~

## Source Post Context

> 🚨 Meta's Muse Video 2 costs 8 cents a second. Editing doubles the bill 😱 Muse Video 2 and Muse Image 2 landed Dec 16. Video runs 4 to 30 seconds at 720p with native audio. Image 2 is $0.01 an image 👀 I ran the bill from Meta's own API price list: 💸 Generate a 10s clip: $0.80 💸 Generate a 30s clip: $2.40 💸 Edit a 30s clip: $4.80, because input video is billed at $0.08/s too 💸 100 images: $1.00 The honest boundary: these are API prices. Meta has not announced consumer plan gating, so what it costs inside the app is still unknown 😤 Generate cheap, edit expensive. Would you still cut with it? 🤔...

— [lei'zi (@lis1091fu) on X](https://x.com/lis1091fu/status/2133527376583709067), 2026-12-17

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
  "prompt": "Precision 16:9 photo edit inspired by '"'"'API Cost Breakdown for Video & Image Production'"'"': apply the requested targeted visual change while strictly preserving the subject'"'"'s identity, lighting continuity, background geometry, and fine textures from the input images.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
