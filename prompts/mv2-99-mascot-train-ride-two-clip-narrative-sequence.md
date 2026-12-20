# Mascot Train Ride Two-Clip Narrative Sequence

> **ID**: `mv2-99` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `9:16` · **Duration**: `24s` · **Date**: `2026-12-17` · **Author**: [@MeatMETAc](https://x.com/MeatMETAc/status/2133369759034974654)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-99-mascot-train-ride-two-clip-narrative-sequence) · [API Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-99-mascot-train-ride-two-clip-narrative-sequence) · [Original X Post](https://x.com/MeatMETAc/status/2133369759034974654)

<a href="https://x.com/MeatMETAc/status/2133369759034974654"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-99-meatmetac-c31f37716b42.webp" alt="Mascot Train Ride Two-Clip Narrative Sequence" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 24s) with native synced audio for $0.24 (vs $1.92 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 24s 9:16 720p sequence inspired by 'Mascot Train Ride Two-Clip Narrative Sequence': charming vertical narrative clip following a whimsical mascot character riding a commuter train with gentle carriage rumble, warm window light, and steady character design. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Context

> First project with Muse Video 2. Short and simple video as a test. Jolly on a train. Had a better experience with Muse Video 2 than ChatGPT video. Muse made less mistakes and followed direction better. It struggled with one 30 second shot so I split it into two shorter clips. 10 second clips may be the best route. I can see this potentially doing some of the same work as Seedance 2.5 or HappyWan Prime. Made with the monthly Muse sub, not the API.

— [Meat (@MeatMETAc) on X](https://x.com/MeatMETAc/status/2133369759034974654), 2026-12-17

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
  "prompt": "Cinematic 24s 9:16 720p sequence inspired by '"'"'Mascot Train Ride Two-Clip Narrative Sequence'"'"': charming vertical narrative clip following a whimsical mascot character riding a commuter train with gentle carriage rumble, warm window light, and steady character design. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 24,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
