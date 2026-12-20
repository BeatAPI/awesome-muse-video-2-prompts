# Continuous Shot Extension & 10-Reference Image Editing Overview

> **ID**: `mi2-71` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `3:4` · **Date**: `2026-12-17` · **Author**: [@langbenai](https://x.com/langbenai/status/2133595970030207226)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-71-continuous-shot-extension-10-reference-image-editing) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-71-continuous-shot-extension-10-reference-image-editing) · [Original X Post](https://x.com/langbenai/status/2133595970030207226)

<a href="https://x.com/langbenai/status/2133595970030207226"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-71-langbenai-6681d5dcb103.webp" alt="Continuous Shot Extension &amp; 10-Reference Image Editing Overview" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (3:4) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 3:4 visual inspired by 'Continuous Shot Extension & 10-Reference Image Editing Overview': 3:4 visual workflow diagram showing multi-reference character sheets feeding into continuous scene extension with matched lighting. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> Meta让AI视频接着拍 AI 视频拍到一半，最怕下一镜头出来，脸和声音全变了。🎬 Meta 一次放出 Muse Video 2 和 Muse Image 2，连续拍和改片也接上了。 Muse Video 2 单段 4～30 秒、720p，能跟着画面出对白和音效，也能用音频作参考。 把上一段交回去，它可以从最后一帧接着拍。 已有片段也能回头改动作、机位或声音。 故事长一点，Muse 可以分镜生成再拼起来，用参考图尽量稳住同一个人。 Muse Image 2 可以局部改图，最多用 10 张参考图。 两个模型都已接入 Meta Model API 和 Muse Code。 你想先试一条 30 秒短片，还是拿手里接不上的镜头救个场？ #Meta #MuseVideo2 #AI视频 #AI生图 #多模态 #视频续拍 #音画同步 #短片创作 #AI工具 #模型更新

— [狼贲 (@langbenai) on X](https://x.com/langbenai/status/2133595970030207226), 2026-12-17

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
  "prompt": "High-resolution 3:4 visual inspired by '"'"'Continuous Shot Extension & 10-Reference Image Editing Overview'"'"': 3:4 visual workflow diagram showing multi-reference character sheets feeding into continuous scene extension with matched lighting. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "3:4"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
