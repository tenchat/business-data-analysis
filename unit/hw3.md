---
id: hw3
title: 作业 03 · 各地区 GDP 分析与线性方程组求解（NumPy 综合练习）
kicker: HW 03 · NumPy 实战
stars: ★★★★☆ 关联 Unit 04
tags:
  - 🧮 关联 Unit 04 NumPy
  - 📊 2015-2021 GDP 矩阵
  - 📐 线性方程组秩判定
  - ⚡ 矢量化增长率
materials:
  - ../courseware/03-- Numpy综合练习.docx | 作业 03 需求文档（原始 Word DOCX）
  - ../markdown/练习03-Numpy综合练习.md | 作业 03 文本版（Markdown）
---

# 📋 作业总览与知识点关联

## 作业 03 整体架构与任务链路

```mermaid
flowchart TD
  subgraph ROW1["任务一：2015–2021 各地区 GDP 数据分析（NumPy 矩阵实战）"]
    direction LR
    T1A["读取 Excel<br/>标签/数值分离"]:::s5 --> T1B["分年度 argsort(-col)<br/>联动排名 + 4项汇总"]:::s5 --> T1C["矢量化切片<br/>2016–2021 增长率"]:::s5 --> T1D["数组转置 .T<br/>存 Excel + 绘直方图"]:::s4
  end

  subgraph ROW2["任务二：任意线性方程组 Ax = b 求解（numpy.linalg 应用）"]
    direction LR
    T2A["输入 A 与 b<br/>构造增广矩阵 B=[A|b]"]:::s4 --> T2B["matrix_rank<br/>计算 r(A) 与 r(B)"]:::s5 --> T2C{"秩判定分类"}:::root --> T2D["r(A)<r(B) 无解<br/>r(A)=r(B)=n solve<br/>r(A)=r(B)<n lstsq"]:::s4
  end

  ROW1 ~~~ ROW2

  classDef root fill:#0f3d3e,stroke:#092627,color:#f8f6f1,font-weight:bold
  classDef s5 fill:#fef2f2,stroke:#b91c1c,stroke-width:2px,color:#7f1d1d,font-weight:bold
  classDef s4 fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f,font-weight:bold
```

> **考情提示**：本作业直接对应期末闭卷笔试**商业案例设计大题（60 分，其中编程逻辑/伪代码占 30 分）**中的核心 NumPy 命题范式——涵盖**分层数据结构设计**、**`argsort` 联动排名**、**矢量化增长率切片**、**矩阵转置**以及**`numpy.linalg` 线性方程组秩判定**，务必熟记核心公式与伪代码模板。

## 与 Unit 04 核心知识点显式关联表 ★★★★★

| 作业 03 实战环节 | 对应 Unit 04 核心知识点 | 核心 API / 表达式 | 闭卷笔试高频考查方式 |
| :--- | :--- | :--- | :--- |
| **Excel 数据拆分为多数组** | **`ndarray` 同质性**与**标签/数值分离** | `regions (31,)`、`years (7,)`、`gdp (31, 7)` | 大题“各阶段数据结构”必写采分点；简答考 `ndarray` vs `list` |
| **分年度各地区 GDP 排名** | **`argsort()` 间接排序**与**花式索引联动** | `idx = np.argsort(-col)`、`regions[idx]` | 名词解释/简答考 `sort` vs `argsort`；大题写 Top-N 联动输出 |
| **全国汇总、极值与均值** | **统计聚合函数**与 **`axis` 轴向** | `np.sum`、`np.mean`、`np.argmin`、`np.argmax` | 简答考 `axis=0` vs `axis=1`；大题写年度汇总统计 |
| **2016–2021 年度增长率** | **矢量化运算**、**二维切片**与 **ufunc** | `np.round((arr[:,1:]-arr[:,:-1])/arr[:,:-1], 3)` | 名词解释考矢量化/ufunc；大题默写无循环增长率公式 |
| **行列互换（年份×地区）** | **数组转置（Transpose）**与**视图机制** | `gdp_T = gdp_matrix.T`（或 `.transpose()`） | 简答考视图 vs 副本；大题写维度转换与绘图数据准备 |
| **任意线性方程组求解** | **线性代数秩判定**与**矩阵方程求解** | `np.hstack`、`matrix_rank`、`solve`、`lstsq` | 简答/大题考 $r(A)$ 与 $r(B)$ 三种解的分类判定与求解 |

---

# 📊 任务一：各地区 GDP 数据分析处理

## 一、数据结构与工程目录设计 ★★★★★

### 1. 同质性约束下的分层数据结构
原始数据源为 `2015-2021全国各地区GDP汇总.xls`，包含字段：`序号ID`、`地区名称`、`2015GDP` ~ `2021GDP`（共 31 个省级行政区、7 个年度）。由于 NumPy 的 **`ndarray` 要求所有元素具有相同数据类型（同质性）**，若将文本“地区名称”与数值“GDP”强行放入同一个数组，所有数值都会被强制向上转型为字符串（`<U...`），无法进行任何数学运算。因此必须实行**标签与数值分离存储**：

| 数组变量名 | 维度与形状 (`shape`) | 数据类型 (`dtype`) | 业务含义与作用 |
| :--- | :--- | :--- | :--- |
| **`regions`** | 一维 `(31,)` | `<U...`（字符串） | 存储 31 个地区名称（行标签），用于排名联动与图表横轴 |
| **`years`** | 一维 `(7,)` | `int64` | 存储 `[2015, 2016, 2017, 2018, 2019, 2020, 2021]`（列标签） |
| **`gdp_matrix`** | 二维 `(31, 7)` | `float64` | 核心数值矩阵：第 $i$ 行对应第 $i$ 个地区，第 $j$ 列对应第 $j$ 年 GDP |
| **`growth_rate`** | 二维 `(31, 6)` | `float64` | 中间衍生矩阵：2016–2021 年各地区年度 GDP 增长率（保留 3 位小数） |
| **`gdp_T`** | 二维 `(7, 31)` | `float64` | 转置后矩阵：行坐标为年份、列坐标为地区名，用于导出与直方图绘制 |

### 2. 规范工程文件夹结构
作业要求整个系统保存在同一根目录（如 `D:\liyong`）下，按功能划分为三个子目录，并通过 `os.path.join` 实现跨平台路径拼接：

```text
D:\liyong\
├── program\    # 存放 Python 源代码文件（如 gdp_analysis.py、linear_solver.py）
├── data\       # 存放原始 Excel 数据源与程序生成的全部 Excel 结果文件
│   ├── 2015-2021全国各地区GDP汇总.xls
│   ├── 2016-2021各地区GDP增长率.xlsx
│   └── 各地区GDP数据转置结果表.xlsx
└── others\     # 存放项目说明文档、需求文档、导出统计图表等辅助资料
```

> **易错避坑**：NumPy 本身不直接读写 `.xls`/`.xlsx` 文件。工程实现中通常借助 `pandas.read_excel()`（读取 `.xls` 需安装 `xlrd`）或 `xlrd` 读入表格后，再通过 `.to_numpy()` / `np.array(..., dtype=float)` 转为 `ndarray` 交给 NumPy 核心计算，最后再写回 Excel。

## 二、分年度联动排名与 4 项全国汇总指标 ★★★★★

### 1. 核心逻辑拆解
1. **年份定位**：用户输入目标年份 `target_year`（如 `2021`），利用 `col_idx = np.where(years == target_year)[0][0]` 找到该年份在 `gdp_matrix` 中的列下标，切片提取一维向量 `col = gdp_matrix[:, col_idx]`。
2. **降序联动排名（`argsort(-col)`）**：
   - `np.argsort(col)` 默认返回**升序**下标；
   - 对数值取负号 **`desc_idx = np.argsort(-col)`**（或 `np.argsort(col)[::-1]`）即可得到**降序**下标序列；
   - 利用**花式索引**同步重排地区名与 GDP 值：`sorted_regions = regions[desc_idx]`、`sorted_gdp = col[desc_idx]`，按“**名次 - 地区 - GDP**”格式逐行打印。
3. **列表末行下方分行输出 4 项全国汇总指标**：
   - **全国当年 GDP 汇总值**：`np.sum(col)`
   - **GDP 最低地区名称和 GDP 值**：`min_i = np.argmin(col)` → `regions[min_i]`, `col[min_i]`
   - **GDP 最高地区名称和 GDP 值**：`max_i = np.argmax(col)` → `regions[max_i]`, `col[max_i]`
   - **全国各地 GDP 平均值**：`np.mean(col)`

## 三、2016–2021 矢量化增长率与 Excel 导出 ★★★★★

### 1. 矢量化切片公式（严禁手写双重循环）
各地区年度 GDP 增长率的计算公式为：

$$\text{增长率}_{i, t} = \frac{\text{GDP}_{i, t} - \text{GDP}_{i, t-1}}{\text{GDP}_{i, t-1}} \quad (t = 2016, 2017, \dots, 2021)$$

利用 NumPy **二维切片 + 逐元素矢量化运算**，一行代码即可同时算出全部 31 个地区 6 个年度的增长率：
- **当年切片**（2016–2021，第 1 列至末列）：`gdp_matrix[:, 1:]`，形状 `(31, 6)`
- **上年切片**（2015–2020，第 0 列至倒数第 2 列）：`gdp_matrix[:, :-1]`，形状 `(31, 6)`
- **保留 3 位小数**：`growth_rate = np.round((gdp_matrix[:, 1:] - gdp_matrix[:, :-1]) / gdp_matrix[:, :-1], 3)`

> **易错避坑**：计算增长率时最常犯两个错误——一是**分母写错**（错写成 `gdp_matrix[:, 1:]`，正确分母必须是基期/上一年 `gdp_matrix[:, :-1]`）；二是**维度错位**（忘记结果列数比原矩阵少 1 列，对应年份标签为 `years[1:]` 即 2016–2021）。

## 四、数组转置与分年度直方图绘制 ★★★★

### 1. 转置与持久化
- 调用 **`gdp_T = gdp_matrix.transpose()`**（等价于 `gdp_matrix.T`），将原 `(31, 7)` 的“地区×年份”矩阵转换为 `(7, 31)` 的“**年份×地区**”矩阵（注意 `.T` 返回的是原数组的**视图 View**，不额外复制底层内存）。
- 将 `gdp_T` 配合行索引 `years` 与列索引 `regions` 保存至 `data/各地区GDP数据转置结果表.xlsx`。

### 2. 基于转置数组绘制分年度直方图/柱状图
- 用户选择目标年份 `target_year` 后，定位其在转置矩阵中的**行下标** `row_idx = np.where(years == target_year)[0][0]`；
- 取出该行全部 31 个地区的 GDP 数据 `row_data = gdp_T[row_idx, :]`；
- 使用 `matplotlib.pyplot` 配置中文字体（`SimHei`），调用 `plt.bar(regions, row_data)`（各地区对比柱状图，作业口语常称直方图；若需观察 GDP 数值分布频数也可同时支持 `plt.hist(row_data)`），旋转横轴地区标签防止重叠并展示输出。

## 五、任务一完整伪代码与核心实现代码 ★★★★★

### 1. 笔试高分伪代码（适合大题作答）
```text
算法：各地区 2015-2021 GDP 数据分析处理
输入：Excel 文件 data/2015-2021全国各地区GDP汇总.xls，用户指定年份 target_year
输出：年度排名与 4 项全国汇总统计、增长率 Excel 表、转置 Excel 表、指定年份 GDP 柱状/直方图

步骤 1（读取与分离）：
    读取 Excel 表格，跳过表头后拆分：
    regions    <- 1D 字符串数组 (31,)   // 地区名称
    years      <- 1D 整数数组 [2015..2021] (7,)
    gdp_matrix <- 2D 浮点数组 (31, 7)  // 数值矩阵

步骤 2（分年度联动排名与 4 项统计）：
    col_idx  <- 在 years 中查找 target_year 的下标
    year_gdp <- gdp_matrix[:, col_idx]
    desc_idx <- np.argsort(-year_gdp)  // 降序索引
    按序遍历 desc_idx，输出 "名次 - regions[i] - year_gdp[i]"
    分别计算并分行输出：
        sum(year_gdp)、argmin 对应地区及值、argmax 对应地区及值、mean(year_gdp)

步骤 3（矢量化计算 2016-2021 增长率）：
    growth_rate <- np.round((gdp_matrix[:, 1:] - gdp_matrix[:, :-1]) / gdp_matrix[:, :-1], 3)
    屏幕打印 growth_rate，并导出至 data/2016-2021各地区GDP增长率.xlsx

步骤 4（矩阵转置与可视化）：
    gdp_T <- gdp_matrix.transpose()    // 形状变为 (7, 31)，行=年份，列=地区
    将 gdp_T 导出至 data/各地区GDP数据转置结果表.xlsx
    row_idx <- 在 years 中查找 target_year 的行下标
    提取 gdp_T[row_idx, :]，调用 Matplotlib 绘制该年份各地区 GDP 柱状/直方图
```

### 2. 核心可运行 Python 代码
```python
import os
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

def load_gdp_data(data_dir):
    """步骤 1：读取原始 Excel 并拆分为同质性 NumPy 数组"""
    file_path = os.path.join(data_dir, "2015-2021全国各地区GDP汇总.xls")
    df = pd.read_excel(file_path)

    regions = df.iloc[:, 1].astype(str).to_numpy()
    years = np.arange(2015, 2022, dtype=int)
    gdp_matrix = df.iloc[:, 2:9].to_numpy(dtype=np.float64)
    return regions, years, gdp_matrix

def rank_and_summarize(regions, years, gdp_matrix, target_year):
    """步骤 2：分年度降序联动排名 + 4 项全国统计汇总"""
    matches = np.where(years == target_year)[0]
    if len(matches) == 0:
        raise ValueError(f"年份 {target_year} 不在 2015–2021 范围内")

    col_idx = matches[0]
    year_gdp = gdp_matrix[:, col_idx]

    desc_idx = np.argsort(-year_gdp)
    sorted_regions = regions[desc_idx]
    sorted_gdp = year_gdp[desc_idx]

    print(f"\n=== {target_year} 年全国各地区 GDP 排名表 ===")
    for rank, (reg, val) in enumerate(zip(sorted_regions, sorted_gdp), start=1):
        print(f"第{rank:02d}名 - {reg} - {val:.2f}")

    total_gdp = np.sum(year_gdp)
    min_i = np.argmin(year_gdp)
    max_i = np.argmax(year_gdp)
    mean_gdp = np.mean(year_gdp)

    print("-" * 40)
    print(f"全国当年 GDP 汇总值：{total_gdp:.2f}")
    print(f"GDP 最低地区：{regions[min_i]}，GDP 值：{year_gdp[min_i]:.2f}")
    print(f"GDP 最高地区：{regions[max_i]}，GDP 值：{year_gdp[max_i]:.2f}")
    print(f"全国各地 GDP 平均值：{mean_gdp:.2f}")

def calc_growth_rate(regions, years, gdp_matrix, data_dir):
    """步骤 3：矢量化计算 2016–2021 增长率（保留 3 位小数）并导出 Excel"""
    growth_rate = (gdp_matrix[:, 1:] - gdp_matrix[:, :-1]) / gdp_matrix[:, :-1]
    growth_rate = np.round(growth_rate, 3)

    growth_df = pd.DataFrame(growth_rate, index=regions, columns=years[1:])
    print("\n=== 2016–2021 各地区 GDP 增长率 ===")
    print(growth_df)

    out_path = os.path.join(data_dir, "2016-2021各地区GDP增长率.xlsx")
    growth_df.to_excel(out_path, index_label="地区名称")
    return growth_rate

def transpose_and_plot(regions, years, gdp_matrix, target_year, data_dir):
    """步骤 4：数组转置（行=年份、列=地区）保存 Excel 并绘制指定年份直方/柱状图"""
    gdp_T = gdp_matrix.transpose()
    trans_df = pd.DataFrame(gdp_T, index=years, columns=regions)

    out_path = os.path.join(data_dir, "各地区GDP数据转置结果表.xlsx")
    trans_df.to_excel(out_path, index_label="年份")

    row_idx = np.where(years == target_year)[0][0]
    row_values = gdp_T[row_idx, :]

    plt.rcParams["font.sans-serif"] = ["SimHei"]
    plt.rcParams["axes.unicode_minus"] = False

    plt.figure(figsize=(14, 6))
    plt.bar(regions, row_values, color="#0f3d3e", alpha=0.88)
    plt.title(f"{target_year} 年全国各地区 GDP 柱状分布图", fontsize=14)
    plt.xlabel("地区名称")
    plt.ylabel("GDP 数值")
    plt.xticks(rotation=60, ha="right")
    plt.tight_layout()
    plt.show()
    return gdp_T
```

---

# 📐 任务二：任意线性方程组求解

## 一、数学建模与增广矩阵构造 ★★★★★

任意含 $m$ 个方程、$n$ 个未知数的线性方程组可写成矩阵形式 **$Ax = b$**：

- **系数矩阵 $A$**：二维浮点数组，`shape = (m, n)`；
- **未知数向量 $x$**：列向量，`shape = (n, 1)`；
- **常数项向量 $b$**：列向量，`shape = (m, 1)`；
- **增广矩阵 $B = [A \mid b]$**：将 $A$ 与 $b$ 沿列方向（`axis=1`）拼接而成，`shape = (m, n + 1)`，核心代码为 **`B = np.hstack((A, b.reshape(-1, 1)))`**（或 `np.column_stack((A, b))`）。

## 二、基于秩定理的解类别判定逻辑 ★★★★★

利用 **`np.linalg.matrix_rank()`** 分别计算系数矩阵的秩 $r(A)$ 与增广矩阵的秩 $r(B)$，结合未知数个数 $n$（即 `A.shape[1]`），可将任意线性方程组完备地分为以下三类：

| 秩关系判定条件 | 解的类别 | 线性代数含义 | NumPy 求解方法与输出策略 |
| :--- | :--- | :--- | :--- |
| **$r(A) < r(B)$** | **无解** | 方程组存在矛盾方程（不相容） | 直接提示“方程组无解”，不返回解向量（`None`） |
| **$r(A) = r(B) = n$** | **唯一解** | 方程组相容且列满秩，无自由未知量 | 方阵 ($m=n$) 用 **`np.linalg.solve(A, b)`**；超定满秩 ($m>n$) 用 **`np.linalg.lstsq(A, b, rcond=None)[0]`** |
| **$r(A) = r(B) < n$** | **无穷多解** | 方程组相容但存在 $k = n - r(A)$ 个自由变量 | 用 **`np.linalg.lstsq(A, b, rcond=None)[0]`** 求最小范数特解，并提示自由变量个数 $n - r(A)$ |

> **易错避坑**：
> 1. **`np.linalg.solve(A, b)` 只能求解满秩方阵（$m = n$ 且 $\det(A) \neq 0$）**！若遇到非方阵（如 3 个方程 2 个未知数的满秩超定方程组）或奇异矩阵直接调用 `solve()`，程序会抛出 `LinAlgError` 异常；因此必须先用 `matrix_rank` 判定解的类别，且对 $m > n$ 的唯一解改用 `lstsq`。
> 2. 构造增广矩阵时，若 $b$ 是一维数组 `(m,)`，使用 `np.hstack((A, b))` 会因维度不一致报错，必须先 `b.reshape(-1, 1)` 转为二维列向量，或直接使用 `np.column_stack((A, b))`。

## 三、任务二完整伪代码与核心代码实现 ★★★★★

### 1. 笔试高分伪代码
```text
算法：任意线性方程组 Ax = b 解的判定与求解
输入：方程个数 m、未知数个数 n、系数矩阵 A (m×n)、常数向量 b (m×1)
输出：解的类别（无解 / 唯一解 / 无穷多解）及对应解向量

步骤 1（数据准备与增广矩阵构造）：
    A <- np.array(A, dtype=float)
    b <- np.array(b, dtype=float).reshape(-1, 1)
    n <- A.shape[1]
    B <- np.hstack((A, b))              // 构造增广矩阵 [A | b]

步骤 2（计算秩）：
    r_A <- np.linalg.matrix_rank(A)     // 系数矩阵的秩
    r_B <- np.linalg.matrix_rank(B)     // 增广矩阵的秩

步骤 3（分类判定与求解）：
    IF r_A < r_B THEN
        返回 ("无解", None)
    ELSE IF r_A == r_B AND r_A == n THEN
        IF A.shape[0] == n THEN
            x <- np.linalg.solve(A, b)  // 满秩方阵精确求解
        ELSE
            x <- np.linalg.lstsq(A, b, rcond=None)[0]  // 超定满秩精确解
        返回 ("唯一解", x.flatten())
    ELSE
        x_part <- np.linalg.lstsq(A, b, rcond=None)[0] // 最小范数特解
        返回 ("无穷多解（自由变量数=" + str(n - r_A) + "）", x_part.flatten())
```

### 2. 核心可运行 Python 代码（含字符交互界面）
```python
import numpy as np

def solve_linear_system(A, b):
    """判定任意线性方程组 Ax = b 的解类别并求解"""
    A = np.array(A, dtype=np.float64)
    b = np.array(b, dtype=np.float64).reshape(-1, 1)
    m, n = A.shape

    aug_matrix = np.hstack((A, b))
    rank_A = np.linalg.matrix_rank(A)
    rank_aug = np.linalg.matrix_rank(aug_matrix)

    if rank_A < rank_aug:
        return "无解", None, {"rank_A": rank_A, "rank_aug": rank_aug}
    elif rank_A == rank_aug == n:
        if m == n:
            x = np.linalg.solve(A, b)
        else:
            x = np.linalg.lstsq(A, b, rcond=None)[0]
        return "唯一解", np.round(x.flatten(), 6), {"rank_A": rank_A, "rank_aug": rank_aug}
    else:
        x_particular = np.linalg.lstsq(A, b, rcond=None)[0]
        free_vars = n - rank_A
        return (
            f"无穷多解（自由变量个数 = {free_vars}）",
            np.round(x_particular.flatten(), 6),
            {"rank_A": rank_A, "rank_aug": rank_aug, "free_vars": free_vars},
        )

def cli_solver():
    """字符交互界面：接收任意 m×n 线性方程组并输出结果"""
    m = int(input("请输入方程个数 m："))
    n = int(input("请输入未知数个数 n："))

    print(f"请逐行输入 {m} 行系数矩阵 A（每行 {n} 个数，空格分隔）：")
    A = [list(map(float, input(f"第 {i + 1} 行系数：").split())) for i in range(m)]

    b_str = input(f"请输入 {m} 个常数项 b（空格分隔）：")
    b = list(map(float, b_str.split()))

    status, solution, info = solve_linear_system(A, b)
    print(f"\n秩分析：r(A) = {info['rank_A']}，r([A|b]) = {info['rank_aug']}，未知数 n = {n}")
    print(f"判定结果：{status}")
    if solution is not None:
        label = "唯一解向量" if status == "唯一解" else "一组特解（最小范数解）"
        print(f"{label} x = {solution}")
```

---

# ✏️ 作业考点自测

:::qa [简答题 · 数据结构设计]
**1. 在作业 03 任务一中，为什么不能直接把 `2015-2021全国各地区GDP汇总.xls` 的全部列（含“地区名称”和 7 年 GDP 数值）装入同一个 NumPy 二维数组？应如何设计内存数据结构？**
---
**参考答案：**
1. **原因（`ndarray` 同质性约束）**：NumPy 的 `ndarray` 要求数组中所有元素必须具有**相同的数据类型（`dtype` 一致）**。若将字符串类型的“地区名称”与浮点型的“GDP 数值”放入同一数组，NumPy 会触发类型向上提升，将所有数值强制转换为字符串（如 `<U...`），导致后续无法执行加减乘除、增长率计算、求和与均值等数值运算。
2. **正确数据结构设计（标签与数值分离）**：
   - `regions`：一维字符串数组，`shape=(31,)`，存储 31 个地区名；
   - `years`：一维整型数组，`shape=(7,)`，存储 `[2015..2021]`；
   - `gdp_matrix`：二维浮点数组，`shape=(31, 7)`，`dtype=float64`，存储纯数值 GDP 面板数据。

**采分点：**指出 `ndarray` 同质性及混合存储导致数值变字符串（2.5 分）；准确给出 `regions`、`years`、`gdp_matrix` 三个分离数组及对应维度/类型（2.5 分）。
:::

:::qa [简答题 · 联动排序与聚合]
**2. 任务一要求“选择年份，按‘名次 - 地区 - GDP’降序输出排名，并在末尾输出全国汇总、最低/最高地区及均值”。为什么这里必须使用 `np.argsort()` 而不是 `np.sort()`？请写出核心代码片段。**
---
**参考答案：**
1. **选择 `argsort()` 的原因**：`np.sort()` 只返回排好序的数值本身，会破坏数值与 `regions` 一维地区名称数组之间的下标对应关系；而 **`np.argsort(-year_gdp)`** 返回元素按降序排列后的**原下标索引数组**，配合**花式索引**可同步重排 `regions[idx]` 与 `year_gdp[idx]`，实现跨数组联动排名。
2. **核心代码片段**：
```python
  col_idx = np.where(years == target_year)[0][0]
  year_gdp = gdp_matrix[:, col_idx]
  desc_idx = np.argsort(-year_gdp)
  for rank, idx in enumerate(desc_idx, start=1):
      print(f"第{rank}名 - {regions[idx]} - {year_gdp[idx]:.2f}")

  min_i, max_i = np.argmin(year_gdp), np.argmax(year_gdp)
  print("全国汇总:", np.sum(year_gdp), "均值:", np.mean(year_gdp))
  print("最低:", regions[min_i], year_gdp[min_i], "最高:", regions[max_i], year_gdp[max_i])
```

**采分点：**对比 `sort()` 与 `argsort()` 并说明联动排序价值（2 分）；`np.argsort(-year_gdp)` 降序花式索引（2 分）；4 项统计指标 `sum`/`mean`/`argmin`/`argmax` 完整准确（2 分）。
:::

:::qa [编程题 · 矢量化增长率]
**3. 已知 `gdp_matrix` 为形状 `(31, 7)` 的 2015–2021 年 GDP 浮点矩阵，请写出**无循环**的 NumPy 矢量化代码计算 2016–2021 年各年度各地区 GDP 增长率（保留 3 位小数），并说明结果数组的 `shape` 及常见易错点。**
---
**参考答案：**
1. **核心矢量化代码**：
```python
  growth_rate = np.round((gdp_matrix[:, 1:] - gdp_matrix[:, :-1]) / gdp_matrix[:, :-1], 3)
```
2. **结果形状**：`shape = (31, 6)`（31 个地区，2016–2021 共 6 个增长率年度，列标签为 `years[1:]`）。
3. **常见易错点**：
   - 切勿将分母误写为当年值 `gdp_matrix[:, 1:]`，分母必须是基期/上一年 `gdp_matrix[:, :-1]`；
   - 两个切片 `[:, 1:]` 与 `[:, :-1]` 形状必须同为 `(31, 6)` 才能逐元素对齐运算。

**采分点：**无循环矢量化公式完全正确（3 分）；`np.round(..., 3)` 保留 3 位小数（1 分）；说明 `(31, 6)` 形状与分母避坑点（1 分）。
:::

:::qa [简答题 · 转置与内存机制]
**4. 任务一要求将 GDP 数组转置为“行=年份、列=地区”，再根据转置后的数组抽取某年绘制直方图。请写出转置与抽取指定年份数据的代码，并指出转置操作返回的是视图（View）还是副本（Copy）？**
---
**参考答案：**
1. **转置与抽行代码**：
```python
  gdp_T = gdp_matrix.transpose()           # 或 gdp_matrix.T，shape=(7, 31)
  row_idx = np.where(years == 2021)[0][0]
  gdp_2021 = gdp_T[row_idx, :]             # 提取 2021 年全部 31 个地区 GDP
```
2. **内存机制**：`transpose()` / `.T` 返回的是原数组的**视图（View）**，仅交换了维度与步幅元数据，**不复制底层数据内存**；因此若对 `gdp_T` 原地修改元素，会同步修改原 `gdp_matrix`（如需独立修改须显式 `.copy()`）。

**采分点：**`transpose()`/`.T` 与行切片提取代码正确（2 分）；准确指出返回视图（View）并解释共享内存影响（2 分）。
:::

:::qa [编程逻辑题 · 线性方程组求解]
**5. 参照作业 03 任务二：给定任意系数矩阵 $A$（$m \times n$）与常数项向量 $b$（$m \times 1$），请写出判定方程组 $Ax = b$ 解的类别并求解的核心 NumPy 逻辑，并说明为何不能直接对任意方程组调用 `np.linalg.solve(A, b)`。**
---
**参考答案：**
1. **不能直接调用 `solve()` 的原因**：`np.linalg.solve(A, b)` 要求系数矩阵 $A$ 必须是**非奇异方阵**（$m = n$ 且满秩）；面对无解、无穷多解或非方阵超定方程组时会抛出 `LinAlgError`。
2. **秩判定与分类求解核心逻辑**：
```python
  A = np.array(A, dtype=float)
  b = np.array(b, dtype=float).reshape(-1, 1)
  n = A.shape[1]
  B = np.hstack((A, b))                    # 增广矩阵 [A | b]
  r_A = np.linalg.matrix_rank(A)
  r_B = np.linalg.matrix_rank(B)

  if r_A < r_B:
      status, x = "无解", None
  elif r_A == r_B == n:
      x = np.linalg.solve(A, b) if A.shape[0] == n else np.linalg.lstsq(A, b, rcond=None)[0]
      status = "唯一解"
  else:
      x = np.linalg.lstsq(A, b, rcond=None)[0]
      status = f"无穷多解（自由变量数={n - r_A}）"
```

**采分点：**说明 `solve()` 仅限满秩方阵（1.5 分）；构造增广矩阵并调用 `matrix_rank`（1.5 分）；完整写出无解、唯一解、无穷多解三种秩判定分支及 `solve`/`lstsq` 调用（3 分）。
:::
