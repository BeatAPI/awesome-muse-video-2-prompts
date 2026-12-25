# 30-Second Synced-Audio Production Unit Economics

> **ID**: `mv2-25` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Multi-Shot` · **Aspect Ratio**: `4:3` · **Duration**: `30s` · **Date**: `2026-12-17` · **Author**: [@hackapreneur](https://x.com/hackapreneur/status/2133437796295602594)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-25) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-25) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-25) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-25) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-25) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/hackapreneur/status/2133437796295602594)

<a href="https://x.com/hackapreneur/status/2133437796295602594"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-25-hackapreneur-e3c72a2fbeff.webp" alt="30-Second Synced-Audio Production Unit Economics" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Multi-Shot). Reproducible on BeatAPI `muse-video-2` at 720p (4:3, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Multi-shot 30s 4:3 720p narrative sequence inspired by '30-Second Synced-Audio Production Unit Economics': open with an establishing wide shot, cut cleanly to mid-action character motion, and close on an expressive detail shot while maintaining consistent wardrobe, lighting, and synced dialogue/SFX.
~~~~

## Source Post Summary

> 30 seconds of AI video for $2.40. Meta's Muse Video 2 API is $0.08/sec with synced audio. Muse Image 2 is $0.01/image. the next gen of creative apps is going to be very fun to build. Another day. Another new model. Great more competition for other labs and other labs the better

— [@hackapreneur on X](https://x.com/hackapreneur/status/2133437796295602594), 2026-12-17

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
  "prompt": "Multi-shot 30s 4:3 720p narrative sequence inspired by '"'"'30-Second Synced-Audio Production Unit Economics'"'"': open with an establishing wide shot, cut cleanly to mid-action character motion, and close on an expressive detail shot while maintaining consistent wardrobe, lighting, and synced dialogue/SFX.",
  "duration": 30,
  "aspect_ratio": "4:3"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
