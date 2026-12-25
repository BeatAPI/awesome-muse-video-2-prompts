# Widescreen 21:9 Character Continuity Film Clip

> **ID**: `mv2-29` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Character Consistency` · **Aspect Ratio**: `21:9` · **Duration**: `17s` · **Date**: `2026-12-16` · **Author**: [@filipradenovic](https://x.com/filipradenovic/status/2133323759943856522)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-29) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-29) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-29) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-29) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-29) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/filipradenovic/status/2133323759943856522)

<a href="https://x.com/filipradenovic/status/2133323759943856522"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-29-filipradenovic-063df66c98c5.webp" alt="Widescreen 21:9 Character Continuity Film Clip" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Character Consistency). Reproducible on BeatAPI `muse-video-2` at 720p (21:9, 17s) with native synced audio for $0.17 (vs $1.36 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Reference-guided 17s 21:9 720p character sequence inspired by 'Widescreen 21:9 Character Continuity Film Clip': lock the subject's facial features, hair, and outfit from reference_images across dynamic camera tracking and natural movement with synchronized ambient audio.
~~~~

## Source Post Summary

> Engineering team launch thread introducing Muse Video 2 with text and multi-reference conditioning (image, audio, video), multi-turn editing, and clip extension.

— [@filipradenovic on X](https://x.com/filipradenovic/status/2133323759943856522), 2026-12-16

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
  "prompt": "Reference-guided 17s 21:9 720p character sequence inspired by '"'"'Widescreen 21:9 Character Continuity Film Clip'"'"': lock the subject'"'"'s facial features, hair, and outfit from reference_images across dynamic camera tracking and natural movement with synchronized ambient audio.",
  "duration": 17,
  "aspect_ratio": "21:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
