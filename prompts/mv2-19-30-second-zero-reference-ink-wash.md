# 30-Second Zero-Reference Ink-Wash Long Take Test

> **ID**: `mv2-19` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Anime & Stylized` · **Aspect Ratio**: `1:1` · **Duration**: `30s` · **Date**: `2026-12-17` · **Author**: [@vastxie](https://x.com/vastxie/status/2133357152974844198)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-19) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-19) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-19) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-19) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-19) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/vastxie/status/2133357152974844198)

<a href="https://x.com/vastxie/status/2133357152974844198"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-19-vastxie-77ae1aaa7dac.webp" alt="30-Second Zero-Reference Ink-Wash Long Take Test" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Anime & Stylized). Reproducible on BeatAPI `muse-video-2` at 720p (1:1, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Hand-drawn stylized anime 30s 1:1 720p action sequence inspired by '30-Second Zero-Reference Ink-Wash Long Take Test': crisp cel shading, expressive linework, fluid one-take choreography, and synchronized kinetic sound effects.
~~~~

## Source Post Summary

> Creator showcase (2026-12-17, Anime & Stylized) demonstrating Muse Video 2 (1:1, 30s) — 30-Second Zero-Reference Ink-Wash Long Take Test. Original non-English X post summarized in English for the BeatAPI catalog.

— [@vastxie on X](https://x.com/vastxie/status/2133357152974844198), 2026-12-17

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
  "prompt": "Hand-drawn stylized anime 30s 1:1 720p action sequence inspired by '"'"'30-Second Zero-Reference Ink-Wash Long Take Test'"'"': crisp cel shading, expressive linework, fluid one-take choreography, and synchronized kinetic sound effects.",
  "duration": 30,
  "aspect_ratio": "1:1"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
