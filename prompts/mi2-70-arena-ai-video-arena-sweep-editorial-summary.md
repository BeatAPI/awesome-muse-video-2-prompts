# Arena.ai Video Arena Sweep Editorial Summary Card

> **ID**: `mi2-70` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Benchmark Leaderboard` · **Aspect Ratio**: `1:1` · **Date**: `2026-12-17` · **Author**: [@EugenioFierro3](https://x.com/EugenioFierro3/status/2133675742546239704)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-70-arena-ai-video-arena-sweep-editorial-summary) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-70-arena-ai-video-arena-sweep-editorial-summary) · [Original X Post](https://x.com/EugenioFierro3/status/2133675742546239704)

<a href="https://x.com/EugenioFierro3/status/2133675742546239704"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-70-eugeniofierro3-6fccada5420f.webp" alt="Arena.ai Video Arena Sweep Editorial Summary Card" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Benchmark Leaderboard). Reproducible on BeatAPI `muse-image-2` (1:1) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 1:1 visual inspired by 'Arena.ai Video Arena Sweep Editorial Summary Card': clean square tech news visual celebrating independent blind-evaluation leaderboard breakthroughs in generative video and image models. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> Meta's Muse Video 2 Takes Over The AI Video Arena Meta just pulled off a surprise upset in AI video generation. Its new Muse Video 2 model shot straight to #1 across every major category on Arena, the independent platform where real people vote blind on which AI output looks better. 🎬 According to Arena's rankings updated on December 16, Muse Video 2 now leads Text-to-Video with 1,595 points, Image-to-Video with 1,580 points, and Video Editing with 1,451 points, outscoring every other model in the race, including offerings from Google, ByteDance, Alibaba and xAI. 📊 The gap is what makes thi...

— [Eugenio Fierro (@EugenioFierro3) on X](https://x.com/EugenioFierro3/status/2133675742546239704), 2026-12-17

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
  "prompt": "High-resolution 1:1 visual inspired by '"'"'Arena.ai Video Arena Sweep Editorial Summary Card'"'"': clean square tech news visual celebrating independent blind-evaluation leaderboard breakthroughs in generative video and image models. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "1:1"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
