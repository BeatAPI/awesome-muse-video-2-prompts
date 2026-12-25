# Teddy's Home Tour: Playful Character Walkthrough (28s)

> **ID**: `mv2-129` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `28s` · **Date**: `2026-12-19` · **Author**: [@RichSilver](https://x.com/RichSilver/status/2134328714905219306)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-129) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-129) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-129) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-129) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-129) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/RichSilver/status/2134328714905219306)

<a href="https://x.com/RichSilver/status/2134328714905219306"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-129-richsilver-ac54c1698f43.webp" alt="Teddy's Home Tour: Playful Character Walkthrough (28s)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 28s) with native synced audio for $0.28 (vs $2.24 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 28s 16:9 720p sequence inspired by 'Teddy's Home Tour: Playful Character Walkthrough (28s)': 28-second widescreen comedic home-tour video hosted by an animated teddy bear walking viewers through a cozy living room with playful synced commentary. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Teddy wants to show you his crib! *made with Muse Video 2

— [@RichSilver on X](https://x.com/RichSilver/status/2134328714905219306), 2026-12-19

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
  "prompt": "Cinematic 28s 16:9 720p sequence inspired by '"'"'Teddy'"'"'s Home Tour: Playful Character Walkthrough (28s)'"'"': 28-second widescreen comedic home-tour video hosted by an animated teddy bear walking viewers through a cozy living room with playful synced commentary. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 28,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
