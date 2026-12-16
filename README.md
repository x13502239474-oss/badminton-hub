# 羽球学院 Badminton Hub（中文羽毛球综合 PWA 平台）

**羽球学院 Badminton Hub** 是一款集 **81 节系统化羽毛球教学**、**专业装备数据库与横向对比**、**BWF Super 300+ 比赛赛程与图文直播**、**技术统计可视化**、**羽坛权威新闻中心**、**官方赛事观看导航** 与 **个人训练打卡管理** 于一体的渐进式 Web 应用（PWA）。

---

## 核心功能模块（七大一级模块 + 全站搜索）

1. **首页 (`#/`)**：专业体育资讯风格综合入口，聚合焦点赛果、正在进行状态、Super 300+ 头条新闻、重要赛事专题、官方观看入口、快捷技术动作、热门装备与个人学习/训练进度（全站数据统一共享，无重复假数据）。
2. **赛程比分中心 (`#/schedule` & `#/match/:matchId`)**：
   - 聚焦 BWF World Tour Super 300 / 500 / 750 / 1000 与年终总决赛。
   - **赛程列表、每局比分、图文直播、技术统计图表（Recharts）、赛后报道与观看入口完全共用同一份 `match_id` 数据模型**。
   - 严格区分「官方每局比分推算指标」与「暂不可用的官方细粒度击球统计」，不伪造实时比分或虚假解说。
3. **羽毛球新闻中心 (`#/news` & `#/news/:newsId`)**：
   - 不划分国内/国际新闻，统一按赛事级别（Super 1000/750/总决赛优先）、热度与时间排序。
   - 支持 10 类新闻标签、按赛事/运动员/关键词筛选、BWF 第 51 周世界排名看板，并与赛程、运动员、装备、教学课程双向跳转关联。
4. **羽毛球教学中心 (`#/academy` & `#/academy/:lessonId`)**：
   - 完整落地 **7 大体系、81 节结构化课程**（零基础 14 + 基础击球 15 + 步法跑位 15 + 进阶技术 9 + 单打战术 8 + 双打战术 10 + 专项训练 10）。
   - 每节课程均包含 14 项标准字段及原创高清矢量 SVG 动作/场地战术图解（100% 离线可用），不伪造本地视频播放器。
5. **羽毛球装备数据库 (`#/equipment` & `#/equipment/:equipmentId`)**：
   - 覆盖球拍、球鞋、羽毛球、球线与配件四大品类（YONEX / LI-NING / VICTOR / Kawasaki / Kumpoo 等）。
   - 严格分离**品牌官方参数**、**独立专业测评**（无可靠测评时显示「暂无测评」）、**第三方社区用户评分**（不编造假评论）与**参考价格**（标明更新时间与正规渠道直达搜索链接）。
   - 内置 **2-4 款装备横向对比** 与 **装备推荐助手**。
6. **赛事观看中心 (`#/watch`)**：整合 BWF TV 官方 YouTube、BWF 官网及中国大陆持权转播平台，明确标注地区版权限制，绝不盗链或伪造直播。
7. **个人中心 (`#/profile`)**：7 阶学习路线进度、训练日志打卡与近 7 天时长柱状图、每周训练目标设置、收藏与我的装备包、IndexedDB/LocalStorage 本地持久化、JSON 完整导出/恢复备份，以及手动维护导入赛程/新闻 JSON 工具。
8. **全站统一搜索 (`#/search`)**：跨课程、装备、比赛、赛事、新闻、运动员检索，支持热门联想、历史搜索与最近浏览。

---

## 本地开发与启动方法

环境要求：Node.js >= 20（本项目使用 Node.js 26 + Vite 8 + React 19 + Tailwind CSS v4）。

```bash
# 1. 进入项目目录
cd badminton-hub

# 2. 安装依赖
npm install

# 3. （可选）尝试同步 BWF 公开 RSS 数据源
node scripts/sync-bwf-rss.mjs

# 4. 启动本地开发服务器
npm run dev

# 5. 执行类型检查与生产构建
npm run build

# 6. 本地预览生产包（含 PWA Service Worker）
npm run preview
```

---

## GitHub Pages 自动部署方法

项目已内置完整的 GitHub Actions 部署工作流（[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)）与自动 `base` 路径适配（[`vite.config.ts`](vite.config.ts)）：

1. 在 GitHub 新建仓库（例如 `badminton-hub`），将本目录代码推送至 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "feat: initial Badminton Hub PWA"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/badminton-hub.git
   git push -u origin main
   ```
2. 在 GitHub 仓库进入 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
3. 每次推送到 `main` 分支（或每 6 小时定时任务）将自动运行构建并发布到 `https://<你的用户名>.github.io/badminton-hub/`。
4. 路由采用 `HashRouter`，任意深层页面刷新均不会出现 404，iPhone Safari 点击「分享 → 添加到主屏幕」即可作为独立 PWA 使用（已完整适配刘海屏与灵动岛 Safe Area）。

---

## 数据架构与第三方接口核查说明

项目在 [`src/providers/index.ts`](src/providers/index.ts) 中实现了 10 个独立数据适配器（`NewsProvider`、`ScheduleProvider`、`MatchProvider`、`LiveScoreProvider`、`LiveTextProvider`、`AthleteProvider`、`RankingProvider`、`EquipmentProvider`、`ProductPriceProvider`、`VideoProvider`）。

### 尚未自动接入的第三方接口及实测原因（核查日期：2026-12-16）

| 目标平台 | 实测结果 | 原因与合规降级方案 |
|---|---|---|
| **中羽在线 (`badmintoncn.com`)** | 无公开 OpenAPI | 实测 `robots.txt` 明确 `Disallow: /api/`、`/cbo_mobile/`、`/cbo_client/`、`/wechat/`。严禁未授权抓取；当前使用品牌官方公开核实参数维护装备库，并为每款产品保留合法的中羽在线外部查询入口。 |
| **BWF 官方 RSS (`bwfworldtour.bwfbadminton.com/feed/`)** | 返回空通道 / 无 CORS | 实测 `/feed/` 返回 HTTP 200 但无 CORS 响应头且无 `<item>` 条目（`lastBuildDate` 停留在 2023-06-19），`/news/feed/` 返回 HTTP 403。已保留 `scripts/sync-bwf-rss.mjs` 构建期同步机制，首版由人工核实归档 2026 Super 300+ 与总决赛真实赛果摘要并附官方原文链接。 |
| **BWF 实时逐球比分与高阶统计 API** | 无免费公开接口 | 官方实时比分与细粒度击球统计由 Sportradar 等商业数据商授权分发，纯前端 GitHub Pages 不可暴露私有密钥。未开赛场次诚实显示「即将开始/暂无实时数据」并直达 BWF 官方 Match Centre；已完赛场次严格区分「官方比分推算指标」与未开放的细项统计。 |
| **京东 / 天猫 / 淘宝实时价格 API** | 需企业认证与服务端签名 | 前端不展示虚构实时价与库存，采用标明日期的「市场参考价区间」+ 真实正规检索与官网链接。 |
