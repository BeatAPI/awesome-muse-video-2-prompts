# Hyper-Realistic AI Studio Podcast Conversation Clip (30s)

> **ID**: `mv2-97` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `9:16` · **Duration**: `30s` · **Date**: `2026-12-18` · **Author**: [@mightyking](https://x.com/mightyking/status/2134014593743646893)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-97) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-97) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-97) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-97) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-97) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/mightyking/status/2134014593743646893)

<a href="https://x.com/mightyking/status/2134014593743646893"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-97-mightyking-57f625f2752b.webp" alt="Hyper-Realistic AI Studio Podcast Conversation Clip (30s)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 9:16 720p sequence inspired by 'Hyper-Realistic AI Studio Podcast Conversation Clip (30s)': 30-second vertical studio podcast clip with two hosts wearing broadcast microphones, natural conversational gestures, authentic lip-sync, and warm studio acoustics. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Everyone is cooked This podcast isn’t real No matter which gen you are You can no longer know what’s real Muse video 2 bends reality

— [@mightyking on X](https://x.com/mightyking/status/2134014593743646893), 2026-12-18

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
  "prompt": "Cinematic 30s 9:16 720p sequence inspired by '"'"'Hyper-Realistic AI Studio Podcast Conversation Clip (30s)'"'"': 30-second vertical studio podcast clip with two hosts wearing broadcast microphones, natural conversational gestures, authentic lip-sync, and warm studio acoustics. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
