# Vertical AI Fitness Creator UGC Commercial Showcase

> **ID**: `mv2-74` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `9:16` · **Duration**: `20s` · **Date**: `2026-12-19` · **Author**: [@filipugc](https://x.com/filipugc/status/2134294429037219878)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-74) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-74) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-74) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-74) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-74) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/filipugc/status/2134294429037219878)

<a href="https://x.com/filipugc/status/2134294429037219878"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-74-filipugc-e40e34bd012f.webp" alt="Vertical AI Fitness Creator UGC Commercial Showcase" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 20s) with native synced audio for $0.20 (vs $1.60 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 20s 9:16 720p sequence inspired by 'Vertical AI Fitness Creator UGC Commercial Showcase': energetic vertical 9:16 gym creator presenting a workout routine and supplement bottle under crisp studio gym lighting with synced spoken voiceover. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> this AI gym influencer costs $0.32. you can use her to sell workout programs, gym clothes & supplements. she’s 100% AI made with muse video 2. save this prompt for later.

— [@filipugc on X](https://x.com/filipugc/status/2134294429037219878), 2026-12-19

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
  "prompt": "Cinematic 20s 9:16 720p sequence inspired by '"'"'Vertical AI Fitness Creator UGC Commercial Showcase'"'"': energetic vertical 9:16 gym creator presenting a workout routine and supplement bottle under crisp studio gym lighting with synced spoken voiceover. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 20,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
