# 第7章：Matplotlib 数据可视化编程 — 精读与期末考点总结

> **资料来源**：《商务数据分析方法与实现》课件 `07-Matplotlib数据可视化编程.md`（共47页）、综合练习 `练习05-股票交易数据分析可视化-Matplotlib综合练习.md`（承接 `练习04` 股票交易数据分析）及教材配套源码 `第11章/11.1.1–11.3.7`（共17个示例脚本）。

---

## 一、本章考情定位与星级权重

### 1. 期末考试题型映射（闭卷笔试 100 分）
- **名词解释（20分）**：本章涉及**数据可视化、Figure/Axes、直方图、箱形图、气泡图、组合图、雷达图、玫瑰图**等高辨识度术语，极易出 1–2 题。
- **简答题（20分）**：高频考查**直方图与柱形图的区别**、**不同商务分析目标下的图表选型原则**、**Matplotlib 绘图标准步骤与中文乱码配置**、**次坐标轴（`twinx()`）使用场景**等。
- **商业案例设计大题（60分，核心主战场）**：数据可视化是商业分析闭环中**“结果呈现与决策支持”**环节的关键得分点！在案例设计题中，通常要求考生针对具体业务问题（如股票交易分析、电商销售监控、短视频运营等），**合理选择图表类型、阐明选型理由、写出核心绘图逻辑/伪代码，并由图导出商业决策建议**。

### 2. 知识模块星级权重表
| 知识模块 | 考频星级 | 主要考查题型 | 核心得分点 |
| :--- | :---: | :--- | :--- |
| **Matplotlib 概述与体系结构** | ★★★★☆ | 名词解释、简答 | 数据可视化定义、`pyplot`、Figure/Axes/Axis/Artist 四层结构 |
| **中文与负号显示配置** | ★★★★★ | 简答、代码/伪代码 | `rcParams['font.sans-serif']`、`rcParams['axes.unicode_minus'] = False` |
| **基本图表绘制与商务选型** | ★★★★★ | 简答、案例大题 | `bar`/`barh`/`plot`/`stackplot`/`scatter`/`pie` 及对应商务场景 |
| **图表美化与多子图布局** | ★★★★★ | 简答、案例大题 | `subplot`/`subplots`、标题/轴标签/图例/网格线/刻度范围/数据标签/`savefig` |
| **高级图表绘制与实战应用** | ★★★★☆ | 名词解释、案例大题 | 气泡图、双轴组合图(`twinx`)、直方图(`hist`)、箱形图(`boxplot`)、雷达图、树状图、玫瑰图 |

---

## 二、完整知识框架与核心考点精讲

### 1. 关于 Matplotlib 与体系结构
1. **数据可视化定义（课件原口径）**：数据可视化是一种将庞杂抽象的数据转化为直观易懂的图形的数据呈现技术，它能帮助我们快速把握数据的分布和规律，更加轻松地理解和探索信息。
2. **Matplotlib 定位**：Python 中最常用、最著名的数据可视化模块，其子模块 `matplotlib.pyplot`（通常以 `import matplotlib.pyplot as plt` 导入）包含大量用于绘制各类图表的函数。
3. **数据来源**：用于绘制图表的数据既可直接书写在代码中（列表、NumPy 数组），也可以通过 `pandas` 模块的 `read_excel()` 等函数从 Excel 工作簿中导入。
4. **Matplotlib 四层对象体系结构（自顶向下）**：
   - **Figure（画布/图形窗口）**：最顶层容器，代表整张图像或窗口，可包含一个或多个 `Axes`（坐标系/子图）。创建方式：`fig = plt.figure(figsize=(6, 6))`（绘图时若未显式创建，Matplotlib 会默认先建立一张画布）。
   - **Axes（坐标系/子图区域）**：真正承载数据绘图的区域，包含坐标轴、标题、图例、数据图形等。一个 `Figure` 可通过 `plt.subplot()`、`fig.add_subplot()` 或 `plt.subplots()` 划分多个 `Axes`。
   - **Axis（坐标轴）**：`Axes` 中的具体数轴对象（如 X 轴、Y 轴，或极坐标系的径向轴/角度轴），负责控制刻度（Ticks）、刻度标签（Tick Labels）和刻度范围（`xlim`/`ylim`）。
   - **Artist（图元对象）**：画布上所有可见元素的基类，包括线条（`Line2D`）、矩形柱子（`Patch`）、文本（`Text`）、图例（`Legend`）等，均附着于 `Figure` 或 `Axes` 上进行渲染。

---

### 2. 中文显示、负号配置与颜色规范
Matplotlib 默认不支持显示中文，且设置中文字体后坐标轴负号可能显示异常（方块），**所有含中文的绘图脚本开头必须配置以下两行代码**：
```python
import matplotlib.pyplot as plt
plt.rcParams['font.sans-serif'] = ['Microsoft YaHei']  # 设置中文字体（微软雅黑，也可用 'SimHei' 黑体、'KaiTi' 楷体、'SimSun' 宋体）
plt.rcParams['axes.unicode_minus'] = False             # 解决保存/显示图像时负号 '-' 显示为方块的问题
```
- **颜色定义格式**：支持单字符缩写（`'r'` 红、`'g'` 绿、`'b'` 蓝、`'c'` 青、`'y'` 黄、`'k'` 黑、`'w'` 白）、标准英文颜色名（`'skyblue'`、`'lightgreen'`、`'lightcoral'` 等）以及十六进制 RGB 字符串（如 `'#FF5733'`）。

---

### 3. 常用图表及商务适用场景对比表（全 13 类图表）

#### （1）基本图表（`11.1.1` – `11.1.6`）
| 图表类型 | 核心 API 及课内常用参数 | 核心视觉特征与作用 | 典型商务适用场景与课内实例 |
| :--- | :--- | :--- | :--- |
| **柱形图** | `plt.bar(x, y, width=0.5, color='r', label=...)` | 垂直矩形高度对比各类别数值 | 离散类别数据大小对比（如各城市销售额、各月销售额对比） |
| **条形图** | `plt.barh(x, y, height=0.5, color='r')` | 柱形图 x/y 轴调换（水平矩形） | 类别名称较长或类别数量较多时的排名对比（如各城市销量排行） |
| **折线图** | `plt.plot(x, y, color='r', linestyle='dashdot', linewidth=2, marker='*', markersize=10)` | 点线相连，突出连续变化斜率 | 显示**一段时间内的数据趋势**（如 1–12 月销售额走势、股票收盘价走势） |
| **面积图** | `plt.stackplot(x, y, color='r')` | 折线与坐标轴围成的填充区域 | 强调随时间变化的**趋势与体量累积感**（如月度销售额累积体量） |
| **散点图** | `plt.scatter(x, y, s=100, color='r', marker='o', edgecolor='k')` | 二维坐标点分布；可叠加 `LinearRegression` 线性趋势线 | **发现两个连续变量之间的相关性**与离群点（如汽车速度与刹车距离、个股与大盘收益率关系） |
| **饼图** | `plt.pie(y, labels=x, labeldistance=1.1, autopct='%.2f%%', pctdistance=1.5, explode=[...], startangle=90, counterclock=False)` | 扇形角度表示占比；`explode` 分离突出特定扇区 | 展示**各类别数据的占比结构**（类别宜 ≤6 项，如各城市销售额占比） |
| **圆环图** | `plt.pie(y, ..., wedgeprops={'width': 0.3, 'linewidth': 2, 'edgecolor': 'white'})` | 饼图挖空中心（通过 `wedgeprops` 控制环宽） | 与饼图相同（展示构成占比），视觉更清爽、中心可放汇总 KPI |

#### （2）高级图表（`11.3.1` – `11.3.7`）
| 图表类型 | 核心 API 及课内常用参数 | 核心视觉特征与作用 | 典型商务适用场景与课内实例 |
| :--- | :--- | :--- | :--- |
| **气泡图** | `plt.scatter(x, y, s=z*300, color='r', marker='o')` + 循环 `plt.text()` 标名称 | 散点图升级版，用 **x、y 坐标 + 气泡面积 `s`** 展示**三个变量**关系 | 多维产品/客户矩阵分析（如产品销售量、销售额与毛利率三变量关系） |
| **组合图** | 同坐标系叠加 `plt.bar()` + `plt.plot()`；量纲不同时用 **`plt.twinx()` 添加次坐标轴** | 单坐标系同时呈现绝对值与相对值/趋势 | 双指标联动监控（如月度销售额柱形图 + 同比增长率折线图；股票成交量 + 收盘价） |
| **直方图** | `plt.hist(x, bins=9)` | 相邻无间隙矩形，横轴为连续区间（分箱 `bins`），纵轴为频数/频率 | 展示**连续型数据的分布形态**（正态/偏态/峰度，如客户年龄分布、股票日收益率分布） |
| **雷达图** | 极坐标系 `projection='polar'` + `ax.plot(angles, stats)` + `ax.fill(..., alpha=0.75)`（数据需 `np.concatenate` 首尾闭合） | 多条从中心辐射的轴构成闭合多边形 | **同时比较和分析多个指标**的综合画像（如 A/B/C 品牌汽车 12 项性能指标对比、企业多维财务评估） |
| **树状图（矩形树图）** | `import squarify as sf`<br>`sf.plot(sizes=y, label=x, color=colors, value=percent, edgecolor='white', linewidth=2)` + `plt.axis('off')` | 通过矩形的**面积、排列和颜色**展示多项目比例关系 | 类别较多时的占比与层级展示（替代拥挤的饼图，如 9 个城市销售额分布及占比） |
| **箱形图（箱线图）** | `plt.boxplot(x, vert=True, widths=0.5, labels=labels, showmeans=True)` | 由下边缘、下四分位数 Q1、中位数 Q2、上四分位数 Q3、上边缘及异常值点构成 | 展示**数据分布离散程度、偏态及异常值**，适合多组并行对比（如各地区 1 月销售额分布对比） |
| **玫瑰图（南丁格尔图）** | 极坐标系 `projection='polar'` + `ax.bar(theta, radius, width, bottom=0.0)` + `ax.set_theta_zero_location('N')` + `ax.set_theta_direction(-1)` | 将柱形图转化为极坐标扇形，**圆心角相同，以扇面半径/长度展示指标大小** | 周期性或方位性多维度数据展示（如各方向风速频数、12 个月季节性销量对比） |

---

### 4. 图表元素定制规范（`11.2.2` – `11.2.4`）
一张规范的商务图表必须做到**要素齐全、语义清晰**：
1. **图表标题**：`plt.title(label='销售额对比图', fontdict={'family': 'KaiTi', 'color': 'k', 'size': 30}, loc='center')`（`loc` 可选 `'left'`/`'center'`/`'right'`）。
2. **坐标轴标题**：
   - `plt.xlabel('月份', fontdict={'family': 'SimSun', 'color': 'k', 'size': 20}, labelpad=20)`
   - `plt.ylabel('销售额(万元)', fontdict=..., labelpad=20)`（`labelpad` 控制标题与坐标轴的间距）。
3. **图例**：先在绘图函数中传入 `label='销售额(万元)'`，再调用 `plt.legend(loc='upper left', fontsize=15)`；极坐标/复杂图可用 `bbox_to_anchor=(1.15, -0.07)` 精确定位。
4. **网格线**：`plt.grid(visible=True, axis='y', color='r', linestyle='dotted', linewidth=1)`（注：课件旧版写法为 `b=True`，Matplotlib 3.5+ 推荐用 `visible=True`；`axis` 可选 `'both'`/`'x'`/`'y'`）。
5. **刻度与范围控制**：
   - 坐标轴范围：`plt.xlim(50, 600)`、`plt.ylim(40, 100)`（合理设置范围可避免折线波动被压缩或放大误导）。
   - 刻度定制与隐藏：`plt.xticks(ticks, labels, rotation=45)`、`plt.yticks(...)`；关闭坐标轴显示：`plt.axis('off')`（常用于树状图）。
6. **数据标签与文本注释**：
   - 批量标注数值（课内经典写法）：
     ```python
     for a, b in zip(x, y):
         plt.text(x=a, y=b, s=b, ha='center', va='bottom', fontsize=12)
     ```
     （`ha` 为水平对齐 `'center'`/`'left'`/`'right'`，`va` 为垂直对齐 `'bottom'`/`'center'`/`'top'`）。
   - 带箭头重点注释：`plt.annotate('峰值', xy=(x_max, y_max), xytext=(...), arrowprops=dict(arrowstyle='->'))`。
7. **图表保存与显示**：
   - 保存图片：`plt.savefig('result.png', dpi=300, bbox_inches='tight')`（**必须写在 `plt.show()` 之前**）。
   - 显示图表：`plt.show()`。

---

### 5. 多子图布局（`11.2.1` 及扩展）
1. **`plt.subplot(nrows, ncols, index)`（课件重点）**：
   - 将整张画布划分为 `nrows` 行 × `ncols` 列个区域，并在第 `index` 个区域中绘制当前图表。
   - **编号规则**：**按照从左到右、从上到下的顺序，从 `1` 开始编号**（如 `plt.subplot(2, 2, 1)` 为左上角第 1 图，`plt.subplot(2, 2, 4)` 为右下角第 4 图）。
   - 可简写为三位整数（如 `plt.subplot(221)`），也支持传入 `projection='polar'` 创建极坐标子图。
2. **`fig, axes = plt.subplots(nrows, ncols, figsize=(12, 8))`（面向对象规范写法）**：
   - 一次性创建画布 `fig` 和子图数组 `axes`，通过 `axes[0, 0].bar(...)`、`axes[0, 1].plot(...)` 分别控制每个子图，更适合复杂商业仪表盘排版；配合 `plt.tight_layout()` 自动防止子图标题和刻度重叠。

---

## 三、高频名词解释库（闭卷 20 分精背）

> **答题模板**：`核心定义` + `关键特征 / Matplotlib 实现函数` + `典型商务应用场景`。

1. **数据可视化（Data Visualization）**
   - **定义**：是一种将庞杂抽象的数据转化为直观易懂的图形的数据呈现技术。
   - **作用**：能够帮助分析人员和决策者快速把握数据的分布特征、变化趋势和内在规律，更加轻松地理解和探索信息，是商业数据分析“结果呈现与决策支持”的关键环节。

2. **Matplotlib 与 pyplot**
   - **定义**：Matplotlib 是 Python 中最常用、最著名的数据可视化模块；`pyplot`（通常简写为 `plt`）是其核心子模块，提供类似 MATLAB 风格的命令式绘图接口，包含柱形图、折线图、散点图、饼图等大量绘图与美化函数。

3. **Figure（画布）与 Axes（坐标系/子图）**
   - **定义**：Matplotlib 对象体系的核心两层容器。`Figure` 是最顶层的整张画布窗口，可容纳一个或多个子图；`Axes` 是 `Figure` 中真正用于绘制数据图形的独立坐标系区域（包含坐标轴 `Axis`、标题、图例与数据图元 `Artist`）。

4. **柱形图（Bar Chart）与条形图（Horizontal Bar Chart）**
   - **定义**：柱形图通过垂直矩形的高度展示不同离散类别的数据大小对比（`plt.bar()`）；条形图是将柱形图的 x 轴和 y 轴调换位置的结果，以水平矩形长度展示数据（`plt.barh()`），特别适用于类别名称较长或类别数量较多的排序对比。

5. **直方图（Histogram）**
   - **定义**：一种用于展示**连续型数据分布情况**的统计图（`plt.hist(x, bins)`）。它将连续数据划分为若干相邻区间（箱/bins），横轴表示数值区间、纵轴表示各区间的频数或频率，矩形条紧密相连无间隙，常用于观察数据集中趋势、偏态和分布形态（如客户年龄分布、股票收益率分布）。

6. **散点图（Scatter Plot）与气泡图（Bubble Chart）**
   - **定义**：散点图通过二维直角坐标系中的离散点展示**两个连续变量之间的相关性**与分布规律（`plt.scatter(x, y)`，常结合线性回归添加趋势线）；气泡图是在散点图基础上升级而成的**三变量关系图**，在 x 坐标和 y 坐标之外引入第三个变量并用气泡面积大小（参数 `s`）表示。

7. **箱形图（Box Plot / 箱线图）**
   - **定义**：一种因形状如箱子而得名、用于展示数据分布特征的统计图（`plt.boxplot()`）。它基于**五数概括**（最小值/下边缘、下四分位数 Q1、中位数 Q2、上四分位数 Q3、最大值/上边缘）绘制，能直观呈现数据的集中趋势、离散程度、偏态以及**异常值（离群点）**，非常适合多组数据并行对比。

8. **组合图与次坐标轴（`twinx()`）**
   - **定义**：组合图是指在一个坐标系中同时绘制多张图表（如柱形图叠加折线图），以展示多组指标的联动关系。当两组指标量纲不同或数量级差异悬殊（如“销售额/万元”与“同比增长率/%”）时，需调用 `plt.twinx()` 在右侧添加共享 x 轴的**次坐标轴**，避免小量级指标被压缩成直线。

9. **雷达图（Radar Chart）与玫瑰图（Nightingale Rose Chart）**
   - **定义**：二者均基于极坐标系（`projection='polar'`）绘制。雷达图将多条指标轴从中心向外辐射，用一条或多条**首尾闭合的折线**（`ax.plot()` + `ax.fill()`）同时比较多个维度的综合水平；玫瑰图将柱形图转化为极坐标扇形（`ax.bar()`），在**圆心角相同**的前提下，以**扇面半径长度**展示各维度指标大小。

10. **饼图与圆环图（Pie Chart & Donut Chart）**
    - **定义**：饼图通过圆形中各扇形区域的面积（圆心角）占比展示各类别数据的构成比例（`plt.pie()`，可用 `explode` 分离突出重点块）；圆环图是在饼图基础上通过设置 `wedgeprops={'width': ...}` 挖空中心形成的环形占比图，视觉更简洁。

11. **树状图（Treemap / 矩形树图）**
    - **定义**：通过嵌套矩形的**面积大小、空间排列和颜色深浅**直观展示多个项目数据比例关系的图表，在 Python 中通常结合 Matplotlib 与 `squarify` 模块绘制（`squarify.plot()`），在类别较多时可有效替代拥挤的饼图。

---

## 四、高频简答题库（闭卷 20 分，含采分点）

### 简答题 1：直方图（Histogram）与柱形图（Bar Chart）的核心区别是什么？
> **采分点（答出 4–5 点即可得满分）**：
1. **数据类型不同**：柱形图用于展示**离散型/分类数据**（如城市、月份、产品类别）；直方图用于展示**连续型数值数据**的分箱频数分布（如年龄、股价日收益率）。
2. **坐标轴含义不同**：柱形图横轴为类别名称、纵轴为指标数值；直方图横轴为连续数值区间（bins）、纵轴为落入该区间的频数或频率密度。
3. **图形排列与间隙不同**：柱形图各柱子之间**有明显间隙**，且横轴类别顺序可根据需要调整（如按大小排序）；直方图相邻矩形**紧密相连无间隙**，且横轴区间必须按数值大小连续排列，不可随意调换。
4. **分析目的不同**：柱形图侧重**类别间数值大小的对比**；直方图侧重观察单变量的**分布形态**（对称性、偏态、峰值与离散区间）。
5. **实现函数不同**：柱形图用 `plt.bar()`，直方图用 `plt.hist()`。

---

### 简答题 2：在商务数据分析中，如何根据不同的分析目标选择最合适的图表类型？
> **采分点（五大商务分析目标 + 对应图表 + 选型理由）**：
1. **比较类（对比各类别大小/排名）**：选用**柱形图**（类别较少）、**条形图**（类别多或标签长）、**雷达图**（多维指标综合对比）。
2. **趋势类（展示随时间变化的规律）**：选用**折线图**（突出变化斜率与拐点）、**面积图**（强调趋势与累积体量）、**玫瑰图**（周期性/季节性数据）。
3. **构成/占比类（展示部分与整体关系）**：类别 ≤6 项选用**饼图/圆环图**；类别较多时选用**树状图（矩形树图）**或堆叠柱形图。
4. **分布类（观察数据离散、偏态与异常值）**：单变量频数分布选用**直方图**；多组分布对比与异常值检测选用**箱形图**。
5. **关系类（探索变量间相关性与联动）**：两变量相关性选用**散点图**（可配线性趋势线）；三变量关系选用**气泡图**；双量纲指标联动对比选用**双轴组合图（`twinx()`）**。

---

### 简答题 3：使用 Matplotlib 绘制一张规范、要素齐全的商务图表有哪些标准步骤？
> **采分点（6 步标准流程）**：
1. **导入模块与环境配置**：导入 `matplotlib.pyplot as plt`（及 `pandas`/`numpy`），配置 `rcParams['font.sans-serif']` 和 `axes.unicode_minus = False` 解决中文与负号显示问题。
2. **准备与清洗数据**：通过列表定义或 `pd.read_excel()` 导入数据，完成缺失值处理、分组聚合等预处理。
3. **创建画布与子图布局**：调用 `plt.figure(figsize=...)` 设置画布尺寸；若需多图联动，使用 `plt.subplot()` 或 `plt.subplots()` 划分区域。
4. **绘制核心图形**：根据分析目标调用对应绘图函数（如 `bar`/`plot`/`scatter`/`hist`/`boxplot` 等），设置颜色、线型、宽度、标记及 `label`。
5. **添加图表元素与美化**：设置标题 `title()`、坐标轴标题 `xlabel()`/`ylabel()`、图例 `legend()`、网格线 `grid()`、刻度范围 `xlim()`/`ylim()` 及数据标签 `text()`。
6. **保存与展示**：先调用 `plt.savefig(..., dpi=300)` 保存高分辨率图像，最后调用 `plt.show()` 展示图表。

---

### 简答题 4：Matplotlib 绘图时出现中文乱码（显示为方框）和负号显示异常的原因及解决方法是什么？
> **采分点**：
1. **原因**：Matplotlib 默认使用英文字体（DejaVu Sans），字库中不包含中文字符，因此中文显示为方框；当切换为部分中文字体后，该字体的负号编码与 Unicode 减号不兼容，导致坐标轴负号显示异常。
2. **解决方法**：通过修改全局配置字典 `plt.rcParams` 解决：
   - 设置无衬线中文字体：`plt.rcParams['font.sans-serif'] = ['Microsoft YaHei']`（或 `['SimHei']`）。
   - 关闭 Unicode 负号强制使用，改用 ASCII 减号：`plt.rcParams['axes.unicode_minus'] = False`。
   - （补充）对单个标题/标签也可通过 `fontdict={'family': 'KaiTi', 'size': 20}` 单独指定字体。

---

### 简答题 5：什么是组合图？什么情况下必须使用次坐标轴（`twinx()`）？使用时需注意什么？
> **采分点**：
1. **组合图定义**：在一个坐标系中叠加绘制多种类型或双指标的图表（如柱形图+折线图），用于直观对比两个相关指标的联动变化。
2. **必须使用 `twinx()` 的场景**：当两个指标**量纲（单位）不同**或**数值量级相差悬殊**时（例如：月度销售额为数十万元，而同比增长率为 -10%~+30%；或股票成交量为数百万股，而收盘价为几十元）。若共用同一纵轴，小量级指标会被压扁在底部无法观察。
3. **注意事项**：
   - `plt.twinx()` 在当前坐标系上创建一个**共享 X 轴、独立右侧 Y 轴**的新坐标系。
   - 主轴和次轴绘图后应**分别设置 `ylabel()` 和 `legend()`**，且两个图例的位置（如 `loc='upper left'` 与 `loc='upper right'`）需错开，避免重叠。

---

### 简答题 6：简述 `plt.subplot(nrows, ncols, index)` 的参数含义、编号规则及其与 `plt.subplots()` 的区别。
> **采分点**：
1. **参数含义**：`nrows` 表示将画布划分为几行；`ncols` 表示划分为几列；`index` 表示当前选中的绘图区域编号。
2. **编号规则**：按**从左到右、从上到下**的顺序，**从 `1` 开始**连续编号（例如 2 行 2 列中，1 为左上、2 为右上、3 为左下、4 为右下）。
3. **与 `plt.subplots()` 的区别**：`plt.subplot()` 每次只能激活并返回一个子图，属于状态机（命令式）风格，需多次调用；`plt.subplots(nrows, ncols)` 一次性创建画布 `fig` 和所有子图组成的二维数组 `axes`，采用面向对象接口操作，更适合批量排版与复杂定制。

---

### 简答题 7：简述箱形图（Boxplot）的结构组成及其在商务数据分析中的核心价值。
> **采分点**：
1. **结构组成（五数概括 + 异常值）**：从下到上依次为下边缘（非异常最小值）、下四分位数 $Q_1$（25%分位）、中位数 $Q_2$（50%分位，箱内横线）、上四分位数 $Q_3$（75%分位）、上边缘（非异常最大值）；箱体高度为四分位距 $IQR = Q_3 - Q_1$；超出 $[Q_1 - 1.5\cdot IQR,\; Q_3 + 1.5\cdot IQR]$ 的点被标记为**异常值（离群点）**；设 `showmeans=True` 可同时标出均值。
2. **商务价值**：① 抗异常值干扰（中位数与四分位数稳健）；② 快速识别异常交易/异常客户；③ 支持多组数据（如多地区销售、多只股票收益）在同一坐标系下并行比较波动性与偏态。

---

## 五、数据可视化编程逻辑 / 伪代码模板（结合练习05，直击期末 30 分大题）

### 1. 期末案例大题“结果呈现与决策支持”四步满分答题结构
遇到商业案例设计大题（如股票交易分析、电商销售监控、短视频运营等），在可视化环节严格按以下 4 步作答：
1. **明确业务问题与指标**：承接前序 Pandas 数据处理结果（如日收益率、成交量、均线、各板块收益对比）。
2. **图表选型矩阵与理由**：针对不同分析维度（趋势/关系/分布/对比）列出所选图表（至少 3–4 种）及选型依据。
3. **核心绘图逻辑 / Python 代码框架**：写出规范的 `rcParams` 配置、多子图布局、双轴/趋势线/异常值标注等关键代码。
4. **图形解读与商业决策建议**：指出图表可能揭示的规律（如量价背离、收益右偏/厚尾、异常波动日），给出可落地的风控或投资/运营建议。

---

### 2. 练习05 实战模板：股票交易数据多维可视化（Matplotlib 2×2 仪表盘 + 雷达图）
> 承接 `练习04`（从 Tushare/东方财富获取股票日交易数据并存为 Excel，经 Pandas 计算出收盘价 `close`、成交量 `volume`、日收益率 `ret`、大盘收益率 `mkt_ret` 等指标），以下模板可直接套用于期末 30 分商业案例大题：

```python
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

# ============ 第1步：全局中文与负号配置（必写得分点） ============
plt.rcParams['font.sans-serif'] = ['Microsoft YaHei']
plt.rcParams['axes.unicode_minus'] = False

# ============ 第2步：读取 Pandas 预处理后的股票交易数据 ============
df = pd.read_excel('stock_analysis_result.xlsx')  # 含日期、收盘价、成交量、日收益率、大盘收益率等
# 假设另有对比表 df_multi 含 A/B/C 三只股票的日收益率列

# ============ 第3步：创建 2×2 多子图综合分析仪表盘 ============
fig = plt.figure(figsize=(14, 10))

# 【图1：双轴组合图】股价收盘价趋势（折线）+ 成交量（柱形） -> 量价联动分析
ax1 = plt.subplot(2, 2, 1)
ax1.bar(df['trade_date'], df['volume'], color='skyblue', alpha=0.6, label='成交量(手)')
ax1.set_ylabel('成交量(手)')
ax1.legend(loc='upper left')
ax1_r = ax1.twinx()  # 核心：添加次坐标轴解决量纲差异
ax1_r.plot(df['trade_date'], df['close'], color='r', linewidth=2, label='收盘价(元)')
ax1_r.set_ylabel('收盘价(元)')
ax1_r.legend(loc='upper right')
plt.title('股票量价联动趋势图（双轴组合图）')

# 【图2：散点图 + 线性回归趋势线】个股收益率 vs 大盘收益率 -> 相关性与 Beta 风险分析
plt.subplot(2, 2, 2)
x = df['mkt_ret'].values.reshape(-1, 1)
y = df['ret'].values
plt.scatter(x, y, s=40, color='r', edgecolor='k', alpha=0.7, label='交易日样本')
model = LinearRegression().fit(x, y)
plt.plot(x, model.predict(x), color='k', linewidth=2, linestyle='solid', label='线性拟合趋势线')
plt.xlabel('大盘日收益率(%)')
plt.ylabel('个股日收益率(%)')
plt.title('个股与大盘收益率相关性分析')
plt.legend(loc='upper left')
plt.grid(visible=True, linestyle='dotted')

# 【图3：直方图】股票日收益率分布 -> 检验收益集中区间与尖峰厚尾特征
plt.subplot(2, 2, 3)
plt.hist(df['ret'], bins=15, color='c', edgecolor='white')
plt.xlabel('日收益率(%)')
plt.ylabel('交易日频数')
plt.title('股票日收益率分布直方图')
plt.grid(visible=True, axis='y', linestyle='dotted')

# 【图4：箱形图】多只股票日收益率波动性与异常值对比 -> 风险横向评估
plt.subplot(2, 2, 4)
plt.boxplot([df['ret_A'], df['ret_B'], df['ret_C']],
            vert=True, widths=0.5, labels=['股票A', '股票B', '股票C'], showmeans=True)
plt.ylabel('日收益率(%)')
plt.title('多只股票收益率分布与异常值箱形图')
plt.grid(visible=True, axis='y', linestyle='dotted')

# ============ 第4步：防重叠排版、先保存后显示 ============
plt.tight_layout()
plt.savefig('stock_dashboard.png', dpi=300, bbox_inches='tight')
plt.show()
```

### 3. 补充：Matplotlib 与 PyEcharts 对比（呼应练习05双技术要求）
- **Matplotlib**：偏重**静态、出版级**科研与数据分析图表（PNG/SVG/PDF），底层可控性极强，与 Pandas/NumPy/Scikit-learn 无缝衔接，是闭卷笔试代码/伪代码考查的标准工具。
- **PyEcharts**：基于百度 ECharts，生成 HTML 格式的**交互式 Web 图表**（支持鼠标悬停提示、缩放、动态筛选、地理地图与金融 K 线图），适合商业大屏展示与管理层汇报。

---

## 六、易错点与考场避坑清单

1. **漏写中文与负号配置**：只要代码里有中文标题/标签，务必在开头写上 `plt.rcParams['font.sans-serif'] = ['Microsoft YaHei']` 和 `plt.rcParams['axes.unicode_minus'] = False`，这是代码题的固定采分点。
2. **`bar()` 与 `barh()` 参数名混淆**：柱形图 `plt.bar()` 控制柱子粗细用 **`width`**，而条形图 `plt.barh()` 控制条子粗细用 **`height`**。
3. **`pie()` 参数顺序写反**：`plt.pie(y, labels=x)` 中**第一个位置参数是数值列表 `y`**，类别名称必须通过关键字参数 `labels=x` 传入（切勿写成 `plt.pie(x, y)`）。
4. **`legend()` 图例不显示或双轴重叠**：必须在绘图函数（`bar`/`plot`/`scatter`）中先写 `label='...'`，再调用 `plt.legend()`；使用 `twinx()` 时，主轴和次轴必须分别调用 `legend()` 并错开 `loc`（如 `'upper left'` 与 `'upper right'`）。
5. **`savefig()` 与 `show()` 顺序写反**：`plt.show()` 会清空当前图形缓存，若把 `plt.savefig()` 写在 `plt.show()` 之后，保存出来的将是**空白图片**。正确顺序是**先 `savefig()`，后 `show()`**。
6. **`subplot()` 区域编号从 0 开始的误区**：Python 索引通常从 0 开始，但 `plt.subplot(2, 2, index)` 的 `index` 严格**从 `1` 开始编号**（从左到右、从上到下）。
7. **雷达图忘记闭合首尾数据**：绘制雷达图时，角度数组 `angles` 和指标值数组 `stats` 都必须通过 `np.concatenate((arr, [arr[0]]))` 将第一个元素追加到末尾，否则图形会出现缺口。
8. **`grid()` 参数版本差异**：课件旧版代码使用 `plt.grid(b=True, ...)`，在 Matplotlib 3.5 及以上版本中参数已更改为 `visible=True`（或直接写 `plt.grid(True, ...)`），考试写 `plt.grid(True, linestyle='dotted')` 最稳妥且兼容所有版本。
9. **图表选型违背商务规范**：分类超过 6–7 项时仍强行选饼图（应改用条形图或树状图）；用柱形图代替直方图展示连续分布；两指标量纲不同却未用 `twinx()` 次坐标轴。
