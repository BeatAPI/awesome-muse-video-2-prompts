# Rainy-Night Cat Detective Storyboard Keyframe Prompt Workflow

> **ID**: `mi2-49` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `1:1` · **Date**: `2026-12-18` · **Author**: [@QingZai46511](https://x.com/QingZai46511/status/2133962446293340430)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-49-rainy-night-cat-detective-storyboard-keyframe-prompt) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-49-rainy-night-cat-detective-storyboard-keyframe-prompt) · [Original X Post](https://x.com/QingZai46511/status/2133962446293340430)

<a href="https://x.com/QingZai46511/status/2133962446293340430"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-49-qingzai46511-fe9a630933bb.webp" alt="Rainy-Night Cat Detective Storyboard Keyframe Prompt Workflow" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (1:1) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 1:1 visual inspired by 'Rainy-Night Cat Detective Storyboard Keyframe Prompt Workflow': atmospheric square noir keyframe of a trench-coated cat detective standing under a glowing rain-slicked streetlamp with crisp neon signage in the misty background. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> 1 句指令喂给 Agent，按每秒 $0.08 生成 30 秒带音画的视频。 Meta 12 月 16 日发布 Muse Video 2 和 Muse Image 2，API 标价视频每秒 $0.08、图片每张 $0.01，单段最长 30 秒，支持图、视频、音频作参考，还能逐镜延长。 更实用的是官方直接给了 Agent 专用的视频提示词 Skill，把题材换成你的项目就能直接发给 Agent： 「先读完这份 Meta 官方视频提示词指南，再按它的规则帮我做一条 45 秒的短片，主题是雨夜猫侦探，分镜逐段延长，画面文字按引号内容原样渲染。」 文档里 3 条写法很实用：用 @Image1/@Audio1 指明参考素材用途；只写画面里要出现的内容，少用否定句；不想出人声要明确写 no speech。 官方说法，我们未实测。建议先收藏。

— [P QING (@QingZai46511) on X](https://x.com/QingZai46511/status/2133962446293340430), 2026-12-18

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
  "prompt": "High-resolution 1:1 visual inspired by '"'"'Rainy-Night Cat Detective Storyboard Keyframe Prompt Workflow'"'"': atmospheric square noir keyframe of a trench-coated cat detective standing under a glowing rain-slicked streetlamp with crisp neon signage in the misty background. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "1:1"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
