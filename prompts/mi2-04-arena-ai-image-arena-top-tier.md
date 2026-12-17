# Arena.ai Image Arena Top-Tier Ranking & Cost Report

> **ID**: `mi2-04` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Benchmark Leaderboard` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-16` · **Author**: [@arena](https://x.com/arena/status/2133339114162512208)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-04-arena-ai-image-arena-top-tier) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-04-arena-ai-image-arena-top-tier) · [Original X Post](https://x.com/arena/status/2133339114162512208)

<a href="https://x.com/arena/status/2133339114162512208"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-04-arena-65574105ec82.webp" alt="Arena.ai Image Arena Top-Tier Ranking &amp; Cost Report" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Benchmark Leaderboard). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
High-precision 16:9 visual benchmark showcase inspired by 'Arena.ai Image Arena Top-Tier Ranking & Cost Report': photorealistic lighting, crisp text legibility, and accurate multi-object composition.
~~~~

## Source Post Context

> Muse Image 2 by @AIatMeta has landed in the Arena. At a median cost per image of $0.01, it has reshaped the Pareto frontier across all three image arenas! In the Text-to-Image Arena, Muse Image 2 scored 1368 pts at a median cost per image of $0.01. This is: - 71% lower than MAI-Image-2.7, for just 10 pts difference - 58% lower than other image models -2.6 Flare (Medium), just 8 pts difference Muse Image 2 landed: - #4 in the Multi Image Edit Arena with 1480 pts - #7 in Single Image Edit with 1459 pts - #7 in Text-to-Image with 1368 pts Congrats to the team @AIatMeta on this release!

— [Arena.ai (@arena) on X](https://x.com/arena/status/2133339114162512208), 2026-12-16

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
  "prompt": "High-precision 16:9 visual benchmark showcase inspired by '"'"'Arena.ai Image Arena Top-Tier Ranking & Cost Report'"'"': photorealistic lighting, crisp text legibility, and accurate multi-object composition.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
