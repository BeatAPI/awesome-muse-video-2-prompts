# Stylized Pop-Culture Character Realism Render Test

> **ID**: `mi2-78` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Photorealism` · **Aspect Ratio**: `3:4` · **Date**: `2026-12-19` · **Author**: [@r0b3r7jcr055](https://x.com/r0b3r7jcr055/status/2134404990139847036)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-78-stylized-pop-culture-character-realism-render-test) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-78-stylized-pop-culture-character-realism-render-test) · [Original X Post](https://x.com/r0b3r7jcr055/status/2134404990139847036)

<a href="https://x.com/r0b3r7jcr055/status/2134404990139847036"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-78-r0b3r7jcr055-eed400061928.webp" alt="Stylized Pop-Culture Character Realism Render Test" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Photorealism). Reproducible on BeatAPI `muse-image-2` (3:4) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 3:4 visual inspired by 'Stylized Pop-Culture Character Realism Render Test': 3:4 highly detailed cinematic character portrait combining realistic skin lighting, rich costume material textures, and dramatic studio backlighting. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> Muse Image 2 stylized character photorealism render test.

— [Robert James Cross (@r0b3r7jcr055) on X](https://x.com/r0b3r7jcr055/status/2134404990139847036), 2026-12-19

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
  "prompt": "High-resolution 3:4 visual inspired by '"'"'Stylized Pop-Culture Character Realism Render Test'"'"': 3:4 highly detailed cinematic character portrait combining realistic skin lighting, rich costume material textures, and dramatic studio backlighting. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "3:4"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
