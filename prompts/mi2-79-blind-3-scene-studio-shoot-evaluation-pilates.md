# Blind 3-Scene Studio Shoot Evaluation (Pilates, Magazine, Pool)

> **ID**: `mi2-79` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Benchmark Leaderboard` · **Aspect Ratio**: `4:3` · **Date**: `2026-12-20` · **Author**: [@sands321_](https://x.com/sands321_/status/2134466359295975501)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-79-blind-3-scene-studio-shoot-evaluation-pilates) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-79-blind-3-scene-studio-shoot-evaluation-pilates) · [Original X Post](https://x.com/sands321_/status/2134466359295975501)

<a href="https://x.com/sands321_/status/2134466359295975501"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-79-sands321_-67cd7b4fb3f7.webp" alt="Blind 3-Scene Studio Shoot Evaluation (Pilates, Magazine, Pool)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-20, category: Benchmark Leaderboard). Reproducible on BeatAPI `muse-image-2` (4:3) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 4:3 visual inspired by 'Blind 3-Scene Studio Shoot Evaluation (Pilates, Magazine, Pool)': 4:3 editorial photography triptych showcasing candid studio mirror lighting, crimson silk magazine typography, and sunlit poolside 35mm film color. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> 笑死，即梦刚悄悄上线的「图片模型 M-2.0」，我打开网页源码看了一眼配置，底层字段连名都没改，明文写着 muse_image2，真身就是 Meta 前几天刚发的 Meta Muse Image 2（源码实锤放图 4）。更离谱的是价格：它只要 3 积分/张，比即梦 5.5（6 积分/张）便宜一半（代价是出图慢一倍多，约 70 秒 vs 29 秒）。 顺手拿它和即梦 5.5 同题盲测了 3 组大片：普拉提对镜自拍原批 4 张不挑图（图 1）、红丝缎中文杂志封面（图 2）、阳光泳池胶片（图 3）。 前 3 张图全程隐藏模型名，统一标了 A 和 B，里面有一个镜面拍出平行宇宙分身，有一个中文排版居然零错字。你能一眼猜出哪个是 Meta，哪个是即梦 5.5 吗？答案直接放二楼了，猜完点开看。

— [Clyde Zhu (@sands321_) on X](https://x.com/sands321_/status/2134466359295975501), 2026-12-20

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
  "prompt": "High-resolution 4:3 visual inspired by '"'"'Blind 3-Scene Studio Shoot Evaluation (Pilates, Magazine, Pool)'"'"': 4:3 editorial photography triptych showcasing candid studio mirror lighting, crimson silk magazine typography, and sunlit poolside 35mm film color. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "4:3"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
