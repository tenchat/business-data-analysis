---
id: hw5
title: 作业 05 · 股票交易数据分析可视化（Matplotlib / PyEcharts）
kicker: HW 05 · 可视化实战
stars: ★★★★☆ 关联 Unit 06 + Unit 07
tags:
  - 📊 关联 Unit 06 Matplotlib
  - ✨ 关联 Unit 07 PyEcharts
  - 🔗 承接作业 04 股票数据
  - 🎨 双库各≥4种图表
materials:
  - ../courseware/05-股票交易数据分析可视化-- Matplotlib综合练习.docx | 作业 05 需求文档（原始 Word DOCX）
  - ../markdown/练习05-股票交易数据分析可视化-Matplotlib综合练习.md | 作业 05 文本版（Markdown）
---

# 📋 作业总览与知识点关联

## 作业 05 全链路可视化架构图 ★★★★★

```mermaid
flowchart TD
  subgraph S1["上游数据承接与双库并行任务"]
    direction LR
    A["作业 04 输出<br/>股票清洗表/收益/均线"]:::s3 --> B["Matplotlib 静态分析<br/>≥4类图 · 2×2仪表盘"]:::s5
    A --> C["PyEcharts 交互展示<br/>≥4类图 · Tab网页大屏"]:::s4
  end
  subgraph S2["双库核心图表交付与规范验收"]
    direction LR
    B --> D["双轴量价 / 散点回归<br/>收益直方 / 多股箱形"]:::s5
    C --> E["日K线+缩放 / 均线折线<br/>水球仪表盘 / 涟漪散点"]:::s4
    D & E --> F["要素齐全 · 美观规范<br/>savefig(300dpi) / render(.html)"]:::root
  end
  classDef root fill:#0f3d3e,stroke:#092627,color:#f8f6f1,font-weight:bold
  classDef s5 fill:#fef2f2,stroke:#b91c1c,stroke-width:2px,color:#7f1d1d,font-weight:bold
  classDef s4 fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f,font-weight:bold
  classDef s3 fill:#e6f0ef,stroke:#0f3d3e,stroke-width:1.2px,color:#092627
```

> **作业任务核心要求（源自需求文档）**：
> 1. **数据承接**：以**作业 04（股票交易数据分析）**的过程和结果为基础，对分析过程中的中间特征与核心结果进行可视化输出；
> 2. **双库与数量红线**：从基本图表和高级图表中选择并实现图表，要求使用 **Matplotlib** 和 **PyEcharts** 分别实现；即使部分图表仅适合单一库（如 PyEcharts 的交互 K 线/水球图、Matplotlib 的回归拟合/箱形图），也必须保证**两个库各自实现不少于 4 种图形**；
> 3. **质量规范**：所有图表必须做到**要素齐全**（标题、坐标轴标签、图例、刻度/单位、网格/数据注释）、**数据逻辑准确**、**美观大方**，鼓励尝试高级图表样式。

---

## 与 Unit 06、Unit 07 及作业 04 的知识点关联表 ★★★★★

| 关联模块 | 对应课程章节 / 作业 | 在作业 05 中的具体映射与落地应用 | 期末考试映射题型 |
| :--- | :--- | :--- | :--- |
| **上游数据输入** | **作业 04（Pandas 股票分析）** | 提供清洗后的日交易数据（`trade_date`、`open`、`close`、`high`、`low`、`volume`）、衍生指标（**日收益率 `ret`**、**MA5/MA20 移动均线**、**多股对比表**、**相关性分析结果**） | 案例大题“清洗与分析→可视化”数据结构衔接 |
| **静态图表与四层架构** | **Unit 06（第 7 章 Matplotlib）** | 覆盖 **13 类图表**中的双轴组合图（`twinx()`）、散点回归图（`scatter`+`LinearRegression`）、直方图（`hist`）、箱形图（`boxplot`）；严格落实**七大要素**与 **`plt.subplots(2, 2)`** 多子图排版 | 名词解释、简答题（直方图 vs 柱形图、`twinx()`）、30 分伪代码 |
| **全局配置与输出规范** | **Unit 06（第 7 章 Matplotlib）** | 必写 **`rcParams['font.sans-serif']`** 与 **`rcParams['axes.unicode_minus'] = False`** 解决中文与负号乱码；遵守 **`plt.tight_layout()` → `plt.savefig(..., dpi=300)` → `plt.show()`** 顺序 | 代码题固定采分点（漏写中文/顺序颠倒必扣分） |
| **交互配置项体系** | **Unit 07（第 8 章 PyEcharts）** | 灵活组合初始化配置 **`InitOpts(theme=ThemeType.DARK)`**、全局配置 **`set_global_opts()`**（`TitleOpts`/`AxisOpts`/`TooltipOpts`/`ToolboxOpts`/`DataZoomOpts`）与系列配置 **`set_series_opts()`**（`MarkPointOpts`/`MarkLineOpts`） | 名词解释、简答题（配置项体系与双库对比） |
| **金融高级图与大屏集成** | **Unit 07（第 8 章 PyEcharts）** | 落地金融证券 **`Kline` 日 K 线图**、均线 **`Line`**、胜率/达标率 **`Liquid`/`Gauge`**、量价异动 **`EffectScatter`**；用 **`Tab()`** 集成为多页签交互网页，调用 **`render()`** 输出 `.html` | 60 分商业案例大题“结果呈现与决策支持”高分模板 |

> **考情提示**：作业 05 直接对应期末闭卷试卷中 **Unit 06 与 Unit 07 的双核联动考点**！不仅常考 **Matplotlib 与 PyEcharts 对比简答题**，更是 60 分商业案例大题中**“图表选型矩阵 + 核心绘图伪代码 + 图形解读与风控建议”**的标准实战蓝本。

---

# 📊 Matplotlib 4+ 图表实现方案

## 方案总览：数据字段与商务选型矩阵 ★★★★★

承接作业 04 输出的 `stock_analysis_result.xlsx`（单股明细表含 `trade_date`、`open`、`close`、`high`、`low`、`volume`、`ret`、`mkt_ret`、`MA5`、`MA20`；多股对比表 `df_multi` 含 `ret_A`、`ret_B`、`ret_C`），Matplotlib 侧精选 **4 种互补图表**覆盖“趋势联动、双变量相关、单变量分布、多组风险对比”四大分析维度：

| 编号 | 图表类型 | 核心 API | 股票业务分析目标 | 必含可视化要素 |
| :---: | :--- | :--- | :--- | :--- |
| **图 1** | **双轴组合图** | `ax.bar()` + `ax.twinx().plot()` | 揭示**收盘价趋势与成交量**的量价配合/背离关系 | 主/次 Y 轴独立标签、错开双图例、日期刻度旋转 |
| **图 2** | **散点回归图** | `plt.scatter()` + `LinearRegression` | 检验**个股与大盘（或双股）收益率相关性**与 Beta 斜率 | 散点边缘描边、线性拟合趋势线、$R^2$/斜率公式标注 |
| **图 3** | **日收益率直方图** | `plt.hist(x, bins=20)` | 观察日收益率**分布形态**（正态/偏态/尖峰厚尾特征） | 紧邻无间隙分箱、零轴/均值垂直参考线 `axvline`、Y 轴网格 |
| **图 4** | **多股对比箱形图** | `plt.boxplot(..., showmeans=True)` | 横向对比**多只股票波动区间、中位数与极端异常交易日** | 五数概括箱体、均值三角标、异常离群点、股票名称标签 |

---

## 环境配置与四类图表核心实现代码 ★★★★★

### 1. 全局中文与负号配置（必写采分点）

```python
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

  # 1. 全局中文字体与负号配置（解决中文方框与坐标轴负号乱码）
plt.rcParams['font.sans-serif'] = ['Microsoft YaHei']
plt.rcParams['axes.unicode_minus'] = False

  # 2. 读取作业 04 预处理输出的股票数据
df = pd.read_excel('stock_analysis_result.xlsx', sheet_name='单股明细')
df_multi = pd.read_excel('stock_analysis_result.xlsx', sheet_name='多股收益率')
df['trade_date'] = pd.to_datetime(df['trade_date'])
```

### 2. 图 ①：股价与成交量 `twinx()` 双轴组合图（量价联动）

- **选型理由**：收盘价（几十元）与成交量（数万至数百万手）**量纲不同且数量级悬殊**，必须调用 **`twinx()`** 创建共享 X 轴的右侧次坐标轴，避免收盘价折线被压扁在底部。

```python
fig, ax1 = plt.subplots(figsize=(10, 5))

  # 主轴（左轴）：绘制成交量柱形图
ax1.bar(df['trade_date'], df['volume'], color='skyblue', alpha=0.65, width=0.8, label='成交量(手)')
ax1.set_xlabel('交易日期', fontsize=12)
ax1.set_ylabel('成交量(手)', color='steelblue', fontsize=12)
ax1.tick_params(axis='x', rotation=30)
ax1.grid(visible=True, axis='y', linestyle='dotted', alpha=0.7)
ax1.legend(loc='upper left', fontsize=11)

  # 次轴（右轴）：调用 twinx() 绘制收盘价折线图
ax2 = ax1.twinx()
ax2.plot(df['trade_date'], df['close'], color='crimson', linewidth=2, marker='o', markersize=3, label='收盘价(元)')
ax2.set_ylabel('收盘价(元)', color='crimson', fontsize=12)
ax2.legend(loc='upper right', fontsize=11)  # 图例位置与主轴错开，防止重叠

plt.title('股票收盘价与成交量双轴联动趋势图', fontsize=15, pad=12)
plt.tight_layout()
plt.savefig('mpl_01_price_volume_twinx.png', dpi=300, bbox_inches='tight')
plt.show()
```

### 3. 图 ②：双股收益率散点回归图（相关性与 Beta 分析）

- **选型理由**：散点图擅长探索**两个连续变量的相关性**；叠加 `sklearn.linear_model.LinearRegression` 拟合线可直观展示个股相对基准股（或大盘）的联动弹性（斜率 $\beta$）与离群交易日。

```python
fig, ax = plt.subplots(figsize=(8, 6))

x = df['mkt_ret'].values.reshape(-1, 1)  # 基准股/大盘日收益率(%)
y = df['ret'].values                      # 目标个股日收益率(%)
model = LinearRegression().fit(x, y)
y_pred = model.predict(x)
r2 = model.score(x, y)

ax.scatter(x, y, s=45, color='coral', edgecolor='black', alpha=0.75, label='交易日样本点')
ax.plot(x, y_pred, color='navy', linewidth=2.2, label=f'线性回归线 (β={model.coef_[0]:.2f}, R²={r2:.2f})')
ax.axhline(0, color='gray', linestyle='--', linewidth=1)
ax.axvline(0, color='gray', linestyle='--', linewidth=1)

ax.set_title('个股与基准股日收益率相关性散点回归图', fontsize=14)
ax.set_xlabel('基准股/大盘日收益率 (%)', fontsize=12)
ax.set_ylabel('目标个股日收益率 (%)', fontsize=12)
ax.legend(loc='upper left', fontsize=11)
ax.grid(visible=True, linestyle='dotted', alpha=0.7)

plt.tight_layout()
plt.savefig('mpl_02_return_scatter_reg.png', dpi=300, bbox_inches='tight')
plt.show()
```

### 4. 图 ③：日收益率分布直方图（收益分布与风险尾部）

- **选型理由**：日收益率为**连续型数值变量**，必须使用**直方图 `plt.hist()`**（相邻矩形无间隙）而非柱形图，以判断收益率是否近似正态分布、是否存在左偏下跌风险或尖峰厚尾现象。

```python
fig, ax = plt.subplots(figsize=(8, 5))

ret_clean = df['ret'].dropna()
mean_val = ret_clean.mean()

ax.hist(ret_clean, bins=20, color='teal', alpha=0.75, edgecolor='white', label='日收益率频数')
ax.axvline(0, color='black', linestyle='--', linewidth=1.2, label='零收益线 (0%)')
ax.axvline(mean_val, color='crimson', linestyle='-', linewidth=2, label=f'均值线 ({mean_val:.2f}%)')

ax.set_title('股票日收益率分布直方图', fontsize=14)
ax.set_xlabel('日收益率 (%)', fontsize=12)
ax.set_ylabel('交易日频数 (天)', fontsize=12)
ax.legend(loc='upper right', fontsize=11)
ax.grid(visible=True, axis='y', linestyle='dotted', alpha=0.7)

plt.tight_layout()
plt.savefig('mpl_03_return_hist.png', dpi=300, bbox_inches='tight')
plt.show()
```

### 5. 图 ④：多股波动对比箱形图（风险横向评估与异常值识别）

- **选型理由**：箱形图基于**五数概括**（下边缘、$Q_1$、中位数 $Q_2$、$Q_3$、上边缘）与四分位距 $IQR$，抗极端值干扰，可在同一坐标系中并行对比多只股票的**波动幅度（箱体高度）**与**极端涨跌停异常日**。

```python
fig, ax = plt.subplots(figsize=(8, 5))

data_list = [df_multi['ret_A'].dropna(), df_multi['ret_B'].dropna(), df_multi['ret_C'].dropna()]
labels = ['股票A（科技）', '股票B（消费）', '股票C（金融）']

ax.boxplot(data_list, vert=True, widths=0.45, labels=labels, showmeans=True,
           patch_artist=True, boxprops=dict(facecolor='lightsteelblue', color='navy'))
ax.axhline(0, color='gray', linestyle='--', linewidth=1)

ax.set_title('多只股票日收益率波动性与异常值对比箱形图', fontsize=14)
ax.set_xlabel('标的股票', fontsize=12)
ax.set_ylabel('日收益率 (%)', fontsize=12)
ax.grid(visible=True, axis='y', linestyle='dotted', alpha=0.7)

plt.tight_layout()
plt.savefig('mpl_04_multi_stock_boxplot.png', dpi=300, bbox_inches='tight')
plt.show()
```

---

## 进阶整合：`plt.subplots(2, 2)` 股票综合分析仪表盘 ★★★★

若需将上述 4 张图一键合并输出为高分辨率汇报总图，使用面向对象接口 **`fig, axes = plt.subplots(2, 2, figsize=(14, 10))`** 统一排版：

```python
fig, axes = plt.subplots(2, 2, figsize=(14, 10))
fig.suptitle('股票交易数据多维可视化分析仪表盘（Matplotlib）', fontsize=17, fontweight='bold')

  # (0, 0) 左上：双轴量价组合图
ax1 = axes[0, 0]
ax1.bar(df['trade_date'], df['volume'], color='skyblue', alpha=0.6, label='成交量')
ax1.set_ylabel('成交量(手)'); ax1.legend(loc='upper left')
ax1_r = ax1.twinx()
ax1_r.plot(df['trade_date'], df['close'], color='crimson', linewidth=1.8, label='收盘价')
ax1_r.set_ylabel('收盘价(元)'); ax1_r.legend(loc='upper right')
ax1.set_title('① 收盘价与成交量双轴联动')

  # (0, 1) 右上：散点回归图
axes[0, 1].scatter(x, y, s=35, color='coral', edgecolor='k', alpha=0.7, label='样本日')
axes[0, 1].plot(x, y_pred, color='navy', linewidth=2, label='线性趋势线')
axes[0, 1].set_title('② 双股日收益率散点回归'); axes[0, 1].legend()

  # (1, 0) 左下：日收益率直方图
axes[1, 0].hist(ret_clean, bins=20, color='teal', edgecolor='white')
axes[1, 0].axvline(0, color='k', linestyle='--')
axes[1, 0].set_title('③ 日收益率频数分布直方图')

  # (1, 1) 右下：多股波动箱形图
axes[1, 1].boxplot(data_list, widths=0.45, labels=['股票A', '股票B', '股票C'], showmeans=True)
axes[1, 1].set_title('④ 多股波动性与异常值箱形图')

plt.tight_layout(rect=[0, 0, 1, 0.96])  # 为总标题 suptitle 留出顶部间距
plt.savefig('stock_mpl_dashboard.png', dpi=300, bbox_inches='tight')
plt.show()
```

> **易错避坑（Matplotlib 必记红线）**：
> 1. **`savefig()` 必须在 `show()` 之前**：`plt.show()` 会清空画布缓存，颠倒顺序将保存**空白图片**；
> 2. **双轴图例必须分轴调用并错开 `loc`**：主轴设 `upper left`，次轴设 `upper right`，否则两个图例重叠遮挡；
> 3. **`subplot()` 索引从 `1` 开始**，而 `subplots()` 返回的二维数组 `axes[row, col]` 索引从 **`0` 开始**，切勿混淆。

---

# ✨ PyEcharts 4+ 交互图表与大屏集成

## PyEcharts 数据预处理规范与图表选型 ★★★★★

PyEcharts 基于 ECharts 生成交互式 HTML，天然支持中文与商业主题，但在对接作业 04 的 Pandas DataFrame 时必须严守以下**三条数据格式铁律**：
1. **原生列表转换**：传入 `add_xaxis()` / `add_yaxis()` 的 Pandas `Series` 必须调用 **`.tolist()`**（日期先转为字符串列表 `.dt.strftime('%Y-%m-%d').tolist()`），防止浏览器渲染空白；
2. **K 线四价严格排序**：`Kline` 的 Y 轴数据必须是二维列表，且每条记录严格按 **`[open, close, lowest, highest]`（开盘、收盘、最低、最高）** 顺序打包；
3. **非直角坐标系图传参格式**：`Liquid` 传 **`0~1` 区间小数列表**（如 `[0.58]`），`Gauge` 传**二元组列表**（如 `[('正收益胜率', 58.4)]`）。

| 编号 | PyEcharts 图表 | 核心类 | 交互特性与配置项亮点 | 股票业务分析价值 |
| :---: | :--- | :--- | :--- | :--- |
| **图 1** | **证券日 K 线图** | `Kline` | `DataZoomOpts`（滑块+滚轮双缩放）+ `AxisOpts(is_scale=True)` | 精准复盘每日开/收/低/高四价博弈与阳线/阴线形态 |
| **图 2** | **均线趋势折线图** | `Line` | `TooltipOpts(trigger='axis')` 十字准星 + `MarkPointOpts`/`MarkLineOpts` | 对比收盘价与 **MA5/MA20 均线**，捕捉金叉/死叉买卖信号 |
| **图 3** | **胜率水球图 / 达标仪表盘** | `Liquid` / `Gauge` | 动态波浪液面 / 分段警戒刻度，直出单个核心 KPI 百分比 | 直观呈现**正收益交易日占比（胜率）**或年度目标达成率 |
| **图 4** | **量价异动涟漪散点图** | `EffectScatter` | 动态水波纹特效 + `AxisOpts(type_='value')` 双数值轴 | 高亮识别**放量暴涨/放量暴跌的异动交易日** |

---

## 四类交互图表与 `Tab()` 大屏集成完整代码 ★★★★★

```python
import pandas as pd
from pyecharts.charts import Kline, Line, Liquid, Gauge, EffectScatter, Tab
from pyecharts import options as opts
from pyecharts.globals import ThemeType

  # 1. 读取作业 04 数据并转换为 PyEcharts 规范原生列表
df = pd.read_excel('stock_analysis_result.xlsx', sheet_name='单股明细')
dates = pd.to_datetime(df['trade_date']).dt.strftime('%Y-%m-%d').tolist()

  # K 线图数据：严格按 [open, close, low, high] 顺序打包
kline_data = df[['open', 'close', 'low', 'high']].values.tolist()

  # 均线与收益率数据（Series 必须 .tolist()）
close_list = df['close'].round(2).tolist()
ma5_list = df['MA5'].round(2).tolist()
ma20_list = df['MA20'].round(2).tolist()
vol_list = (df['volume'] / 10000).round(2).tolist()  # 换算为万手
ret_list = df['ret'].round(2).tolist()

  # 计算核心 KPI：正收益交易日占比（胜率，范围 0~1）
win_rate = round(float((df['ret'] > 0).mean()), 4)

  # ============================================================
  # 图 ①：证券日 K 线图（Kline + DataZoomOpts 双重区域缩放）
  # ============================================================
kline_chart = (
    Kline(init_opts=opts.InitOpts(theme=ThemeType.DARK, width='1000px', height='520px'))
    .add_xaxis(dates)
    .add_yaxis('日K线', kline_data)
    .set_global_opts(
        title_opts=opts.TitleOpts(title='股票历史日 K 线交互图', subtitle='支持滑块拖动与鼠标滚轮缩放'),
        xaxis_opts=opts.AxisOpts(name='交易日期', is_scale=True),
        yaxis_opts=opts.AxisOpts(
            name='股价(元)',
            is_scale=True,  # 脱离 0 值比例，放大价格波动细节
            splitarea_opts=opts.SplitAreaOpts(is_show=True, areastyle_opts=opts.AreaStyleOpts(opacity=1))
        ),
        tooltip_opts=opts.TooltipOpts(trigger='axis', axis_pointer_type='cross'),
        toolbox_opts=opts.ToolboxOpts(is_show=True),
        datazoom_opts=[
            opts.DataZoomOpts(is_show=True, type_='slider', range_start=50, range_end=100),
            opts.DataZoomOpts(is_show=True, type_='inside')
        ]
    )
)

  # ============================================================
  # 图 ②：收盘价与 MA5 / MA20 均线趋势折线图（Line）
  # ============================================================
line_chart = (
    Line(init_opts=opts.InitOpts(theme=ThemeType.DARK, width='1000px', height='520px'))
    .add_xaxis(dates)
    .add_yaxis(
        '收盘价', close_list, is_smooth=False,
        markpoint_opts=opts.MarkPointOpts(data=[
            opts.MarkPointItem(type_='max', name='区间最高价'),
            opts.MarkPointItem(type_='min', name='区间最低价')
        ]),
        markline_opts=opts.MarkLineOpts(data=[opts.MarkLineItem(type_='average', name='均价线')])
    )
    .add_yaxis('5日均线(MA5)', ma5_list, is_smooth=True, label_opts=opts.LabelOpts(is_show=False))
    .add_yaxis('20日均线(MA20)', ma20_list, is_smooth=True, label_opts=opts.LabelOpts(is_show=False))
    .set_global_opts(
        title_opts=opts.TitleOpts(title='收盘价与多周期均线趋势图（MA5 / MA20）'),
        xaxis_opts=opts.AxisOpts(name='交易日期'),
        yaxis_opts=opts.AxisOpts(name='价格(元)', is_scale=True),
        tooltip_opts=opts.TooltipOpts(trigger='axis'),
        toolbox_opts=opts.ToolboxOpts(is_show=True),
        datazoom_opts=[opts.DataZoomOpts(is_show=True, type_='slider')]
    )
)

  # ============================================================
  # 图 ③：正收益胜率水球图（Liquid）与达标仪表盘（Gauge）
  # ============================================================
liquid_chart = (
    Liquid(init_opts=opts.InitOpts(theme=ThemeType.DARK, width='700px', height='480px'))
    .add('正收益胜率', [win_rate], shape='circle')  # 注意：必须传 0~1 小数列表
    .set_global_opts(
        title_opts=opts.TitleOpts(title='股票交易日正收益胜率（水球图）', pos_left='center')
    )
)

gauge_chart = (
    Gauge(init_opts=opts.InitOpts(theme=ThemeType.DARK, width='700px', height='480px'))
    .add('胜率评估', [('正收益占比', round(win_rate * 100, 2))], split_number=10, radius='80%')
    .set_global_opts(
        title_opts=opts.TitleOpts(title='股票正收益达标仪表盘', pos_left='center'),
        legend_opts=opts.LegendOpts(is_show=False)
    )
)

  # ============================================================
  # 图 ④：成交量 vs 日收益率涟漪散点图（EffectScatter）
  # ============================================================
scatter_chart = (
    EffectScatter(init_opts=opts.InitOpts(theme=ThemeType.DARK, width='1000px', height='520px'))
    .add_xaxis(vol_list)
    .add_yaxis('交易日量价分布', ret_list, symbol_size=12, label_opts=opts.LabelOpts(is_show=False))
    .set_global_opts(
        title_opts=opts.TitleOpts(title='成交量与日收益率异动涟漪散点图'),
        xaxis_opts=opts.AxisOpts(name='成交量(万手)', type_='value', is_scale=True),
        yaxis_opts=opts.AxisOpts(name='日收益率(%)', type_='value', is_scale=True),
        tooltip_opts=opts.TooltipOpts(trigger='item', formatter='{a}<br/>成交量:{b}万手<br/>收益率:{c}%'),
        visualmap_opts=opts.VisualMapOpts(is_show=True, min_=-10, max_=10, dimension=1)
    )
)

  # ============================================================
  # 最终集成：使用 Tab() 选项卡大屏输出独立 HTML 交互网页
  # ============================================================
tab = Tab(page_title='作业05 · 股票交易数据交互式分析大屏')
tab.add(kline_chart, '① 日K线走势')
tab.add(line_chart, '② 均线趋势分析')
tab.add(liquid_chart, '③ 胜率水球图')
tab.add(gauge_chart, '④ 达标仪表盘')
tab.add(scatter_chart, '⑤ 量价涟漪散点')
tab.render('stock_viz_dashboard.html')
```

> **术语与组件速记**：PyEcharts 三大组合容器对比——**`Tab()`**（选项卡切换，最适合多图单屏清爽汇报）、**`Page()`**（顺序平铺/可拖拽布局，适合长图文大屏）、**`Grid()`**（同一画布内并行排版，如上 K 线 + 下成交量联动）。

---

# ✏️ 作业考点自测

:::qa [简答题 · 双库对比与选型]
**1. 在作业 05 股票交易数据可视化中，为什么要求同时使用 Matplotlib 与 PyEcharts 实现？请从底层引擎、输出格式、交互能力、美观与中文支持及典型场景五个维度对比二者的核心区别。**
---
**参考答案：**
1. **双库并用的原因**：Matplotlib 适合科研与统计探索（如精确拟合回归线、箱形图统计分析与高分辨率静态论文/报告插图）；PyEcharts 适合金融交互复盘与管理层汇报（如可缩放 K 线图、悬停数值提示、多页签 Web 大屏），二者互补覆盖完整商务分析闭环。
2. **五维度核心对比**：
   - **底层引擎**：Matplotlib 为 Python 原生绘图库（底层 C/Agg 渲染）；PyEcharts 基于纯 JavaScript 商业级图表库 **ECharts**。
   - **输出格式**：Matplotlib 输出静态图片（`.png`/`.jpg`/`.pdf`/`.svg`）；PyEcharts 输出**交互式网页文件（`.html`）**或 Notebook 内嵌图。
   - **交互能力**：Matplotlib 以静态图为主、交互弱；PyEcharts 支持**鼠标悬停提示（Tooltip）、区域缩放（DataZoom）、图例开关、工具箱下载与视觉映射**。
   - **美观与中文支持**：Matplotlib 默认偏学术，需手动配置 `rcParams` 中文字体与负号；PyEcharts 内置商业主题（`ThemeType`）、**天然支持中文**，内置 K 线/水球/仪表盘/漏斗/词云等商业图表。
   - **典型场景**：Matplotlib 用于统计分析与静态报告；PyEcharts 用于商业 BI 仪表板与 Web 交互汇报。

**采分点：**双库互补定位（1 分）；五个对比维度各占 1 分，答全且准确得满分（共 6 分）。
:::

:::qa [简答题 · Matplotlib 规范与避坑]
**2. 在使用 Matplotlib 绘制股票“收盘价与成交量双轴组合图”和“日收益率直方图”时，请回答：（1）为何必须使用 `twinx()` 且图例需特别处理？（2）为何日收益率分布应选直方图而非柱形图？（3）列举 3 条 Matplotlib 代码规范红线。**
---
**参考答案：**
1. **`twinx()` 与图例处理**：收盘价（几十元）与成交量（数万至数百万手）**量纲不同且数量级悬殊**，共用单 Y 轴会导致小量级指标被压缩成直线无法观察；调用 `twinx()` 可创建共享 X 轴、独立右侧 Y 轴的次坐标系。主轴与次轴需**分别调用 `ylabel()` 与 `legend()`**，且图例位置必须错开（如 `'upper left'` 与 `'upper right'`）防止重叠。
2. **直方图 vs 柱形图**：日收益率为**连续型数值数据**，直方图（`plt.hist()`）横轴为连续分箱区间（`bins`）、纵轴为频数、**相邻矩形无间隙**，适合观察偏态与尖峰厚尾分布；而柱形图（`plt.bar()`）用于离散类别大小对比、柱间有间隙，不适合表达连续概率分布。
3. **三大代码规范红线**：
   - 开头必写 `plt.rcParams['font.sans-serif'] = ['Microsoft YaHei']` 与 `plt.rcParams['axes.unicode_minus'] = False` 防中文/负号乱码；
   - **`plt.savefig(..., dpi=300)` 必须写在 `plt.show()` 之前**（否则保存空白图）；
   - 多子图排版调用 `plt.tight_layout()` 防标题/刻度重叠，且牢记 `subplot()` 索引从 `1` 开始。

**采分点：**`twinx()` 量纲原因与双图例错位（2 分）；直方图连续无间隙 vs 柱形图离散有间隙（2 分）；3 条规范红线（2 分）。
:::

:::qa [简答题 · PyEcharts 数据格式与配置项]
**3. 使用 PyEcharts 为作业 04 的股票 DataFrame 绘制 `Kline` 日 K 线图、`Liquid` 胜率水球图并集成至 `Tab` 网页时，常见哪些数据格式与配置项易错点？请写出 4 点关键注意事项。**
---
**参考答案：**
1. **Pandas `Series` 转换**：不能直接将 DataFrame 的 `Series` 列传给 `add_xaxis()`/`add_yaxis()`，必须调用 **`.tolist()`**（日期列先 `.dt.strftime('%Y-%m-%d').tolist()`）转为 Python 原生列表，否则网页易渲染空白。
2. **K 线图四价顺序**：`Kline` 的 Y 轴二维列表每项必须严格按 **`[open, close, lowest, highest]`（开盘、收盘、最低、最高）** 排序，若误写为“开高低收”会导致 K 线实体与影线完全失真。
3. **K 线比例与缩放配置**：在 `set_global_opts()` 中，Y 轴需设 **`AxisOpts(is_scale=True)`** 脱离 0 值比例以凸显股价波动，并配置 **`DataZoomOpts(type_='slider')` / `type_='inside'`** 支持长周期缩放浏览。
4. **水球图数值与渲染**：`Liquid` 的 `data` 必须传入 **`0~1` 之间的小数列表**（如胜率 58% 传 `[0.58]`，传 `[58]` 会满屏溢出）；全部图表加入 `Tab().add(chart, '标签名')` 后，最后调用 **`tab.render('xxx.html')`** 生成独立可交互网页。

**采分点：**`.tolist()` 转换（1.5 分）；K 线 `[open, close, lowest, highest]` 顺序（1.5 分）；`is_scale=True` 与 `DataZoomOpts`（1.5 分）；`Liquid` 小数范围与 `Tab.render()`（1.5 分）。
:::

:::qa [编程逻辑 · Matplotlib 综合实战]
**4. 请编写核心 Python 代码：基于作业 04 输出的 `df`（含 `trade_date`、`close`、`volume`、`ret`、`mkt_ret`），利用 `plt.subplots(1, 2, figsize=(12, 5))` 在同一画布中左侧绘制“收盘价与成交量双轴组合图”，右侧绘制“日收益率分布直方图（含 0% 参考线）”，并按规范保存为 300 dpi 的 PNG 图片。**
---
**参考答案：**

```python
import matplotlib.pyplot as plt

  # 1. 全局中文与负号配置
plt.rcParams['font.sans-serif'] = ['Microsoft YaHei']
plt.rcParams['axes.unicode_minus'] = False

  # 2. 创建 1 行 2 列子图画布
fig, axes = plt.subplots(1, 2, figsize=(12, 5))

  # 左图：双轴量价组合图
ax1 = axes[0]
ax1.bar(df['trade_date'], df['volume'], color='skyblue', alpha=0.6, label='成交量(手)')
ax1.set_xlabel('交易日期')
ax1.set_ylabel('成交量(手)')
ax1.legend(loc='upper left')

ax1_r = ax1.twinx()
ax1_r.plot(df['trade_date'], df['close'], color='crimson', linewidth=2, label='收盘价(元)')
ax1_r.set_ylabel('收盘价(元)')
ax1_r.legend(loc='upper right')
ax1.set_title('股票量价双轴组合图')

  # 右图：日收益率分布直方图
ax2 = axes[1]
ax2.hist(df['ret'].dropna(), bins=20, color='teal', edgecolor='white', label='日收益率频数')
ax2.axvline(0, color='black', linestyle='--', linewidth=1.2, label='零收益线')
ax2.set_xlabel('日收益率(%)')
ax2.set_ylabel('频数')
ax2.set_title('股票日收益率分布直方图')
ax2.legend(loc='upper right')
ax2.grid(visible=True, axis='y', linestyle='dotted')

  # 3. 防重叠排版，先保存后展示
plt.tight_layout()
plt.savefig('stock_two_panel.png', dpi=300, bbox_inches='tight')
plt.show()
```

**采分点：**中文与负号全局配置（1.5 分）；`subplots(1, 2)` 布局与 `twinx()` 双轴及双图例错开（3 分）；直方图与 `axvline(0)` 及要素齐全（2 分）；`tight_layout()` + 先 `savefig(dpi=300)` 后 `show()`（1.5 分）。
:::

:::qa [编程逻辑 · PyEcharts K线与Tab集成]
**5. 请编写 PyEcharts 核心代码：基于 `df`（含 `trade_date`、`open`、`close`、`low`、`high`、`MA5`），分别构建带区域缩放的日 K 线图 `Kline` 与收盘价/MA5 对比折线图 `Line`，并使用 `Tab()` 集成为 `stock_tab.html` 输出。**
---
**参考答案：**

```python
import pandas as pd
from pyecharts.charts import Kline, Line, Tab
from pyecharts import options as opts
from pyecharts.globals import ThemeType

  # 1. 准备原生列表数据（K 线严格按 开、收、低、高 顺序）
dates = pd.to_datetime(df['trade_date']).dt.strftime('%Y-%m-%d').tolist()
k_data = df[['open', 'close', 'low', 'high']].values.tolist()
close_y = df['close'].round(2).tolist()
ma5_y = df['MA5'].round(2).tolist()

  # 2. 构建日 K 线图（含脱离0值比例与双缩放）
c_kline = (
    Kline(init_opts=opts.InitOpts(theme=ThemeType.DARK))
    .add_xaxis(dates)
    .add_yaxis('日K线', k_data)
    .set_global_opts(
        title_opts=opts.TitleOpts(title='股票日 K 线图'),
        yaxis_opts=opts.AxisOpts(name='股价(元)', is_scale=True),
        tooltip_opts=opts.TooltipOpts(trigger='axis', axis_pointer_type='cross'),
        datazoom_opts=[opts.DataZoomOpts(type_='slider'), opts.DataZoomOpts(type_='inside')]
    )
)

  # 3. 构建收盘价与 MA5 均线折线图
c_line = (
    Line(init_opts=opts.InitOpts(theme=ThemeType.DARK))
    .add_xaxis(dates)
    .add_yaxis('收盘价', close_y)
    .add_yaxis('MA5均线', ma5_y, is_smooth=True)
    .set_global_opts(
        title_opts=opts.TitleOpts(title='收盘价与 MA5 均线走势'),
        yaxis_opts=opts.AxisOpts(name='股价(元)', is_scale=True),
        tooltip_opts=opts.TooltipOpts(trigger='axis')
    )
)

  # 4. 使用 Tab() 集成并渲染为 HTML
tab = Tab(page_title='股票交易交互分析')
tab.add(c_kline, '日K线图')
tab.add(c_line, '均线趋势')
tab.render('stock_tab.html')
```

**采分点：**`.tolist()` 与 `[open, close, low, high]` 打包（2 分）；`Kline` 配置 `is_scale=True` 与 `DataZoomOpts`（2.5 分）；`Line` 绑定双序列与全局配置（2 分）；`Tab().add()` 与 `.render('stock_tab.html')`（1.5 分）。
:::
