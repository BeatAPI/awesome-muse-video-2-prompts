# Photorealism & Prompt Adherence Blind Evaluation

> **ID**: `mi2-37` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Photorealism` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@ImageGardener](https://x.com/ImageGardener/status/2133468912540954726)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-37-photorealism-prompt-adherence-blind-evaluation) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-37-photorealism-prompt-adherence-blind-evaluation) · [Original X Post](https://x.com/ImageGardener/status/2133468912540954726)

<a href="https://x.com/ImageGardener/status/2133468912540954726"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-37-imagegardener-0fe978948867.webp" alt="Photorealism &amp; Prompt Adherence Blind Evaluation" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Photorealism). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Photorealistic 16:9 editorial photograph inspired by 'Photorealism & Prompt Adherence Blind Evaluation': natural skin texture, authentic lens depth of field, physically plausible light falloff, and true-to-life material reflections.
~~~~

## Source Post Context

> As we expected, Muse Image 2 is out. I tested it against other image models and anonymous Arena models, the mystery model that surfaced on LMArena about a month ago. I’m calling it now: we’ll see other image models within the next two or three weeks.

— [The Image Gardener (@ImageGardener) on X](https://x.com/ImageGardener/status/2133468912540954726), 2026-12-17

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
  "prompt": "Photorealistic 16:9 editorial photograph inspired by '"'"'Photorealism & Prompt Adherence Blind Evaluation'"'"': natural skin texture, authentic lens depth of field, physically plausible light falloff, and true-to-life material reflections.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
