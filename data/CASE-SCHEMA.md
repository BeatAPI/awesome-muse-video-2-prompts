# `data/cases.json` Schema (`awesome-muse-video-2-prompts`)

Each entry in `data/cases.json` represents one verified **Meta Muse Video 2** (`muse-video-2`) X sighting:

| Field | Type | Constraints |
| --- | --- | --- |
| `id` | `string` | Unique stable ID (`mv2-01`..`mv2-214`) |
| `slug` | `string` | Unique lowercase kebab-case slug (`^[a-z0-9-]+$`) |
| `model_family` | `string` | Always `"muse-video-2"` |
| `modelTag` | `string` | Always `"Muse Video 2"` |
| `title` | `string` | Concise English title (0 Han characters) |
| `titleZh` | `string` | Concise Chinese title |
| `category` | `string` | Normalized category label |
| `author` | `string` | Original X `@handle` |
| `authorDisplayName` | `string` | Original creator display name |
| `source` | `object` | `{ "kind": "x", "name": "X (@handle)", "url": "https://x.com/..." }` |
| `sourceDateUtc` | `string` | `YYYY-MM-DD` |
| `duration` | `string` | `"4s"`..`"30s"` matching `duration_sec` |
| `duration_sec` | `integer` | Whole integer `4`–`30` |
| `aspectRatio` | `string` | One of `21:9`, `16:9`, `4:3`, `1:1`, `3:4`, `9:16` |
| `mediaUrl` | `string` | Permanent `https://cdn.beatapi.io/...` WebP URL |
| `prompt` | `string` | Clean English reproducible prompt (`1`–`5000` chars, 0 Han) |
| `originalText` | `string` | Clean English source summary (0 Han, 0 promo CTAs, 0 rival names) |
| `notes` | `string` | Technical & BeatAPI pricing notes (0 Han) |
| `visualQualityTier` | `string` | `featured-visual`, `chart-or-duplicate`, or `text-indexed` |
