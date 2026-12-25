# Character Detail & Motion Fidelity Side-by-Side Test (15s)

> **ID**: `mv2-134` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Character Consistency` · **Aspect Ratio**: `3:4` · **Duration**: `15s` · **Date**: `2026-12-16` · **Author**: [@TomLikesRobots](https://x.com/TomLikesRobots/status/2133340326513250443)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-134) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-134) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-134) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-134) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-134) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/TomLikesRobots/status/2133340326513250443)

<a href="https://x.com/TomLikesRobots/status/2133340326513250443"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-134-tomlikesrobots-1c9a17359e3f.webp" alt="Character Detail &amp; Motion Fidelity Side-by-Side Test (15s)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Character Consistency). Reproducible on BeatAPI `muse-video-2` at 720p (3:4, 15s) with native synced audio for $0.15 (vs $1.20 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 15s 3:4 720p sequence inspired by 'Character Detail & Motion Fidelity Side-by-Side Test (15s)': 15-second 3:4 character showcase preserving fine clothing details, facial expression stability, and fluid gestures with synced ambient sound. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Character detail and motion fidelity comparison noting that Muse Video 2 leads on facial consistency and fine texture over another AI video model.

— [@TomLikesRobots on X](https://x.com/TomLikesRobots/status/2133340326513250443), 2026-12-16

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
  "prompt": "Cinematic 15s 3:4 720p sequence inspired by '"'"'Character Detail & Motion Fidelity Side-by-Side Test (15s)'"'"': 15-second 3:4 character showcase preserving fine clothing details, facial expression stability, and fluid gestures with synced ambient sound. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 15,
  "aspect_ratio": "3:4"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
