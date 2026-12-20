# Blind 3-Scene Studio Shoot Evaluation (Pilates, Magazine, Pool)

> **ID**: `mi2-79` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Benchmark Leaderboard` · **Aspect Ratio**: `4:3` · **Date**: `2026-12-20` · **Author**: [@sands321_](https://x.com/sands321_/status/2134466359295975501)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-79-blind-3-scene-studio-shoot-evaluation-pilates) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-79-blind-3-scene-studio-shoot-evaluation-pilates) · [Original X Post](https://x.com/sands321_/status/2134466359295975501)

<a href="https://x.com/sands321_/status/2134466359295975501"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-79-sands321_-67cd7b4fb3f7.webp" alt="Blind 3-Scene Studio Shoot Evaluation (Pilates, Magazine, Pool)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-20, category: Benchmark Leaderboard). Reproducible on BeatAPI `muse-image-2` (4:3) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 4:3 visual inspired by 'Blind 3-Scene Studio Shoot Evaluation (Pilates, Magazine, Pool)': 4:3 editorial photography triptych showcasing candid studio mirror lighting, crimson silk magazine typography, and sunlit poolside 35mm film color. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Summary

> Creator showcase (2026-12-20, Benchmark Leaderboard) demonstrating Muse Image 2 (4:3) — Blind 3-Scene Studio Shoot Evaluation (Pilates, Magazine, Pool). Original non-English X post summarized in English for the BeatAPI catalog.

— [@sands321_ on X](https://x.com/sands321_/status/2134466359295975501), 2026-12-20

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
  "prompt": "High-resolution 4:3 visual inspired by '"'"'Blind 3-Scene Studio Shoot Evaluation (Pilates, Magazine, Pool)'"'"': 4:3 editorial photography triptych showcasing candid studio mirror lighting, crimson silk magazine typography, and sunlit poolside 35mm film color. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "4:3"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
