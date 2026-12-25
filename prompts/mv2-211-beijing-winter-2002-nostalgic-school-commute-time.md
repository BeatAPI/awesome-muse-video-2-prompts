# Beijing Winter 2002: Nostalgic School Commute Time Machine (30s)

> **ID**: `mv2-211` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `4:3` · **Duration**: `30s` · **Date**: `2026-12-19` · **Author**: [@LinZheng924](https://x.com/LinZheng924/status/2134295649000869913)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-211) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-211) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-211) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-211) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-211) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/LinZheng924/status/2134295649000869913)

<a href="https://x.com/LinZheng924/status/2134295649000869913"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-211-linzheng924-68b7d670e70d.webp" alt="Beijing Winter 2002: Nostalgic School Commute Time Machine (30s)" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-19, Cinematic Audio) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 30s = $0.30). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 30s 4:3 720p Muse Video 2 shot inspired by 'Beijing Winter 2002: Nostalgic School Commute Time Machine (30s)': 30-second nostalgic 4:3 winter morning street scene in 2002 Beijing with bicycles, winter coats, crisp morning breath vapor, and authentic neighborhood sound, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Personal memory recreation using Muse Video 2 as a visual time machine to depict a winter 2002 morning commute in Beijing.

— [@LinZheng924 on X](https://x.com/LinZheng924/status/2134295649000869913), 2026-12-19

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
  "prompt": "Cinematic 30s 4:3 720p Muse Video 2 shot inspired by '"'"'Beijing Winter 2002: Nostalgic School Commute Time Machine (30s)'"'"': 30-second nostalgic 4:3 winter morning street scene in 2002 Beijing with bicycles, winter coats, crisp morning breath vapor, and authentic neighborhood sound, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "4:3"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
