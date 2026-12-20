# Triple Arena #1 Comeback & Sub-Cent Image Pricing

> **ID**: `mi2-34` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@chlovelyn](https://x.com/chlovelyn/status/2133484846605345027)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-34-triple-arena-1-comeback-sub-cent) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-34-triple-arena-1-comeback-sub-cent) · [Original X Post](https://x.com/chlovelyn/status/2133484846605345027)

<a href="https://x.com/chlovelyn/status/2133484846605345027"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-34-chlovelyn-e393bf551755.webp" alt="Triple Arena #1 Comeback &amp; Sub-Cent Image Pricing" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Production-ready 16:9 hero keyframe inspired by 'Triple Arena #1 Comeback & Sub-Cent Image Pricing': crisp subject framing, clean depth separation, and consistent lighting designed to pass directly into Muse Video 2 via reference_images.
~~~~

## Source Post Context

> 大家前阵子还在笑 Meta 做 AI 光烧钱不出活，结果今天扎克伯格直接把视频圈的桌子掀了 😳 刚发布的 Muse Video 2，一上线就横扫 Arena 视频榜单三项全球第一： - 文生视频：1595 分，甩开 其他厂商 other leading video models 分 - 图生视频：1580 分，甩开 其他厂商 72 分 - 视频编辑：1451 分，力压 其他厂商 other video models 最离谱的是翻盘速度——今年 7 月第一代 Muse Video 还在榜单第 12 名垫底，被 其他厂商 、 其他厂商 、 其他厂商 轮流按着打，结果短短 5 个月直接杀穿榜首。 同场发的 Muse Image 2 还顺手把生图成本干到了 1 美分一张（1000 张只要 10 美元）。 今年视频模型这仗，原本以为是中美轮流坐庄，没想到半路杀出个憋大招的扎克伯格 💀

— [曹板神 (@chlovelyn) on X](https://x.com/chlovelyn/status/2133484846605345027), 2026-12-17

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
  "prompt": "Production-ready 16:9 hero keyframe inspired by '"'"'Triple Arena #1 Comeback & Sub-Cent Image Pricing'"'"': crisp subject framing, clean depth separation, and consistent lighting designed to pass directly into Muse Video 2 via reference_images.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
