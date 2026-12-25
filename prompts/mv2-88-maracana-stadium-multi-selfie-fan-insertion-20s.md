# Maracana Stadium Multi-Selfie Fan Insertion (20s With Crowd Audio)

> **ID**: `mv2-88` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Character Consistency` · **Aspect Ratio**: `9:16` · **Duration**: `20s` · **Date**: `2026-12-19` · **Author**: [@Histriaenegcio1](https://x.com/Histriaenegcio1/status/2134368166620868818)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-88) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-88) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-88) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-88) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-88) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/Histriaenegcio1/status/2134368166620868818)

<a href="https://x.com/Histriaenegcio1/status/2134368166620868818"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-88-histriaenegcio1-590628065fa4.webp" alt="Maracana Stadium Multi-Selfie Fan Insertion (20s With Crowd Audio)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Character Consistency). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 20s) with native synced audio for $0.20 (vs $1.60 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 20s 9:16 720p sequence inspired by 'Maracana Stadium Multi-Selfie Fan Insertion (20s With Crowd Audio)': 20-second vertical stadium clip combining three personal selfies and two venue photos into a lively football match moment with roaring crowd ambience and excited commentary. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Portuguese creator showcase inserting the author into Maracana Stadium using three personal selfies and two stadium photos for a 20-second Muse Video 2 clip with narration and crowd audio.

— [@Histriaenegcio1 on X](https://x.com/Histriaenegcio1/status/2134368166620868818), 2026-12-19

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
  "prompt": "Cinematic 20s 9:16 720p sequence inspired by '"'"'Maracana Stadium Multi-Selfie Fan Insertion (20s With Crowd Audio)'"'"': 20-second vertical stadium clip combining three personal selfies and two venue photos into a lively football match moment with roaring crowd ambience and excited commentary. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 20,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
