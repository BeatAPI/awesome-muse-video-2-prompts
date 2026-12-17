# Precision Face Swap Preserving Natural Hairline

> **ID**: `mi2-05` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Photo Edit` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@TomLikesRobots](https://x.com/TomLikesRobots/status/2133516805977055387)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-05-precision-face-swap-preserving-natural-hairline) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-05-precision-face-swap-preserving-natural-hairline) · [Original X Post](https://x.com/TomLikesRobots/status/2133516805977055387)

<a href="https://x.com/TomLikesRobots/status/2133516805977055387"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-05-tomlikesrobots-d741ce2ed73f.webp" alt="Precision Face Swap Preserving Natural Hairline" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Photo Edit). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Replace ONLY the face, head, hair, and likeness of the man, preserving his facial structure, brow, nose bridge, and short brown hair with natural receding hairline.
~~~~

## Source Post Context

> Muse image 2 Faceswap test. How does it compare to other leading models? other image models, other video models and other image models. Check out the results and let me know what you think. Which model produces the best results? Maybe now that we can use images on polls I should do a blind test to see which people prefer? Prompt: "Replace ONLY the face, head, hair, and likeness of the man, preserving his facial structure, brow, nose bridge, and short brown hair with natural receding hairline" In this first one. another image model captures the worried expression well but I think Muse has be...

— [TomLikesRobots🤖 (@TomLikesRobots) on X](https://x.com/TomLikesRobots/status/2133516805977055387), 2026-12-17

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
  "prompt": "Replace ONLY the face, head, hair, and likeness of the man, preserving his facial structure, brow, nose bridge, and short brown hair with natural receding hairline.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
