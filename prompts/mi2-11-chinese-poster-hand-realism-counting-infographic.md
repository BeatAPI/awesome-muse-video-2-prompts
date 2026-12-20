# Chinese Poster, Hand Realism, Counting & Infographic Test

> **ID**: `mi2-11` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Photorealism` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@timliu92](https://x.com/timliu92/status/2133424287424164341)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-11-chinese-poster-hand-realism-counting-infographic) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-11-chinese-poster-hand-realism-counting-infographic) · [Original X Post](https://x.com/timliu92/status/2133424287424164341)

<a href="https://x.com/timliu92/status/2133424287424164341"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-11-timliu92-f554072a36c0.webp" alt="Chinese Poster, Hand Realism, Counting &amp; Infographic Test" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Photorealism). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Photorealistic 16:9 editorial photograph inspired by 'Chinese Poster, Hand Realism, Counting & Infographic Test': natural skin texture, authentic lens depth of field, physically plausible light falloff, and true-to-life material reflections.
~~~~

## Source Post Summary

> Creator showcase (2026-12-17, Photorealism) demonstrating Muse Image 2 (16:9) — Chinese Poster, Hand Realism, Counting & Infographic Test. Original non-English X post summarized in English for the BeatAPI catalog.

— [@timliu92 on X](https://x.com/timliu92/status/2133424287424164341), 2026-12-17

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
  "prompt": "Photorealistic 16:9 editorial photograph inspired by '"'"'Chinese Poster, Hand Realism, Counting & Infographic Test'"'"': natural skin texture, authentic lens depth of field, physically plausible light falloff, and true-to-life material reflections.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
