# The Fluffy Truth Podcast: Animated Tiny Host Comedy (29s)

> **ID**: `mv2-139` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Anime & Stylized` · **Aspect Ratio**: `16:9` · **Duration**: `29s` · **Date**: `2026-12-19` · **Author**: [@MrDasCreates](https://x.com/MrDasCreates/status/2134275246668849199)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-139) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-139) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-139) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-139) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-139) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/MrDasCreates/status/2134275246668849199)

<a href="https://x.com/MrDasCreates/status/2134275246668849199"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-139-mrdascreates-539da1aa2a5d.webp" alt="The Fluffy Truth Podcast: Animated Tiny Host Comedy (29s)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Anime & Stylized). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 29s) with native synced audio for $0.29 (vs $2.32 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 29s 16:9 720p sequence inspired by 'The Fluffy Truth Podcast: Animated Tiny Host Comedy (29s)': 29-second widescreen 3D-stylized animated podcast featuring a tiny fluffy studio host delivering deadpan relationship advice into a condenser mic with expressive facial lip-sync. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Introducing The Fluffy Truth Podcast. Tiny host, big opinions, zero filter. Giving relationship advice while its own life is a mess. Muse Video 2 absolutely nailed the animation, expressions, and character personality. The future of AI video looks exciting!

— [@MrDasCreates on X](https://x.com/MrDasCreates/status/2134275246668849199), 2026-12-19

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
  "prompt": "Cinematic 29s 16:9 720p sequence inspired by '"'"'The Fluffy Truth Podcast: Animated Tiny Host Comedy (29s)'"'"': 29-second widescreen 3D-stylized animated podcast featuring a tiny fluffy studio host delivering deadpan relationship advice into a condenser mic with expressive facial lip-sync. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 29,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
