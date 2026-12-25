# AI Gym Influencer Vertical Workout Ad Clip

> **ID**: `mv2-89` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `9:16` · **Duration**: `14s` · **Date**: `2026-12-19` · **Author**: [@heyitskevinai](https://x.com/heyitskevinai/status/2134302088784212317)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-89) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-89) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-89) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-89) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-89) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/heyitskevinai/status/2134302088784212317)

<a href="https://x.com/heyitskevinai/status/2134302088784212317"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-89-heyitskevinai-2fe85726f9ea.webp" alt="AI Gym Influencer Vertical Workout Ad Clip" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 14s) with native synced audio for $0.14 (vs $1.12 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 14s 9:16 720p sequence inspired by 'AI Gym Influencer Vertical Workout Ad Clip': vertical handheld gym showcase featuring a charismatic fitness instructor demonstrating a workout routine with crisp gym acoustics and motivating spoken delivery. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> i finally cracked AI gym influencers. made with muse video 2 at just $0.08/sec. you can use this to sell workout programs or supplements. save this prompt for later.

— [@heyitskevinai on X](https://x.com/heyitskevinai/status/2134302088784212317), 2026-12-19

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
  "prompt": "Cinematic 14s 9:16 720p sequence inspired by '"'"'AI Gym Influencer Vertical Workout Ad Clip'"'"': vertical handheld gym showcase featuring a charismatic fitness instructor demonstrating a workout routine with crisp gym acoustics and motivating spoken delivery. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 14,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
