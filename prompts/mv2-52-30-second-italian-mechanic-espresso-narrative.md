# 30-Second Italian Mechanic & Espresso Narrative

> **ID**: `mv2-52` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Multi-Shot` · **Aspect Ratio**: `9:16` · **Duration**: `30s` · **Date**: `2026-12-16` · **Author**: [@raffaeleacanf85](https://x.com/raffaeleacanf85/status/2133342790343872524)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-52) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-52) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-52) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-52) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-52) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/raffaeleacanf85/status/2133342790343872524)

<a href="https://x.com/raffaeleacanf85/status/2133342790343872524"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-52-raffaeleacanf85-8aa44e03d2d0.webp" alt="30-Second Italian Mechanic &amp; Espresso Narrative" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Multi-Shot). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
an Italian mechanic, an espresso, and a line about AI replacing mechanics. One continuous shot, native audio, no cuts. Honestly? I'm impressed. This looks like real smartphone footage @Meta @Muse
~~~~

## Source Post Summary

> I just tested Meta's new Muse Video 2 with a 30-second prompt: an Italian mechanic, an espresso, and a line about AI replacing mechanics. One continuous shot, native audio, no cuts. Honestly? I'm impressed. This looks like real smartphone footage @Meta @Muse

— [@raffaeleacanf85 on X](https://x.com/raffaeleacanf85/status/2133342790343872524), 2026-12-16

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
  "prompt": "an Italian mechanic, an espresso, and a line about AI replacing mechanics. One continuous shot, native audio, no cuts. Honestly? I'"'"'m impressed. This looks like real smartphone footage @Meta @Muse",
  "duration": 30,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
