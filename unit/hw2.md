---
id: hw2
title: 作业 02 · 上市公司分红数据网络爬虫程序
kicker: HW 02 · 爬虫实战
stars: ★★★★★ 关联 Unit 03 + Unit 02
tags:
  - 🌐 关联 Unit 03 网络爬虫
  - 💾 关联 Unit 02 存储与清洗
  - 📈 东方财富数据中心
  - 🔥 30分大题高频原型
materials:
  - ../courseware/02-上市公司分红数据网络爬虫程序-Python爬虫部分综合练习.docx | 作业 02 需求文档（原始 Word DOCX）
  - ../markdown/练习02-上市公司分红数据网络爬虫程序-Python爬虫综合练习.md | 作业 02 文本版（Markdown）
---

# 📋 作业总览与知识点关联

## 综合作业 02 端到端技术架构图 ★★★★★

```mermaid
flowchart TD
  subgraph P1["第一阶段：抓包分析与 Ajax 分页抓取（Unit 03）"]
    direction LR
    A1["1. 东方财富数据中心<br/>F12 Network 定位 JSON 接口"]:::s5 --> A2["2. 构造请求与反爬控制<br/>headers / params / timeout / sleep"]:::s5
    A2 --> A3["3. 循环分页拉取双表<br/>分红配送页 + 公司基本信息页"]:::s4
  end
  subgraph P2["第二阶段：正则清洗、双表存储与多选查询（Unit 03 + Unit 02）"]
    direction LR
    B1["4. 正则数值化与清洗<br/>10转4→0.4 / 10派5.5→0.55 / 去重"]:::s5 --> B2["5. 同目录持久化落盘<br/>双 CSV/TXT 或关系数据库"]:::s4
    B2 --> B3["6. 多选组合关联查询<br/>代码/行业/区域/年份 + 排序展示"]:::s4
  end
  P1 --> P2
  classDef s5 fill:#fef2f2,stroke:#b91c1c,stroke-width:2px,color:#7f1d1d,font-weight:bold
  classDef s4 fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f,font-weight:bold
```

> **考情提示**：本作业是期末闭卷**商业案例设计大题（60分，其中第 4 小问编程逻辑/伪代码占 30 分）**的头号高频原型！任课老师明确强调：涉及网络爬虫的 30 分大题**严禁笼统概括**，必须写出**“F12 抓包确定接口 URL → 构造 `headers`/`params` 发起 HTTP 请求 → 解析 JSON 或 HTML 提取具体字段 → 正则清洗比例文本与去重去空 → 写入双 CSV/数据库 → 关联查询与排序”**的精细伪代码。

## 任务背景与六大核心要求 ★★★★

1. **目标网站与板块**：**东方财富网**（`https://www.eastmoney.com/`）数据中心板块下的**分红配送信息页**，以及**上市公司基本信息页**。
2. **源码与接口分析**：通过浏览器 `F12` 开发者工具分析目标网页源代码特征，识别其为 **Ajax 动态加载（JSON 数据包）** 并提取翻页规律。
3. **历年分红批量抓取**：编写爬虫程序，抓取**近 10 年或历年来所有 A 股股票**的分红配送数据及对应上市公司基本信息。
4. **数据清洗与格式转换**：处理原始数据中的**缺失值、重复值、异常值**，并将文字加数字比例（如 `10转4`、`10派5.5`）统一换算为**每股数值型指标**后保存。
5. **多选组合查询与排序**：支持按**股票代码、企业名称、所属行业、所属区域、分红年份**等字段进行**多选批量组合查询**（如同时选多只股票与多个年份），默认按 **`股票代码 / 企业名称 - 分红年份`** 升序排列。
6. **技术拓展与界面交付**：鼓励尝试多种爬虫技术（如 `requests` 直连 JSON 接口、`Selenium` 浏览器渲染、多线程/协程提速）实现采集，并以**桌面窗口（Tkinter/PyQt）或网页（Flask/Streamlit）**形式开发综合查询程序。

## 与 Unit 03 / Unit 02 知识点显式关联映射表 ★★★★★

| 作业 02 核心环节 | 关联课程单元 | 对应核心知识点 | 考场必写关键词 / API |
| :--- | :---: | :--- | :--- |
| **目标网页分析与抓包** | **Unit 03**（第 2-3 章） | 静态 vs 动态网页判断、HTTP 协议、Ajax 异步加载、JSON 数据包 | `F12 -> Network -> XHR/Fetch`、`JSON`、`GET` 请求 |
| **分页请求与反爬应对** | **Unit 03**（第 2-3 章） | `requests.get()` 四大参数、状态码校验、UA 伪装、延时与代理 IP 池 | `headers(User-Agent)`、`params`、`timeout`、`proxies`、`time.sleep()` |
| **分红比例文本清洗** | **Unit 03**（第 2-3 章） | 正则表达式 `re` 模块（元字符、分组捕获、非贪婪匹配）、字符串清洗 | `re.search()`、`(\d+(?:\.\d+)?)`、`.group()`、除以基准 `10` |
| **双表文件 / 数据库存储** | **Unit 02**（第 1 章下） | 文件读写与 CSV 操作、异常处理 `try...except`、关系数据库建表入库 | `csv` / `to_csv(..., encoding='utf-8-sig')`、`sqlite3`/`pymysql`、`try...except` |
| **缺失/重复清洗与关联查询** | **Unit 02 + Unit 05** | 自定义查询函数、双表主键关联（`股票代码`）、多选过滤与多级排序 | `drop_duplicates()`、`dropna()`、`pd.merge()`、`.isin()`、`sort_values()` |

---

# 🗂️ 双表数据结构与比例转换规则

## 表一：上市公司分红数据表（15 个核心字段） ★★★★★

> **文件命名与存储规范**：`分红数据表.csv`（或 `.txt` / 数据库表 `dividend_info`），与基本信息表及程序代码**统一保存在同一个项目文件夹中**，推荐使用 **`utf-8-sig`** 编码避免 Excel 打开乱码。

| 序号 | 字段名称 | 数据类型 | 数据来源 / 清洗说明 | 业务含义与考场要点 |
| :---: | :--- | :---: | :--- | :--- |
| 1 | **序号ID** | `int` | 清洗去重后自增生成（`1, 2, ...`） | 记录唯一行标识（主键） |
| 2 | **股票代码** | `str` | 补足 6 位字符串（如 `'000001'`、`zfill(6)`） | **外键**，用于关联基本信息表；切忌存为整数丢前导 0 |
| 3 | **公司名称** | `str` | 原始字段去首尾空格（`.strip()`） | 股票简称/企业名称 |
| 4 | **分红年份** | `int/str` | 由报告期（如 `2023-12-31`）切片取前 4 位 | 多选查询与默认排序的**第二排序键** |
| 5 | **公告日期** | `str` | 统一格式 `YYYY-MM-DD` | 联合 `(股票代码, 分红年份, 公告日期)` 用于**精准去重** |
| 6 | **送转股总比例** | `float` | 数值化：`送股比例 + 转股比例`（每股） | 每股合计送转股数 |
| 7 | **送股比例** | `float` | 正则提取“送”并除以 10（如 `10送2` → **`0.2`**） | 每股送红股数（无则填 `0.0`） |
| 8 | **转股比例** | `float` | 正则提取“转”并除以 10（如 `10转4` → **`0.4`**） | 每股公积金转增股数（无则填 `0.0`） |
| 9 | **现金分红比例** | `float` | 正则提取“派”并除以 10（如 `10派5.5` → **`0.55`**） | 每股派发现金红利（元，税前，无则填 `0.0`） |
| 10 | **股息率** | `float` | 数值化（去 `%` 或保留小数） | 每股现金分红 / 股价，衡量现金回报率 |
| 11 | **每股收益** | `float` | EPS，原始 `--` 转为 `NaN` | 衡量公司盈利能力 |
| 12 | **每股净资产** | `float` | BVPS，原始 `--` 转为 `NaN` | 衡量每股内在账面价值 |
| 13 | **每股公积金** | `float` | 原始 `--` 转为 `NaN` | 转增股本的能力基础 |
| 14 | **每股未分配利润** | `float` | 原始 `--` 转为 `NaN` | 派发现金红利与送股的能力基础 |
| 15 | **净利润同比增长率** | `float` | 数值化（%），原始 `--` 转为 `NaN` | 反映公司业绩成长性 |

## 表二：上市公司基本信息表（8 个核心字段） ★★★★

> **文件命名与关联关系**：`上市公司基本信息表.csv`（或 `.txt` / 数据库表 `company_base`），以 **`股票代码`** 作为唯一主键，与「分红数据表」形成 **一对多（1 : N）** 关联（一家公司历年有多条分红记录）。

| 序号 | 字段名称 | 数据类型 | 清洗与规范说明 | 在多选查询中的作用 |
| :---: | :--- | :---: | :--- | :--- |
| 1 | **股票代码** | `str` | 6 位定长字符串（主键，唯一去重） | 两表 `pd.merge(..., on='股票代码')` 的核心连接键 |
| 2 | **企业简称** | `str` | 如 `贵州茅台`、`平安银行` | 支持按名称关键词/多选查询 |
| 3 | **企业名称** | `str` | 注册全称，如 `贵州茅台酒股份有限公司` | 精确企业检索与报表展示 |
| 4 | **所属行业** | `str` | 如 `酿酒行业`、`银行`、`半导体` | 支持**多行业同时勾选**批量查询 |
| 5 | **所在区域** | `str` | 省/直辖市，如 `贵州`、`广东`、`重庆` | 支持**多区域同时勾选**批量查询 |
| 6 | **上市日期** | `str` | 统一日期格式 `YYYY-MM-DD` | 辅助校验分红年份合法性（分红年份不得早于上市年） |
| 7 | **发行量（总股数）** | `float` | 统一单位（如“股”或“万股”），去逗号转数值 | 估算现金分红总额（总股数 × 每股现金分红） |
| 8 | **总市值** | `float` | 统一单位（如“亿元”），异常负值置空 | 辅助企业规模分组与价值分析 |

## 核心清洗难点：文字比例 → 每股数值化正则转换规则 ★★★★★

东方财富网原始分红方案常为**“基准股数 + 动词 + 数值”**的混合中文字符串（如 `"10转4"`、`"10派5.5"`、`"10送2转4派5.5元(含税)"`、`"不分配不转增"` 或 `"--"`），必须在入表前统一折算为**每股数值**。

### 1. 换算公式与典型样例对照

| 原始网页文本 | 匹配到的基准与分子 | 换算公式 | 送股比例 | 转股比例 | 送转股总比例 | 现金分红比例 |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| `"10转4"` | 基准 `10`，转 `4` | `4 / 10` | `0.0` | **`0.4`** | **`0.4`** | `0.0` |
| `"10派5.5"` | 基准 `10`，派 `5.5` | `5.5 / 10` | `0.0` | `0.0` | `0.0` | **`0.55`** |
| `"10送2转4派5.5元(含税)"` | 基准 `10`，送 `2`、转 `4`、派 `5.5` | 各项分别 `÷ 10` | **`0.2`** | **`0.4`** | **`0.6`** | **`0.55`** |
| `"每10股派25.911元"` | 基准 `10`，派 `25.911` | `25.911 / 10` | `0.0` | `0.0` | `0.0` | **`2.5911`** |
| `"不分配不转增"` / `"--"` / `None` | 无有效数字匹配 | 容错归零 | `0.0` | `0.0` | `0.0` | `0.0` |

### 2. 正则表达式拆解要点（考场必背）

1. **提取基准股数（默认 10）**：用 `r"(\d+(?:\.\d+)?)股?"` 或先锁定开头的基准数字（A 股分红绝大多数以 `10` 股为基准，若匹配失败默认 `base = 10.0`）。
2. **分项独立匹配避免漏提**：复合文本 `"10送2转4派5.5"` 中，`送`、`转`、`派` 的数字**并不都紧贴在 `10` 后面**，因此应**分别用独立正则**提取：
   - **送股**：`r"送\s*(\d+(?:\.\d+)?)"`
   - **转股**：`r"转\s*(\d+(?:\.\d+)?)"`
   - **派现**：`r"派\s*(\d+(?:\.\d+)?)"`
3. **非捕获分组 `(?:...)`**：`(?:\.\d+)?` 表示小数部分**可选且不单独占分组序号**，确保 `match.group(1)` 始终精准拿到完整整数或小数（如 `4` 或 `5.5`）。
4. **精度与容错**：使用 `round(val / base, 4)` 避免浮点尾数误差；对 `None`、空串、`"--"` 及 `base == 0` 提前返回 `0.0`。

> **避坑提醒**：很多同学写成 `r"10派(\d+(?:\.\d+)?)"`，遇到 **`"10转4派5.5"`** 时因为 `10` 和 `派` 中间夹了 `转4` 就会匹配失败返回 `0.0`！正确做法是**先提取基准股数 `base`（默认 10），再分别用 `r"送(\d+(?:\.\d+)?)"`、`r"转(\d+(?:\.\d+)?)"`、`r"派(\d+(?:\.\d+)?)"` 独立匹配后除以 `base`**。

---

# 💻 爬虫获取、清洗与多选查询伪代码

## 一、期末 30 分大题标准精细伪代码（带行号） ★★★★★

```text
01  【步骤1：抓包分析与全局配置（Unit 03）】
02  通过浏览器 F12 -> Network(XHR) 定位东方财富网分红配送与公司基本信息 Ajax JSON 接口 URL
03  导入 requests, re, time, random, pandas 模块
04  构造请求头 headers = {'User-Agent': '真实浏览器UA', 'Referer': 'https://data.eastmoney.com/'}
05  初始化空列表 dividend_rows = []、company_rows = []
06
07  【步骤2：定义“文字比例 → 每股数值”正则清洗函数】
08  FUNCTION parse_plan_ratios(plan_text):
09      IF plan_text 为空 OR 属于 {'--', '不分配不转增'}:
10          RETURN (0.0, 0.0, 0.0, 0.0)   // 送股、转股、送转总计、现金分红
11      用正则提取基准股数 base（默认 10.0）
12      分别用正则 r'送(\d+(?:\.\d+)?)'、r'转(\d+(?:\.\d+)?)'、r'派(\d+(?:\.\d+)?)' 提取分子
13      计算 song = round(送/base, 4)，zhuan = round(转/base, 4)，cash = round(派/base, 4)
14      计算 total_bonus = round(song + zhuan, 4)
15      RETURN (song, zhuan, total_bonus, cash)
16
17  【步骤3：循环分页抓取历年分红数据 + 反爬控制（Unit 03）】
18  FOR page FROM 1 TO total_pages:
19      构造分页参数 params = {'reportName': 'RPT_SHAREBONUS_DET', 'pageNumber': page, 'pageSize': 500, ...}
20      TRY:
21          resp = requests.get(api_url, headers=headers, params=params, timeout=15)
22          IF resp.status_code != 200: CONTINUE
23          data_list = resp.json()['result']['data']
24          IF data_list 为空: BREAK   // 已到达末页，终止循环
25          FOR item IN data_list:
26              调用 parse_plan_ratios(item['IMPL_PLAN_PROFILE']) 得到每股 4 项比例
27              提取股票代码(补足6位)、公司名称、分红年份(取报告期前4位)、公告日期、股息率及财务指标
28              将清洗后的单条字典追加至 dividend_rows
29          time.sleep(random.uniform(0.5, 1.5))   // 随机延时防 IP 频率封禁
30      EXCEPT (RequestException, KeyError) AS e:
31          记录第 page 页异常日志并跳过/重试，防止整批采集崩溃
32  （同理分页抓取上市公司基本信息接口，填充 8 字段至 company_rows）
33
34  【步骤4：数据清洗与双表持久化落盘（Unit 02 + Unit 03）】
35  将 dividend_rows、company_rows 转为 DataFrame（df_div, df_base）
36  去重：df_div 按 ['股票代码', '分红年份', '公告日期'] 去重；df_base 按 ['股票代码'] 去重
37  缺失与异常值处理：将 '--' 转为 NaN；过滤股票代码/年份缺失行；将股息率<0 或 >100% 等异常值置空
38  为 df_div 首列插入自增 '序号ID'（1 ~ N）
39  保存至同一文件夹：df_div.to_csv('分红数据表.csv', encoding='utf-8-sig', index=False)
40                    df_base.to_csv('上市公司基本信息表.csv', encoding='utf-8-sig', index=False)
41
42  【步骤5：多条件（支持多选）关联查询与默认排序】
43  FUNCTION query_dividend(codes=None, names=None, industries=None, regions=None, years=None):
44      读取双表 CSV（指定 dtype={'股票代码': str} 防止前导 0 丢失）
45      merged = pd.merge(df_div, df_base, on='股票代码', how='left')
46      IF codes 非空:      merged = merged[merged['股票代码'].isin(codes)]
47      IF names 非空:      merged = merged[merged['公司名称'].isin(names) | merged['企业简称'].isin(names)]
48      IF industries 非空: merged = merged[merged['所属行业'].isin(industries)]
49      IF regions 非空:    merged = merged[merged['所在区域'].isin(regions)]
50      IF years 非空:      merged = merged[merged['分红年份'].isin(years)]
51      RETURN merged.sort_values(by=['股票代码', '分红年份'], ascending=[True, True])
```

## 二、核心 Python 实现代码（可直接运行与考场节选） ★★★★★

### 1. 正则比例数值化与安全数值转换模块

```python
  import re
  import time
  import random
  import requests
  import pandas as pd


  def parse_plan_ratios(plan_text):
      """将 '10送2转4派5.5元' 等混合文本换算为每股 (送股, 转股, 送转总计, 现金分红)"""
      if not plan_text or str(plan_text).strip() in {"--", "不分配不转增", "nan", "None"}:
          return 0.0, 0.0, 0.0, 0.0

      text = str(plan_text)
      # 提取基准股数（如 '10转4' 中的 10，未标明时默认 10.0）
      m_base = re.search(r"每?(\d+(?:\.\d+)?)股?(?=[送转派])", text)
      base = float(m_base.group(1)) if m_base else 10.0
      if base == 0:
          return 0.0, 0.0, 0.0, 0.0

      def _extract(keyword):
          m = re.search(rf"{keyword}\s*(\d+(?:\.\d+)?)", text)
          return round(float(m.group(1)) / base, 4) if m else 0.0

      song = _extract("送")
      zhuan = _extract("转")
      cash = _extract("派")
      total_bonus = round(song + zhuan, 4)
      return song, zhuan, total_bonus, cash


  def safe_float(val):
      """将 '--' 或空值统一清洗为 None，其余转为 float"""
      if val is None or str(val).strip() in {"", "--", "None", "nan"}:
          return None
      try:
          return float(str(val).replace("%", "").replace(",", "").strip())
      except ValueError:
          return None
```

### 2. 东方财富 Ajax JSON 分页抓取 + 清洗 + 双表落盘

```python
  HEADERS = {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0.0.0",
      "Referer": "https://data.eastmoney.com/yjfp/"
  }


  def crawl_dividend_data(start_year=2015, max_pages=50):
      """分页抓取东方财富数据中心历年上市公司分红数据"""
      api_url = "https://datacenter-web.eastmoney.com/api/data/v1/get"
      rows = []

      for page in range(1, max_pages + 1):
          params = {
              "reportName": "RPT_SHAREBONUS_DET",
              "columns": "ALL",
              "pageNumber": page,
              "pageSize": 500,
              "sortColumns": "REPORT_DATE,SECURITY_CODE",
              "sortTypes": "-1,1",
              "filter": f"(REPORT_DATE>='{start_year}-01-01')"
          }
          try:
              resp = requests.get(api_url, headers=HEADERS, params=params, timeout=15)
              resp.raise_for_status()
              result = resp.json().get("result")
              if not result or not result.get("data"):
                  break  # 无更多分页数据时提前终止

              for item in result["data"]:
                  song, zhuan, total_bonus, cash = parse_plan_ratios(item.get("IMPL_PLAN_PROFILE"))
                  report_date = str(item.get("REPORT_DATE") or "")
                  rows.append({
                      "股票代码": str(item.get("SECURITY_CODE", "")).zfill(6),
                      "公司名称": str(item.get("SECURITY_NAME_ABBR", "")).strip(),
                      "分红年份": report_date[:4],
                      "公告日期": str(item.get("PLAN_NOTICE_DATE") or "")[:10],
                      "送转股总比例": total_bonus,
                      "送股比例": song,
                      "转股比例": zhuan,
                      "现金分红比例": cash,
                      "股息率": safe_float(item.get("DVRT")),
                      "每股收益": safe_float(item.get("BASIC_EPS")),
                      "每股净资产": safe_float(item.get("BVPS")),
                      "每股公积金": safe_float(item.get("PER_CAPITAL_RESERVE")),
                      "每股未分配利润": safe_float(item.get("PER_UNASSIGN_PROFIT")),
                      "净利润同比增长率": safe_float(item.get("PNP_YOY_RATIO"))
                  })
              time.sleep(random.uniform(0.5, 1.5))  # 随机延时防频率反爬
          except Exception as e:
              print(f"第 {page} 页抓取异常: {e}")
              continue

      df = pd.DataFrame(rows)
      # 数据清洗：剔除关键字段缺失、联合去重、异常值置空、补齐序号ID
      df = df[df["股票代码"].str.len() == 6]
      df.dropna(subset=["股票代码", "分红年份"], inplace=True)
      df.drop_duplicates(subset=["股票代码", "分红年份", "公告日期"], inplace=True)
      df.loc[(df["股息率"] < 0) | (df["股息率"] > 100), "股息率"] = None
      df.reset_index(drop=True, inplace=True)
      df.insert(0, "序号ID", range(1, len(df) + 1))
      df.to_csv("分红数据表.csv", encoding="utf-8-sig", index=False)
      return df
```

### 3. 多选组合关联查询与默认排序（支持窗口/网页端直接调用）

```python
  def query_dividend_records(
      div_csv="分红数据表.csv",
      base_csv="上市公司基本信息表.csv",
      codes=None,
      names=None,
      industries=None,
      regions=None,
      years=None,
      sort_mode="code"
  ):
      """支持多股票/多名称/多行业/多区域/多年份的多选批量关联查询"""
      df_div = pd.read_csv(div_csv, dtype={"股票代码": str, "分红年份": str})
      df_base = pd.read_csv(base_csv, dtype={"股票代码": str})

      # 以股票代码为键左连接双表
      merged = pd.merge(df_div, df_base, on="股票代码", how="left")

      # 动态叠加多选过滤条件（传入列表/集合即可批量匹配）
      if codes:
          merged = merged[merged["股票代码"].isin([str(c).zfill(6) for c in codes])]
      if names:
          merged = merged[merged["公司名称"].isin(names) | merged["企业简称"].isin(names)]
      if industries:
          merged = merged[merged["所属行业"].isin(industries)]
      if regions:
          merged = merged[merged["所在区域"].isin(regions)]
      if years:
          merged = merged[merged["分红年份"].isin([str(y) for y in years])]

      # 默认按 股票代码-分红年份（或 企业名称-分红年份）升序排序
      primary_key = "股票代码" if sort_mode == "code" else "公司名称"
      return merged.sort_values(by=[primary_key, "分红年份"], ascending=[True, True])
```

> **拓展加分点**：若题目要求说明**“如何用窗口或网页形式交付”**，可补充：将 `query_dividend_records()` 封装为后端服务函数，前端使用 **`Streamlit`**（`st.multiselect` 多选下拉框 + `st.dataframe` 表格展示 + `st.download_button` 导出）或 **`Tkinter / PyQt`**（`Listbox` 多选控件 + `Treeview` 表格）即可快速落地综合查询系统。

---

# ✏️ 作业考点自测

:::qa [简答题 · 动态加载与抓包分析（6分）]
在完成综合作业 02《上市公司分红数据网络爬虫程序》时，如何判断东方财富网数据中心的分红配送列表属于**静态网页**还是**动态加载（Ajax）**？针对动态加载页面，应采取哪两种爬取策略，分别有何优缺点？
---
**参考答案：**
1. **判断方法（2 分）**：
   - **源码检查法**：右击“查看页面源代码”，搜索某只股票的分红数据；若源代码中找不到真实数据，仅为页面框架与 `<script>` 脚本，则说明属于**动态加载**。
   - **开发者工具抓包法**：按 `F12` 打开 `Network`（网络）面板，筛选 **`XHR / Fetch`** 异步请求并点击翻页，若发现后台返回包含分红字段的 **JSON 数据包**，即可确认为 **Ajax 动态加载**。
2. **两种爬取策略与对比（4 分）**：
   - **策略一：抓包直连 Ajax JSON 接口（首选）**
     - 做法：解析抓包获取的真实接口 URL 与分页参数 `params`，用 `requests.get(..., headers=headers, params=params)` 请求并通过 `response.json()` 直接解析字典/列表。
     - 优缺点：**抓取速度极快、资源占用低、无需解析复杂 HTML**；但遇到参数签名加密时需逆向分析。
   - **策略二：使用 `Selenium` 模拟真实浏览器渲染（兜底）**
     - 做法：通过 `webdriver.Chrome()` 打开目标网页并触发翻页，等待 JS 渲染完成后取 `browser.page_source`，再配合 BeautifulSoup/XPath 提取表格。
     - 优缺点：**所见即所得、能绕过复杂 JS 加密**；但启动浏览器开销大、抓取效率远低于直连 JSON 接口。

**采分点：**源码检查与 `F12 -> Network(XHR/JSON)` 验证（2 分）；直连 JSON 接口做法及优缺点（2 分）；Selenium 渲染做法及优缺点（2 分）。
:::

:::qa [编程逻辑题 · 正则比例数值化清洗（8分）]
东方财富网原始分红方案字段格式多样，如 `"10转4"`、`"10派5.5"`、`"10送2转4派5.5元(含税)"`、`"不分配不转增"` 或 `"--"`。请编写 Python 函数 `parse_plan(text)`，利用 `re` 正则表达式将其准确转换为每股数值指标：`(送股比例, 转股比例, 送转股总比例, 现金分红比例)`，并说明为何不能简单使用 `r"10派(\d+)"`。
---
**参考答案：**

```python
  import re

  def parse_plan(text):
      if not text or str(text).strip() in {"--", "不分配不转增"}:
          return 0.0, 0.0, 0.0, 0.0
      s = str(text)
      m_base = re.search(r"每?(\d+(?:\.\d+)?)股?(?=[送转派])", s)
      base = float(m_base.group(1)) if m_base else 10.0
      if base == 0:
          return 0.0, 0.0, 0.0, 0.0

      def get_val(kw):
          m = re.search(rf"{kw}\s*(\d+(?:\.\d+)?)", s)
          return round(float(m.group(1)) / base, 4) if m else 0.0

      song = get_val("送")
      zhuan = get_val("转")
      cash = get_val("派")
      return song, zhuan, round(song + zhuan, 4), cash
```

**不能简单使用 `r"10派(\d+)"` 的两大原因：**
1. **无法匹配小数**：`\d+` 只能匹配整数，遇到 `"10派5.5"` 会截断为 `5`，导致现金分红计算错误，必须写为 `(\d+(?:\.\d+)?)`。
2. **复合方案会漏匹配**：遇到 `"10送2转4派5.5"` 时，`10` 与 `派` 之间夹杂了 `送2转4`，写死 `"10派"` 会完全匹配失败返回 `0.0`，必须**先提取基准股数 `base`（默认 10），再分别独立匹配 `送`/`转`/`派`**。

**采分点：**空值与 `"--"` 容错归零（1 分）；支持小数的正则 `(\d+(?:\.\d+)?)`（2 分）；分别提取送/转/派并除以基准股数求送转总比例（3 分）；准确指出整数截断与复合文本失效两大原因（2 分）。
:::

:::qa [案例分析题 · 双表结构与数据清洗设计（8分）]
作业 02 要求分别保存「分红数据表」与「上市公司基本信息表」。请说明：(1) 为什么不把所有字段合并为一张单表存储？两表通过哪个字段关联，读写 CSV 时该字段有什么易错坑？(2) 针对爬虫抓取到的原始分红数据，应执行哪 4 类数据清洗操作？
---
**参考答案：**
1. **双表拆分原因与关联键注意事项（4 分）**：
   - **拆分原因**：一家上市公司在历年会有多条分红记录（**1 : N 一对多关系**），而企业名称、所属行业、所在区域、上市日期等基本信息相对稳定；拆分为双表可**避免基本信息在分红表中大量重复冗余**，便于独立更新且符合关系数据库范式。
   - **关联键与避坑**：两表通过 **`股票代码`** 关联（基本信息表主键、分红表外键）。易错坑是深市股票代码常带前导零（如 `'000001'`），若直接按整数读写会被截断为 `1` 导致关联失败，因此抓取时需 `.zfill(6)` 补齐，读取 CSV 时必须显式指定 **`dtype={'股票代码': str}`**。
2. **四大核心数据清洗操作（4 分）**：
   - **缺失值处理**：将网页占位符 `"--"` 统一转为 `NaN`；删除 `股票代码` 或 `分红年份` 缺失的无效行，分红比例无分配时按业务逻辑填 `0.0`。
   - **重复值处理**：按联合键 `['股票代码', '分红年份', '公告日期']` 对分红表去重，按 `['股票代码']` 对基本信息表去重（`drop_duplicates()`）。
   - **异常值处理**：校验业务合理性（如股息率 `< 0` 或异常畸高、分红年份早于上市日期），将异常值置空或剔除。
   - **格式与编码规范化**：将 `"10转4"`、`"10派5.5"` 正则换算为每股浮点数，统一日期格式为 `YYYY-MM-DD`，并以 `encoding='utf-8-sig'` 保存 CSV 防止中文乱码。

**采分点：**1:N 避免冗余原因（1.5 分）；关联键 `股票代码` 及防前导 0 丢失（2.5 分）；缺失/重复/异常/格式与编码四大清洗（各 1 分，共 4 分）。
:::

:::qa [编程逻辑题 · 多选组合查询与默认排序（7分）]
假设已生成清洗后的 `分红数据表.csv` 与 `上市公司基本信息表.csv`。请用 `pandas` 编写查询函数，支持同时传入**多个股票代码、多个所属行业、多个所在区域、多个分红年份**（任一条件可为空，表示不限），返回关联后的分红记录，并按 **`股票代码` 升序、`分红年份` 升序** 排列。
---
**参考答案：**

```python
  import pandas as pd

  def query_dividends(codes=None, industries=None, regions=None, years=None):
      df_div = pd.read_csv("分红数据表.csv", dtype={"股票代码": str, "分红年份": str})
      df_base = pd.read_csv("上市公司基本信息表.csv", dtype={"股票代码": str})

      # 1. 以股票代码为连接键左连接双表
      df = pd.merge(df_div, df_base, on="股票代码", how="left")

      # 2. 按传入列表动态执行多选筛选（.isin 支持单选与多选）
      if codes:
          df = df[df["股票代码"].isin([str(c).zfill(6) for c in codes])]
      if industries:
          df = df[df["所属行业"].isin(industries)]
      if regions:
          df = df[df["所在区域"].isin(regions)]
      if years:
          df = df[df["分红年份"].isin([str(y) for y in years])]

      # 3. 默认按股票代码、分红年份双键升序排列
      return df.sort_values(by=["股票代码", "分红年份"], ascending=[True, True])
```

**采分点：**读取 CSV 时保持 `股票代码`/`分红年份` 为字符串类型（1 分）；`pd.merge(..., on="股票代码", how="left")` 双表关联（2 分）；利用 `if` 判空 + `.isin()` 实现多条件多选叠加过滤（2.5 分）；`sort_values(by=["股票代码", "分红年份"])` 多级排序（1.5 分）。
:::

:::qa [综合大题原型 · 30 分爬虫伪代码反爬与健壮性设计（10分）]
在期末商业案例大题中，若要求设计“抓取某财经网站近 10 年全市场数千只股票的分红数据并落盘”的爬虫方案，请写出核心分页抓取与反爬健壮性设计的**关键机制（至少 5 项）**，并给出带异常处理的分页抓取核心代码片段。
---
**参考答案：**
**核心反爬与工程健壮性 5 大机制（5 分）：**
1. **请求头伪装（UA 池）**：在 `headers` 中配置真实浏览器 `User-Agent` 与 `Referer`，必要时随机轮换 UA 池，避免默认 `python-requests` 被拦截返回 `403`。
2. **随机延时降频**：每次翻页后调用 `time.sleep(random.uniform(0.5, 1.5))`，模拟人工浏览节奏，降低触发高频访问封禁的概率。
3. **超时与异常捕获**：`requests.get()` 必须设置 `timeout=15` 并配合 `try...except` + `resp.raise_for_status()`，防止单页网络超时导致整批数千页任务中断。
4. **代理 IP 池轮换（可选进阶）**：面对严格 IP 限流时，通过 `proxies` 参数接入代理 IP 池随机切换出口 IP。
5. **末页终止与断点防丢**：当接口返回 `data` 为空时及时 `break` 退出循环；大批量抓取时可按页/按年阶段性落盘或追加写入 CSV，避免中途崩溃丢失已抓数据。

**带异常处理的分页抓取核心片段（5 分）：**

```python
  import time, random, requests

  def fetch_page(api_url, page, headers, proxies_pool=None):
      params = {"reportName": "RPT_SHAREBONUS_DET", "pageNumber": page, "pageSize": 500}
      for attempt in range(3):  # 失败最多重试 3 次
          try:
              proxy = random.choice(proxies_pool) if proxies_pool else None
              resp = requests.get(api_url, headers=headers, params=params,
                                  proxies=proxy, timeout=15)
              resp.raise_for_status()
              time.sleep(random.uniform(0.5, 1.5))
              return resp.json().get("result", {}).get("data", [])
          except requests.RequestException as e:
              print(f"第 {page} 页第 {attempt + 1} 次请求失败: {e}")
              time.sleep(2)
      return []
```

**采分点：**UA/Referer 伪装、随机延时、超时与异常处理、代理 IP 池、末页终止/防丢机制（每项 1 分，共 5 分）；分页请求参数构造、重试循环、`raise_for_status()` 与 `.json()` 解析代码规范完整（5 分）。
:::
