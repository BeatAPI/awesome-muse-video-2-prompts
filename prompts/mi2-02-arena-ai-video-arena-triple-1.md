# Arena.ai Video Arena Triple #1 Announcement

> **ID**: `mi2-02` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Benchmark Leaderboard` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-16` · **Author**: [@arena](https://x.com/arena/status/2133330905263702017)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-02-arena-ai-video-arena-triple-1) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-02-arena-ai-video-arena-triple-1) · [Original X Post](https://x.com/arena/status/2133330905263702017)

<a href="https://x.com/arena/status/2133330905263702017"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-02-arena-ddcca5f59e12.webp" alt="Arena.ai Video Arena Triple #1 Announcement" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Benchmark Leaderboard). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
High-precision 16:9 visual benchmark showcase inspired by 'Arena.ai Video Arena Triple #1 Announcement': photorealistic lighting, crisp text legibility, and accurate multi-object composition.
~~~~

## Source Post Context

> Big news: There is a new #1 in the Video Arena, Muse Video 2 by @AIatMeta! - #1 in Text-to-Video with 1595 pts: +56 ahead of other leading video models at #2 - #1 in Image-to-Video with 1580 pts: +72 ahead of other leading video models at #2 - #1 in Video Edit with 1451 pts: +27 ahead of other video models at #2 Stay tuned for Muse Video 2’s median cost per task, and scores for Muse Image 2 coming soon! Congrats to the team @AIatMeta on this release!

— [Arena.ai (@arena) on X](https://x.com/arena/status/2133330905263702017), 2026-12-16

## Reproduce via BeatAPI (cURL)

> Optional multi-reference editing: add `"images": ["https://..."]` (1–10 public HTTPS URLs, ≤40 MB each, `$0` surcharge). Note the field name is `images`, not `reference_images`.

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/images/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
  "model": "muse-image-2",
  "prompt": "High-precision 16:9 visual benchmark showcase inspired by '"'"'Arena.ai Video Arena Triple #1 Announcement'"'"': photorealistic lighting, crisp text legibility, and accurate multi-object composition.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
