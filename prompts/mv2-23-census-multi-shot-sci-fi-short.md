# CENSUS: Multi-Shot Sci-Fi Short Film Sequence

> **ID**: `mv2-23` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Multi-Shot` · **Aspect Ratio**: `16:9` · **Duration**: `10s` · **Date**: `2026-12-16` · **Author**: [@TheoMediaAI](https://x.com/TheoMediaAI/status/2133323165887566283)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-23) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-23) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-23) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-23) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-23) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/TheoMediaAI/status/2133323165887566283)

<a href="https://x.com/TheoMediaAI/status/2133323165887566283"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-23-theomediaai-fa015935b974.webp" alt="CENSUS: Multi-Shot Sci-Fi Short Film Sequence" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Multi-Shot). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 10s) with native synced audio for $0.10 (vs $0.80 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Multi-shot 10s 16:9 720p narrative sequence inspired by 'CENSUS: Multi-Shot Sci-Fi Short Film Sequence': open with an establishing wide shot, cut cleanly to mid-action character motion, and close on an expressive detail shot while maintaining consistent wardrobe, lighting, and synced dialogue/SFX.
~~~~

## Source Post Summary

> Presenting: CENSUS A Short Film in Two Acts, Created with Meta Muse Video 2 I was given early access to Meta's new video model and invited to make a short film with it. With CENSUS, I wanted to build the testing process into the structure of the film itself. Act I showcases the model's Text-to-Video capabilities, while Act II focuses on Image-to-Video and Reference-to-Video. I'll have more details on the channel later this week in my usual behind-the-scenes breakdown. But for now, I hope you enjoy this Census report...

— [@TheoMediaAI on X](https://x.com/TheoMediaAI/status/2133323165887566283), 2026-12-16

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
  "prompt": "Multi-shot 10s 16:9 720p narrative sequence inspired by '"'"'CENSUS: Multi-Shot Sci-Fi Short Film Sequence'"'"': open with an establishing wide shot, cut cleanly to mid-action character motion, and close on an expressive detail shot while maintaining consistent wardrobe, lighting, and synced dialogue/SFX.",
  "duration": 10,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
