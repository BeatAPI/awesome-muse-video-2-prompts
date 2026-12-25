# Square 1:1 Outfit-Check Realism & API Cost Comparison (8s)

> **ID**: `mv2-195` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `1:1` · **Duration**: `8s` · **Date**: `2026-12-20` · **Author**: [@gianlucasrgnt](https://x.com/gianlucasrgnt/status/2134558150561071569)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-195) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-195) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-195) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-195) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-195) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/gianlucasrgnt/status/2134558150561071569)

<a href="https://x.com/gianlucasrgnt/status/2134558150561071569"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-195-gianlucasrgnt-ffcd8a20c0e5.webp" alt="Square 1:1 Outfit-Check Realism &amp; API Cost Comparison (8s)" width="100%" /></a>

## Technical Notes

Verified X creator sighting (2026-12-20, Cinematic Audio) reproducible on BeatAPI `muse-video-2` at $0.01/sec (87.5% off Meta official $0.08/sec; 8s = $0.08). Supports 1-10 `reference_images` at $0 surcharge; output is 720p with always-on native audio.

## Reproducible Prompt

~~~~text
Cinematic 8s 1:1 720p Muse Video 2 shot inspired by 'Square 1:1 Outfit-Check Realism & API Cost Comparison (8s)': 8-second square 1:1 fashion outfit-check clip with natural fabric drape, realistic indoor daylight, and authentic room sound, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.
~~~~

## Source Post Summary

> Side-by-side outfit-check test evaluating Muse Video 2's 720p realism and lower API per-minute unit cost versus another AI video model.

— [@gianlucasrgnt on X](https://x.com/gianlucasrgnt/status/2134558150561071569), 2026-12-20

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
  "prompt": "Cinematic 8s 1:1 720p Muse Video 2 shot inspired by '"'"'Square 1:1 Outfit-Check Realism & API Cost Comparison (8s)'"'"': 8-second square 1:1 fashion outfit-check clip with natural fabric drape, realistic indoor daylight, and authentic room sound, rendered with stable subject identity, believable physical motion, and native synchronized spatial audio.",
  "duration": 8,
  "aspect_ratio": "1:1"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
