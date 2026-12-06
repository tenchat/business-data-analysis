---
id: hw6
title: 作业 06 · 短视频平台数据综合分析（全书压轴大作业）
kicker: HW 06 · 期末压轴原型
stars: ★★★★★ 关联全书 Unit 01–07
tags:
  - 🏆 关联全书 7 章技术栈
  - 📱 500+账号 & 10000+视频
  - 🔥 60分大题最高频原型
  - 🌐 窗口/网页集成
materials:
  - ../courseware/06-短视频平台数据综合分析.docx | 作业 06 需求文档（原始 Word DOCX）
  - ../markdown/练习06-短视频平台数据综合分析.md | 作业 06 文本版（Markdown）
---

# 📋 作业总览与全书知识点关联

## 全链路架构与期末 60 分大题双行映射导图 ★★★★★

```mermaid
flowchart TD
  subgraph R1["上半程：选题规划 → 爬虫采集 → 清洗与持久化存储"]
    direction LR
    A1["1. 选题与目标设定<br/>选定平台+唯一品类<br/>对应期末第(1)问 6~8分"]:::s5 --> A2["2. 双源爬虫采集<br/>≥500账号 + ≥10000视频<br/>含评论/弹幕原始数据"]:::s5
    A2 --> A3["3. 清洗与分表存储<br/>去重/去万亿/衍生指标<br/>CSV·Excel·MySQL持久化"]:::s4
  end
  subgraph R2["下半程：双视角分析 → 可视化输出 → 界面集成与商业决策"]
    direction LR
    B1["4. 五大核心分析<br/>描述/相关/对比/时间/词云<br/>NumPy + Pandas + jieba"]:::s5 --> B2["5. 可视化与界面集成<br/>Matplotlib / PyEcharts<br/>Tab·Page网页或GUI窗口"]:::s4
    B2 --> B3["6. 商业管理建议<br/>假设发现→归因→落地<br/>对应期末第(5)问 6~8分"]:::root
  end
  R1 --> R2
  classDef root fill:#0f3d3e,stroke:#092627,color:#f8f6f1,font-weight:bold
  classDef s5 fill:#fef2f2,stroke:#b91c1c,stroke-width:2px,color:#7f1d1d,font-weight:bold
  classDef s4 fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f,font-weight:bold
```

> **必考考情 · 老师课堂原话**：李勇教授在期末复习录音中明确指出——**“认真做完这次大作业（短视频平台数据综合分析），比什么复习都管用！”** 本作业不是普通课后题，而是**期末闭卷 60 分商业数据分析综合案例大题的最高频完整原型**：从业务问题提炼、逻辑流程绘制、五阶段数据结构演进，到**独占 30 分的带行号精细伪代码**与设想管理建议，几乎 1:1 复刻考场评分结构。

## 作业硬性任务清单与合规红线 ★★★★★

| 约束维度 | 作业硬性要求 | 实操落地与备考提示 |
| :--- | :--- | :--- |
| **研究对象（平台）** | 国内外主流短视频平台：抖音、好看视频、西瓜视频、快手、B站、小红书（视频类笔记）等 | **单平台选题人数 ≤ 20 人**；B站（开放 JSON 接口友好）、西瓜/好看视频（结构清晰）较易快速跑通爬虫 |
| **品类唯一性** | 科普、美妆、美食、汽车、登山、户外、游泳、健身、手机等细分垂直品类 | **同一平台下每位同学所选账号类别不能重复**（需学习委员核对登记） |
| **账号数据规模** | 爬虫采集目标品类下的短视频账号信息，**数量 ≥ 500 个**（不设上限） | 建议至少涵盖 **8 个核心字段**（ID、名称、认证、等级、建号时间、标签、粉丝数、视频数） |
| **视频数据规模** | 爬虫采集每个账号下的短视频信息，**总条数 ≥ 10,000 条** | 建议至少涵盖 **10 个核心字段**，**鼓励同步采集评论与弹幕内容**；视频文件本身可不下载，仅保留 URL |
| **持久化存储** | 文本文件、CSV、Excel 或关系型数据库（MySQL/SQLite）任选 | 推荐 **CSV（UTF-8-SIG 编码防乱码）** 或 **MySQL 双表（外键 `account_id` 关联）** |
| **分析与可视化** | 以**账号 + 视频双视角**完成 5+1 项分析；处理用 **NumPy / Pandas**，绘图用 **Matplotlib / PyEcharts** | 必须覆盖描述统计、相关性、对比、时间线与自定亮点（如词云图） |
| **最终集成形态** | **采用窗口（GUI）或网页（Web）集成所有功能界面** | 最轻量化推荐 PyEcharts `Tab()` / `Page()` 单页交互网页；进阶可用 `Tkinter` / `Streamlit` / `Flask` |

## 全书 Unit 01–07 知识点在本大作业中的逐环节落点映射表 ★★★★★

| 课程单元 | 核心知识模块 | 在作业 06（短视频综合分析）中的具体落点 | 期末 60 分大题对应得分环节 |
| :--- | :--- | :--- | :--- |
| **Unit 01 · Python 基础语法** | 列表/字典/元组/集合、循环与推导式、字符串 `strip`/`split`/切片 | 封装单条账号/视频字典 `dict`、列表 `append` 聚合、用 `set` 对账号 ID 去重、清洗“1.2万”等字符串数值 | 第 (3) 问基础数据类型 + 第 (4) 问循环与容器逻辑 |
| **Unit 02 · 函数/文件/异常/数据库** | `def` 模块化函数、`try-except` 容错、CSV/JSON 读写、`pymysql`/SQL | 封装 `parse_num()` 数值清洗与 `fetch_page()` 爬虫函数；`try-except` 捕获超时防中断；写入 CSV 或 MySQL 账号表/视频表 | 第 (4) 问爬虫异常容错 + 存储层伪代码 |
| **Unit 03 · 网络爬虫编程** | HTTP 请求头 `headers`、`requests.get`、状态码 200、`re`/BeautifulSoup/JSON 解析、`time.sleep` | 构造带 `User-Agent`/`Cookie` 的列表页与视频接口请求，校验状态码，解析 500+ 账号与 10000+ 视频及评论，延时防反爬 | 第 (2) 问数据获取流程 + 第 (4) 问模块一爬虫伪代码 |
| **Unit 04 · NumPy 数值计算** | `ndarray` 向量化运算、分位数 `percentile`、均值/标准差、布尔掩码、相关系数 `corrcoef` | 快速计算海量视频播放/点赞的均值、标准差、P25/P50/P75 分位数，利用布尔索引过滤异常值（如负播放量） | 第 (4) 问描述统计与异常过滤逻辑 |
| **Unit 05 · Pandas 数据分析** | `DataFrame` 读写、`drop_duplicates`/`dropna`/`fillna`、`pd.to_datetime`、`pd.cut`、`merge`、`groupby`、`corr`、`resample` | **全链路数据处理主力**：双表去重清洗、外键 `merge` 宽表、粉丝分层 `cut`、`groupby` 分组对比、`corr()` 相关性矩阵、按月/小时 `resample` | 第 (3) 问清洗/分析结构演进 + 第 (4) 问模块二/三主力代码 |
| **Unit 06 · Matplotlib 可视化** | `plt.subplots` 多子图、柱状图/折线图/散点图/箱线图/热力图、`rcParams` 中文字体配置 | 静态探索性分析出图（如视频播放分布箱线图、相关性热力图、账号与视频多子图对比图），辅助实验报告排版 | 第 (4) 问静态绘图逻辑 + 简答题工具对比 |
| **Unit 07 · PyEcharts 与综合案例** | `Bar`/`Line`/`EffectScatter`/`WordCloud`、全局/系列配置项、`Tab`/`Page` 组合、五步案例模板 | 构建交互式对比柱图、可缩放时间折线图、涟漪散点图、评论/弹幕词云图，并通过 **`Tab()` 一键集成多页签交互网页** | 第 (1)~(5) 问全套答题框架 + 模块四交互集成伪代码 |

---

# 🗂️ 采集指标与五阶段数据结构演进

## 账号数据与视频数据采集指标规范 ★★★★★

### 1. 账号维度数据采集规范（≥ 500 个账号，8+ 核心字段）

| 序号 | 建议字段（中文） | 规范英文字段名 | 原始采集类型 | 采集说明与清洗预处理要点 |
| :---: | :--- | :--- | :---: | :--- |
| 1 | **账号 ID** | `account_id` | `str` | 平台唯一用户标识（UID/SecUID），作为**主表主键**用于去重与关联视频表 |
| 2 | **账号名称** | `account_name` | `str` | 创作者昵称，需去除首尾空白符与特殊换行符 |
| 3 | **账号认证信息** | `auth_info` | `str` | 官方认证/个人认证/企业蓝V等，无认证者原始常为空值，清洗时填充 `"未认证"` |
| 4 | **账号等级信息** | `account_level` | `str` / `int` | 平台创作者等级（如 B站 LV0–LV6、抖音创作者等级） |
| 5 | **账号建立时间** | `create_time` | `str` | 原始多为文本日期或时间戳，清洗后统一转为 `datetime` 并可衍生“账号运营天数” |
| 6 | **账号标签** | `account_tags` | `str` | 细分领域标签（如 `"科普,物理,硬核"`），可用逗号拼接存储便于拆分分析 |
| 7 | **粉丝数** | `fans_count` | `str`→`int` | 网页常含 `"12.5万"` / `"1.1亿"`，**必须清洗单位转为整数型** |
| 8 | **视频数** | `video_count` | `int` | 账号累计投稿/发布视频总数，用于衡量内容产出活跃度 |

### 2. 视频维度数据采集规范（≥ 10,000 条视频，10+ 核心字段 + 文本扩展）

| 序号 | 建议字段（中文） | 规范英文字段名 | 原始采集类型 | 采集说明与清洗预处理要点 |
| :---: | :--- | :--- | :---: | :--- |
| 1 | **视频 ID** | `video_id` | `str` | 视频唯一标识（如 BV 号/Aweme ID），作为**视频表主键**去重 |
| 2 | **所属账号 ID** | `account_id` | `str` | **外键字段**，用于与账号表执行 `pd.merge(..., on='account_id')` 一对多关联 |
| 3 | **视频名称** | `video_title` | `str` | 视频标题文本，可辅助做标题长度/关键词对播放量影响分析 |
| 4 | **发布时间** | `publish_time` | `str`→`datetime` | 转为标准时间后，可提取**发布年份、月份、星期与小时段**（`publish_hour`） |
| 5 | **视频长度** | `duration_sec` | `str`/`int`→`int` | 原始常为 `"03:25"` 或毫秒数，清洗统一换算为**秒（`int`）** |
| 6 | **播放次数** | `play_count` | `str`→`int` | 核心流量指标；清洗 `"万/亿"` 后需过滤 `<= 0` 的异常/失效视频 |
| 7 | **点赞数** | `like_count` | `str`→`int` | 浅层正向互动指标，用于计算点赞率 `like_count / play_count` |
| 8 | **收藏数** | `collect_count` | `str`→`int` | 深度价值认可指标（干货类视频高收藏），纳入综合互动率 |
| 9 | **转发/分享数** | `share_count` | `str`→`int` | 社交裂变传播指标，反映视频破圈潜力 |
| 10 | **评论数** | `comment_count` | `str`→`int` | 话题讨论度指标，常与视频时长做相关性检验 |
| 11 | **弹幕数** | `danmu_count` | `str`→`int` | 实时伴随互动指标（B站/西瓜等平台特征明显） |
| 12 | **评论/弹幕内容** *(鼓励)* | `comment_text` | `str` | 采集热门评论/弹幕原文（可单独建评论表 `Raw_Comment`），供 **`jieba` 分词与词云图**分析 |
| 13 | **视频 URL** *(可选)* | `video_url` | `str` | 仅保存链接地址以节省硬盘空间，无需批量下载视频本体 |

## 五阶段数据结构演进总表（期末第 3 问满分范例） ★★★★★

> **易错避坑 · 期末第 (3) 问三大采分铁律**：① 必须写清**数据实体名 + 具体字段名 + 数据类型**（`int`/`float`/`str`/`datetime`）；② 必须体现**阶段间的结构变化**（如原始含“万”为 `str` → 清洗转 `int` 并新增衍生指标 → 分析转为聚合结果表）；③ 若某阶段与上一阶段完全一致，**直接注明“同【XX阶段】”**，切忌无意义抄写浪费考场时间！

| 演进阶段 | 数据实体名 | 核心字段与数据类型明细 | 相比上一阶段的演进变化说明 |
| :--- | :--- | :--- | :--- |
| **阶段 1：数据获取（原始层）** | `Raw_Account`（原始账号表）<br/>`Raw_Video`（原始视频表） | **Raw_Account**：`account_id`(str)、`account_name`(str)、`auth_info`(str)、`account_level`(str)、`create_time`(str)、`account_tags`(str)、`fans_raw`(str)、`video_count`(str)<br/>**Raw_Video**：`video_id`(str)、`account_id`(str)、`video_title`(str)、`publish_time`(str)、`duration_raw`(str)、`play_raw`/`like_raw`/`collect_raw`/`share_raw`/`comment_raw`/`danmu_raw`(str)、`comment_text`(str)、`video_url`(str) | 爬虫直接落盘的原始文本形态；存在**“万/亿”单位字符、`"mm:ss"` 时长文本、空值及重复记录**，所有待清洗数值均暂存为字符型 `str` |
| **阶段 2：清洗与预处理（规范层）** | `Clean_Account`（规范账号表）<br/>`Clean_Video`（规范视频表） | **Clean_Account**：在 `Raw_Account` 基础上转换 `create_time`(datetime)、`fans_count`(int)、`video_count`(int)；**新增** `is_auth`(bool)、`account_tier`(str: 头部/腰部/尾部)<br/>**Clean_Video**：在 `Raw_Video` 基础上转换 `publish_time`(datetime)、`duration_sec`(int)、`play_count`~`danmu_count`(int)；**新增** `interact_rate`(float)、`publish_month`(str)、`publish_hour`(int) | 完成**主键去重、缺失填充/删除、异常值过滤**（如 `play_count > 0` 且 `like_count <= play_count`），完成文本到数值/日期的**类型强转**，并构造业务衍生指标 |
| **阶段 3：数据存储（持久层）** | `t_account` / `clean_account.csv`<br/>`t_video` / `clean_video.csv` | **数据结构完全同【阶段 2：数据清洗与预处理阶段】**；若使用 MySQL 数据库，则设定 `t_account.account_id` 为主键（PK），`t_video.video_id` 为主键（PK），`t_video.account_id` 为外键（FK） | 数据项与类型保持不变，从内存 `DataFrame` 持久化为本地 UTF-8-SIG CSV/Excel 文件或 MySQL 关系型分表，实现**一对多关联与可复用存储** |
| **阶段 4：数据分析（指标结果层）** | `Desc_Summary`（描述统计表）<br/>`Tier_Compare`（分层对比表）<br/>`Corr_Matrix`（相关系数矩阵）<br/>`Time_Trend`（时间趋势表）<br/>`Word_Freq`（词频统计表） | **Desc_Summary**：`metric`(str)、`mean`/`std`/`median`/`p25`/`p75`/`max`(float)<br/>**Tier_Compare**：`account_tier`(str)、`avg_play`(float)、`median_like`(float)、`avg_interact_rate`(float)<br/>**Corr_Matrix**：行列均为数值指标名(str)，单元格值为皮尔逊相关系数 $r$(float, `[-1, 1]`)<br/>**Time_Trend**：`publish_month`/`publish_hour`(str/int)、`video_cnt`(int)、`avg_play`(float)<br/>**Word_Freq**：`word`(str)、`freq`(int) | 通过 `merge` 关联宽表后，经 `describe()`、`groupby()`、`corr()`、`resample()` 与 `jieba`+`Counter` 聚合降维，从**万级明细表转化为轻量级统计结果表** |
| **阶段 5：可视化与集成（图表输入层）** | `Bar_Data` / `Line_Data`<br/>`Scatter_Data` / `WC_Data` | **柱图/折线图**：X 轴为类目/时间列表 `list[str]`，Y 轴为指标值列表 `list[float]`<br/>**散点图**：X 轴 `duration_sec` 列表 `list[int]`，Y 轴 `comment_count` 列表 `list[int]`<br/>**词云图**：二元组列表 `list[tuple[str, int]]`，即 `[(词, 频次), ...]` | 将 Pandas `Series`/`DataFrame` 转为 **Python 原生 `list` 与二元组 `data_pair`**，满足 PyEcharts 序列化渲染要求，并经 `Tab` 集成输出 `.html` 交互文件 |

---

# 💻 五大分析任务与 60 分大题全链路范例

## 一、分析问题与业务目标设定（对应期末第 1 问） ★★★★

针对某短视频平台（如 B站 / 抖音）特定垂直品类（以**“硬核科普”**为例）的创作者增长与平台运营决策需求，从**账号 + 视频双视角**设定以下 **5 个可量化核心管理问题**：

1. **【描述统计 · 生态现状问题】** 该品类 500+ 账号的粉丝规模、投稿量及 10,000+ 视频的播放量、点赞、收藏、转发、评论、弹幕的整体均值、中位数与离散分布特征如何？是否存在显著马太效应？
2. **【相关性分析 · 爆款驱动问题】** 视频的客观属性（**视频时长 `duration_sec`、账号粉丝数 `fans_count`**）与用户深度互动指标（**评论数 `comment_count`、收藏数、综合互动率**）之间是否存在统计学显著相关？最佳爆款时长区间在哪里？
3. **【对比分析 · 分层运营问题】** 不同粉丝层级（头部/腰部/尾部）及“已认证 vs 未认证”账号，在单条视频平均播放量、单均互动率与内容更新频次上存在何种结构性差异？
4. **【时间线分析 · 周期与时段问题】** 按时间线追踪，该品类账号建号增长曲线如何演变？视频发布量与单条平均播放量在**月度趋势**（季节性波动）与**一天 24 小时发布时段**上呈现何种高峰规律？
5. **【自定亮点 · 评论/弹幕舆情问题】** 观众在评论区与弹幕中高频提及的核心关键词、知识痛点与情绪反馈是什么？如何反哺选题策划与商业变现？

## 二、五大分析任务与窗口/网页集成技术对照表 ★★★★

| 分析/集成任务 | 核心指标与业务视角 | 核心 Python 库与关键方法 | 推荐可视化图表 |
| :--- | :--- | :--- | :--- |
| **1. 描述统计** | 账号粉丝/视频数 + 视频播放/五维互动的均值、中位数、标准差、四分位数 | `Pandas`: `df.describe()`、`median()`、`quantile()`<br/>`NumPy`: `np.mean()`、`np.std()` | 分布直方图 / 箱线图（观察长尾偏态） |
| **2. 相关性分析** | 视频时长 vs 评论数；粉丝数 vs 播放/点赞/收藏/转发的线性相关与显著性 | `Pandas`: `df[cols].corr(method='pearson')`<br/>`SciPy`: `stats.pearsonr(x, y)` | 涟漪散点图 `EffectScatter` / 相关性热力图 |
| **3. 对比分析** | 头部/腰部/尾部账号对比；认证 vs 未认证账号对比；Top10 账号多维指标对比 | `Pandas`: `pd.cut()` 分层 + `groupby().agg()` | 分组柱状图 `Bar` / 雷达图 `Radar` |
| **4. 时间线趋势分析** | 账号建号年份趋势；视频月度发布量与播放趋势；0–23 点发布时段黄金窗口 | `Pandas`: `pd.to_datetime()`、`resample('M')`、`dt.hour` | 双轴折线图 `Line`（配 `DataZoomOpts` 滑块缩放） |
| **5. 评论/弹幕词云图** | 提取万条视频评论/弹幕 Top100 高频词，识别观众槽点与需求热词 | `jieba.lcut()` 分词 + 停用词过滤 + `collections.Counter` | 交互式词云图 `WordCloud`（`shape='star'`） |
| **6. 窗口/网页集成** | 将上述全部图表与关键指标整合至统一交互界面，支持切换浏览 | **网页集成（推荐）**：PyEcharts `Tab()` / `Page()` 输出单 HTML；进阶用 `Streamlit`<br/>**窗口集成**：`Tkinter` / `PyQt5` 嵌图或调用默认浏览器打开大屏 | 多页签看板 `Tab` / 拖拽式大屏 `Page(layout=Page.DraggablePageLayout)` |

## 三、60 分大题核心：带行号全链路精细伪代码（独占 30 分） ★★★★★

> **必考提醒**：期末第 (4) 问严禁写“爬取数据→清洗数据→画图”这类空洞功能说明！必须采用下面所示的**带顺序行号、颗粒度等价于真实可执行代码**的精细伪代码，覆盖**获取 → 清洗 → 五大分析 → 可视化与界面集成**四大完整模块。

### 模块一：双源网络爬虫数据获取（行 1–16）

```text
1.  导入 requests、json（或 re/BeautifulSoup）、time、random、pandas 模块
2.  配置目标短视频平台请求头 headers = {'User-Agent': '...', 'Cookie': '...'}，定义品类账号搜索 API 与视频列表 API 模板
3.  初始化空列表 account_list = []、video_list = []，初始化已采账号集合 seen_acc = set()
4.  设置页码 page = 1，当 len(account_list) < 500 时执行 while 循环：
5.      构造当前页请求 URL，使用 try-except 调用 requests.get(url, headers=headers, timeout=10) 发送 HTTP GET 请求
6.      若网络超时或响应状态码 response.status_code != 200，记录错误日志，page 自增 1 后 continue 跳过
7.      调用 data = response.json() 解析 JSON 节点，循环遍历当前页账号条目 item：
8.          提取 account_id，若 account_id 已在 seen_acc 中则跳过；否则加入 seen_acc
9.          提取账号名称、认证信息、等级、建号时间、标签、原始粉丝数 fans_raw、视频数，封装为字典追加至 account_list
10.     调用 time.sleep(random.uniform(1.5, 3.0)) 随机延时防反爬限流，page += 1
11. 遍历 account_list 中的每个账号 account_id（直至 len(video_list) >= 10000 且覆盖全部账号）：
12.     分页请求该账号的视频列表接口，校验状态码 200 并解析每条视频的 video_id、标题、发布时间、时长、播放/点赞/收藏/转发/评论/弹幕数及视频 URL
13.     同步请求该视频的热门评论/弹幕接口（取前 20 条），用空格拼接为 comment_text 字段
14.     将视频字典（绑定外键 account_id）追加至 video_list，每次翻页执行随机延时
15. 将 account_list 与 video_list 分别转为 DataFrame（df_acc_raw、df_vid_raw）
16. 调用 to_csv('raw_account.csv', encoding='utf-8-sig', index=False) 与 to_csv('raw_video.csv', ...) 落盘保存原始数据
```

### 模块二：Pandas 数据清洗、类型转换与持久化存储（行 17–30）

```text
17. 导入 pandas as pd、numpy as np；调用 pd.read_csv() 读取 raw_account.csv 为 df_acc，读取 raw_video.csv 为 df_vid
18. 主键去重：df_acc 按 account_id 调用 drop_duplicates(subset=['account_id'], keep='first')；df_vid 按 video_id 同理去重
19. 缺失值处理：对 df_vid 中 play_raw、duration_raw 为空的记录调用 dropna() 删除；对 auth_info 填充 '未认证'，对 comment_text 填充 ''
20. 定义数值标准化函数 parse_num(val)：
21.     将 val 转为字符串并 strip()；若含 '万' 则去字转 float 乘 10000；若含 '亿' 则乘 1e8；否则直接转 int，无法解析返回 np.nan
22. 定义时长换算函数 parse_sec(t)：若含 ':' 则按冒号拆分计算 分*60+秒 转为 int，否则直接转 int
23. 对 df_acc['fans_raw'] 及 df_vid 的播放、点赞、收藏、转发、评论、弹幕列批量 apply(parse_num) 并转为 int；对时长列 apply(parse_sec) 得 duration_sec
24. 时间标准化：调用 pd.to_datetime() 转换 create_time 与 publish_time，从 publish_time 提取 publish_month（'%Y-%m'）与 publish_hour（0~23）
25. 业务异常值过滤：使用布尔掩码保留 df_vid 中 play_count > 0、duration_sec > 0 且 like_count <= play_count 的合理记录
26. 构造业务衍生字段：
27.     在 df_acc 中按粉丝数用 pd.cut(bins=[0, 10000, 100000, np.inf], labels=['尾部','腰部','头部']) 生成账号层级 account_tier
28.     在 df_acc 中生成布尔字段 is_auth = (df_acc['auth_info'] != '未认证')
29.     在 df_vid 中计算综合互动率 interact_rate = (like_count + comment_count + collect_count + share_count) / play_count
30. 将清洗后的 df_acc 与 df_vid 写入 clean_account.csv / clean_video.csv（或通过 pymysql/SQLAlchemy 写入 MySQL 表 t_account、t_video）
```

### 模块三：双视角五大核心数据分析（行 31–42）

```text
31. 构建分析宽表：调用 df_all = pd.merge(df_vid, df_acc, on='account_id', how='left')，将视频指标与所属账号属性关联
32. 任务一（描述统计）：分别对 df_acc[['fans_count','video_count']] 与 df_vid[['duration_sec','play_count','like_count','comment_count','interact_rate']] 调用 .describe()，输出均值、标准差、中位数与四分位数
33. 任务二（相关性分析）：提取子集 cols = ['fans_count','duration_sec','play_count','like_count','collect_count','share_count','comment_count','danmu_count']
34.     调用 corr_mat = df_all[cols].corr(method='pearson') 计算全量相关系数矩阵
35.     从 scipy.stats 导入 pearsonr，调用 r_val, p_val = pearsonr(df_all['duration_sec'], df_all['comment_count']) 检验视频时长与评论数相关性是否显著（p < 0.05）
36. 任务三（分组对比分析）：对 df_all 按 account_tier 分组 groupby('account_tier')，聚合 agg 计算各层级的平均播放量 avg_play、中位点赞数 median_like 与平均互动率 avg_interact_rate；同理按 is_auth 分组对比认证与非认证账号差异
37. 任务四（时间线趋势分析）：
38.     按 publish_month 分组聚合，统计每月视频发布量 video_cnt 与单条平均播放量 avg_play，按时间升序排列得 monthly_trend
39.     按 publish_hour（0~23）分组聚合，统计各小时段平均播放量与平均互动率得 hourly_trend；另按 create_time 年份统计账号增长曲线
40. 任务五（评论/弹幕词云频次分析）：导入 jieba 与 collections.Counter，加载中文停用词集合 stopwords
41.     拼接 df_vid['comment_text'] 全部非空文本，调用 jieba.lcut() 分词，利用列表推导式过滤长度 < 2 的单字、纯数字及停用词
42.     调用 word_freq = Counter(valid_words).most_common(100)，生成供词云图使用的 [(词, 频次), ...] 二元组列表
```

### 模块四：PyEcharts 交互式可视化与网页集成（行 43–52）

```text
43. 从 pyecharts.charts 导入 Bar、Line、EffectScatter、WordCloud、Tab；从 pyecharts 导入 options as opts；从 pyecharts.globals import ThemeType
44. 绘制分层对比柱状图 bar_chart：实例化 Bar(init_opts=opts.InitOpts(theme=ThemeType.MACARONS))，add_xaxis(tier_df.index.tolist())，add_yaxis('平均播放量', tier_df['avg_play'].round(1).tolist())，配置 TitleOpts、AxisOpts、TooltipOpts 与 ToolboxOpts
45. 绘制时间趋势折线图 line_chart：实例化 Line()，X 轴为 monthly_trend['publish_month'].tolist()，Y 轴为 avg_play 列表，在 set_global_opts 中开启 DataZoomOpts(type_='slider') 实现时间轴滑块缩放，并添加 MarkPointOpts 标注最高峰值月
46. 绘制时长-评论相关性散点图 scatter_chart：从 df_all 随机抽样 1500 条防重叠，实例化 EffectScatter()，X 轴传入 duration_sec.tolist()，Y 轴传入 comment_count.tolist()，设置 xaxis_opts=opts.AxisOpts(type_='value', name='视频时长(秒)')
47. 绘制评论/弹幕词云图 wc_chart：实例化 WordCloud()，调用 .add(series_name='评论热词', data_pair=word_freq, word_size_range=[12, 68], shape='star')，配置标题与提示框
48. 网页集成（方案 A · 推荐）：实例化 tab = Tab(page_title='短视频平台数据综合分析系统')
49.     依次调用 tab.add(bar_chart, '📊 账号层级对比')、tab.add(line_chart, '📈 时间趋势演变')、tab.add(scatter_chart, '🔍 时长与评论相关')、tab.add(wc_chart, '☁️ 评论弹幕词云')
50.     调用 tab.render('短视频平台综合分析大屏.html') 生成单文件离线交互网页
51. 窗口集成（方案 B · 可选扩展）：若采用桌面窗口展示，可用 Tkinter 创建主窗体与功能按钮，点击按钮分别加载 Matplotlib 画布（FigureCanvasTkAgg）或调用 webbrowser.open('短视频平台综合分析大屏.html') 启动交互界面
52. 输出控制台汇总日志，提示各阶段记录数、关键统计指标（r 值、p 值）与最终网页文件路径
```

## 四、基于设想结果的商业管理建议模板（对应期末第 5 问） ★★★★

> **必考提醒**：闭卷考试没有真实运行结果，必须使用**“假设分析结果显示…… → 业务归因 → 具体可落地的管理措施 → 预期商业效果”**四步推演句式，并与第 (1) 问的 5 个管理问题逐一闭环呼应！

1. **【针对生态现状与分层对比（对应问题 1 & 3）】**
   - *假设分析结果显示*：该品类呈现明显“二八效应”，**头部账号仅占账号总数 8% 却贡献超 65% 的播放量**，但**腰部认证账号的平均综合互动率（8.4%）显著高于头部泛流量账号（4.2%）**。
   - **管理建议**：品牌投放与 MCN 机构应采用**“头部账号打声量曝光 + 腰部高互动账号做深度种草转化”**的组合预算分配；平台运营方应对高互动、高完播的腰部优质创作者给予流量池加权扶持，防止生态头部固化。
2. **【针对时长与评论相关性（对应问题 2）】**
   - *假设相关性分析表明*：视频时长与评论数呈**先升后降的倒 U 型特征**，其中 **90–180 秒**区间内评论数与收藏率达到峰值（$r > 0, p < 0.01$），超过 5 分钟后因完播率断崖下跌导致互动显著衰减。
   - **管理建议**：创作者应建立标准化内容 SOP，**将核心结论前置至前 5 秒黄金钩子**，严格将主力视频时长控制在 **1.5–3 分钟**；同时在视频中后段设置开放式争议提问或投票引导，主动撬动评论与转发互动。
3. **【针对时间线趋势与时段分布（对应问题 4）】**
   - *假设时间线分析发现*：该品类在**寒暑假及开学季**出现明显播放高峰；在单日 24 小时维度，**晚间 19:00–22:00 与午休 12:00–13:30** 发布视频的单均播放量高出凌晨时段 2.3 倍。
   - **管理建议**：制定**定频定时发布日历**，将重点策划的精品视频统一卡点在**流量高峰前 30 分钟（11:30 与 18:30）**发布，借冷启动窗口吃满推荐池红利；并提前 2 周布局季节性热点选题。
4. **【针对评论/弹幕词云舆情（对应问题 5）】**
   - *假设评论与弹幕词云高频出现*“**干货满满、太快了没听懂、求参考书/链接、下期讲讲 XX**”等关键词。
   - **管理建议**：一方面建立**“评论区热词反哺选题库”**机制，针对观众高频提问快速推出“慢速保姆级拆解/系列续集”提升粉丝复访率；另一方面对含“求链接”的高意向视频及时挂载商品橱窗或置顶答疑，打通**“内容种草—即时变现”**商业闭环。

---

# ✏️ 压轴大题演练自测

:::qa [60 分大题拆分训练 · 第 (1) 问（约 8 分）]
结合《作业 06 · 短视频平台数据综合分析》背景（某 MCN 机构拟进军 B站/抖音“科普”垂直赛道，计划采集 ≥500 个账号与 ≥10,000 条视频及评论弹幕数据），请以数据分析项目负责人身份，提炼本项目需要解决的 **4~5 个具体、可量化的核心商业管理问题**。
---
**参考答案：**
本项目旨在从**账号与视频双视角**解决以下 5 个核心商业管理问题：
1. **生态格局摸底问题（描述统计）**：当前该品类 500+ 账号的粉丝规模、投稿频次及 10,000+ 视频的播放、点赞、收藏、转发、评论、弹幕的整体水平、中位数与离散分布特征如何？流量是否高度集中于少数头部账号？
2. **爆款驱动归因问题（相关性分析）**：视频客观属性（如视频时长、所属账号粉丝基数）与用户互动指标（播放量、评论数、收藏数、综合互动率）之间是否存在显著相关性？哪些因素是撬动高互动的核心杠杆？
3. **分层绩效对比问题（对比分析）**：不同粉丝层级（头部/腰部/尾部）及“已认证 vs 未认证”账号，在内容产出效率与单条视频平均互动率上存在何种差异？哪类账号性价比最高？
4. **周期与发布窗口问题（时间线分析）**：按时间线观察，该品类账号入驻趋势如何？视频发布量与热度在月度/季节维度及一天 24 小时发布时段上存在哪些黄金流量窗口？
5. **观众需求与舆情洞察问题（文本词云分析）**：用户在评论区与弹幕中最常提及的高频热词、知识痛点与消费诉求是什么？应如何指导后续选题与变现？

**采分点：**数量达标（4~5 个，2 分）；问题具体可量化而非空泛口号（2 分）；覆盖账号+视频双视角且与描述、相关、对比、时间、文本分析一一对应（4 分）。
:::

:::qa [60 分大题拆分训练 · 第 (2) 问（约 8 分）]
请为《短视频平台数据综合分析》项目设计完整的**数据处理逻辑流程**（要求给出清晰流程图，并对每个阶段的工作内容做简明文字说明）。
---
**参考答案：**
**1. 数据处理逻辑流程图：**
```text
[1. 需求定义与指标拆解]
           ↓
[2. 双源网络爬虫数据获取]（≥500账号 + ≥10000视频及评论弹幕）
           ↓
[3. 数据清洗与特征预处理]（主键去重、缺失/异常治理、万亿转数值、衍生指标）
           ↓
[4. 结构化持久化存储]（CSV / Excel / MySQL 账号表与视频表分表关联）
           ↓
[5. 双视角多维数据分析]（描述统计 / 相关性 / 分组对比 / 时间趋势 / 词频统计）
           ↓
[6. 交互式可视化与界面集成]（Matplotlib / PyEcharts + Tab/Page网页或窗口集成 → 商业决策）
```
**2. 各阶段文字说明：**
- **需求定义与指标拆解**：围绕 MCN 增长目标设定管理问题，明确综合互动率等量化指标与采集字段清单。
- **双源数据获取**：利用 `requests` 编写爬虫采集目标品类 ≥500 个账号与 ≥10,000 条视频及热门评论/弹幕，保存原始数据。
- **数据清洗与预处理**：使用 `Pandas` 执行按主键去重、缺失值删除/填充、异常值过滤、单位换算（“万/亿”转整数）、时间格式化，并构造账号层级与综合互动率等衍生列。
- **结构化持久化存储**：将清洗后的规范数据分表写入 CSV 或 MySQL 数据库，通过 `account_id` 建立一对多关联，保证数据可复用。
- **双视角多维数据分析**：基于 `NumPy`、`Pandas`、`SciPy` 与 `jieba` 开展描述统计、皮尔逊相关检验、分组对比、月度/时段趋势聚合与评论词频统计。
- **交互可视化与界面集成**：利用 `PyEcharts` 绘制柱图、折线图、涟漪散点图与词云图，通过 `Tab` 集成至统一交互网页支撑管理层决策。

**采分点：**同时包含“流程图 + 分步文字说明”（缺任一项扣一半分，4 分）；完整覆盖 6 大标准闭环环节且贴合短视频业务场景（4 分）。
:::

:::qa [60 分大题拆分训练 · 第 (3) 问（约 8 分）]
请按期末考试评分规范，设计本项目中**“数据获取 → 数据清洗 → 数据存储 → 数据分析与可视化”**各阶段的核心数据结构（需写明数据实体名、具体数据项名称与数据类型，并体现阶段演进；若前后一致可规范省略）。
---
**参考答案：**
1. **数据获取阶段（原始层）**：
   - **原始账号表 `Raw_Account`**：`account_id`（字符型 `str`）、`account_name`（字符型）、`auth_info`（字符型）、`account_level`（字符型）、`create_time`（字符型）、`account_tags`（字符型）、`fans_raw`（字符型，含“万/亿”）、`video_count`（字符型）。
   - **原始视频表 `Raw_Video`**：`video_id`（字符型）、`account_id`（字符型，外键）、`video_title`（字符型）、`publish_time`（字符型）、`duration_raw`（字符型，如 `"03:25"`）、`play_raw`/`like_raw`/`collect_raw`/`share_raw`/`comment_raw`/`danmu_raw`（均字符型）、`comment_text`（字符型）、`video_url`（字符型）。
2. **数据清洗与预处理阶段（规范层）**：
   - **规范账号表 `Clean_Account`**：在 `Raw_Account` 基础上，将 `create_time` 转为**日期时间型 `datetime`**，`fans_count`、`video_count` 转为**整数型 `int`**；新增 `is_auth`（布尔型 `bool`）、`account_tier`（字符型 `str`：头部/腰部/尾部）。
   - **规范视频表 `Clean_Video`**：在 `Raw_Video` 基础上，将 `publish_time` 转为**日期时间型 `datetime`**，`duration_sec` 与播放/点赞/收藏/转发/评论/弹幕均转为**整数型 `int`**；新增 `interact_rate`（实数型 `float`）、`publish_month`（字符型 `str`）、`publish_hour`（整数型 `int`）。
3. **数据存储阶段（持久层）**：
   - **同【数据清洗与预处理阶段】**，分别以 `clean_account.csv` 与 `clean_video.csv`（或 MySQL 表 `t_account`、`t_video`）持久化存储，通过外键 `account_id` 关联。
4. **数据分析与可视化输出阶段（结果与图表输入层）**：
   - **分层对比汇总表 `Tier_Compare`**：`account_tier`（字符型）、`avg_play`（实数型）、`avg_interact_rate`（实数型）；
   - **相关性矩阵表 `Corr_Matrix`**：行列为各数值特征名（字符型），单元格为相关系数 $r$（实数型 `float`）；
   - **时间趋势表 `Time_Trend`**：`publish_month`/`publish_hour`（字符/整数型）、`video_cnt`（整数型）、`avg_play`（实数型）；
   - **词频二元组列表 `Word_Freq`**：`[(word: str, freq: int), ...]`，直接供 PyEcharts `WordCloud` 渲染，其余图表输入转为 Python 原生 `list`。

**采分点：**数据实体、字段名、数据类型三要素齐全（3 分）；清晰体现原始文本→数值/日期强转→衍生指标→聚合结果表的阶段演进（3 分）；合理运用“同 XX 阶段”避免冗余且关联外键明确（2 分）。
:::

:::qa [60 分大题拆分训练 · 第 (4) 问（核心 30 分）]
请编写本项目中**“数据清洗与衍生特征构造 + 视频时长与评论数相关性分析 + 评论/弹幕词云图生成及 `Tab` 网页集成”**的**带顺序行号精细伪代码**（注意：不得用笼统功能说明代替代码级逻辑）。
---
**参考答案：**
```text
1.  导入 pandas as pd、numpy as np、jieba、collections.Counter、scipy.stats.pearsonr
2.  从 pyecharts.charts 导入 EffectScatter、WordCloud、Tab；从 pyecharts 导入 options as opts
3.  读取原始视频数据：df_vid = pd.read_csv('raw_video.csv', encoding='utf-8-sig')
4.  主键去重与缺失处理：按 video_id 调用 drop_duplicates(keep='first')；删除 play_raw、duration_raw 为空的记录；comment_text 缺失值填充为空字符串 ''
5.  定义数值转换函数 parse_num(s)：若 s 含 '万' 则去字转 float 乘 10000；若含 '亿' 则乘 1e8；否则转 int
6.  对播放、点赞、收藏、转发、评论、弹幕列依次调用 apply(parse_num) 转为 int；将时长文本按 '分:秒' 拆分为整数秒 duration_sec
7.  异常值过滤：筛选保留 play_count > 0、duration_sec > 0 且 like_count <= play_count 的记录
8.  构造综合互动率：df_vid['interact_rate'] = (df_vid['like_count'] + df_vid['comment_count'] + df_vid['collect_count'] + df_vid['share_count']) / df_vid['play_count']
9.  相关性分析：提取 ['duration_sec','play_count','like_count','comment_count','interact_rate'] 调用 .corr(method='pearson') 计算相关系数矩阵
10. 显著性检验：调用 r_val, p_val = pearsonr(df_vid['duration_sec'], df_vid['comment_count'])，打印 r 值与 p 值判断统计显著性
11. 评论/弹幕分词词频统计：读取中文停用词表 stopwords；拼接全部非空 comment_text 后调用 jieba.lcut() 分词
12. 过滤长度 < 2 的单字、纯数字与 stopwords 中的停用词，利用 Counter(valid_words).most_common(100) 生成二元组列表 word_freq
13. 绘制时长-评论涟漪散点图 scatter_chart：抽样 1500 条，实例化 EffectScatter()，add_xaxis(sample['duration_sec'].tolist())，add_yaxis('评论数', sample['comment_count'].tolist())，在 set_global_opts 中配置 TitleOpts、AxisOpts(type_='value') 与 TooltipOpts
14. 绘制评论热词词云图 wc_chart：实例化 WordCloud()，调用 .add('评论热词', data_pair=word_freq, word_size_range=[12, 66], shape='star')，配置标题与工具箱
15. 网页集成输出：实例化 tab = Tab(page_title='短视频数据分析报告')，依次调用 tab.add(scatter_chart, '时长与评论相关')、tab.add(wc_chart, '评论弹幕词云')
16. 调用 tab.render('短视频综合分析.html') 生成本地交互式集成网页文件
```

**采分点：**带顺序行号且颗粒度达代码级，无笼统功能描述（6 分）；清洗去重、单位换算与业务异常过滤逻辑严密（8 分）；相关性计算与 `pearsonr` 显著性检验正确（5 分）；`jieba` 分词、去停用词与 `Counter` 构造二元组完整（5 分）；PyEcharts 列表转换、配置项与 `Tab.add`/`render` 网页集成规范（6 分）。
:::

:::qa [60 分大题拆分训练 · 第 (5) 问（约 6 分）]
假设你的分析已全部完成，请结合前文设定的管理问题，采用**“假设分析发现 → 业务归因 → 可落地管理措施”**的规范句式，为该短视频 MCN 机构提出 **3 条高质量、可执行的商业运营建议**。
---
**参考答案：**
1. **账号矩阵分层投放建议（回应生态与对比问题）**：*假设分层对比分析显示*，头部账号粉丝基数大但单均互动率偏低，而腰部认证账号的互动率与粉丝粘性最高。**归因**：腰部垂类账号受众精准、内容专业度高。**措施**：MCN 机构在冷启动与商业合作中采取“头部联合破圈引流 + 重点孵化 3~5 个腰部硬核垂直号深耕转化”的矩阵策略，避免将资源单一押注头部。
2. **爆款内容时长与结构优化建议（回应相关性问题）**：*假设相关性与散点分布分析表明*，视频时长在 **90–180 秒** 区间内评论数与综合互动率最高，过长视频互动显著下滑。**归因**：短视频用户注意力窗口有限，冗余铺垫导致中途流失。**措施**：建立创作 SOP，要求前 5 秒抛出核心悬念或结论，将主力视频严控在 1.5–3 分钟，并在结尾植入互动问题引导评论与转发。
3. **发布窗口与舆情反哺选题建议（回应时间线与词云问题）**：*假设时间分析发现*晚间 **19:00–22:00** 为流量高峰，且评论词云高频出现“太快了、求合集、避坑”等热词。**归因**：用户偏好晚间碎片化深度学习且对结构化干货有强诉求。**措施**：将重点视频统一卡点于 **18:30** 定时发布以抢占冷启动推荐池；同时建立周度评论热词追踪机制，直接将高频痛点转化为“保姆级避坑合集”系列选题并挂载知识付费/商品橱窗实现变现闭环。

**采分点：**严格采用“假设发现→归因→落地措施”推演结构（2 分）；与第 (1) 问管理问题形成逻辑闭环（2 分）；建议具体可执行、紧扣短视频运营实战而非泛泛而谈（2 分）。
:::
