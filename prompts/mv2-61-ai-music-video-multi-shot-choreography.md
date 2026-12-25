# AI Music Video Multi-Shot Choreography Potential

> **ID**: `mv2-61` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `16:9` · **Duration**: `10s` · **Date**: `2026-12-17` · **Author**: [@Alex_TCTR](https://x.com/Alex_TCTR/status/2133359897743954140)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-61) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-61) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-61) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-61) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-61) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/Alex_TCTR/status/2133359897743954140)

<a href="https://x.com/Alex_TCTR/status/2133359897743954140"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-61-alex_tctr-d20b5f1d11c3.webp" alt="AI Music Video Multi-Shot Choreography Potential" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 10s) with native synced audio for $0.10 (vs $0.80 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Commercial 10s 16:9 720p product showcase inspired by 'AI Music Video Multi-Shot Choreography Potential': crisp studio and lifestyle lighting preserving packaging details and talent continuity across smooth camera sweeps, paired with punchy synchronized SFX and voice ambience.
~~~~

## Source Post Summary

> A lot of great AI music videos are coming! I'm sure of it now! Tested Meta's Muse Video 2. Took a song from my stash and shot just the chorus. I threw shots of different difficulty at it on purpose: a basement band, a night street, an underpass, a rooftop. Different light, different conditions, a lot of movement. The model holds all of it really well. The motion is VERY good. And it all looks great, as long as you follow the guide. The trick: every musician gets his own audio track. Drums → the drummer. Guitar → the guitarist. Vocal → the singer. How it went: — Lip sync: VERY good. — Drums:...

— [@Alex_TCTR on X](https://x.com/Alex_TCTR/status/2133359897743954140), 2026-12-17

## Reproduce via BeatAPI (cURL)

> Optional multi-reference conditioning: add `"reference_images": ["https://..."]` (1–10 public HTTPS URLs, ≤40 MB each, `$0` surcharge). Output is `720p` with native synchronized spatial audio.

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/videos/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
  "model": "muse-video-2",
  "prompt": "Commercial 10s 16:9 720p product showcase inspired by '"'"'AI Music Video Multi-Shot Choreography Potential'"'"': crisp studio and lifestyle lighting preserving packaging details and talent continuity across smooth camera sweeps, paired with punchy synchronized SFX and voice ambience.",
  "duration": 10,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
