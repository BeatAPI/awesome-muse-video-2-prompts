# Video Extension & Targeted Outfit Editing Breakdown

> **ID**: `mi2-16` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Infographic & Text` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@CrisSL0617](https://x.com/CrisSL0617/status/2133554484886265994)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-16-video-extension-targeted-outfit-editing-breakdown) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-16-video-extension-targeted-outfit-editing-breakdown) · [Original X Post](https://x.com/CrisSL0617/status/2133554484886265994)

<a href="https://x.com/CrisSL0617/status/2133554484886265994"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-16-crissl0617-f4d716273e20.webp" alt="Video Extension &amp; Targeted Outfit Editing Breakdown" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Infographic & Text). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Editorial 16:9 high-resolution infographic and typography render inspired by 'Video Extension & Targeted Outfit Editing Breakdown': razor-sharp legible lettering, structured visual hierarchy, accurate data labels, balanced margins, and crisp studio finish.
~~~~

## Source Post Context

> 📰 Meta 发布 Muse Video 2 和 Muse Image 2。视频这次能生成、接着拍，也能改已有的片段。按 API 文档，单次能出 4 到 30 秒带声音的片段。 1. **续写。**以前接戏得截上一段的尾帧，再描述一遍人物、场景和动作。现在可以直接用上一段视频当输入，告诉它后面发生什么。比如人刚推门出去，就从那里接下去，看衣服和机位会不会突然变。 2. **编辑。**已经有一段能用的片子，只想换外套，可以交进去用文字指定改哪里，并要求保留原来的走位和镜头。至少不用每次都从最初的提示词重来；改完还是要回看有没有动到不该动的地方。 3. **声音跟画面一起出。**台词、环境音和动作声可以跟着画面一起生成。做初剪时，可以先听门响和脚步有没有对上，不用每一版样片都自己补一份声音。Muse Image 2 则能生成和编辑静帧，先做张人物参考图，再交给视频模型。 两款模型开始在 Muse 里陆续上线，也给 Instagram、Edits 和 WhatsApp 的新功能供能。榜单上，带音频的文生视频领先第二名 51 Elo。我觉得这个分数可以拿来挑测试题，真正剪片时，接戏之后人还像不像同一个、门到底响在什么时候，比单看榜首更有用。 你愿意用同一个提示词，拿 Muse Video 2 和自己常用的模型各跑一遍，发两段成片对比吗？

— [沙龙 Cris (@CrisSL0617) on X](https://x.com/CrisSL0617/status/2133554484886265994), 2026-12-17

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
  "prompt": "Editorial 16:9 high-resolution infographic and typography render inspired by '"'"'Video Extension & Targeted Outfit Editing Breakdown'"'"': razor-sharp legible lettering, structured visual hierarchy, accurate data labels, balanced margins, and crisp studio finish.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
