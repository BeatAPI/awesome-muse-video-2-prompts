# Zero-Edit Single-Prompt Handheld Smartphone UGC Clip

> **ID**: `mv2-90` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `9:16` · **Duration**: `29s` · **Date**: `2026-12-19` · **Author**: [@JustFreshAI](https://x.com/JustFreshAI/status/2134323658445181277)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-90) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-90) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-90) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-90) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-90) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/JustFreshAI/status/2134323658445181277)

<a href="https://x.com/JustFreshAI/status/2134323658445181277"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-90-justfreshai-dc7f1dd07e21.webp" alt="Zero-Edit Single-Prompt Handheld Smartphone UGC Clip" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 29s) with native synced audio for $0.29 (vs $2.32 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 29s 9:16 720p sequence inspired by 'Zero-Edit Single-Prompt Handheld Smartphone UGC Clip': raw unedited 9:16 handheld phone video of a creator speaking candidly in natural daylight with realistic eye contact and ambient room tone. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Meta's Muse Video 2 did this from one prompt. One shot. Text straight to video. No edit pass. UGC this clean is getting hard to separate from a real phone clip.

— [@JustFreshAI on X](https://x.com/JustFreshAI/status/2134323658445181277), 2026-12-19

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
  "prompt": "Cinematic 29s 9:16 720p sequence inspired by '"'"'Zero-Edit Single-Prompt Handheld Smartphone UGC Clip'"'"': raw unedited 9:16 handheld phone video of a creator speaking candidly in natural daylight with realistic eye contact and ambient room tone. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 29,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
