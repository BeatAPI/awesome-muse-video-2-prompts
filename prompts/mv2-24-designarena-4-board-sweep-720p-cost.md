# DesignArena 4-Board Sweep & 720p Cost Efficiency

> **ID**: `mv2-24` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `1:1` · **Duration**: `15s` · **Date**: `2026-12-16` · **Author**: [@SPAC89](https://x.com/SPAC89/status/2133326923451277450)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-24) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-24) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-24) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-24) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-24) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/SPAC89/status/2133326923451277450)

<a href="https://x.com/SPAC89/status/2133326923451277450"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-24-spac89-1ebc4bce8b1a.webp" alt="DesignArena 4-Board Sweep &amp; 720p Cost Efficiency" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (1:1, 15s) with native synced audio for $0.15 (vs $1.20 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Commercial 15s 1:1 720p product showcase inspired by 'DesignArena 4-Board Sweep & 720p Cost Efficiency': crisp studio and lifestyle lighting preserving packaging details and talent continuity across smooth camera sweeps, paired with punchy synchronized SFX and voice ambience.
~~~~

## Source Post Summary

> Meta’s Muse Video 2 just crushed other video models across all four DesignArena video benchmarks while costing roughly 71% less per second at 720p Meta is now sitting at #1 in video generation, image to video, multi image to video and multimodal to video, outperforming other video models, other video models and other leading video models. The gap in multi image to video alone is 106 Elo points over other video models and here’s the part I still can’t get over, generating 30 seconds of video with native audio using Muse costs less than generating 10 seconds with other video models who had Me...

— [@SPAC89 on X](https://x.com/SPAC89/status/2133326923451277450), 2026-12-16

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
  "prompt": "Commercial 15s 1:1 720p product showcase inspired by '"'"'DesignArena 4-Board Sweep & 720p Cost Efficiency'"'"': crisp studio and lifestyle lighting preserving packaging details and talent continuity across smooth camera sweeps, paired with punchy synchronized SFX and voice ambience.",
  "duration": 15,
  "aspect_ratio": "1:1"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
