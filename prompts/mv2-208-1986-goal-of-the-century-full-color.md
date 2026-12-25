# 1986 Goal of the Century Full-Color Historical Recreation (20s)

> **ID**: `mv2-208` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Historical Realism` · **Aspect Ratio**: `16:9` · **Duration**: `20s` · **Date**: `2026-12-19` · **Author**: [@mceccaranii](https://x.com/mceccaranii/status/2134301259679268970)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-208) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-208) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-208) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-208) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-208) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/mceccaranii/status/2134301259679268970)

<a href="https://x.com/mceccaranii/status/2134301259679268970"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-208-mceccaranii-277e8f665449.webp" alt="1986 Goal of the Century Full-Color Historical Recreation (20s)" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-19, Historical Realism) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 20s = $0.20). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 20s 16:9 720p Muse Video 2 shot inspired by '1986 Goal of the Century Full-Color Historical Recreation (20s)': 20-second widescreen 1986 World Cup stadium recreation in rich archival color showing a legendary solo midfield dribble with roaring stadium crowd audio, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Historical sports recreation bringing the iconic 1986 football match moment to life in full color with authentic broadcast crowd atmosphere.

— [@mceccaranii on X](https://x.com/mceccaranii/status/2134301259679268970), 2026-12-19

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
  "prompt": "Cinematic 20s 16:9 720p Muse Video 2 shot inspired by '"'"'1986 Goal of the Century Full-Color Historical Recreation (20s)'"'"': 20-second widescreen 1986 World Cup stadium recreation in rich archival color showing a legendary solo midfield dribble with roaring stadium crowd audio, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 20,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
