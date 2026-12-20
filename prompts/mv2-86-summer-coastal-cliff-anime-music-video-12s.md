# Summer Coastal Cliff Anime Music Video (12s Reference Lock)

> **ID**: `mv2-86` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Character Consistency` · **Aspect Ratio**: `16:9` · **Duration**: `12s` · **Date**: `2026-12-19` · **Author**: [@Rainandust](https://x.com/Rainandust/status/2134291294155378793)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-86-summer-coastal-cliff-anime-music-video-12s) · [API Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-86-summer-coastal-cliff-anime-music-video-12s) · [Original X Post](https://x.com/Rainandust/status/2134291294155378793)

<a href="https://x.com/Rainandust/status/2134291294155378793"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-86-rainandust-2efd983602c3.webp" alt="Summer Coastal Cliff Anime Music Video (12s Reference Lock)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Character Consistency). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 12s) with native synced audio for $0.12 (vs $0.96 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 12s 16:9 720p sequence inspired by 'Summer Coastal Cliff Anime Music Video (12s Reference Lock)': 12-second theatrical anime music video along a sunlit white-cliff coastal walkway locking a platinum-haired protagonist in a white summer dress as sea breeze moves her hair and ocean waves crash below. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Context

> Muse Video 2简直是最性价比的视频模型😭 好喜欢这种画风啊😋 提示词👇 附带图片是主角与场景的唯一标准参考。将输入图片解读为角色和画风参考，严格保持主角的面部、铂金色波浪长发、浅蓝灰色瞳孔、体型、头顶的黑色太阳镜、两侧深红色蝴蝶结发带、白色露肩荷叶边夏日连衣裙、多层金色项链、带金色链条的编织草编肩包、线稿和配色不变。从第一帧起呈现全屏完整画面，不显示设定图、边框或网格线。 12秒，16:9。 剧场版动画品质的夏日海岛旅行MV。舞台是阳光明媚的海边悬崖观景步道，碧蓝海水、白色悬崖、海浪与蓝天白云构成开阔背景。用生动表情、轻快转身与步伐、被海风吹动的头发和裙摆，表现主角初见大海时的惊喜与自由感。镜头语言要有动感和节奏，但保留海风吹拂时的呼吸感，形成轻快动作与安静凝望之间的张弛变化。不要女仆咖啡厅、室内场景或待客动作。 海边悬崖上的木质围栏与碎石观景步道，远处是白色石灰岩悬崖、独立海蚀柱、沙滩和层层白色浪花。海面从近处透明的青绿色过渡到远处深蓝色，阳光在水面形成细碎闪光。天空清澈，分布蓬松积云。前景可出现被风吹动的野草、白色小花和木围栏，形成视差；远处只有少量海鸥自然飞过，不出现其他近距离人物。精细手绘动画背景美术，与主角保持同一画风。正午偏午后的明亮日光，柔和天光填充阴影，头发边缘和白色裙摆带清透轮廓光，保留参考图原有高明度蓝、白、金配色。 全片以紧贴主角的近景为基础，...

— [寻辰沐雨 (@Rainandust) on X](https://x.com/Rainandust/status/2134291294155378793), 2026-12-19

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
  "prompt": "Cinematic 12s 16:9 720p sequence inspired by '"'"'Summer Coastal Cliff Anime Music Video (12s Reference Lock)'"'"': 12-second theatrical anime music video along a sunlit white-cliff coastal walkway locking a platinum-haired protagonist in a white summer dress as sea breeze moves her hair and ocean waves crash below. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 12,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
