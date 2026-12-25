# Dual-Pistol Gun-Fu Boss Battle Character Reference (27s)

> **ID**: `mv2-155` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Character Consistency` · **Aspect Ratio**: `16:9` · **Duration**: `27s` · **Date**: `2026-12-20` · **Author**: [@lucky_note_lab](https://x.com/lucky_note_lab/status/2134479101578912134)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-155) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-155) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-155) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-155) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-155) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/lucky_note_lab/status/2134479101578912134)

<a href="https://x.com/lucky_note_lab/status/2134479101578912134"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-155-lucky_note_lab-d30ae1fbd8af.webp" alt="Dual-Pistol Gun-Fu Boss Battle Character Reference (27s)" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-20, Character Consistency) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 27s = $0.27). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 27s 16:9 720p Muse Video 2 shot inspired by 'Dual-Pistol Gun-Fu Boss Battle Character Reference (27s)': 27-second widescreen gun-fu action sequence featuring a consistent dual-pistol protagonist dodging in bullet time before detonating a giant mechanical boss, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Japanese creator 27-second action sequence combining character identity lock, bullet-time gun-fu choreography, and a giant mecha boss climax.

— [@lucky_note_lab on X](https://x.com/lucky_note_lab/status/2134479101578912134), 2026-12-20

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
  "prompt": "Cinematic 27s 16:9 720p Muse Video 2 shot inspired by '"'"'Dual-Pistol Gun-Fu Boss Battle Character Reference (27s)'"'"': 27-second widescreen gun-fu action sequence featuring a consistent dual-pistol protagonist dodging in bullet time before detonating a giant mechanical boss, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 27,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
