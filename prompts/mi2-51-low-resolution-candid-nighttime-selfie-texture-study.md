# Low-Resolution Candid Nighttime Selfie Texture Study

> **ID**: `mi2-51` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Photorealism` · **Aspect Ratio**: `9:16` · **Date**: `2026-12-19` · **Author**: [@CratePW](https://x.com/CratePW/status/2134421501801558022)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-51-low-resolution-candid-nighttime-selfie-texture-study) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-51-low-resolution-candid-nighttime-selfie-texture-study) · [Original X Post](https://x.com/CratePW/status/2134421501801558022)

<a href="https://x.com/CratePW/status/2134421501801558022"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-51-cratepw-89e78f45d420.webp" alt="Low-Resolution Candid Nighttime Selfie Texture Study" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Photorealism). Reproducible on BeatAPI `muse-image-2` (9:16) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 9:16 visual inspired by 'Low-Resolution Candid Nighttime Selfie Texture Study': low-resolution candid smartphone selfie of a calm young woman with dark hair and bangs looking directly at the lens under warm dim ambient interior lighting, subtle motion softness and authentic sensor grain. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> MUSE IMAGE 2 candid low-resolution nighttime selfie realism study with natural bangs, calm direct gaze, and warm ambient lighting.

— [crate (@CratePW) on X](https://x.com/CratePW/status/2134421501801558022), 2026-12-19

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
  "prompt": "High-resolution 9:16 visual inspired by '"'"'Low-Resolution Candid Nighttime Selfie Texture Study'"'"': low-resolution candid smartphone selfie of a calm young woman with dark hair and bangs looking directly at the lens under warm dim ambient interior lighting, subtle motion softness and authentic sensor grain. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
