# Designed Together: 10-Reference Image 2 to Synced Video 2

> **ID**: `mi2-88` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `1:1` · **Date**: `2026-12-16` · **Author**: [@_jayyy18_13k](https://x.com/_jayyy18_13k/status/2133345781310767560)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-88-designed-together-10-reference-image-2-to) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-88-designed-together-10-reference-image-2-to) · [Original X Post](https://x.com/_jayyy18_13k/status/2133345781310767560)

<a href="https://x.com/_jayyy18_13k/status/2133345781310767560"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-88-_jayyy18_13k-da4e1c0c5d67.webp" alt="Designed Together: 10-Reference Image 2 to Synced Video 2" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-16, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (1:1) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 1:1 visual inspired by 'Designed Together: 10-Reference Image 2 to Synced Video 2': square showcase visual demonstrating seamless visual continuity from multi-reference still synthesis to animated motion. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> meta dropped Muse Image 2 and Muse Video 2 and interesting part is that they're designed to work together Muse Image 2 can combine up to 10 reference images, while Muse Video 2 can turn those ideas into videos with synchronized audio, continue existing clips, and even edit specific scenes developers can already access both through Meta Model API and Muse Code they're also rolling out across Instagram, WhatsApp and Edits

— [Jaysen♨️ (@_jayyy18_13k) on X](https://x.com/_jayyy18_13k/status/2133345781310767560), 2026-12-16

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
  "prompt": "High-resolution 1:1 visual inspired by '"'"'Designed Together: 10-Reference Image 2 to Synced Video 2'"'"': square showcase visual demonstrating seamless visual continuity from multi-reference still synthesis to animated motion. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "1:1"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
