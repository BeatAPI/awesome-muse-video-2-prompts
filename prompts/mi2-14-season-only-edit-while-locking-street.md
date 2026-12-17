# Season-Only Edit While Locking Street Sign Text

> **ID**: `mi2-14` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Infographic & Text` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@XXmanPrompts](https://x.com/XXmanPrompts/status/2133444874309648871)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-14-season-only-edit-while-locking-street) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-14-season-only-edit-while-locking-street) · [Original X Post](https://x.com/XXmanPrompts/status/2133444874309648871)

<a href="https://x.com/XXmanPrompts/status/2133444874309648871"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-14-xxmanprompts-554154e5dc9f.webp" alt="Season-Only Edit While Locking Street Sign Text" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Infographic & Text). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Editorial 16:9 high-resolution infographic and typography render inspired by 'Season-Only Edit While Locking Street Sign Text': razor-sharp legible lettering, structured visual hierarchy, accurate data labels, balanced margins, and crisp studio finish.
~~~~

## Source Post Context

> Muse Image 2 just dropped. My test: change ONLY the season, keep the sign text identical. Most models quietly rewrite the words. AI-generated, results vary by tool. Try both prompts and drop your before/after 👇

— [XXman (@XXmanPrompts) on X](https://x.com/XXmanPrompts/status/2133444874309648871), 2026-12-17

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
  "prompt": "Editorial 16:9 high-resolution infographic and typography render inspired by '"'"'Season-Only Edit While Locking Street Sign Text'"'"': razor-sharp legible lettering, structured visual hierarchy, accurate data labels, balanced margins, and crisp studio finish.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
