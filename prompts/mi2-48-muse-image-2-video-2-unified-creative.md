# Muse Image 2 & Video 2 Unified Creative Agent Launch Brief

> **ID**: `mi2-48` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `4:3` · **Date**: `2026-12-17` · **Author**: [@ApollonVisual](https://x.com/ApollonVisual/status/2133523044417110475)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-48-muse-image-2-video-2-unified-creative) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-48-muse-image-2-video-2-unified-creative) · [Original X Post](https://x.com/ApollonVisual/status/2133523044417110475)

<a href="https://x.com/ApollonVisual/status/2133523044417110475"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-48-apollonvisual-81ae58031e8e.webp" alt="Muse Image 2 &amp; Video 2 Unified Creative Agent Launch Brief" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (4:3) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 4:3 visual inspired by 'Muse Image 2 & Video 2 Unified Creative Agent Launch Brief': clean editorial launch visual illustrating text-to-image concept art feeding directly into multi-scene animated video stories. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> Muse Video 2 and Muse Image 2 Launch Meta announced image and video generation for its Muse agent. CEO Mark Zuckerberg revealed the update in a social media post on Wednesday. Two new models power the features: Muse Video 2 and Muse Image 2. Both models were developed by Meta Superintelligence Labs. Users can create and edit videos and images from prompts inside the Muse app. The video model generates clips up to 30 seconds long. Meta says Muse can string micro-videos into a longer narrative and keep characters consistent across scenes. Generated media can be shared across Meta platforms an...

— [Apollo (@ApollonVisual) on X](https://x.com/ApollonVisual/status/2133523044417110475), 2026-12-17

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
  "prompt": "High-resolution 4:3 visual inspired by '"'"'Muse Image 2 & Video 2 Unified Creative Agent Launch Brief'"'"': clean editorial launch visual illustrating text-to-image concept art feeding directly into multi-scene animated video stories. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "4:3"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
