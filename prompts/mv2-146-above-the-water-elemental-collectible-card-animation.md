# Above the Water: Elemental Collectible Card Animation

> **ID**: `mv2-146` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Physics & VFX` · **Aspect Ratio**: `3:4` · **Duration**: `15s` · **Date**: `2026-12-20` · **Author**: [@Kiithverse](https://x.com/Kiithverse/status/2134519902421852529)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-146) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-146) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-146) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-146) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-146) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/Kiithverse/status/2134519902421852529)

<a href="https://x.com/Kiithverse/status/2134519902421852529"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-146-kiithverse-51b9a38bc025.webp" alt="Above the Water: Elemental Collectible Card Animation" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-20, Physics & VFX) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 15s = $0.15). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 15s 3:4 720p Muse Video 2 shot inspired by 'Above the Water: Elemental Collectible Card Animation': vertical 3:4 elemental anime VFX sequence starting from a single falling water droplet, escalating into luminous hydro energy rings and a crystalline final freeze-frame, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Creator VFX animation bringing a collectible water-ninja card illustration to life with dynamic droplets, awakening energy bursts, and crisp synced SFX.

— [@Kiithverse on X](https://x.com/Kiithverse/status/2134519902421852529), 2026-12-20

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
  "prompt": "Cinematic 15s 3:4 720p Muse Video 2 shot inspired by '"'"'Above the Water: Elemental Collectible Card Animation'"'"': vertical 3:4 elemental anime VFX sequence starting from a single falling water droplet, escalating into luminous hydro energy rings and a crystalline final freeze-frame, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 15,
  "aspect_ratio": "3:4"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
