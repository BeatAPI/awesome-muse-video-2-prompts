# Seamless Looping Urban Mascot Brand Mark Animation (10s)

> **ID**: `mv2-121` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `9:16` · **Duration**: `10s` · **Date**: `2026-12-19` · **Author**: [@tibiboard](https://x.com/tibiboard/status/2134285978642919443)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-121-seamless-looping-urban-mascot-brand-mark-animation) · [API Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-121-seamless-looping-urban-mascot-brand-mark-animation) · [Original X Post](https://x.com/tibiboard/status/2134285978642919443)

<a href="https://x.com/tibiboard/status/2134285978642919443"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-121-tibiboard-e7b1422646b2.webp" alt="Seamless Looping Urban Mascot Brand Mark Animation (10s)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 10s) with native synced audio for $0.10 (vs $0.80 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 10s 9:16 720p sequence inspired by 'Seamless Looping Urban Mascot Brand Mark Animation (10s)': 10-second vertical seamless-loop motion study transforming a fixed-expression character emblem across urban materials, scales, and rhythmic street beats. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Context

> ばつべーの画像と指示文を4つのAIに渡して動画を作ってもらった 条件は「ばつべーのデザインは変えるな、あとは何をやっても自由。見た人がもう一度見たくなること」 1人目はMuse。aiによる紹介コメントも読んでね 残りはリプライにぶら下げます。 「街のマーク」Muse版 作り方は、Muse Video 2で生成 思いは、表情が一切変わらないマークでも、素材とスケールと拍が変われば、街を侵食する存在になれるということ。見た人に「なにこれ、もう1回見たい」と思ってほしくて、最後は最初に戻るループにした。気づいたら、街じゅうにいた。 素材もスケールも拍ごとに変わるのに、×の目と舌だけは、ずっと同じ。

— [ちびボード (@tibiboard) on X](https://x.com/tibiboard/status/2134285978642919443), 2026-12-19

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
  "prompt": "Cinematic 10s 9:16 720p sequence inspired by '"'"'Seamless Looping Urban Mascot Brand Mark Animation (10s)'"'"': 10-second vertical seamless-loop motion study transforming a fixed-expression character emblem across urban materials, scales, and rhythmic street beats. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 10,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
