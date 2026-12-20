# Honest Typography Stress Test: Rare Chinese Character Rendering

> **ID**: `mi2-67` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Infographic & Text` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@Ralfhe0408](https://x.com/Ralfhe0408/status/2133541498633453743)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-67-honest-typography-stress-test-rare-chinese-character) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-67-honest-typography-stress-test-rare-chinese-character) · [Original X Post](https://x.com/Ralfhe0408/status/2133541498633453743)

<a href="https://x.com/Ralfhe0408/status/2133541498633453743"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-67-ralfhe0408-1b3d137b63ee.webp" alt="Honest Typography Stress Test: Rare Chinese Character Rendering" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Infographic & Text). Reproducible on BeatAPI `muse-image-2` (16:9) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 16:9 visual inspired by 'Honest Typography Stress Test: Rare Chinese Character Rendering': widescreen editorial poster test featuring bold East Asian calligraphy typography against a clean minimalist backdrop to evaluate complex glyph accuracy. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> Meta昨天发布了Muse Image 2和Video 2，Video 2能生成30秒带声音的视频，听着很强。 我第一件事就是拿老难题测它：配图里写「寰宇人生」。之前这个寰字翻车过好几次，这次放大一看，还是写错了。 新模型画面确实更精致，但中文生僻字依然是AI生图的照妖镜。发帖配图我还是得逐字放大验，不敢直接用。 你们用AI生图，中文写对的概率有多高？ #Muse #AI生图 #中文实测 #亲测避坑

— [Ralf He (@Ralfhe0408) on X](https://x.com/Ralfhe0408/status/2133541498633453743), 2026-12-17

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
  "prompt": "High-resolution 16:9 visual inspired by '"'"'Honest Typography Stress Test: Rare Chinese Character Rendering'"'"': widescreen editorial poster test featuring bold East Asian calligraphy typography against a clean minimalist backdrop to evaluate complex glyph accuracy. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
