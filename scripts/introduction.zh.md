### 公开独立视频盲测榜首成绩（2026 年 12 月发布窗口实测）

- **Arena.ai Video Arena（匿名人类偏好盲测）**：**文生视频 #1**（Elo `1,595`，52 个模型）、**图生视频 #1**（Elo `1,580 ± 18`）、**视频编辑 #1**（Elo `1,451 ± 21`）三榜登顶。
- **Artificial Analysis Video Arena（AA-Video v2.1, 720p）**：**带音频文生视频 #1**（Elo `1,260`，95% CI `1,247–1,273`）、**视频编辑 #1**（Elo `1,255`）、**图生视频 #3**（Elo `1,185`）。
- **DesignArena（Intelligence.ai 多模态盲测）**：**多图参考生视频 #1**（Elo `~1,416`），领先第二名 **超过 100 Elo 分**。

### 为什么通过 BeatAPI 调用 Muse Video 2

| 核心能力 | Meta Muse Video 2 (`muse-video-2`) @ BeatAPI |
| --- | --- |
| **BeatAPI 接口** | `POST https://api.beatapi.io/v1/videos/tasks` |
| **BeatAPI 公开价格** | **`$0.01 / 秒`**（4 秒 `$0.04`，10 秒 `$0.10`，30 秒 `$0.30`）— [实时价格表](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-intro-pricing) |
| **对比 Meta 官方 API** | **直省 87.5% / 便宜 8 倍**（Meta 官方 `$0.08/秒`） |
| **输出规格** | `4`–`30` 整秒、`720p` / `24fps`、**自带原生同步空间音频** |
| **多图参考输入** | `reference_images`：`1`–`10` 条公开 HTTPS 图链（≤40 MB，**0 加价**） |
| **支持画幅** | `21:9`、`16:9`（默认）、`4:3`、`1:1`、`3:4`、`9:16` |
| **失败退款保障** | 按秒计费：单任务失败退回该任务预留金额；实出更短按实际秒数扣费；链式流程中已成功步骤单独计费，最终结算以 `data.usage` 为准 |

### Muse Image 2 -> Muse Video 2 黄金闭环（10 秒成片仅 `$0.108`）

1. 先用 **`muse-image-2`**（**`$0.008/张`**，详见 [`BeatAPI/awesome-muse-image-2-prompts`](https://github.com/BeatAPI/awesome-muse-image-2-prompts) 与 [Muse Image 2 API](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-intro-image-api)）锁死角色、商品与构图关键帧。
2. 将返回的 HTTPS `output.url` 直接传入 **`muse-video-2`** 的 `reference_images` 字段，一次生成 4–30 秒 720p 原生同步音频大片（`$0.01/秒`，比官方 `$0.08/秒` 直省 **87.5%**）。
3. 本地参考图可先经 `POST https://api.beatapi.io/v1/files` 上传获取公网 URL，配合 `Idempotency-Key`（24h 防重扣）与 `GET https://api.beatapi.io/v1/tasks/{task_id}` 轮询或 `callback_url` Webhook 完成生产级接入。

### 快速接入（`curl`）

前往 [BeatAPI 控制台](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-intro-dashboard) 获取 API Key，完整参数见 [Muse Video 2 API 文档](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-intro-docs)：

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/videos/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
    "model": "muse-video-2",
    "prompt": "Rainy Tokyo alley at midnight, steady handheld tracking shot behind a courier under neon signs, realistic footsteps and distant train audio.",
    "aspect_ratio": "16:9",
    "duration": 10
  }'
```
