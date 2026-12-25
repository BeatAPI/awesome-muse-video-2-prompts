# Early-Access Commercial Brand Film Partnership Demo

> **ID**: `mv2-57` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `16:9` · **Duration**: `10s` · **Date**: `2026-12-16` · **Author**: [@WorldEverett](https://x.com/WorldEverett/status/2133326526158405841)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-57) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-57) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-57) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-57) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-57) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/WorldEverett/status/2133326526158405841)

<a href="https://x.com/WorldEverett/status/2133326526158405841"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-57-worldeverett-04dbcb5e43b5.webp" alt="Early-Access Commercial Brand Film Partnership Demo" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 10s) with native synced audio for $0.10 (vs $0.80 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Commercial 10s 16:9 720p product showcase inspired by 'Early-Access Commercial Brand Film Partnership Demo': crisp studio and lifestyle lighting preserving packaging details and talent continuity across smooth camera sweeps, paired with punchy synchronized SFX and voice ambience.
~~~~

## Source Post Summary

> 🧵 I had the opportunity to partner with Meta for early access testing of Muse Image 2 and Muse Video 2 through their direct API and and I put together a video, sharing some of my learnings. In this short music video called “Neon Bloom” I tested movement, wide shots with multiple people, character consistency, realistic camera shots, and how magical elements blend with realistic generations. Here’s how I made it, what worked well, and one area I’d love to see improve.

— [@WorldEverett on X](https://x.com/WorldEverett/status/2133326526158405841), 2026-12-16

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
  "prompt": "Commercial 10s 16:9 720p product showcase inspired by '"'"'Early-Access Commercial Brand Film Partnership Demo'"'"': crisp studio and lifestyle lighting preserving packaging details and talent continuity across smooth camera sweeps, paired with punchy synchronized SFX and voice ambience.",
  "duration": 10,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
