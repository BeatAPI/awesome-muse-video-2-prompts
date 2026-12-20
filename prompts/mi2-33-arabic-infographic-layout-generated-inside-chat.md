# Arabic Infographic Layout Generated Inside Chat

> **ID**: `mi2-33` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Infographic & Text` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@Als3ditec](https://x.com/Als3ditec/status/2133458422544691363)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-33-arabic-infographic-layout-generated-inside-chat) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-33-arabic-infographic-layout-generated-inside-chat) · [Original X Post](https://x.com/Als3ditec/status/2133458422544691363)

<a href="https://x.com/Als3ditec/status/2133458422544691363"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-33-als3ditec-f442bf49befd.webp" alt="Arabic Infographic Layout Generated Inside Chat" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Infographic & Text). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Editorial 16:9 high-resolution infographic and typography render inspired by 'Arabic Infographic Layout Generated Inside Chat': razor-sharp legible lettering, structured visual hierarchy, accurate data labels, balanced margins, and crisp studio finish.
~~~~

## Source Post Context

> تصدقون أن هالتصميم سويته من داخل محادثة واتساب؟ 🔥 جربت نموذج Muse Image 2 الجديد من ميتا، وطلبت منه تصميم إنفوجرافيك يشرح ميزة توليد الصور داخل واتساب نفسه، وهذه كانت النتيجة! بدون ما أطلع من المحادثة أو أستخدم أي برنامج تصميم. كيف تشوفون جودة التصميم والكتابة باللغة العربية مبدئياً؟ وكم تعطونه من 10؟ 👀 #WhatsApp #Muse #Meta #الذكاء_الاصطناعي #تقنية

— [هشام السعدي 🇴🇲 (@Als3ditec) on X](https://x.com/Als3ditec/status/2133458422544691363), 2026-12-17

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
  "prompt": "Editorial 16:9 high-resolution infographic and typography render inspired by '"'"'Arabic Infographic Layout Generated Inside Chat'"'"': razor-sharp legible lettering, structured visual hierarchy, accurate data labels, balanced margins, and crisp studio finish.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
