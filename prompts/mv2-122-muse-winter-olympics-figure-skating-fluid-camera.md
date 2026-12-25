# Muse Winter Olympics Figure Skating Fluid Camera Test (30s)

> **ID**: `mv2-122` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-18` · **Author**: [@HeGuMeng](https://x.com/HeGuMeng/status/2133811550024581254)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-122) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-122) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-122) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-122) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-122) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/HeGuMeng/status/2133811550024581254)

<a href="https://x.com/HeGuMeng/status/2133811550024581254"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-122-hegumeng-cf14a05e41b1.webp" alt="Muse Winter Olympics Figure Skating Fluid Camera Test (30s)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p sequence inspired by 'Muse Winter Olympics Figure Skating Fluid Camera Test (30s)': 30-second widescreen ice-skating arena broadcast with graceful spins, crisp blade-on-ice scraping audio, arena spotlights, and smooth tracking camera work. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Testing Muse Video 2 again with the ： 『Muse Winter Olympics』— both the motion and camera work are super smooth and natural, something Video 1 just couldn’t pull off.💪 Next up on the ice: representing China, it’s Muse! 👏 Wishing it a great run out there. ⛸️🏅 #MuseVideo2

— [@HeGuMeng on X](https://x.com/HeGuMeng/status/2133811550024581254), 2026-12-18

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
  "prompt": "Cinematic 30s 16:9 720p sequence inspired by '"'"'Muse Winter Olympics Figure Skating Fluid Camera Test (30s)'"'"': 30-second widescreen ice-skating arena broadcast with graceful spins, crisp blade-on-ice scraping audio, arena spotlights, and smooth tracking camera work. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
