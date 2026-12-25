# Anime Character Recovery Behind Cargo Container (6s)

> **ID**: `mv2-142` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Anime & Stylized` · **Aspect Ratio**: `3:4` · **Duration**: `6s` · **Date**: `2026-12-19` · **Author**: [@aoiro5079](https://x.com/aoiro5079/status/2134324502570172681)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-142) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-142) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-142) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-142) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-142) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/aoiro5079/status/2134324502570172681)

<a href="https://x.com/aoiro5079/status/2134324502570172681"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-142-aoiro5079-13e45fc035cb.webp" alt="Anime Character Recovery Behind Cargo Container (6s)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Anime & Stylized). Reproducible on BeatAPI `muse-video-2` at 720p (3:4, 6s) with native synced audio for $0.06 (vs $0.48 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 6s 3:4 720p sequence inspired by 'Anime Character Recovery Behind Cargo Container (6s)': 6-second 3:4 dramatic anime shot of an illustrated heroine catching her breath behind an industrial shipping container before standing back up with crisp wind and footstep sound. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Creator showcase (2026-12-19, Anime & Stylized) demonstrating Muse Video 2 (3:4, 6s) — Anime Character Recovery Behind Cargo Container (6s). Original non-English X post summarized in English for the BeatAPI catalog.

— [@aoiro5079 on X](https://x.com/aoiro5079/status/2134324502570172681), 2026-12-19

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
  "prompt": "Cinematic 6s 3:4 720p sequence inspired by '"'"'Anime Character Recovery Behind Cargo Container (6s)'"'"': 6-second 3:4 dramatic anime shot of an illustrated heroine catching her breath behind an industrial shipping container before standing back up with crisp wind and footstep sound. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 6,
  "aspect_ratio": "3:4"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
