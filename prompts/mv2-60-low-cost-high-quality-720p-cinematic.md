# Low-Cost High-Quality 720p Cinematic Showcase

> **ID**: `mv2-60` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `4:3` · **Duration**: `30s` · **Date**: `2026-12-17` · **Author**: [@VraserX](https://x.com/VraserX/status/2133449968270630930)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-60) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-60) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-60) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-60) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-60) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/VraserX/status/2133449968270630930)

<a href="https://x.com/VraserX/status/2133449968270630930"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-60-vraserx-88b9632210a9.webp" alt="Low-Cost High-Quality 720p Cinematic Showcase" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (4:3, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 4:3 720p sequence inspired by 'Low-Cost High-Quality 720p Cinematic Showcase': natural handheld camera movement, lifelike lighting and texture, paired with rich synchronized spatial sound effects and ambient atmosphere.
~~~~

## Source Post Summary

> Meta really cooked with Muse Video 2 and it’s sooo cheap 🤯🤯🤯

— [@VraserX on X](https://x.com/VraserX/status/2133449968270630930), 2026-12-17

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
  "prompt": "Cinematic 30s 4:3 720p sequence inspired by '"'"'Low-Cost High-Quality 720p Cinematic Showcase'"'"': natural handheld camera movement, lifelike lighting and texture, paired with rich synchronized spatial sound effects and ambient atmosphere.",
  "duration": 30,
  "aspect_ratio": "4:3"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
