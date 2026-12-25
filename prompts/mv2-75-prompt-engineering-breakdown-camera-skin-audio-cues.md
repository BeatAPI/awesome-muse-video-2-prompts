# Prompt Engineering Breakdown: Camera, Skin & Audio Cues for Drama

> **ID**: `mv2-75` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `16:9` · **Duration**: `10s` · **Date**: `2026-12-18` · **Author**: [@OriSilver](https://x.com/OriSilver/status/2133895068184371273)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-75) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-75) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-75) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-75) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-75) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/OriSilver/status/2133895068184371273)

<a href="https://x.com/OriSilver/status/2133895068184371273"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-75-orisilver-a2ce9642edbe.webp" alt="Prompt Engineering Breakdown: Camera, Skin &amp; Audio Cues for Drama" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 10s) with native synced audio for $0.10 (vs $0.80 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 10s 16:9 720p sequence inspired by 'Prompt Engineering Breakdown: Camera, Skin & Audio Cues for Drama': cinematic dramatic conversation scene contrasting raw glossy lighting against grounded filmic lens framing, realistic hair and skin micro-texture, and layered room audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Muse video 2 is great natively for AI UGC type content Easy to see why The entire dataset is Instagram But when you want to push drama content It will flop if prompting is not done correctly See the difference What was added to the prompt? - Camera style - Visual style - Lighting - Hair and skin - Audio cues Without them it comes out glossy, flat and plastic like Shows you the importance of prompting for specific outcomes

— [@OriSilver on X](https://x.com/OriSilver/status/2133895068184371273), 2026-12-18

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
  "prompt": "Cinematic 10s 16:9 720p sequence inspired by '"'"'Prompt Engineering Breakdown: Camera, Skin & Audio Cues for Drama'"'"': cinematic dramatic conversation scene contrasting raw glossy lighting against grounded filmic lens framing, realistic hair and skin micro-texture, and layered room audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 10,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
