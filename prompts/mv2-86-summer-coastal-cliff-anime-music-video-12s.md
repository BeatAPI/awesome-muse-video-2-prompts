# Summer Coastal Cliff Anime Music Video (12s Reference Lock)

> **ID**: `mv2-86` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Character Consistency` · **Aspect Ratio**: `16:9` · **Duration**: `12s` · **Date**: `2026-12-19` · **Author**: [@Rainandust](https://x.com/Rainandust/status/2134291294155378793)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-86) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-86) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-86) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-86) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-86) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/Rainandust/status/2134291294155378793)

<a href="https://x.com/Rainandust/status/2134291294155378793"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-86-rainandust-2efd983602c3.webp" alt="Summer Coastal Cliff Anime Music Video (12s Reference Lock)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Character Consistency). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 12s) with native synced audio for $0.12 (vs $0.96 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 12s 16:9 720p sequence inspired by 'Summer Coastal Cliff Anime Music Video (12s Reference Lock)': 12-second theatrical anime music video along a sunlit white-cliff coastal walkway locking a platinum-haired protagonist in a white summer dress as sea breeze moves her hair and ocean waves crash below. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Creator showcase (2026-12-19, Character Consistency) demonstrating Muse Video 2 (16:9, 12s) — Summer Coastal Cliff Anime Music Video (12s Reference Lock). Original non-English X post summarized in English for the BeatAPI catalog.

— [@Rainandust on X](https://x.com/Rainandust/status/2134291294155378793), 2026-12-19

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
  "prompt": "Cinematic 12s 16:9 720p sequence inspired by '"'"'Summer Coastal Cliff Anime Music Video (12s Reference Lock)'"'"': 12-second theatrical anime music video along a sunlit white-cliff coastal walkway locking a platinum-haired protagonist in a white summer dress as sea breeze moves her hair and ocean waves crash below. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 12,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
