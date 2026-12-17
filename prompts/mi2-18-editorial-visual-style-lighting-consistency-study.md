# Editorial Visual Style & Lighting Consistency Study

> **ID**: `mi2-18` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Photo Edit` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@Jaidcel](https://x.com/Jaidcel/status/2133441843685917022)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-18-editorial-visual-style-lighting-consistency-study) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-18-editorial-visual-style-lighting-consistency-study) · [Original X Post](https://x.com/Jaidcel/status/2133441843685917022)

<a href="https://x.com/Jaidcel/status/2133441843685917022"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-18-jaidcel-46e643b47c7f.webp" alt="Editorial Visual Style &amp; Lighting Consistency Study" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Photo Edit). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Precision 16:9 photo edit inspired by 'Editorial Visual Style & Lighting Consistency Study': apply the requested targeted visual change while strictly preserving the subject's identity, lighting continuity, background geometry, and fine textures from the input images.
~~~~

## Source Post Context

> style generation study Muse Image 2 release day edition

— [Jaid (@Jaidcel) on X](https://x.com/Jaidcel/status/2133441843685917022), 2026-12-17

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
  "prompt": "Precision 16:9 photo edit inspired by '"'"'Editorial Visual Style & Lighting Consistency Study'"'"': apply the requested targeted visual change while strictly preserving the subject'"'"'s identity, lighting continuity, background geometry, and fine textures from the input images.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
