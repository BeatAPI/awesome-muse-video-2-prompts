# Fast 720p Video Generation & Leaderboard Highlights

> **ID**: `mv2-47` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `29s` · **Date**: `2026-12-16` · **Author**: [@vishalsingh2972](https://x.com/vishalsingh2972/status/2133336126509453456)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-47) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-47) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-47) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-47) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-47) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/vishalsingh2972/status/2133336126509453456)

<a href="https://x.com/vishalsingh2972/status/2133336126509453456"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-47-vishalsingh2972-df95657ef81b.webp" alt="Fast 720p Video Generation &amp; Leaderboard Highlights" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 29s) with native synced audio for $0.29 (vs $2.32 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 29s 16:9 720p sequence inspired by 'Fast 720p Video Generation & Leaderboard Highlights': natural handheld camera movement, lifelike lighting and texture, paired with rich synchronized spatial sound effects and ambient atmosphere.
~~~~

## Source Post Summary

> Meta dropped Muse Video 2 and Muse Image 2 🔥 - Faster and better than 46 other video models - Beats other video models, other video models and other leading video models - Cost $0.01/image, ~5x cheaper than other image models

— [@vishalsingh2972 on X](https://x.com/vishalsingh2972/status/2133336126509453456), 2026-12-16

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
  "prompt": "Cinematic 29s 16:9 720p sequence inspired by '"'"'Fast 720p Video Generation & Leaderboard Highlights'"'"': natural handheld camera movement, lifelike lighting and texture, paired with rich synchronized spatial sound effects and ambient atmosphere.",
  "duration": 29,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
