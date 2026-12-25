# High-Impact Anime Boss Battle Vertical Action Sequence

> **ID**: `mv2-95` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Anime & Stylized` · **Aspect Ratio**: `9:16` · **Duration**: `28s` · **Date**: `2026-12-19` · **Author**: [@hirenthakore](https://x.com/hirenthakore/status/2134346482333405616)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-95) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-95) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-95) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-95) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-95) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/hirenthakore/status/2134346482333405616)

<a href="https://x.com/hirenthakore/status/2134346482333405616"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-95-hirenthakore-c5997a8131fb.webp" alt="High-Impact Anime Boss Battle Vertical Action Sequence" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Anime & Stylized). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 28s) with native synced audio for $0.28 (vs $2.24 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 28s 9:16 720p sequence inspired by 'High-Impact Anime Boss Battle Vertical Action Sequence': high-octane 28-second vertical anime battle scene with explosive energy auras, rapid camera whip-pans, impact debris, and thunderous synced sound design. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Summary

> amazed by muse video 2 Goku vs Brolly

— [@hirenthakore on X](https://x.com/hirenthakore/status/2134346482333405616), 2026-12-19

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
  "prompt": "Cinematic 28s 9:16 720p sequence inspired by '"'"'High-Impact Anime Boss Battle Vertical Action Sequence'"'"': high-octane 28-second vertical anime battle scene with explosive energy auras, rapid camera whip-pans, impact debris, and thunderous synced sound design. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 28,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
