# Multi-Turn Identity Lock & Natural-Language Edit Overview

> **ID**: `mi2-21` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@Node_Park](https://x.com/Node_Park/status/2133356770060034391)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-21-multi-turn-identity-lock-natural-language) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-21-multi-turn-identity-lock-natural-language) · [Original X Post](https://x.com/Node_Park/status/2133356770060034391)

<a href="https://x.com/Node_Park/status/2133356770060034391"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-21-node_park-c7c05a3fb006.webp" alt="Multi-Turn Identity Lock &amp; Natural-Language Edit Overview" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Production-ready 16:9 hero keyframe inspired by 'Multi-Turn Identity Lock & Natural-Language Edit Overview': crisp subject framing, clean depth separation, and consistent lighting designed to pass directly into Muse Video 2 via reference_images.
~~~~

## Source Post Context

> Meta가 Muse Video 2와 Muse Image 2를 공개함 1. Muse Video 2 여러 장면을 한 번에 만들고, 끝난 영상을 자연스럽게 연장함 “밤으로 바꿔줘”처럼 말로 영상을 고치는 기능도 들어감 화면과 맞는 소리까지 같이 생성함 2. Muse Image 2 글에서 이미지를 만들 때 실사감을 높였음 한 장에서 원하는 부분만 정밀하게 고칠 수 있음 여러 번 고쳐도 같은 인물처럼 유지하는 쪽을 강화했음 3. Muse와 붙는 지점 Muse에 아이디어를 던지고, Image 2로 장면을 잡고, Video 2로 움직이는 흐름이 가능해짐 지금은 Meta Model API, Muse, Meta 앱에 순차 배포 중임 다만 가격과 사용량 제한은 아직 안 나왔음 한국 계정에서 바로 열리는지도 확인이 필요함 저는 직접 써본 뒤 제작 시간과 실패 횟수를 재볼 생각임 모델 성능보다 작업 흐름이 얼마나 짧아지는지가 더 궁금함

— [노드팍 (@Node_Park) on X](https://x.com/Node_Park/status/2133356770060034391), 2026-12-17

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
  "prompt": "Production-ready 16:9 hero keyframe inspired by '"'"'Multi-Turn Identity Lock & Natural-Language Edit Overview'"'"': crisp subject framing, clean depth separation, and consistent lighting designed to pass directly into Muse Video 2 via reference_images.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
