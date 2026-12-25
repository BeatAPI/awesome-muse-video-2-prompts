# FINDERS KEEPERS: Early-Access Narrative Short

> **ID**: `mv2-35` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Multi-Shot` · **Aspect Ratio**: `16:9` · **Duration**: `10s` · **Date**: `2026-12-17` · **Author**: [@juliewdesign_](https://x.com/juliewdesign_/status/2133436198286704971)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-35) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-35) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-35) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-35) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-35) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/juliewdesign_/status/2133436198286704971)

<a href="https://x.com/juliewdesign_/status/2133436198286704971"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-35-juliewdesign_-a2877eb54500.webp" alt="FINDERS KEEPERS: Early-Access Narrative Short" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Multi-Shot). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 10s) with native synced audio for $0.10 (vs $0.80 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Multi-shot 10s 16:9 720p narrative sequence inspired by 'FINDERS KEEPERS: Early-Access Narrative Short': open with an establishing wide shot, cut cleanly to mid-action character motion, and close on an expressive detail shot while maintaining consistent wardrobe, lighting, and synced dialogue/SFX.
~~~~

## Source Post Summary

> FINDERS KEEPERS I was invited to partner with @meta with early access to muse image 2 and muse video 2 via API for testing ✨ an image generator is always my first step in any creative process, and coincidentally also my favourite way of testing new models – like, can I carry my aesthetic over? cause that's usually my personal stamp of approval 😏 really loved how well the aesthetic translated and how familiar the whole process felt, from storyboarding with images first to animating the videos based on them ✨ especially loved the sense of physicality, the textures and the little nuances in ch...

— [@juliewdesign_ on X](https://x.com/juliewdesign_/status/2133436198286704971), 2026-12-17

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
  "prompt": "Multi-shot 10s 16:9 720p narrative sequence inspired by '"'"'FINDERS KEEPERS: Early-Access Narrative Short'"'"': open with an establishing wide shot, cut cleanly to mid-action character motion, and close on an expressive detail shot while maintaining consistent wardrobe, lighting, and synced dialogue/SFX.",
  "duration": 10,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
