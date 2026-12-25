# End-to-End Creative Film Workflow Showcase

> **ID**: `mv2-06` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Official Launch` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-16` · **Author**: [@AIatMeta](https://x.com/AIatMeta/status/2133323393197887676)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-06) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-06) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-06) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-06) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-06) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/AIatMeta/status/2133323393197887676)

<a href="https://x.com/AIatMeta/status/2133323393197887676"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-06-aiatmeta-005635443729.webp" alt="End-to-End Creative Film Workflow Showcase" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Official Launch). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p showcase inspired by 'End-to-End Creative Film Workflow Showcase': sweeping establishing shot transitioning into intimate character action with cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Introducing Muse Video 2 and Muse Image 2, our most capable media models yet, built to take creation from initial ideas to complete films. Designed to work together across the full creative workflow: 🎬 Muse Video 2 brings multi-shot generation, seamless video extension, and natural-language video-to-video editing with synchronized native audio. 🖼️ Muse Image 2 advances text-to-image realism, precise single-image editing, and multi-turn identity preservation. We’re starting to roll out Muse Video 2 and Muse Image 2 in Meta Model API, @Muse, and across our apps. Learn more about these models...

— [@AIatMeta on X](https://x.com/AIatMeta/status/2133323393197887676), 2026-12-16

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
  "prompt": "Cinematic 30s 16:9 720p showcase inspired by '"'"'End-to-End Creative Film Workflow Showcase'"'"': sweeping establishing shot transitioning into intimate character action with cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
