# Zero-Shot Reference-Image Hair & Lighting Lock

> **ID**: `mv2-45` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Character Consistency` · **Aspect Ratio**: `16:9` · **Duration**: `10s` · **Date**: `2026-12-17` · **Author**: [@clairecc24](https://x.com/clairecc24/status/2133483227117752810)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-45) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-45) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-45) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-45) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-45) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/clairecc24/status/2133483227117752810)

<a href="https://x.com/clairecc24/status/2133483227117752810"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-45-clairecc24-53043c151b57.webp" alt="Zero-Shot Reference-Image Hair &amp; Lighting Lock" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Character Consistency). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 10s) with native synced audio for $0.10 (vs $0.80 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Reference-guided 10s 16:9 720p character sequence inspired by 'Zero-Shot Reference-Image Hair & Lighting Lock': lock the subject's facial features, hair, and outfit from reference_images across dynamic camera tracking and natural movement with synchronized ambient audio.
~~~~

## Source Post Summary

> Muse video 2 is debuted and served! 🎬 Zero-shot Muse Video 2 with just a reference image - it keeps the reference locked in, while the light and hair look real. Reference Image: Muse Image 2 Video: Muse Video 2

— [@clairecc24 on X](https://x.com/clairecc24/status/2133483227117752810), 2026-12-17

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
  "prompt": "Reference-guided 10s 16:9 720p character sequence inspired by '"'"'Zero-Shot Reference-Image Hair & Lighting Lock'"'"': lock the subject'"'"'s facial features, hair, and outfit from reference_images across dynamic camera tracking and natural movement with synchronized ambient audio.",
  "duration": 10,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
