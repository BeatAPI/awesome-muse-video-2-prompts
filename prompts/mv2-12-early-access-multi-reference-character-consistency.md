# Early-Access Multi-Reference Character Consistency Test

> **ID**: `mv2-12` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Character Consistency` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-16` · **Author**: [@techhalla](https://x.com/techhalla/status/2133323010308477261)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-12) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-12) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-12) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-12) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-12) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/techhalla/status/2133323010308477261)

<a href="https://x.com/techhalla/status/2133323010308477261"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-12-techhalla-4b18d667d643.webp" alt="Early-Access Multi-Reference Character Consistency Test" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Character Consistency). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Reference-guided 30s 16:9 720p character sequence inspired by 'Early-Access Multi-Reference Character Consistency Test': lock the subject's facial features, hair, and outfit from reference_images across dynamic camera tracking and natural movement with synchronized ambient audio.
~~~~

## Source Post Summary

> Meta just dropped Muse Video 2 and I've spent the last few days testing it in early access.. and now I can tell you the AI video race just got a lot more interesting! What makes it different + my full workflow for creating music videos like this one 👇 What stood out to me: • This model is genuinely smart. It can actually solve problems on its own (I'll show you some examples soon) • Spatial understanding unlike anything I've seen in other video models • Incredible understanding of culture and time periods. Everything feels authentic and in the right place. No weird artifacts • Huge potentia...

— [@techhalla on X](https://x.com/techhalla/status/2133323010308477261), 2026-12-16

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
  "prompt": "Reference-guided 30s 16:9 720p character sequence inspired by '"'"'Early-Access Multi-Reference Character Consistency Test'"'"': lock the subject'"'"'s facial features, hair, and outfit from reference_images across dynamic camera tracking and natural movement with synchronized ambient audio.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
