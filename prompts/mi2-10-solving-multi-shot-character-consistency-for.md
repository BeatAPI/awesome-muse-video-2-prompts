# Solving Multi-Shot Character Consistency for YouTube

> **ID**: `mi2-10` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Photo Edit` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@Braintivity_X](https://x.com/Braintivity_X/status/2133549166672458051)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-10-solving-multi-shot-character-consistency-for) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-10-solving-multi-shot-character-consistency-for) · [Original X Post](https://x.com/Braintivity_X/status/2133549166672458051)

<a href="https://x.com/Braintivity_X/status/2133549166672458051"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-10-braintivity_x-1d864a1ce53d.webp" alt="Solving Multi-Shot Character Consistency for YouTube" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Photo Edit). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Precision 16:9 photo edit inspired by 'Solving Multi-Shot Character Consistency for YouTube': apply the requested targeted visual change while strictly preserving the subject's identity, lighting continuity, background geometry, and fine textures from the input images.
~~~~

## Source Post Context

> META JUST SOLVED ONE OF THE BIGGEST PROBLEMS WITH AI VIDEO FOR YOUTUBE. Clips that die after a few seconds, and a character who looks like a different person in every shot. Muse Video 2 dropped yesterday and it goes straight at both. What it actually does: > up to 30 seconds from one prompt, with native synced audio > extends any clip from its last frame with no visible cut > takes reference images and voice clips right in the prompt as @Image and @Audio, so your narrator and characters stay the same > edits a video from plain words. Change the look, the camera, the motion or the sound > ro...

— [Mohsin Muntazir (@Braintivity_X) on X](https://x.com/Braintivity_X/status/2133549166672458051), 2026-12-17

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
  "prompt": "Precision 16:9 photo edit inspired by '"'"'Solving Multi-Shot Character Consistency for YouTube'"'"': apply the requested targeted visual change while strictly preserving the subject'"'"'s identity, lighting continuity, background geometry, and fine textures from the input images.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
