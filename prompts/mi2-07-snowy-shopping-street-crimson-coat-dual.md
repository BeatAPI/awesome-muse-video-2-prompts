# Snowy Shopping Street Crimson Coat Dual-Reference Edit

> **ID**: `mi2-07` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Infographic & Text` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@taa0802](https://x.com/taa0802/status/2133503721560748498)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-07-snowy-shopping-street-crimson-coat-dual) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-07-snowy-shopping-street-crimson-coat-dual) · [Original X Post](https://x.com/taa0802/status/2133503721560748498)

<a href="https://x.com/taa0802/status/2133503721560748498"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-07-taa0802-69414e1c70fb.webp" alt="Snowy Shopping Street Crimson Coat Dual-Reference Edit" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Infographic & Text). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Editorial 16:9 high-resolution infographic and typography render inspired by 'Snowy Shopping Street Crimson Coat Dual-Reference Edit': razor-sharp legible lettering, structured visual hierarchy, accurate data labels, balanced margins, and crisp studio finish.
~~~~

## Source Post Context

> Video 2に続いて、画像生成もMuse Image 2になっています。 同じプロンプト、同じ参照画像2枚で、Muse・ other image models ・ChatGPTを比べました。 雪の商店街、深紅のロングコート、左3分の1に人物、という指定です。 プロンプトに「アート」という文字は入っていません。 3枚ともプロンプト通りです。 違いはモデルの癖だけです。 今回のMuseは、実写指定でもアート寄りになりました。 光が濃く、雪の粒が前景に浮いて、深紅のコートの色が画面を支配しています。 写真というより絵画に近い画です。 other image models 3は一番写真っぽいです。 ChatGPTは画の密度が一番濃いです。 前景の雪から奥の明かりまで、層が重なって画面が詰まっています。

— [たぁ (@taa0802) on X](https://x.com/taa0802/status/2133503721560748498), 2026-12-17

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
  "prompt": "Editorial 16:9 high-resolution infographic and typography render inspired by '"'"'Snowy Shopping Street Crimson Coat Dual-Reference Edit'"'"': razor-sharp legible lettering, structured visual hierarchy, accurate data labels, balanced margins, and crisp studio finish.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
