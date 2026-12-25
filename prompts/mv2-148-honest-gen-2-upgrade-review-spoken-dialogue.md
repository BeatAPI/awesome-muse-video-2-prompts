# Honest Gen-2 Upgrade Review: Spoken Dialogue & Extended Clips

> **ID**: `mv2-148` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Character Consistency` · **Aspect Ratio**: `9:16` · **Duration**: `15s` · **Date**: `2026-12-20` · **Author**: [@shiori_ai_diary](https://x.com/shiori_ai_diary/status/2134510569122369646)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-148) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-148) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-148) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-148) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-148) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/shiori_ai_diary/status/2134510569122369646)

<a href="https://x.com/shiori_ai_diary/status/2134510569122369646"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-148-shiori_ai_diary-58e547439816.webp" alt="Honest Gen-2 Upgrade Review: Spoken Dialogue &amp; Extended Clips" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-20, Character Consistency) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 15s = $0.15). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 15s 9:16 720p Muse Video 2 shot inspired by 'Honest Gen-2 Upgrade Review: Spoken Dialogue & Extended Clips': vertical 9:16 Japanese creator vlog shot with natural facial expression, accurate lip-sync, warm indoor daylight, and clear spoken narration, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Japanese creator review comparing Muse Video 2 against first-generation video output, highlighting longer duration limits, spoken dialogue, and multi-reference control.

— [@shiori_ai_diary on X](https://x.com/shiori_ai_diary/status/2134510569122369646), 2026-12-20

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
  "prompt": "Cinematic 15s 9:16 720p Muse Video 2 shot inspired by '"'"'Honest Gen-2 Upgrade Review: Spoken Dialogue & Extended Clips'"'"': vertical 9:16 Japanese creator vlog shot with natural facial expression, accurate lip-sync, warm indoor daylight, and clear spoken narration, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 15,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
