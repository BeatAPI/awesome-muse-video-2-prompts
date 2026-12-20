# Jiangnan Water Town Hanfu Historical Realism Showcase (30s)

> **ID**: `mv2-123` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Historical Realism` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-18` · **Author**: [@lxuao](https://x.com/lxuao/status/2133764581973737483)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-123-jiangnan-water-town-hanfu-historical-realism-showcase) · [API Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-123-jiangnan-water-town-hanfu-historical-realism-showcase) · [Original X Post](https://x.com/lxuao/status/2133764581973737483)

<a href="https://x.com/lxuao/status/2133764581973737483"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-123-lxuao-5f93265fb505.webp" alt="Jiangnan Water Town Hanfu Historical Realism Showcase (30s)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Historical Realism). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p sequence inspired by 'Jiangnan Water Town Hanfu Historical Realism Showcase (30s)': 30-second widescreen historical scene of a young woman in pale-blue silk Hanfu standing beside a wooden canal railing in a misty Jiangnan water town with stone bridges, wooden boats, and gentle water ambience. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Context

> 视频由Meta Superintelligence Labs的Muse Video模型生成。 视频呈现一位身穿浅蓝汉服、发饰精致的年轻女子，在江南水乡古镇河边木栏优雅摆姿，背景有船只、拱桥和山景，画面高度写实且动态流畅。反映Meta于2026年推出的Muse Video 2最新能力，可生成带音频的30秒视频剪辑，标志AI视频生成技术在视觉保真度和场景一致性上的快速进步。 #AI美女 #Beauty #meta #muse #AI #AIGC #shortvideo #AIVideo #AIGenerated

— [Adi (@lxuao) on X](https://x.com/lxuao/status/2133764581973737483), 2026-12-18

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
  "prompt": "Cinematic 30s 16:9 720p sequence inspired by '"'"'Jiangnan Water Town Hanfu Historical Realism Showcase (30s)'"'"': 30-second widescreen historical scene of a young woman in pale-blue silk Hanfu standing beside a wooden canal railing in a misty Jiangnan water town with stone bridges, wooden boats, and gentle water ambience. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
