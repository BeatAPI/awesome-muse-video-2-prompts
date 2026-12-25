# 30-Second Portrait Format Realism Comparison Clip

> **ID**: `mv2-140` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `3:4` · **Duration**: `30s` · **Date**: `2026-12-20` · **Author**: [@codewithjerry01](https://x.com/codewithjerry01/status/2134454186817290372)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-140) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-140) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-140) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-140) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-140) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/codewithjerry01/status/2134454186817290372)

<a href="https://x.com/codewithjerry01/status/2134454186817290372"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-140-codewithjerry01-2fb96f2937c8.webp" alt="30-Second Portrait Format Realism Comparison Clip" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-20, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (3:4, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 3:4 720p sequence inspired by '30-Second Portrait Format Realism Comparison Clip': 30-second 3:4 portrait cinematic clip demonstrating steady subject identity, natural lighting transitions, and balanced ambient sound. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> 30-second 3:4 portrait realism benchmark placing Muse Video 2 head-to-head against another AI video model.

— [@codewithjerry01 on X](https://x.com/codewithjerry01/status/2134454186817290372), 2026-12-20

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
  "prompt": "Cinematic 30s 3:4 720p sequence inspired by '"'"'30-Second Portrait Format Realism Comparison Clip'"'"': 30-second 3:4 portrait cinematic clip demonstrating steady subject identity, natural lighting transitions, and balanced ambient sound. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "3:4"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
