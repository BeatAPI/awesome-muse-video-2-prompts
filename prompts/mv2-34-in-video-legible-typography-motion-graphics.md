# In-Video Legible Typography & Motion Graphics Test

> **ID**: `mv2-34` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Physics & VFX` · **Aspect Ratio**: `16:9` · **Duration**: `15s` · **Date**: `2026-12-16` · **Author**: [@TomLikesRobots](https://x.com/TomLikesRobots/status/2133331937053835608)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-34) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-34) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-34) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-34) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-34) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/TomLikesRobots/status/2133331937053835608)

<a href="https://x.com/TomLikesRobots/status/2133331937053835608"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-34-tomlikesrobots-0423c40bba70.webp" alt="In-Video Legible Typography &amp; Motion Graphics Test" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Physics & VFX). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 15s) with native synced audio for $0.15 (vs $1.20 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
High-coherence 15s 16:9 720p motion study inspired by 'In-Video Legible Typography & Motion Graphics Test': realistic material weight, fluid/fur dynamics, grounded contact physics, and crisp camera tracking with matched directional foley audio.
~~~~

## Source Post Summary

> A quick demo showing how well Muse video 2 handles text within video and how it can add an extra level of realism. I was surprised this worked so well and the model was able to handle anything I threw at it. I'll be posting some evaluations (along with Muse image 2) over the next day or two. (I was invited to partner with Meta for early access to both models via the API.)

— [@TomLikesRobots on X](https://x.com/TomLikesRobots/status/2133331937053835608), 2026-12-16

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
  "prompt": "High-coherence 15s 16:9 720p motion study inspired by '"'"'In-Video Legible Typography & Motion Graphics Test'"'"': realistic material weight, fluid/fur dynamics, grounded contact physics, and crisp camera tracking with matched directional foley audio.",
  "duration": 15,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
