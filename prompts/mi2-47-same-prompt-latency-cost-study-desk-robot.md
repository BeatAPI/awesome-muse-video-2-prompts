# Same-Prompt Latency & Cost Study: Desk Robot Watering Plant

> **ID**: `mi2-47` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `1:1` · **Date**: `2026-12-18` · **Author**: [@SAMHE2](https://x.com/SAMHE2/status/2133828094318567769)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-47-same-prompt-latency-cost-study-desk-robot) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-47-same-prompt-latency-cost-study-desk-robot) · [Original X Post](https://x.com/SAMHE2/status/2133828094318567769)

<a href="https://x.com/SAMHE2/status/2133828094318567769"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-47-samhe2-81b141ddebe7.webp" alt="Same-Prompt Latency &amp; Cost Study: Desk Robot Watering Plant" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (1:1) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 1:1 visual inspired by 'Same-Prompt Latency & Cost Study: Desk Robot Watering Plant': charming square macro photograph of a small brushed-metal desk robot gently watering a potted succulent on a sunlit wooden windowsill in crisp morning light. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> Same prompt. Image: 15 seconds. Video: 2 minutes. I tested Muse Image 2 and Muse Video 2 with one prompt on December 18, 2026, Singapore time. Meta introduced both models on December 16, 2026. My prompt asked for a small desk robot watering a potted plant on a sunny windowsill in morning light. Image result: about 15 seconds, 1792 by 1344, usable on the first try Video result: about 1 minute 55 seconds of waiting, a 5.0 second clip Video export: 1280 by 720, 24 frames per second, audio track included, 4.87 MB Wait ratio: video took about 8 times as long as the image API price: $0.01 per ima...

— [DFEY｜海外银行·VPS·AI 实测 (@SAMHE2) on X](https://x.com/SAMHE2/status/2133828094318567769), 2026-12-18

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
  "prompt": "High-resolution 1:1 visual inspired by '"'"'Same-Prompt Latency & Cost Study: Desk Robot Watering Plant'"'"': charming square macro photograph of a small brushed-metal desk robot gently watering a potted succulent on a sunlit wooden windowsill in crisp morning light. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "1:1"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
