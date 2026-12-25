# First Impression of World-#1 Video Model Output

> **ID**: `mv2-56` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `5s` · **Date**: `2026-12-17` · **Author**: [@Szaonly666](https://x.com/Szaonly666/status/2133354396323029212)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-56) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-56) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-56) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-56) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-56) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/Szaonly666/status/2133354396323029212)

<a href="https://x.com/Szaonly666/status/2133354396323029212"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-56-szaonly666-440aeca24673.webp" alt="First Impression of World-#1 Video Model Output" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 5s) with native synced audio for $0.05 (vs $0.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 5s 16:9 720p sequence inspired by 'First Impression of World-#1 Video Model Output': natural handheld camera movement, lifelike lighting and texture, paired with rich synchronized spatial sound effects and ambient atmosphere.
~~~~

## Source Post Summary

> first impression model Muse Video 2, model video nomor satu dunia sekarang menurut @Intelligence_ai Menurut guaa clean banget sih jujur. baru pertama liat Muse bisa bikin video kayak gini modal prompt tanpa harus pake skill yang selama ini kita pasang lewat repo Hasil video dan fotonya gua taro di bawah Muse video 2 dan Muse image 2 rilis tanggal 16/12/26 Gud Tek @Muse

— [@Szaonly666 on X](https://x.com/Szaonly666/status/2133354396323029212), 2026-12-17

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
  "prompt": "Cinematic 5s 16:9 720p sequence inspired by '"'"'First Impression of World-#1 Video Model Output'"'"': natural handheld camera movement, lifelike lighting and texture, paired with rich synchronized spatial sound effects and ambient atmosphere.",
  "duration": 5,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
