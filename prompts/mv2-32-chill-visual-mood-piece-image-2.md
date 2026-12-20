# Chill Visual Mood Piece (Image 2 -> Video 2)

> **ID**: `mv2-32` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-17` · **Author**: [@imhaotian](https://x.com/imhaotian/status/2133435065686483406)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-32-chill-visual-mood-piece-image-2) · [API Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-32-chill-visual-mood-piece-image-2) · [Original X Post](https://x.com/imhaotian/status/2133435065686483406)

<a href="https://x.com/imhaotian/status/2133435065686483406"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-32-imhaotian-db1b31bdc95b.webp" alt="Chill Visual Mood Piece (Image 2 -&gt; Video 2)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p sequence inspired by 'Chill Visual Mood Piece (Image 2 -> Video 2)': natural handheld camera movement, lifelike lighting and texture, paired with rich synchronized spatial sound effects and ambient atmosphere.
~~~~

## Source Post Context

> too much excitement and fun, here's something chill visual: muse video 2 and muse image 2 music: custom soundtrack

— [Haotian Liu (@imhaotian) on X](https://x.com/imhaotian/status/2133435065686483406), 2026-12-17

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
  "prompt": "Cinematic 30s 16:9 720p sequence inspired by '"'"'Chill Visual Mood Piece (Image 2 -> Video 2)'"'"': natural handheld camera movement, lifelike lighting and texture, paired with rich synchronized spatial sound effects and ambient atmosphere.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
