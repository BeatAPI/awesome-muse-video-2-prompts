# Trading Card Promo Animation With Multi-Take Editing

> **ID**: `mv2-110` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-17` · **Author**: [@0x0funky](https://x.com/0x0funky/status/2133605371780735324)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-110-trading-card-promo-animation-with-multi-take) · [API Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-110-trading-card-promo-animation-with-multi-take) · [Original X Post](https://x.com/0x0funky/status/2133605371780735324)

<a href="https://x.com/0x0funky/status/2133605371780735324"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-110-0x0funky-554d46291647.webp" alt="Trading Card Promo Animation With Multi-Take Editing" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p sequence inspired by 'Trading Card Promo Animation With Multi-Take Editing': stylized 30-second collectible card showcase animation featuring metallic foil reflections, sweeping macro camera orbits, and dramatic swoosh sound effects. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Context

> 才剛玩完 Kling 4.5，今天 Muse video 2 就出來了 簡單測試了一下，感覺穩定性沒有 Kling 4.5 強，需要多抽幾次卡，後來我把每一次抽的影片再丟給 GPT-6.3 Astra 做剪輯，結果反而得到了更好的結果... 幫自己最愛的三張收藏卡做了一個宣傳動畫，做完我自己都覺得太帥了吧...

— [0xFunky (@0x0funky) on X](https://x.com/0x0funky/status/2133605371780735324), 2026-12-17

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
  "prompt": "Cinematic 30s 16:9 720p sequence inspired by '"'"'Trading Card Promo Animation With Multi-Take Editing'"'"': stylized 30-second collectible card showcase animation featuring metallic foil reflections, sweeping macro camera orbits, and dramatic swoosh sound effects. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
