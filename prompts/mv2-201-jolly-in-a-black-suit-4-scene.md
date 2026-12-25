# Jolly in a Black Suit: 4-Scene Action Noir in One Prompt (22s)

> **ID**: `mv2-201` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `16:9` · **Duration**: `22s` · **Date**: `2026-12-19` · **Author**: [@HeGuMeng](https://x.com/HeGuMeng/status/2134316096991760586)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-201) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-201) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-201) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-201) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-201) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/HeGuMeng/status/2134316096991760586)

<a href="https://x.com/HeGuMeng/status/2134316096991760586"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-201-hegumeng-d3f988bbb38e.webp" alt="Jolly in a Black Suit: 4-Scene Action Noir in One Prompt (22s)" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-19, Product Ad) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 22s = $0.22). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 22s 16:9 720p Muse Video 2 shot inspired by 'Jolly in a Black Suit: 4-Scene Action Noir in One Prompt (22s)': 22-second widescreen zero-edit action noir cutting cleanly across four distinct locations while locking a mascot protagonist in a tailored black suit, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Single-prompt 22-second action showcase generating four seamless scene changes in Muse Video 2 with zero post-production editing.

— [@HeGuMeng on X](https://x.com/HeGuMeng/status/2134316096991760586), 2026-12-19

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
  "prompt": "Cinematic 22s 16:9 720p Muse Video 2 shot inspired by '"'"'Jolly in a Black Suit: 4-Scene Action Noir in One Prompt (22s)'"'"': 22-second widescreen zero-edit action noir cutting cleanly across four distinct locations while locking a mascot protagonist in a tailored black suit, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 22,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
