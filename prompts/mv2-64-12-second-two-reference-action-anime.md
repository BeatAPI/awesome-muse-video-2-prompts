# 12-Second Two-Reference Action Anime Throw Storyboard

> **ID**: `mv2-64` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `16:9` · **Duration**: `12s` · **Date**: `2026-12-17` · **Author**: [@leaf_sanren](https://x.com/leaf_sanren/status/2133507496279195742)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-64) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-64) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-64) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-64) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-64) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/leaf_sanren/status/2133507496279195742)

<a href="https://x.com/leaf_sanren/status/2133507496279195742"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-64-leaf_sanren-ad9d7e09d396.webp" alt="12-Second Two-Reference Action Anime Throw Storyboard" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 12s) with native synced audio for $0.12 (vs $0.96 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Use Muse Video 2 to generate one 12-second, 16:9 landscape video at 720p with synchronized sound. Return one standalone, full-screen color clip. Begin in motion on the first frame. IMAGE 1 is the color and character reference. Start with its composition. Eren’s Attack Titan is low on the left, with long dark hair, pointed ears, green eyes and exposed teeth.
~~~~

## Source Post Summary

> Creator showcase (2026-12-17, Product Ad) demonstrating Muse Video 2 (16:9, 12s) — 12-Second Two-Reference Action Anime Throw Storyboard. Original non-English X post summarized in English for the BeatAPI catalog.

— [@leaf_sanren on X](https://x.com/leaf_sanren/status/2133507496279195742), 2026-12-17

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
  "prompt": "Use Muse Video 2 to generate one 12-second, 16:9 landscape video at 720p with synchronized sound. Return one standalone, full-screen color clip. Begin in motion on the first frame. IMAGE 1 is the color and character reference. Start with its composition. Eren’s Attack Titan is low on the left, with long dark hair, pointed ears, green eyes and exposed teeth.",
  "duration": 12,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
