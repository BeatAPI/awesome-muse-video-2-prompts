# Three-Scene Character Day-in-the-Life From One Image

> **ID**: `mv2-38` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Multi-Shot` · **Aspect Ratio**: `16:9` · **Duration**: `14s` · **Date**: `2026-12-17` · **Author**: [@50yoyoyoyo](https://x.com/50yoyoyoyo/status/2133401810748747945)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-38) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-38) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-38) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-38) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-38) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/50yoyoyoyo/status/2133401810748747945)

<a href="https://x.com/50yoyoyoyo/status/2133401810748747945"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-38-50yoyoyoyo-7cc240f19af6.webp" alt="Three-Scene Character Day-in-the-Life From One Image" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Multi-Shot). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 14s) with native synced audio for $0.14 (vs $1.12 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Multi-shot 14s 16:9 720p narrative sequence inspired by 'Three-Scene Character Day-in-the-Life From One Image': open with an establishing wide shot, cut cleanly to mid-action character motion, and close on an expressive detail shot while maintaining consistent wardrobe, lighting, and synced dialogue/SFX.
~~~~

## Source Post Summary

> Creator showcase (2026-12-17, Multi-Shot) demonstrating Muse Video 2 (16:9, 14s) — Three-Scene Character Day-in-the-Life From One Image. Original non-English X post summarized in English for the BeatAPI catalog.

— [@50yoyoyoyo on X](https://x.com/50yoyoyoyo/status/2133401810748747945), 2026-12-17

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
  "prompt": "Multi-shot 14s 16:9 720p narrative sequence inspired by '"'"'Three-Scene Character Day-in-the-Life From One Image'"'"': open with an establishing wide shot, cut cleanly to mid-action character motion, and close on an expressive detail shot while maintaining consistent wardrobe, lighting, and synced dialogue/SFX.",
  "duration": 14,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
