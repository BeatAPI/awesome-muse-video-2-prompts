# Winter Holiday Santa Cosplay Photorealism Comparison

> **ID**: `mi2-87` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Photorealism` · **Aspect Ratio**: `9:16` · **Date**: `2026-12-20` · **Author**: [@misakin883](https://x.com/misakin883/status/2134472358421483655)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-87-winter-holiday-santa-cosplay-photorealism-comparison) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-87-winter-holiday-santa-cosplay-photorealism-comparison) · [Original X Post](https://x.com/misakin883/status/2134472358421483655)

<a href="https://x.com/misakin883/status/2134472358421483655"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-87-misakin883-af63a7274b62.webp" alt="Winter Holiday Santa Cosplay Photorealism Comparison" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-20, category: Photorealism). Reproducible on BeatAPI `muse-image-2` (9:16) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 9:16 visual inspired by 'Winter Holiday Santa Cosplay Photorealism Comparison': vertical festive winter portrait in a red velvet holiday outfit with white fur trim, soft falling snow, warm bokeh street lights, and natural skin texture. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> もうすぐクリスマスなので、サンタコスプレを10個のAIで比べてみました。 Midjourney V7美女に着てもらってます。 1枚目：Midjourney V7 2枚目：Muse Image 2 3枚目：Nano Banana 3 4枚目：GPT Image 2.6 Sunburst 5枚目：Seedream 5.5 6枚目：Kling Image 4.0 7枚目：MiniMax H3 Image 8枚目：Luma Uni-1 9枚目：Flux 3 Image 10枚目：Qwen-Image 3.0 Pro 個人的にはMidjourney V7が好みです🎅 一番コスプレ感ないですがw 何枚目が好きですか？

— [ミサキ (@misakin883) on X](https://x.com/misakin883/status/2134472358421483655), 2026-12-20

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
  "prompt": "High-resolution 9:16 visual inspired by '"'"'Winter Holiday Santa Cosplay Photorealism Comparison'"'"': vertical festive winter portrait in a red velvet holiday outfit with white fur trim, soft falling snow, warm bokeh street lights, and natural skin texture. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
