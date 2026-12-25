# Zero-Reference Historical Footage Self-Insertion Showcase

> **ID**: `mv2-73` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Historical Realism` · **Aspect Ratio**: `9:16` · **Duration**: `20s` · **Date**: `2026-12-18` · **Author**: [@maxescu](https://x.com/maxescu/status/2133841979343802608)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-73) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-73) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-73) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-73) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-73) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/maxescu/status/2133841979343802608)

<a href="https://x.com/maxescu/status/2133841979343802608"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-73-maxescu-c27c861c479b.webp" alt="Zero-Reference Historical Footage Self-Insertion Showcase" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Historical Realism). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 20s) with native synced audio for $0.20 (vs $1.60 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 20s 9:16 720p sequence inspired by 'Zero-Reference Historical Footage Self-Insertion Showcase': archival film grain period footage placing a modern subject seamlessly into an authentic historical street scene with era-accurate wardrobe and ambient crowd audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> This is just bonkers! You can insert yourself with Muse Video 2 into any historical footage, with no reference Prompt below 👇

— [@maxescu on X](https://x.com/maxescu/status/2133841979343802608), 2026-12-18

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
  "prompt": "Cinematic 20s 9:16 720p sequence inspired by '"'"'Zero-Reference Historical Footage Self-Insertion Showcase'"'"': archival film grain period footage placing a modern subject seamlessly into an authentic historical street scene with era-accurate wardrobe and ambient crowd audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 20,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
