# 10-Second One-Take Anime Hand-to-Hand Fight Scene

> **ID**: `mv2-41` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Anime & Stylized` · **Aspect Ratio**: `16:9` · **Duration**: `10s` · **Date**: `2026-12-17` · **Author**: [@viva_artificial](https://x.com/viva_artificial/status/2133447238680776856)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-41) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-41) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-41) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-41) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-41) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/viva_artificial/status/2133447238680776856)

<a href="https://x.com/viva_artificial/status/2133447238680776856"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-41-viva_artificial-f80bb0ecfa69.webp" alt="10-Second One-Take Anime Hand-to-Hand Fight Scene" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Anime & Stylized). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 10s) with native synced audio for $0.10 (vs $0.80 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
A ten-second, 16:9 anime hand-to-hand fight between two women, in ONE CONTINUOUS SHOT with no cuts, drawn as a polished modern anime illustration, never live action and never 3D. @Image1 is the reference sheet of CHARACTER A and @Image2 is the reference sheet of CHARACTER B. Each sheet shows the same character from the front, the side and the back. Use the s
~~~~

## Source Post Summary

> Creator showcase (2026-12-17, Anime & Stylized) demonstrating Muse Video 2 (16:9, 10s) — 10-Second One-Take Anime Hand-to-Hand Fight Scene. Original non-English X post summarized in English for the BeatAPI catalog.

— [@viva_artificial on X](https://x.com/viva_artificial/status/2133447238680776856), 2026-12-17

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
  "prompt": "A ten-second, 16:9 anime hand-to-hand fight between two women, in ONE CONTINUOUS SHOT with no cuts, drawn as a polished modern anime illustration, never live action and never 3D. @Image1 is the reference sheet of CHARACTER A and @Image2 is the reference sheet of CHARACTER B. Each sheet shows the same character from the front, the side and the back. Use the s",
  "duration": 10,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
