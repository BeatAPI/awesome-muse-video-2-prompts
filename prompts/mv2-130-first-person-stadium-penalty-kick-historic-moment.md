# First-Person Stadium Penalty Kick Historic Moment (4:3)

> **ID**: `mv2-130` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `4:3` · **Duration**: `19s` · **Date**: `2026-12-19` · **Author**: [@gefeye](https://x.com/gefeye/status/2134272633063797149)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-130) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-130) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-130) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-130) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-130) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/gefeye/status/2134272633063797149)

<a href="https://x.com/gefeye/status/2134272633063797149"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-130-gefeye-de5682adfe69.webp" alt="First-Person Stadium Penalty Kick Historic Moment (4:3)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (4:3, 19s) with native synced audio for $0.19 (vs $1.52 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 19s 4:3 720p sequence inspired by 'First-Person Stadium Penalty Kick Historic Moment (4:3)': 19-second 4:3 first-person football penalty kick sequence under floodlights with dramatic crowd roar, referee whistle, and crisp ball strike audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Turkish creator 4:3 first-person football penalty kick recreation generated with Muse Video 2 highlighting the opening 12 seconds of stadium motion and audio.

— [@gefeye on X](https://x.com/gefeye/status/2134272633063797149), 2026-12-19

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
  "prompt": "Cinematic 19s 4:3 720p sequence inspired by '"'"'First-Person Stadium Penalty Kick Historic Moment (4:3)'"'"': 19-second 4:3 first-person football penalty kick sequence under floodlights with dramatic crowd roar, referee whistle, and crisp ball strike audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 19,
  "aspect_ratio": "4:3"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
