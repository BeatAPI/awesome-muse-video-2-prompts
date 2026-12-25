# Jiangnan Water Town Hanfu Historical Realism Showcase (30s)

> **ID**: `mv2-123` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Historical Realism` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-18` · **Author**: [@lxuao](https://x.com/lxuao/status/2133764581973737483)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-123) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-123) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-123) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-123) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-123) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/lxuao/status/2133764581973737483)

<a href="https://x.com/lxuao/status/2133764581973737483"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-123-lxuao-5f93265fb505.webp" alt="Jiangnan Water Town Hanfu Historical Realism Showcase (30s)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Historical Realism). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p sequence inspired by 'Jiangnan Water Town Hanfu Historical Realism Showcase (30s)': 30-second widescreen historical scene of a young woman in pale-blue silk Hanfu standing beside a wooden canal railing in a misty Jiangnan water town with stone bridges, wooden boats, and gentle water ambience. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Creator showcase (2026-12-18, Historical Realism) demonstrating Muse Video 2 (16:9, 30s) — Jiangnan Water Town Hanfu Historical Realism Showcase (30s). Original non-English X post summarized in English for the BeatAPI catalog.

— [@lxuao on X](https://x.com/lxuao/status/2133764581973737483), 2026-12-18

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
  "prompt": "Cinematic 30s 16:9 720p sequence inspired by '"'"'Jiangnan Water Town Hanfu Historical Realism Showcase (30s)'"'"': 30-second widescreen historical scene of a young woman in pale-blue silk Hanfu standing beside a wooden canal railing in a misty Jiangnan water town with stone bridges, wooden boats, and gentle water ambience. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
