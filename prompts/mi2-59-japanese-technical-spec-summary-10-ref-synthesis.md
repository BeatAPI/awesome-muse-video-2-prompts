# Japanese Technical Spec Summary: 10-Ref Synthesis & 4.6MP Output

> **ID**: `mi2-59` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@old_pgmrs_will](https://x.com/old_pgmrs_will/status/2133354819482218509)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-59-japanese-technical-spec-summary-10-ref-synthesis) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-59-japanese-technical-spec-summary-10-ref-synthesis) · [Original X Post](https://x.com/old_pgmrs_will/status/2133354819482218509)

<a href="https://x.com/old_pgmrs_will/status/2133354819482218509"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-59-old_pgmrs_will-ac7067bd6883.webp" alt="Japanese Technical Spec Summary: 10-Ref Synthesis &amp; 4.6MP Output" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (16:9) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 16:9 visual inspired by 'Japanese Technical Spec Summary: 10-Ref Synthesis & 4.6MP Output': structured widescreen technical overview card highlighting 10-image multi-reference compositing, localized natural-language editing, and sharp typography. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Summary

> Creator showcase (2026-12-17, Image -> Video Workflow) demonstrating Muse Image 2 (16:9) — Japanese Technical Spec Summary: 10-Ref Synthesis & 4.6MP Output. Original non-English X post summarized in English for the BeatAPI catalog.

— [@old_pgmrs_will on X](https://x.com/old_pgmrs_will/status/2133354819482218509), 2026-12-17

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
  "prompt": "High-resolution 16:9 visual inspired by '"'"'Japanese Technical Spec Summary: 10-Ref Synthesis & 4.6MP Output'"'"': structured widescreen technical overview card highlighting 10-image multi-reference compositing, localized natural-language editing, and sharp typography. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
