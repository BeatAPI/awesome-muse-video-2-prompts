# 7-Reference-Image Record Store Three-Character Drama (30s One-Take)

> **ID**: `mv2-81` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Character Consistency` · **Aspect Ratio**: `4:3` · **Duration**: `30s` · **Date**: `2026-12-19` · **Author**: [@zazzygfx](https://x.com/zazzygfx/status/2134275983691657462)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-81-7-reference-image-record-store-three-character) · [API Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-81-7-reference-image-record-store-three-character) · [Original X Post](https://x.com/zazzygfx/status/2134275983691657462)

<a href="https://x.com/zazzygfx/status/2134275983691657462"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-81-zazzygfx-1c8dca5d6f94.webp" alt="7-Reference-Image Record Store Three-Character Drama (30s One-Take)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Character Consistency). Reproducible on BeatAPI `muse-video-2` at 720p (4:3, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 4:3 720p sequence inspired by '7-Reference-Image Record Store Three-Character Drama (30s One-Take)': 30-second uninterrupted one-take drama inside a cozy vinyl record store featuring three consistent characters exchanging natural dialogue across warm tungsten lighting. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Context

> Same prompt. Same 7 reference images. Two AI video models. A: Muse Video 2 B: HappyWan 30 seconds, one take each, no edits. A short drama scene in a record store with 3 characters and dialogue. Which one did it better, A or B?

— [Zazzy (@zazzygfx) on X](https://x.com/zazzygfx/status/2134275983691657462), 2026-12-19

## Reproduce via BeatAPI (cURL)

> Optional multi-reference conditioning: add `"reference_images": ["https://..."]` (1–10 public HTTPS URLs, ≤40 MB each, `$0` surcharge). Video output is 720p with native synced audio.

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/videos/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
  "model": "muse-video-2",
  "prompt": "Cinematic 30s 4:3 720p sequence inspired by '"'"'7-Reference-Image Record Store Three-Character Drama (30s One-Take)'"'"': 30-second uninterrupted one-take drama inside a cozy vinyl record store featuring three consistent characters exchanging natural dialogue across warm tungsten lighting. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "4:3"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
