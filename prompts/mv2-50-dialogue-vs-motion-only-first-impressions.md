# Dialogue vs Motion-Only First Impressions Test

> **ID**: `mv2-50` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `3:4` · **Duration**: `30s` · **Date**: `2026-12-17` · **Author**: [@edyjayakarya](https://x.com/edyjayakarya/status/2133456484348616968)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-50) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-50) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-50) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-50) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-50) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/edyjayakarya/status/2133456484348616968)

<a href="https://x.com/edyjayakarya/status/2133456484348616968"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-50-edyjayakarya-e8ca1dc132a5.webp" alt="Dialogue vs Motion-Only First Impressions Test" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (3:4, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 3:4 720p sequence inspired by 'Dialogue vs Motion-Only First Impressions Test': natural handheld camera movement, lifelike lighting and texture, paired with rich synchronized spatial sound effects and ambient atmosphere.
~~~~

## Source Post Summary

> Barusan nyoba rilisan Muse Video 2 dan Muse Image 2, hasilnya boleh juga nih si Muse ☕ Video pertama tanpa percakapan, cuma gerak doang, hasilnya lumayan bagus, walau nampak inkonsistensi dibeberapa gambar adegannya. Video kedua full percakapan dari awal sampai akhir adegan. Banyak inkonsistensinya, terutama suara. Karakter penguin harusnya cowok, malah digambar kayak cewek pakai bulu mata yang lentik pula haha Sementara suaranya duo, di awal cewek, di tengah jadi cowok, di akhir kembali suara cewek lagi. Ini sebenarnya lagi meranin apa sih karakter Penguin itu haha Beberapa gambar dalam ad...

— [@edyjayakarya on X](https://x.com/edyjayakarya/status/2133456484348616968), 2026-12-17

## Reproduce via BeatAPI (cURL)

> Optional multi-reference conditioning: add `"reference_images": ["https://..."]` (1–10 public HTTPS URLs, ≤40 MB each, `$0` surcharge). Output is `720p` with native synchronized spatial audio.

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/videos/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
  "model": "muse-video-2",
  "prompt": "Cinematic 30s 3:4 720p sequence inspired by '"'"'Dialogue vs Motion-Only First Impressions Test'"'"': natural handheld camera movement, lifelike lighting and texture, paired with rich synchronized spatial sound effects and ambient atmosphere.",
  "duration": 30,
  "aspect_ratio": "3:4"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
