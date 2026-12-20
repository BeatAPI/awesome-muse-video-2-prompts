# Agent-Orchestrated Virtual Pop Star Music Video Showcase

> **ID**: `mv2-112` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-19` · **Author**: [@sappyalien](https://x.com/sappyalien/status/2134331750922981432)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-112-agent-orchestrated-virtual-pop-star-music-video) · [API Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-112-agent-orchestrated-virtual-pop-star-music-video) · [Original X Post](https://x.com/sappyalien/status/2134331750922981432)

<a href="https://x.com/sappyalien/status/2134331750922981432"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-112-sappyalien-8511d46d7a27.webp" alt="Agent-Orchestrated Virtual Pop Star Music Video Showcase" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 16:9 720p sequence inspired by 'Agent-Orchestrated Virtual Pop Star Music Video Showcase': 30-second widescreen music-video sequence featuring a hyper-realistic virtual pop star performing under concert stage lighting with crisp synchronized vocals and beat. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Context

> DELIA by @delia_popstar For this video I coordinated swarms of agents to run over days to figure out how to make this as realistic as possible. The swarms used Grok @imagine, @Muse video 2 and Seedance

— [Alesia (@sappyalien) on X](https://x.com/sappyalien/status/2134331750922981432), 2026-12-19

## Reproduce via BeatAPI (cURL)

> Optional multi-reference conditioning: add `"reference_images": ["https://..."]` (1–10 public HTTPS URLs, ≤40 MB each, `$0` surcharge). Video output is 720p with native synced audio.

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/videos/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
  "model": "muse-video-2",
  "prompt": "Cinematic 30s 16:9 720p sequence inspired by '"'"'Agent-Orchestrated Virtual Pop Star Music Video Showcase'"'"': 30-second widescreen music-video sequence featuring a hyper-realistic virtual pop star performing under concert stage lighting with crisp synchronized vocals and beat. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
