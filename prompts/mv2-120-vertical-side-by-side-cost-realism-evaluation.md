# Vertical Side-by-Side Cost & Realism Evaluation (12s)

> **ID**: `mv2-120` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `9:16` · **Duration**: `12s` · **Date**: `2026-12-19` · **Author**: [@simonecanciello](https://x.com/simonecanciello/status/2134343104379629788)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-120-vertical-side-by-side-cost-realism-evaluation) · [API Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-120-vertical-side-by-side-cost-realism-evaluation) · [Original X Post](https://x.com/simonecanciello/status/2134343104379629788)

<a href="https://x.com/simonecanciello/status/2134343104379629788"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-120-simonecanciello-706fcbb5409c.webp" alt="Vertical Side-by-Side Cost &amp; Realism Evaluation (12s)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 12s) with native synced audio for $0.12 (vs $0.96 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 12s 9:16 720p sequence inspired by 'Vertical Side-by-Side Cost & Realism Evaluation (12s)': 12-second vertical live-action clip demonstrating sharp texture fidelity, stable lighting, and synchronized ambient sound at $0.01/sec on BeatAPI. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Context

> muse video 2 vs seedance 2.6. left: muse $0 right: seedance $1.56 seedance costs $0.13/sec via API while muse is $0 on the app. which one is better?

— [Simone Canc (@simonecanciello) on X](https://x.com/simonecanciello/status/2134343104379629788), 2026-12-19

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
  "prompt": "Cinematic 12s 9:16 720p sequence inspired by '"'"'Vertical Side-by-Side Cost & Realism Evaluation (12s)'"'"': 12-second vertical live-action clip demonstrating sharp texture fidelity, stable lighting, and synchronized ambient sound at $0.01/sec on BeatAPI. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 12,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
