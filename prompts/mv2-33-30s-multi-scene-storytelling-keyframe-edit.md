# 30s Multi-Scene Storytelling & Keyframe Edit Breakdown

> **ID**: `mv2-33` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-17` · **Author**: [@29meat_ai](https://x.com/29meat_ai/status/2133374366352363813)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-33-30s-multi-scene-storytelling-keyframe-edit) · [API Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-33-30s-multi-scene-storytelling-keyframe-edit) · [Original X Post](https://x.com/29meat_ai/status/2133374366352363813)

<a href="https://x.com/29meat_ai/status/2133374366352363813"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-33-29meat_ai-f1a91b04d5fa.webp" alt="30s Multi-Scene Storytelling &amp; Keyframe Edit Breakdown" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Commercial 30s 16:9 720p product showcase inspired by '30s Multi-Scene Storytelling & Keyframe Edit Breakdown': crisp studio and lifestyle lighting preserving packaging details and talent continuity across smooth camera sweeps, paired with punchy synchronized SFX and voice ambience.
~~~~

## Source Post Context

> Museちゃんが進化したぞ！！ザッカーバーグ氏が「Muse Video 2」と「Muse Image 2」を発表した！！ これ、今までの動画AIのめんどくさいところを一気に潰しに来てる↓ 【Muse Video 2（動画）】 ・1本で最長30秒まで生成OK（4〜30秒・720p・6つの縦横比に対応） ・1回の指示で、複数シーンをつないだ長尺ストーリーを組み立てられる ・既存動画のラストから動き・光・音をつなげて自然に「延長」できる ・動画の途中（キーフレーム）を指定して「ここだけ光を変えて」「引きの画にして」と部分修正できる ・参考画像／動画でキャラや商品の見た目をキープ ・セリフや効果音も動きに合わせて自動で音声同期 【Muse Image 2（画像）】 ・人物・商品・ポスター・イラストのリアルさと文字描画が大幅アップ ・会話しながら何往復「ここだけ直して」と修正しても、元の構図やキャラが崩れにくい さらにMuseアプリやMeta APIだけでなく、Instagram・Edits・WhatsApp（Meta AI）・広告ツールにも順次入ってくる（生成物には目に見えない透かし「Content Seal」入り）。 今まで10秒ずつコツコツ繋いでた動画制作が、「最長30秒＋自動延長＋途中だけピンポイント編集」で一気に別ゲーになるな…！！

— [にく (@29meat_ai) on X](https://x.com/29meat_ai/status/2133374366352363813), 2026-12-17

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
  "prompt": "Commercial 30s 16:9 720p product showcase inspired by '"'"'30s Multi-Scene Storytelling & Keyframe Edit Breakdown'"'"': crisp studio and lifestyle lighting preserving packaging details and talent continuity across smooth camera sweeps, paired with punchy synchronized SFX and voice ambience.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
