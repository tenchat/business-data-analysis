---
id: hw4
title: 作业 04 · 股票交易数据分析处理（Pandas 综合练习）
kicker: HW 04 · Pandas 实战
stars: ★★★★★ 关联 Unit 05 + 第6章源码
tags:
  - 🐼 关联 Unit 05 Pandas
  - 📈 Tushare / 东方财富
  - 🧪 统计检验与回归
  - 🔥 衔接作业 05 可视化
materials:
  - ../courseware/04-股票交易数据分析处理-- Pandas综合练习.docx | 作业 04 需求文档（原始 Word DOCX）
  - ../markdown/练习04-股票交易数据分析处理-Pandas综合练习.md | 作业 04 文本版（Markdown）
---

# 📋 作业总览与知识点关联

## 作业 04 端到端全流程导图 ★★★★★

```mermaid
flowchart TD
  subgraph G1["前半程：选题规划、数据获取与预处理落盘"]
    direction LR
    S1["1. 拟定问题与方法<br/>选定个股与时间区间<br/>至少 2 种统计方法"]:::s4 --> S2["2. 数据获取与存储<br/>Tushare / 东方财富<br/>原始表存 Excel"]:::s4
    S2 --> S3["3. Pandas 清洗预处理<br/>停牌缺失 / 异常去重<br/>merge 对齐与衍生指标"]:::s5
  end
  subgraph G2["后半程：统计建模、结果评估与业务解答"]
    direction LR
    S4["4. 多维统计分析<br/>Pearson 相关性<br/>t 检验 / ANOVA / 回归"]:::root --> S5["5. 统计评估与检验<br/>p 值显著性判定<br/>F 统计量与 R² 拟合度"]:::s5
    S5 --> S6["6. 商业问题解答<br/>量化结论与风控建议<br/>衔接作业 05 可视化"]:::s3
  end
  G1 --> G2
  classDef root fill:#6d28d9,stroke:#4c1d95,color:#ffffff,font-weight:bold
  classDef s5 fill:#fef2f2,stroke:#b91c1c,stroke-width:2px,color:#7f1d1d,font-weight:bold
  classDef s4 fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f,font-weight:bold
  classDef s3 fill:#e6f0ef,stroke:#0f3d3e,stroke-width:1.2px,color:#092627
```

> **考情与实战定位**：综合作业 04 是整门课程承上启下的**核心实战演练（★★★★★）**——向上承接网络爬虫/API 数据采集，核心落地 **Unit 05（第 6 章 Pandas 与统计分析）** 与 **`第6章/` 配套源码**，向下直接为**作业 05（Matplotlib 数据可视化）**提供清洗完备的 Excel 目标数据集。期末闭卷 60 分商业案例设计大题（含 30 分编程逻辑/伪代码）的“清洗 + 合并 + 时序 + 统计检验/回归 + 评估建议”高频直接化用本作业框架！

## 作业硬性规范与六大任务拆解 ★★★★★

1. **数据源与标的**：选择 **Tushare**（API 接口）或**东方财富网**（HTTP JSON 接口/爬虫）获取股票交易数据；个股标的、时间区间与数据粒度（日交易、分钟级或明细）按所选分析问题自定。
2. **统一格式与目录**：原始数据与清洗后的目标数据集**统一保存为 Excel（`.xlsx`）文件**；整个工程保存在同一根目录下，按 `\program`、`\data`、`\others` 规范分层。
3. **核心处理工具**：数据清洗、合并、特征衍生全部采用 **Pandas `DataFrame`** 操作；统计分析与建模结合 **SciPy / Statsmodels / Scikit-learn** 完成。
4. **方法数量与闭环要求**：从**相关性分析、假设检验、方差分析、描述统计、回归分析**中**至少任选 2 种方法**，必须包含**模型拟合度与显著性评估（$p$ 值、$F$ 值、$R^2$）**，并依据量化结果对拟定问题给出完整解答。

## 与 Unit 05 考点及第 6 章配套源码显式关联表 ★★★★★

| 作业 04 执行环节 | 关联 Unit 05（第 6 章）核心知识点 | 对应 `第6章/` 配套源码 | 期末高频考查形式 |
| :--- | :--- | :--- | :--- |
| **1. 股票数据获取与落盘** | `DataFrame` 构建、`to_excel(index=False)`、`read_excel()`、`head`/`info` | `6.1.1 获取股价数据.py` | 简答（Excel/CSV 区别）、大题起点 |
| **2. 多表主键合并对齐** | `rename()`、`pd.merge(on='date', how='inner')`、`concat`/`join` 辨析 | `6.1.2 合并股价数据.py` | 简答（三类合并对比）、大题多表关联 |
| **3. 缺失/停牌/异常清洗** | `isna`/`dropna`/`fillna(ffill)`、`drop_duplicates`、IQR/$3\sigma$ 异常校验 | Unit 05 清洗模板 | 名词解释、简答、30 分大题清洗伪代码 |
| **4. 时间序列与指标衍生** | `to_datetime`、`set_index`、`pct_change`、`rolling(window)`、`resample('ME')` | 课件 Slides 97–99 股票案例 | 名词解释（重采样/滑动窗口）、股票大题 |
| **5. 描述性统计概览** | `describe()`、集中趋势/离散程度、**偏度 `skew()` / 峰度 `kurt()`** | `6.4 描述性统计分析.py` | 名词解释（偏度/峰度）、数据特征刻画 |
| **6. 相关性分析与检验** | `df.corr()`、**`scipy.stats.pearsonr(x, y)`**（$r$ 值与 $p$ 值）、相关 $\neq$ 因果 | `6.1.3 股价数据相关性分析.py` | 名词解释、判断辨析、大题联动性检验 |
| **7. 独立样本 $t$ 检验** | **`scipy.stats.ttest_ind(x, y)`**、原假设 $H_0$ 与 $p < 0.05$ 判定逻辑 | `6.2 假设检验.py` | 名词解释（假设检验与 $p$ 值）、大题差异检验 |
| **8. 方差分析（ANOVA）** | $SST = SSA + SSE$、$F = MSA/MSE$、长表重塑 `melt`/`stack` + `ols`/`anova_lm` | `6.3.2` / `6.3.3` / `6.3.4` | 名词解释、简答（$t$ 检验 vs ANOVA）、大题 |
| **9. 线性回归与拟合评估** | `LinearRegression().fit(X, Y)`、二维特征 `X`、**$R^2$（`score`）**、`coef_`、`predict` | `6.5.3` / `6.5.4` 线性回归 | 简答（回归流程）、大题建模与预测决策 |

---

# 🗂️ 工程结构、数据获取与预处理

## 规范工程目录结构设计 ★★★★

按照作业要求，整个分析系统应置于同一项目根目录（如示例 `D:\liyong\` 或 `D:\stock_analysis\`）下，严格拆分代码、数据与文档三类资产，确保**路径可移植、原始数据只读留痕、目标数据可直接喂给作业 05 可视化**：

```text
D:\stock_analysis\                   （项目根目录，示例同 D:\liyong\）
├── program\                         （全部 Python 源码与模块）
│   ├── 01_fetch_data.py             （Tushare / 东方财富接口获取原始交易数据）
│   ├── 02_preprocess_data.py        （Pandas 清洗、停牌/异常过滤、对齐与衍生）
│   ├── 03_stat_analysis.py          （相关性、t 检验、ANOVA 与线性回归建模）
│   └── config.py                    （股票代码、起止日期、Token 与相对路径常量）
├── data\                            （统一 Excel .xlsx 数据仓库）
│   ├── raw_000061_农产品.xlsx        （原始个股日交易数据，只读备份）
│   ├── raw_399300_沪深300.xlsx       （原始大盘指数日交易数据，只读备份）
│   ├── target_stock_dataset.xlsx    （清洗对齐后的目标分析数据集 -> 衔接作业 05）
│   └── analysis_results.xlsx        （统计检验摘要、相关矩阵与回归评估表）
└── others\                          （需求文档、分析报告、图表与说明）
    ├── 04-股票交易数据分析处理.docx   （作业任务说明原件）
    ├── 分析报告与商业问题解答.md      （统计解读与投资决策建议）
    └── requirements.txt             （依赖清单：pandas, openpyxl, scipy, statsmodels, scikit-learn）
```

> **工程避坑**：读取与保存文件时优先使用 `os.path.join` 或 `pathlib.Path` 构造**相对路径**（如 `../data/target_stock_dataset.xlsx`），避免写死个人电脑绝对路径导致助教或跨机运行报错；导出 Excel 时依赖 `openpyxl` 引擎，并显式传入 **`index=False`** 避免多出一列无意义的 `Unnamed: 0`。

## 数据获取与 Excel 存储（Tushare & 东方财富双方案） ★★★★★

### 方案 A：Tushare 接口获取并落盘（对应 `6.1.1 获取股价数据.py`）

- 教材第 6 章经典接口为 `ts.get_hist_data()`（新版实际运行建议使用 `tushare.pro_api(token)` 的 `daily()` / `index_daily()`，闭卷考试书写 `ts.get_hist_data` 或 `pro.daily` 均可得分）。
- 关键动作：**分别拉取个股与基准指数（如沪深 300）**，立即以 `.xlsx` 落地到 `data/` 目录，隔离网络波动风险。

```python
import os
import pandas as pd
import tushare as ts

  # 1. 创建统一目录结构（若不存在则自动创建）
os.makedirs("../data", exist_ok=True)

  # 2. 获取个股（示例：农产品 000061）与大盘基准（沪深300 399300）日交易数据
  # 注：新版 Tushare Pro 可替换为 pro.daily(ts_code='000061.SZ', start_date='20230101', end_date='20241231')
df_stock = ts.get_hist_data("000061", start="2023-01-01", end="2024-12-31")
df_index = ts.get_hist_data("399300", start="2023-01-01", end="2024-12-31")

  # 3. 重置日期索引为普通列，统一保存为 Excel 文件
df_stock.reset_index().to_excel("../data/raw_000061_农产品.xlsx", index=False)
df_index.reset_index().to_excel("../data/raw_399300_沪深300.xlsx", index=False)
print("原始日交易数据已落盘：", df_stock.shape, df_index.shape)
```

### 方案 B：东方财富网 K 线 API 爬虫获取（无 Token 备选）

- 东方财富历史日 K 线接口返回标准 JSON（`data.klines` 中每条记录为逗号分隔的 `"日期,开盘,收盘,最高,最低,成交量,成交额,振幅,涨跌幅,涨跌额,换手率"`）。
- 抓取后拆分为二维列表，直接构造 **Pandas `DataFrame`** 并调用 `to_excel()` 落盘。

```python
import requests
import pandas as pd

def fetch_eastmoney_kline(secid, beg="20230101", end="20241231"):
    """从东方财富网获取单只股票日 K 线 DataFrame（secid 如 '0.000061' 深市 / '1.000300' 沪深300）"""
    url = "https://push2his.eastmoney.com/api/qt/stock/kline/get"
    params = {
        "secid": secid, "fields1": "f1,f2,f3,f4,f5,f6",
        "fields2": "f51,f52,f53,f54,f55,f56,f57,f58,f59,f60,f61",
        "klt": "101", "fqt": "1", "beg": beg, "end": end  # klt=101 日线, fqt=1 前复权
    }
    headers = {"User-Agent": "Mozilla/5.0"}
    resp = requests.get(url, params=params, headers=headers, timeout=10).json()
    rows = [line.split(",") for line in resp["data"]["klines"]]
    cols = ["date", "open", "close", "high", "low", "volume",
            "amount", "amplitude", "pct_chg", "chg", "turnover"]
    df = pd.DataFrame(rows, columns=cols)
    for c in cols[1:]:
        df[c] = pd.to_numeric(df[c], errors="coerce")  # 强制转数值，脏字符转 NaN
    return df

  # 调用并保存为统一 Excel 文件
df_em = fetch_eastmoney_kline("0.000061")
df_em.to_excel("../data/raw_000061_农产品.xlsx", index=False)
```

## 缺失值、停牌日、异常值清洗与目标数据集输出 ★★★★★

股票交易数据具有鲜明的**金融时间序列脏数据特征**，预处理必须覆盖以下 5 个关键步骤（同时对应 Unit 05 清洗与时序核心考点）：

| 预处理环节 | 股票数据常见脏数据问题 | Pandas 核心处理策略与代码 |
| :--- | :--- | :--- |
| **1. 字段规范与去重** | 重复抓取同一交易日、列名冲突（两表都有 `close`） | `rename(columns={'close': 'close_stock'})` + `drop_duplicates(subset=['date'], keep='first')` |
| **2. 日期标准化与对齐** | 字符串日期乱序、个股停牌导致与大盘交易日不重合 | `pd.to_datetime(df['date'])` + **`pd.merge(stock, hs300, on='date', how='inner')`** + `sort_values('date')` |
| **3. 停牌与缺失值处理** | 停牌日 `volume == 0` 或价格 `NaN` 污染收益率均值 | 过滤 `df[df['volume'] > 0]`；偶发缺失用 **`ffill()`（前向填充）** 或 `dropna(subset=['close_stock', 'close_hs300'])` |
| **4. 异常值识别与校验** | 除权缺口、录入负价格、非涨跌停板极端伪值 | 业务规则过滤（`close > 0`、`open > 0`）+ **IQR 箱线图法**或 **$3\sigma$ 原则**检测极端日收益率并核查 |
| **5. 特征衍生与目标落盘** | 原始价格非平稳，无法直接做相关性/回归与分组检验 | 衍生**日收益率 `pct_change()`**、**5/20 日均线 `rolling().mean()`**、**成交量分组标签**与**季度字段**，导出 `target_stock_dataset.xlsx` |

```python
import numpy as np
import pandas as pd

  # 1. 读取原始 Excel 并筛选核心字段、重命名防冲突（对应 6.1.2 源码）
stock = pd.read_excel("../data/raw_000061_农产品.xlsx")[
    ["date", "open", "close", "high", "low", "volume"]
].rename(columns={"close": "close_stock", "volume": "vol_stock"})

hs300 = pd.read_excel("../data/raw_399300_沪深300.xlsx")[
    ["date", "close"]
].rename(columns={"close": "close_hs300"})

  # 2. 日期标准化、去重与按主键内连接对齐交易日
for tbl in (stock, hs300):
    tbl["date"] = pd.to_datetime(tbl["date"])
    tbl.drop_duplicates(subset=["date"], keep="first", inplace=True)

df = pd.merge(stock, hs300, on="date", how="inner")
df.sort_values(by="date", ascending=True, inplace=True)

  # 3. 停牌日过滤、缺失值清洗与价格合法性校验
df = df[(df["vol_stock"] > 0) & (df["close_stock"] > 0) & (df["close_hs300"] > 0)].copy()
df[["close_stock", "close_hs300"]] = df[["close_stock", "close_hs300"]].ffill()
df.dropna(subset=["close_stock", "close_hs300", "vol_stock"], inplace=True)

  # 4. 衍生分析特征：日收益率、成交量变化率、移动平均线与分组标签
df["ret_stock"] = df["close_stock"].pct_change()       # 个股日收益率
df["ret_hs300"] = df["close_hs300"].pct_change()       # 沪深300日收益率
df["vol_chg"]   = df["vol_stock"].pct_change()         # 成交量日环比变化率
df["MA5"]       = df["close_stock"].rolling(window=5).mean()
df["MA20"]      = df["close_stock"].rolling(window=20).mean()

  # 5. 异常值检测（IQR 法过滤明显采集错误，保留正常涨跌停区间 [-0.11, 0.11]）
df.dropna(subset=["ret_stock", "ret_hs300", "vol_chg"], inplace=True)
Q1, Q3 = df["ret_stock"].quantile(0.25), df["ret_stock"].quantile(0.75)
IQR = Q3 - Q1
outlier_mask = (df["ret_stock"] < Q1 - 3 * IQR) | (df["ret_stock"] > Q3 + 3 * IQR)
df["is_extreme"] = outlier_mask  # 金融极端日先标记而非盲目删除

  # 6. 构造分组变量（供 t 检验与 ANOVA 使用）+ 按月重采样汇总
vol_median = df["vol_stock"].median()
df["vol_group"] = np.where(df["vol_stock"] >= vol_median, "高成交量日", "低成交量日")
df["quarter"]   = "Q" + df["date"].dt.quarter.astype(str)  # Q1 / Q2 / Q3 / Q4

df_monthly = df.set_index("date")[["close_stock", "vol_stock"]].resample("ME").agg(
    {"close_stock": "last", "vol_stock": "sum"}
).reset_index()

  # 7. 保存清洗后的目标分析数据集至 Excel（同时作为作业 05 可视化输入）
with pd.ExcelWriter("../data/target_stock_dataset.xlsx", engine="openpyxl") as writer:
    df.to_excel(writer, sheet_name="daily_clean", index=False)
    df_monthly.to_excel(writer, sheet_name="monthly_summary", index=False)
```

> **易错避坑**：① 计算**日收益率** `pct_change()` 或**移动均线** `rolling()` 前，必须先按 `date` **升序排列**（`sort_values('date', ascending=True)`），否则新日期在前会导致收益率符号全部颠倒！② 金融市场涨跌停日往往落在常规 $1.5\text{IQR}$ 之外，属于真实市场信号而非录入脏数据，**不可盲目删除**，应通过 `is_extreme` 标记或结合涨跌停规则审慎处理。

---

# 📈 多维统计分析与评估伪代码

## 拟定核心分析问题与方法矩阵 ★★★★★

围绕目标数据集 `target_stock_dataset.xlsx`（`daily_clean` 工作表），拟定 **3 个层层递进的量化商业/投资问题**，覆盖**相关性分析 + 独立样本 $t$ 检验 + 单因素方差分析 + 线性回归**四大方法（满足并超越作业“至少 2 种方法”的要求）：

| 编号 | 拟定分析问题 | 选用统计方法 | 检验/评估指标与判定阈值 |
| :---: | :--- | :--- | :--- |
| **Q1** | 目标个股日收益率与沪深 300 指数日收益率是否存在显著线性联动？ | **相关性分析**（Pearson + 描述统计） | 相关系数 $r \in [-1, 1]$、**$p < 0.05$**、偏度/峰度 |
| **Q2** | ① 放量交易日与缩量交易日的平均日收益率是否存在显著差异？<br/>② 不同季度（Q1–Q4）的平均日收益率是否存在显著季节性效应？ | ① **独立样本 $t$ 检验**<br/>② **单因素方差分析（ANOVA）** | ① $t$ 统计量、**$p_t < 0.05$**<br/>② $F = MSA/MSE$、**$PR(>F) < 0.05$** |
| **Q3** | 能否利用大盘日收益率（及成交量变化率）构建线性回归模型定量测算个股系统性风险 $\beta$ 并预测收益率？ | **一元 / 多元线性回归**（CAPM 市场模型拓展） | 决定系数 **$R^2$**、回归系数 $\beta$（`coef_`）、截距 $\alpha$（`intercept_`）、显著性 $p$ |

## 完整带行号精细伪代码（闭卷大题直接参考模板） ★★★★★

```text
01 | ALGORITHM Stock_MultiDim_Statistical_Analysis(excel_path)
02 | INPUT : 清洗后的目标分析数据集 target_stock_dataset.xlsx (Sheet="daily_clean")
03 | OUTPUT: 描述统计表、相关性(r, p)、t检验(t, p)、ANOVA(F, p)、回归模型(β, α, R²)与商业结论
04 |
05 | // 阶段一：加载目标数据与分布形态预检（描述性统计）
06 | 1. df <- READ_EXCEL(excel_path, sheet="daily_clean")
07 | 2. desc_stats <- COMPUTE_DESCRIBE(df["ret_stock", "ret_hs300", "vol_stock"])
08 | 3. skew_val, kurt_val <- SKEW(df["ret_stock"]), KURT(df["ret_stock"])
09 |
10 | // 阶段二：Q1 相关性分析（Pearson 相关系数 + 显著性 p 值检验）
11 | 4. corr_matrix <- df[["ret_stock", "ret_hs300", "vol_chg"]].CORR(method="pearson")
12 | 5. r_val, p_corr <- PEARSONR(df["ret_stock"], df["ret_hs300"])
13 | 6. IF p_corr < 0.05 THEN
14 | 7.     conclusion_Q1 <- "拒绝无相关原假设：个股与沪深300存在显著线性相关（r=" + r_val + "）"
15 | 8. ELSE
16 | 9.     conclusion_Q1 <- "未拒绝原假设：两者的线性相关性在统计上不显著"
17 |
18 | // 阶段三：Q2 组间均值差异检验（独立样本 t 检验 + 单因素 ANOVA）
19 | 10. high_vol_ret <- FILTER(df, vol_group == "高成交量日")["ret_stock"]
20 | 11. low_vol_ret  <- FILTER(df, vol_group == "低成交量日")["ret_stock"]
21 | 12. t_stat, p_t  <- TTEST_IND(high_vol_ret, low_vol_ret, equal_var=FALSE)
22 | 13. IF p_t < 0.05 THEN
23 | 14.     conclusion_Q2a <- "放量日与缩量日平均收益率存在统计显著差异（量价效应显著）"
24 | 15. ELSE
25 | 16.     conclusion_Q2a <- "两组平均收益率无显著差异"
26 | 17.
27 | 18. model_anova <- OLS("ret_stock ~ C(quarter)", data=df).FIT()
28 | 19. anova_tbl   <- ANOVA_LM(model_anova)         // 分解 SST = SSA + SSE，计算 F = MSA/MSE
29 | 20. F_stat, p_F <- anova_tbl["F"][0], anova_tbl["PR(>F)"][0]
30 | 21. IF p_F < 0.05 THEN
31 | 22.     conclusion_Q2b <- "不同季度平均收益率存在显著季节性差异"
32 | 23. ELSE
33 | 24.     conclusion_Q2b <- "四个季度平均收益率无显著季节性差异"
34 |
35 | // 阶段四：Q3 线性回归建模与 R² 拟合优度评估
36 | 25. X <- df[["ret_hs300", "vol_chg"]]            // 自变量必须为二维 DataFrame
37 | 26. Y <- df["ret_stock"]                         // 因变量为一维 Series
38 | 27. reg <- LINEAR_REGRESSION().FIT(X, Y)
39 | 28. r2_score  <- reg.SCORE(X, Y)                 // 计算决定系数 R² ∈ (-∞, 1]
40 | 29. coefs     <- reg.COEF_                       // 提取 β1(大盘弹性), β2(放量弹性)
41 | 30. intercept <- reg.INTERCEPT_                  // 提取截距项 α(超额收益)
42 | 31. y_pred    <- reg.PREDICT([[0.02, 0.50]])     // 情景预测：大盘涨2%且放量50%时的预期收益
43 | 32. EXPORT_EXCEL("../data/analysis_results.xlsx", desc_stats, corr_matrix, anova_tbl)
44 | 33. RETURN conclusion_Q1, conclusion_Q2a, conclusion_Q2b, r2_score, coefs, y_pred
```

## 关键 Python 实现代码（SciPy + Statsmodels + Scikit-learn） ★★★★★

```python
import pandas as pd
from scipy.stats import pearsonr, ttest_ind
from statsmodels.formula.api import ols
from statsmodels.stats.anova import anova_lm
from sklearn.linear_model import LinearRegression

  # 1. 读取清洗后的目标分析数据集
df = pd.read_excel("../data/target_stock_dataset.xlsx", sheet_name="daily_clean")

  # 2. 描述性统计（含分布形态：偏度与峰度，对应 6.4 源码）
desc = df[["ret_stock", "ret_hs300", "vol_stock"]].describe()
print(f"个股日收益率 -> 偏度={df['ret_stock'].skew():.3f}, 峰度={df['ret_stock'].kurt():.3f}")

  # 3. Q1 相关性分析：Pearson r 与显著性 p 值（对应 6.1.3 源码）
corr_mat = df[["ret_stock", "ret_hs300", "vol_chg"]].corr(method="pearson")
r_val, p_corr = pearsonr(df["ret_stock"], df["ret_hs300"])
print(f"[Q1 相关性] r={r_val:.4f}, p={p_corr:.4e} -> {'显著相关' if p_corr < 0.05 else '不显著'}")

  # 4. Q2a 独立样本 t 检验：高成交量日 vs 低成交量日平均收益率（对应 6.2 源码）
g_high = df.loc[df["vol_group"] == "高成交量日", "ret_stock"]
g_low  = df.loc[df["vol_group"] == "低成交量日", "ret_stock"]
t_stat, p_t = ttest_ind(g_high, g_low, equal_var=False)  # Welch t检验，对异方差更稳健
print(f"[Q2a t检验] 高量均值={g_high.mean():.4%}, 低量均值={g_low.mean():.4%}, t={t_stat:.3f}, p={p_t:.4f}")

  # 5. Q2b 单因素方差分析 ANOVA：不同季度（Q1-Q4）日收益率差异（对应 6.3.4 源码）
anova_model = ols("ret_stock ~ C(quarter)", data=df).fit()
anova_table = anova_lm(anova_model)
p_anova = anova_table.loc["C(quarter)", "PR(>F)"]
print(f"[Q2b ANOVA] F={anova_table.loc['C(quarter)', 'F']:.3f}, p={p_anova:.4f}")

  # 6. Q3 线性回归建模与 R² 拟合优度评估（对应 6.5.3 / 6.5.4 源码）
X = df[["ret_hs300", "vol_chg"]]  # 注意：即使一元回归也须用双括号二维 DataFrame
Y = df["ret_stock"]
reg = LinearRegression()
reg.fit(X, Y)
r2 = reg.score(X, Y)              # 决定系数 R²
print(f"[Q3 多元回归] R²={r2:.4f}, 截距α={reg.intercept_:.5f}, 系数={dict(zip(X.columns, reg.coef_.round(4)))}")

  # 情景预测：假设大盘上涨 2%（0.02）且成交量放大 50%（0.50）
pred_ret = reg.predict(pd.DataFrame([[0.02, 0.50]], columns=["ret_hs300", "vol_chg"]))[0]
print(f"[情景预测] 预期个股日收益率 = {pred_ret:.2%}")
```

## 基于统计结果的商业/投资问题解答规范 ★★★★

在作业报告与期末大题的“问题解决与管理建议”环节，切忌只贴运行数字，必须按**“统计量 $\rightarrow$ 显著性判定 $\rightarrow$ 金融/商业解读 $\rightarrow$ 可执行决策建议”**四步闭环作答：

1. **回应 Q1（大盘联动性与风险敞口）**：
   - 若检验得 $r > 0.5$ 且 $p < 0.05$，说明目标个股与沪深 300 存在**统计显著的中强正线性相关**，受市场系统性风险驱动明显；同时必须强调**“相关不等于因果”**（二者可能共同受宏观利率与市场流动性驱动）。
   - **决策建议**：在大盘趋势转弱时应通过减仓或对冲工具控制 Beta 敞口，避免逆势重仓。
2. **回应 Q2（量价效应与季节性调仓）**：
   - **独立样本 $t$ 检验**：若 $p_t < 0.05$ 且高成交量日均值显著高于低成交量日，说明该股具备显著的**“放量上涨”量价共振特征**，可将“成交量突破中位数 + 站上 MA5/MA20”纳入择时信号；若 $p_t \ge 0.05$，则说明单纯放量并不能稳定带来正超额收益（可能伴随放量派发）。
   - **单因素 ANOVA**：若 $PR(>F) < 0.05$，说明存在季度季节性效应，可进一步做多重比较定位强势季度重点配置；若 $PR(>F) \ge 0.05$，则表明四个季度收益均值差异源于随机波动，**不应盲目依据“季节日历效应”频繁调仓**。
3. **回应 Q3（回归拟合度 $R^2$ 评估与模型边界）**：
   - 回归系数 $\beta_1$（对应 `ret_hs300`）刻画个股对大盘波动的**敏感度弹性**（$\beta_1 > 1$ 为进攻型高弹性股，$\beta_1 < 1$ 为防御型低波动股）；决定系数 **$R^2$** 衡量大盘与量能共同解释个股收益波动的比例。
   - **客观评估与进阶衔接**：个股日收益受公司公告、行业政策等特质性因素影响，日频线性回归的 $R^2$ 通常处于 $0.20\text{–}0.55$ 区间属于金融实证常态；后续可在**作业 05（Matplotlib 可视化）**中直接读取 `target_stock_dataset.xlsx`，绘制**股价与 MA5/MA20 双折线图、收益率分布直方图/核密度图、个股-大盘回归散点拟合图及季度收益箱线图**，将统计结论转化为直观的商业决策仪表盘。

---

# ✏️ 作业考点自测

## 作业 04 综合实战自测题（5 题） ★★★★★

> **自测说明**：围绕作业 04 的工程规范、Pandas 股票清洗、统计检验选型与回归评估精选 5 道高频考点题，点击每题下方按钮展开参考答案与采分点。

:::qa [自测 1 · 工程规范与数据预处理]
**4.1 在作业 04《股票交易数据分析处理》中，为什么要求将原始数据与清洗后的目标数据集分别保存为 Excel 文件并分目录（`program` / `data` / `others`）存放？在将清洗后的 DataFrame 合并个股与沪深 300 数据时，若直接调用 `pd.merge(stock, hs300, on='date')` 而不做前期处理，可能出现哪两类典型隐患？**
---
**参考答案：**
- **分目录与原始/目标分层存储意义**：① 实现代码、数据、文档解耦，保障项目可复用与跨机可移植；② 保留原始 Excel 只读备份（数据血缘可追溯），防止反复清洗污染源数据；③ 目标数据集 `.xlsx` 标准化落盘后，可直接作为统计建模与**作业 05（Matplotlib 可视化）**的统一输入。
- **直接 `merge` 的两类典型隐患**：
  1. **同名列冲突与覆盖混乱**：两张表均包含 `open`、`close`、`volume` 等字段，若未提前 `rename()` 或指定 `suffixes`，会生成不易辨识的 `close_x`/`close_y`；
  2. **停牌日/日期格式不一致导致静默丢行**：`pd.merge` 默认 `how='inner'`，若两表 `date` 列一个为字符串、一个为 `datetime` 或格式不同（`2024-01-02` vs `2024/1/2`）会导致匹配失败；若个股停牌缺失交易日，内连接会静默丢弃对应大盘交易日，需先 `pd.to_datetime()` 统一类型并明确业务对齐规则。

**采分点：**分目录与原始/目标分离的工程价值（2 分）；同名列冲突问题（1.5 分）；日期类型不一致及 `how='inner'` 停牌丢行隐患（1.5 分）。
:::

:::qa [自测 2 · 股票时序清洗辨析]
**4.2 判断正误并说明理由：“在对 Tushare 获取的股票日交易数据计算 5 日移动平均线（`rolling(5).mean()`）和日收益率（`pct_change()`）之前，只要先执行 `dropna()` 去除缺失值即可，不需要考虑行顺序；并且所有超出 $[Q_1 - 1.5\mathrm{IQR}, Q_3 + 1.5\mathrm{IQR}]$ 的收益率都应直接删除。”**
---
**参考答案：**
**[错]**。存在两处致命错误：
1. **必须先按交易日期升序排序**：Tushare 等接口返回的原始数据常为**按日期降序排列**（最新日期在最上方）。若不先执行 `df['date'] = pd.to_datetime(df['date'])` 与 `df.sort_values('date', ascending=True)`，直接调用 `pct_change()` 会把“前一日相对后一日的变化”错算成日收益率，导致涨跌符号完全颠倒，均线窗口也会错位；
2. **金融极端值不可盲目删除**：股票收益率呈“尖峰厚尾”分布，正常涨跌停板或重大财报日极易落在 $1.5\text{IQR}$ 之外，属于**真实且高价值的商业/风险信号**而非录入错误，应先核查业务合法性（如负价格、零成交量停牌），对真实极端日应保留或单独标记分析（`is_extreme`），而非一刀切删除。

**采分点：**判断正确（1 分）；指出必须按 `date` 升序排序否则 `pct_change`/`rolling` 方向错误（2 分）；指出金融极端值与录入错误的区别及不可盲目删除原则（2 分）。
:::

:::qa [自测 3 · 相关性分析与统计显著性]
**4.3 在作业 04 相关性分析中，某同学用 `scipy.stats.pearsonr(ret_stock, ret_hs300)` 计算得到 $r = 0.68,\ p = 0.0002$。请给出规范的统计判定结论，并说明为何不能据此断言“沪深 300 指数上涨导致了该个股上涨”。**
---
**参考答案：**
- **规范统计结论**：设定显著性水平 $\alpha = 0.05$，由于 $p = 0.0002 < 0.05$，**拒绝“两变量无线性相关”的原假设 $H_0$**；且 $r = 0.68 > 0$，表明在统计上该个股日收益率与沪深 300 指数日收益率之间存在**显著的中强正线性相关关系**。
- **不能断言因果关系的理由**：① **相关不等于因果**，Pearson 相关系数仅度量两连续变量的同步线性变动方向与强度，不具备因果推断能力；② **存在第三方混杂因素与反向/双向传导**，个股与大盘可能共同受宏观货币政策、利率变动或市场整体流动性冲击，且若该股本身为大盘权重成分股，其自身涨跌也会反向影响指数。

**采分点：**依据 $p < 0.05$ 拒绝原假设并准确解读 $r=0.68$ 为显著正线性相关（2.5 分）；指出相关不等于因果及宏观混杂因素/权重成分反向影响（2.5 分）。
:::

:::qa [自测 4 · 方法选型：t 检验 vs 单因素 ANOVA]
**4.4 在检验“不同季度（Q1、Q2、Q3、Q4）股票平均日收益率是否存在显著差异”时，为什么应当选用单因素方差分析（ANOVA）而不是对四个季度进行两两独立样本 $t$ 检验？请写出利用 `statsmodels` 实现该单因素 ANOVA 的核心代码及判定依据。**
---
**参考答案：**
- **选用 ANOVA 的原因**：4 个季度共需进行 $C_4^2 = 6$ 次两两独立样本 $t$ 检验。若每次检验显著性水平为 $\alpha = 0.05$，多次重复检验会导致整体**第一类错误（假阳性/弃真错误）概率显著膨胀**（$1 - (1 - 0.05)^6 \approx 26.5\%$）。单因素 ANOVA 通过将总变异 $SST$ 分解为组间因素变异 $SSA$ 与组内随机误差 $SSE$，构造单一统计量 $F = MSA / MSE$，可在控制整体显著性水平下一次完成 3 组及以上均值的联合检验。
- **核心代码与判定依据**：

```python
from statsmodels.formula.api import ols
from statsmodels.stats.anova import anova_lm

  # 前提：df 为长表格式，包含连续因变量 ret_stock 与分类因素列 quarter
model = ols("ret_stock ~ C(quarter)", data=df).fit()
anova_tbl = anova_lm(model)
print(anova_tbl)  # 重点查看 F 值与 PR(>F)（即 p 值）
```

- **判定依据**：若方差分析表中 `PR(>F)` $< 0.05$，则拒绝各季度均值相等的原假设，认为不同季度平均日收益率存在显著季节性差异；否则无充分证据认为存在差异。

**采分点：**指出多次 $t$ 检验导致第一类错误膨胀及 ANOVA 一次联合检验优势（2.5 分）；`ols("ret_stock ~ C(quarter)", data=df).fit()` 与 `anova_lm()` 代码准确（1.5 分）；`PR(>F) < 0.05` 判定逻辑正确（1 分）。
:::

:::qa [自测 5 · 线性回归建模与 $R^2$ 评估（伪代码/编程题）]
**4.5 【编程逻辑题】已知清洗后的 DataFrame `df` 包含列 `ret_hs300`（沪深 300 日收益率）、`vol_chg`（成交量变化率）与 `ret_stock`（个股日收益率）。请用 `scikit-learn` 编写多元线性回归代码完成：（1）划分特征矩阵 `X` 与目标向量 `Y`；（2）训练模型并输出决定系数 $R^2$、截距 $\alpha$ 与各特征回归系数；（3）预测当 `ret_hs300 = 0.015`、`vol_chg = 0.30` 时的个股预期日收益率，并指出新手编写一元线性回归时在 `X` 维度上最常踩的坑。**
---
**参考答案：**

```python
import pandas as pd
from sklearn.linear_model import LinearRegression

  # 1. 划分二维特征矩阵 X 与一维目标向量 Y
X = df[["ret_hs300", "vol_chg"]]
Y = df["ret_stock"]

  # 2. 初始化并拟合多元线性回归模型
reg = LinearRegression()
reg.fit(X, Y)

  # 3. 模型评估（R²）与参数提取
r2 = reg.score(X, Y)
alpha = reg.intercept_
betas = dict(zip(X.columns, reg.coef_))
print(f"决定系数 R²={r2:.4f}, 截距 α={alpha:.5f}, 回归系数={betas}")

  # 4. 新情景收益率预测
X_new = pd.DataFrame([[0.015, 0.30]], columns=["ret_hs300", "vol_chg"])
pred_y = reg.predict(X_new)[0]
print(f"预测个股日收益率={pred_y:.2%}")
```

- **一元回归新手高频踩坑点**：`LinearRegression.fit(X, Y)` 强制要求自变量 `X` 为**二维结构**（形如 `(n_samples, n_features)`）。即使只有一个自变量，也必须写成**双中括号** `df[["ret_hs300"]]`（返回二维 DataFrame），而不能写成单中括号 `df["ret_hs300"]`（返回一维 Series），否则会触发 `ValueError: Expected 2D array, got 1D array`。

**采分点：**`X`/`Y` 划分与 `LinearRegression().fit(X, Y)` 正确（2 分）；`score(X, Y)`、`intercept_`、`coef_` 与 `predict` 完整（2.5 分）；准确指出一元回归特征 `X` 必须为二维双括号避坑点（1.5 分）。
:::
