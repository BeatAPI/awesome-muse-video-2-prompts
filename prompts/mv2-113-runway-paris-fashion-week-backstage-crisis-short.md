# Runway: Paris Fashion Week Backstage Crisis Short Film

> **ID**: `mv2-113` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Multi-Shot` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-19` · **Author**: [@WorldEverett](https://x.com/WorldEverett/status/2134287944647139789)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-113-runway-paris-fashion-week-backstage-crisis-short) · [API Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-113-runway-paris-fashion-week-backstage-crisis-short) · [Original X Post](https://x.com/WorldEverett/status/2134287944647139789)

<a href="https://x.com/WorldEverett/status/2134287944647139789"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-113-worldeverett-ca082bf0784b.webp" alt="Runway: Paris Fashion Week Backstage Crisis Short Film" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Multi-Shot). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p sequence inspired by 'Runway: Paris Fashion Week Backstage Crisis Short Film': 30-second cinematic narrative short inside a frantic Paris fashion show backstage right before lights cut out, featuring handheld urgency, dramatic lighting, and realistic crowd chatter. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Context

> “Runway” - AI Short (Muse Video 2) I challenged myself to make a short film about a fashion designer’s runway debut in Paris... but nothing goes according to plan: the opening model is stuck in traffic, and the lights go out just minutes before showtime. One of the coolest shots I pulled off was a continuous 60-second take, with people moving in and out of frame as the camera follows the designer through the backstage chaos. Muse Video 2’s video extensions worked really well, and I was surprised by how smoothly the audio carried over from one generation to the next. I made Runway while part...

— [Everett World (@WorldEverett) on X](https://x.com/WorldEverett/status/2134287944647139789), 2026-12-19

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
  "prompt": "Cinematic 30s 16:9 720p sequence inspired by '"'"'Runway: Paris Fashion Week Backstage Crisis Short Film'"'"': 30-second cinematic narrative short inside a frantic Paris fashion show backstage right before lights cut out, featuring handheld urgency, dramatic lighting, and realistic crowd chatter. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
