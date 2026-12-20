# Per-Second API Pricing Transparency & Workflow Cost Guide

> **ID**: `mi2-68` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@AI_Wushuang](https://x.com/AI_Wushuang/status/2133570467529122075)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-68-per-second-api-pricing-transparency-workflow-cost) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-68-per-second-api-pricing-transparency-workflow-cost) · [Original X Post](https://x.com/AI_Wushuang/status/2133570467529122075)

<a href="https://x.com/AI_Wushuang/status/2133570467529122075"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-68-ai_wushuang-c38d84622bb0.webp" alt="Per-Second API Pricing Transparency &amp; Workflow Cost Guide" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (16:9) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 16:9 visual inspired by 'Per-Second API Pricing Transparency & Workflow Cost Guide': crisp widescreen financial breakdown diagram illustrating per-second video and per-image API unit economics for developer workflows. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> AI 视频终于开始明码标价「按秒算账」了——Meta 刚发布了新一代视频模型 Muse Video 2 和图片模型 Muse Image 2，官方 API 定价直接摊在台面上：视频 0.08 美元/秒，图片 0.01 美元/张。 乍一看价格很香：纯生成一条 15 秒短视频只要约 1.2 美元，最长支持单段 30 秒且带同步原生音频（纯生成约 2.4 美元）。但翻完官方定价细则，里面藏着一个很容易算漏的账单陷阱： 一、改视频、续写视频，输入和输出要算双份钱 Muse Video 2 的 0.08 美元/秒，是按「输入视频 + 输出视频」合并计费的。 也就是说，如果你只是从零生成一条 15 秒短片，确实是 1.2 美元；但如果你拿一条 15 秒的现成素材让它用自然语言改画面、或者接着往后续写，输入的那 15 秒同样按每秒 0.08 美元收费，账单直接翻倍。做多轮精修返工时，这个成本滚起来会非常快。 二、普通人现在能怎么用？先看清这 3 个边界 1. 推送渠道与消费端门槛：目前已开始向 Meta Model API、Muse 应用以及 Meta 旗下应用（Instagram Restyle、Edits、WhatsApp 图像功能）推送。但消费端具体要不要付费、哪个订阅档包含、开放哪些地区，官方目前都没有公布，别轻信「免费无限用」的传言； 2. 别当成「无水印」商拍工具：官方明确生成...

— [无双｜AI 情报与实测 (@AI_Wushuang) on X](https://x.com/AI_Wushuang/status/2133570467529122075), 2026-12-17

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
  "prompt": "High-resolution 16:9 visual inspired by '"'"'Per-Second API Pricing Transparency & Workflow Cost Guide'"'"': crisp widescreen financial breakdown diagram illustrating per-second video and per-image API unit economics for developer workflows. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
