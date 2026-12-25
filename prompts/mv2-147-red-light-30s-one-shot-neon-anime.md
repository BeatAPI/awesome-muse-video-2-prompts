# Red Light: 30s One-Shot Neon Anime Street Race

> **ID**: `mv2-147` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Anime & Stylized` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-20` · **Author**: [@Drew_AI_Arts](https://x.com/Drew_AI_Arts/status/2134514532760289429)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-147) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-147) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-147) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-147) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-147) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/Drew_AI_Arts/status/2134514532760289429)

<a href="https://x.com/Drew_AI_Arts/status/2134514532760289429"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-147-drew_ai_arts-73ac406268ba.webp" alt="Red Light: 30s One-Shot Neon Anime Street Race" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-20, Anime & Stylized) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 30s = $0.30). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p Muse Video 2 shot inspired by 'Red Light: 30s One-Shot Neon Anime Street Race': 30-second one-shot rain-slicked Tokyo anime street race between two tuned sports cars at a red traffic light with glowing reflections, roaring engines, and Japanese dialogue, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> One-shot 30-second original anime street race combining wet neon city lighting, two competing drivers, Japanese voice dialogue, and engine audio.

— [@Drew_AI_Arts on X](https://x.com/Drew_AI_Arts/status/2134514532760289429), 2026-12-20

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
  "prompt": "Cinematic 30s 16:9 720p Muse Video 2 shot inspired by '"'"'Red Light: 30s One-Shot Neon Anime Street Race'"'"': 30-second one-shot rain-slicked Tokyo anime street race between two tuned sports cars at a red traffic light with glowing reflections, roaring engines, and Japanese dialogue, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
