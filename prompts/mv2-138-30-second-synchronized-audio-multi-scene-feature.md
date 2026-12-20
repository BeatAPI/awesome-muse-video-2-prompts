# 30-Second Synchronized Audio & Multi-Scene Feature Review

> **ID**: `mv2-138` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `10s` · **Date**: `2026-12-17` · **Author**: [@MaoXuuwux](https://x.com/MaoXuuwux/status/2133434518006628627)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-138-30-second-synchronized-audio-multi-scene-feature) · [API Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-138-30-second-synchronized-audio-multi-scene-feature) · [Original X Post](https://x.com/MaoXuuwux/status/2133434518006628627)

<a href="https://x.com/MaoXuuwux/status/2133434518006628627"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-138-maoxuuwux-7833efcd9aac.webp" alt="30-Second Synchronized Audio &amp; Multi-Scene Feature Review" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 10s) with native synced audio for $0.10 (vs $0.80 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 10s 16:9 720p sequence inspired by '30-Second Synchronized Audio & Multi-Scene Feature Review': 10-second widescreen demonstration of synchronized speech, foley timing, and continuous camera lighting across scene beats. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Context

> 以后刷到的视频，到底是人拍的还是 AI 生成的，可能越来越难分了。Meta 刚发布的 Muse Video 2，单段最长能生成30秒，画面和声音是一起生成的。 12月16日，Meta 同时发布 Muse Video 2 和 Muse Image 2。官方说，Muse Video 2 生成的单个片段最长30秒，声音和画面里发生的事是同步的。想讲更长的故事，它能把一个请求拆成多个场景分别生成，再自动拼成一条。 还能接着往下拍：在 Muse 里延长一个片段，新画面会延续原来的动作、光线和声音。要加新场景，可以给它一张图或一段视频当参考，帮它保持同样的角色和风格。 这些能力会上线 Muse、Meta AI，以及 Instagram、Edits、WhatsApp 和 Messenger，开发者也能通过 Meta Model API 和 Muse Code 调用。在 Muse 或 Meta AI 里生成的图片和视频，都会带上 Meta 的隐形水印 Content Seal。 30秒、声画同步、还能续拍，门槛确实又低了一截。有水印是好事，但水印管得住平台，管不住人心里那句“这是真的吗”。

— [沈清野&Selena (@MaoXuuwux) on X](https://x.com/MaoXuuwux/status/2133434518006628627), 2026-12-17

## Reproduce via BeatAPI (cURL)

> Optional multi-reference conditioning: add `"reference_images": ["https://..."]` (1–10 public HTTPS URLs, ≤40 MB each, `$0` surcharge). Video output is 720p with native synced audio.

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/videos/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
  "model": "muse-video-2",
  "prompt": "Cinematic 10s 16:9 720p sequence inspired by '"'"'30-Second Synchronized Audio & Multi-Scene Feature Review'"'"': 10-second widescreen demonstration of synchronized speech, foley timing, and continuous camera lighting across scene beats. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 10,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
