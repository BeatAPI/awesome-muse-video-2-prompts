# French Hyper-Realistic Emotional Testimony Clip (30s)

> **ID**: `mv2-119` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-19` · **Author**: [@SitgesFranck](https://x.com/SitgesFranck/status/2134305743540998328)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-119-french-hyper-realistic-emotional-testimony-clip-30s) · [API Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-119-french-hyper-realistic-emotional-testimony-clip-30s) · [Original X Post](https://x.com/SitgesFranck/status/2134305743540998328)

<a href="https://x.com/SitgesFranck/status/2134305743540998328"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-119-sitgesfranck-8915a5216557.webp" alt="French Hyper-Realistic Emotional Testimony Clip (30s)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p sequence inspired by 'French Hyper-Realistic Emotional Testimony Clip (30s)': solemn 30-second widescreen documentary portrait of a fictional French interviewee speaking softly in natural diffused daylight with lifelike facial micro-expressions. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Context

> Une femme se remémore l'attentat du Bataclan 😞🙏 PS : cette femme n’existe pas . 100% IA. Je viens de générer cette vidéo en quelques secondes avec Meta Muse Vidéo 2 ! Un pas est franchi dans l’hyperréalisme. Nous ne pouvons désormais plus croire tout ce que nous voyons

— [Sir Sean Sitges (@SitgesFranck) on X](https://x.com/SitgesFranck/status/2134305743540998328), 2026-12-19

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
  "prompt": "Cinematic 30s 16:9 720p sequence inspired by '"'"'French Hyper-Realistic Emotional Testimony Clip (30s)'"'"': solemn 30-second widescreen documentary portrait of a fictional French interviewee speaking softly in natural diffused daylight with lifelike facial micro-expressions. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
