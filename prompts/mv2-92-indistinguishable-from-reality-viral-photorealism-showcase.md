# Indistinguishable-From-Reality Viral Photorealism Showcase

> **ID**: `mv2-92` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-18` · **Author**: [@andrewneel](https://x.com/andrewneel/status/2133774663591629294)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-92) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-92) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-92) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-92) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-92) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/andrewneel/status/2133774663591629294)

<a href="https://x.com/andrewneel/status/2133774663591629294"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-92-andrewneel-fca4fa947a41.webp" alt="Indistinguishable-From-Reality Viral Photorealism Showcase" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p sequence inspired by 'Indistinguishable-From-Reality Viral Photorealism Showcase': hyper-photorealistic widescreen everyday scene with natural handheld sway, true-to-life human micro-expressions, organic lighting, and grounded spatial audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Show this video to your siblings, your parents, your grandparents, and anyone else you care about. We've officially crossed over to indistinguishably real for 99.99% of the human population with Muse Video 2.

— [@andrewneel on X](https://x.com/andrewneel/status/2133774663591629294), 2026-12-18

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
  "prompt": "Cinematic 30s 16:9 720p sequence inspired by '"'"'Indistinguishable-From-Reality Viral Photorealism Showcase'"'"': hyper-photorealistic widescreen everyday scene with natural handheld sway, true-to-life human micro-expressions, organic lighting, and grounded spatial audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
