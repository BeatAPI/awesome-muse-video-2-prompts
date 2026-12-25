# Vertical 30-Second Multi-Scene Cinematic Adventure

> **ID**: `mv2-106` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Multi-Shot` · **Aspect Ratio**: `9:16` · **Duration**: `30s` · **Date**: `2026-12-18` · **Author**: [@ChillaiKalan__](https://x.com/ChillaiKalan__/status/2133890964045623685)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-106) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-106) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-106) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-106) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-106) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/ChillaiKalan__/status/2133890964045623685)

<a href="https://x.com/ChillaiKalan__/status/2133890964045623685"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-106-chillaikalan__-f4646cb40cea.webp" alt="Vertical 30-Second Multi-Scene Cinematic Adventure" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Multi-Shot). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 9:16 720p sequence inspired by 'Vertical 30-Second Multi-Scene Cinematic Adventure': 30-second vertical cinematic adventure blending multiple camera angles and cohesive scene transitions with immersive synchronized sound effects. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Just a random idea turned into a little cinematic adventure 30 seconds at 720p costs just $1.20 ($0.04/sec). Muse Video 2 makes it interesting to experiment with different scenes, camera angles, and storytelling while bringing everything together during generation. Made with

— [@ChillaiKalan__ on X](https://x.com/ChillaiKalan__/status/2133890964045623685), 2026-12-18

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
  "prompt": "Cinematic 30s 9:16 720p sequence inspired by '"'"'Vertical 30-Second Multi-Scene Cinematic Adventure'"'"': 30-second vertical cinematic adventure blending multiple camera angles and cohesive scene transitions with immersive synchronized sound effects. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
