# Production Workflow Guide: Separating AI Visuals From Post Titles

> **ID**: `mi2-85` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-18` · **Author**: [@vipxpf](https://x.com/vipxpf/status/2133949425785688095)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-85-production-workflow-guide-separating-ai-visuals-from) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-85-production-workflow-guide-separating-ai-visuals-from) · [Original X Post](https://x.com/vipxpf/status/2133949425785688095)

<a href="https://x.com/vipxpf/status/2133949425785688095"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-85-vipxpf-0341bd80d85a.webp" alt="Production Workflow Guide: Separating AI Visuals From Post Titles" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (16:9) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 16:9 visual inspired by 'Production Workflow Guide: Separating AI Visuals From Post Titles': widescreen production pipeline visual showing clean text-free AI video keyframes paired with dedicated post-production graphic overlays. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> 过去做 AI 短视频，最折磨人的从来不是“生成不了画面”，而是每 5 秒就换一张脸、换一套光、换个剪辑师。 12 月 16 日，Meta 正式发布 Muse Video 2 和 Muse Image 2，把单段视频生成上限拉到 30 秒，并且直接带上同步音画。 看完 Meta 官方公告，比起盯着宣传片惊叹，真正做内容和投放的人更应该先分清两件事：哪些是模型原生给出的硬能力，哪些仍然得靠自己的工作流兜底。 先把官方明确写进公告的 4 项原生能力摊开： 单段最长 30 秒、音画同步生成。对白、动作音效和画面节奏一起出，并且支持用一条需求拆成多场景自动拼合。 能“接着拍”。Muse Video 2 支持从已有片段续写，把原有动作、光影和声音顺下来；开新场景时，可以喂入参考图或参考视频来锁住人物和风格。 支持按关键帧时间戳定向微调。公告里举了一个很具体的用法：选中视频里的某个关键帧，直接告诉它“这里把光线调暖，然后切房间广角”，不用整段推倒重抽。 落地通道铺得很宽。除了 Muse 和 Meta AI，它同步接入了 Instagram、Edits、WhatsApp、Messenger，商用侧进入 Meta Advantage+ creative 和 Ads Creative Studio，开发者也能通过 Meta Model API 和 Muse Code 调用。同时，所有通过 Mus...

— [MaNia (@vipxpf) on X](https://x.com/vipxpf/status/2133949425785688095), 2026-12-18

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
  "prompt": "High-resolution 16:9 visual inspired by '"'"'Production Workflow Guide: Separating AI Visuals From Post Titles'"'"': widescreen production pipeline visual showing clean text-free AI video keyframes paired with dedicated post-production graphic overlays. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
