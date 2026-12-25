# From Idea to Motion and Sound: Official Muse 2 Reel

> **ID**: `mv2-02` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Official Launch` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-16` · **Author**: [@Muse](https://x.com/Muse/status/2133324113347256617)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-02) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-02) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-02) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-02) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-02) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/Muse/status/2133324113347256617)

<a href="https://x.com/Muse/status/2133324113347256617"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-02-muse-1ca51f6a5971.webp" alt="From Idea to Motion and Sound: Official Muse 2 Reel" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Official Launch). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p showcase inspired by 'From Idea to Motion and Sound: Official Muse 2 Reel': sweeping establishing shot transitioning into intimate character action with cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> You’ve got ideas. Let’s bring them to life. Introducing Muse Video 2 & Muse Image 2. Turn an idea into an image, bring it to life with motion and sound, and keep the story going scene by scene. Starting to rollout today.

— [@Muse on X](https://x.com/Muse/status/2133324113347256617), 2026-12-16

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
  "prompt": "Cinematic 30s 16:9 720p showcase inspired by '"'"'From Idea to Motion and Sound: Official Muse 2 Reel'"'"': sweeping establishing shot transitioning into intimate character action with cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
