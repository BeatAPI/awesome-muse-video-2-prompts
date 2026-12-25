# Luxury Villa & Private Pool Whimsical Fish Showcase (22s)

> **ID**: `mv2-131` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `22s` · **Date**: `2026-12-19` · **Author**: [@Xiemaimai610](https://x.com/Xiemaimai610/status/2134292732034388184)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-131) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-131) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-131) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-131) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-131) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/Xiemaimai610/status/2134292732034388184)

<a href="https://x.com/Xiemaimai610/status/2134292732034388184"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-131-xiemaimai610-fcb35e98c905.webp" alt="Luxury Villa &amp; Private Pool Whimsical Fish Showcase (22s)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 22s) with native synced audio for $0.22 (vs $1.76 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 22s 16:9 720p sequence inspired by 'Luxury Villa & Private Pool Whimsical Fish Showcase (22s)': 22-second widescreen whimsical photorealistic scene of a plump fish gliding happily through a sunlit luxury resort pool beside a marble villa with realistic water caustics and splash audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Creator showcase (2026-12-19, Cinematic Audio) demonstrating Muse Video 2 (16:9, 22s) — Luxury Villa & Private Pool Whimsical Fish Showcase (22s). Original non-English X post summarized in English for the BeatAPI catalog.

— [@Xiemaimai610 on X](https://x.com/Xiemaimai610/status/2134292732034388184), 2026-12-19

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
  "prompt": "Cinematic 22s 16:9 720p sequence inspired by '"'"'Luxury Villa & Private Pool Whimsical Fish Showcase (22s)'"'"': 22-second widescreen whimsical photorealistic scene of a plump fish gliding happily through a sunlit luxury resort pool beside a marble villa with realistic water caustics and splash audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 22,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
