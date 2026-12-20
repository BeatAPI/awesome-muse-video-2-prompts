# Japanese Leaderboard Summary: Dual #1 Quality & Cost-Efficiency

> **ID**: `mi2-63` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Benchmark Leaderboard` · **Aspect Ratio**: `4:3` · **Date**: `2026-12-18` · **Author**: [@percell100](https://x.com/percell100/status/2133870487214133329)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-63-japanese-leaderboard-summary-dual-1-quality-cost) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-63-japanese-leaderboard-summary-dual-1-quality-cost) · [Original X Post](https://x.com/percell100/status/2133870487214133329)

<a href="https://x.com/percell100/status/2133870487214133329"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-63-percell100-07b9a1cb89eb.webp" alt="Japanese Leaderboard Summary: Dual #1 Quality &amp; Cost-Efficiency" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Benchmark Leaderboard). Reproducible on BeatAPI `muse-image-2` (4:3) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 4:3 visual inspired by 'Japanese Leaderboard Summary: Dual #1 Quality & Cost-Efficiency': clean 4:3 editorial benchmark card summarizing top video and image generation standings with crisp icon hierarchy and legible typography. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> 【AI生成ランキングに異変】 Metaが動画・画像生成の両方で1位に。 🎬 動画生成AI 🥇 Muse Video 2 🥈 Kling 4.5 Preview 🥉 Happy Wan 🎨 画像生成AI 🥇 Muse Image 2 🥈 Seedream 5.5 🥉 Nano Banana 3 しかもMetaは生成コストの低さでも圧倒的。 AI競争は性能だけでなく、コスパを競う時代へ。 Google、OpenAI、Meta。 最終的に覇権を握るのはどこだろうか。

— [パーセル🍒 (@percell100) on X](https://x.com/percell100/status/2133870487214133329), 2026-12-18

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
  "prompt": "High-resolution 4:3 visual inspired by '"'"'Japanese Leaderboard Summary: Dual #1 Quality & Cost-Efficiency'"'"': clean 4:3 editorial benchmark card summarizing top video and image generation standings with crisp icon hierarchy and legible typography. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "4:3"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
