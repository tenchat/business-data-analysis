# 第6章 Pandas 数据分析编程与统计分析 — 期末考点精讲总结

> **资料来源**：《Python-Chapter 06 - Pandas数据分析编程》（李勇教授课件 Slides 1–101）、《练习04-股票交易数据分析处理-Pandas综合练习》、`第6章/` 全部 10 份统计分析源码（`6.1.1`–`6.5.4`）。
> **适配考情**：闭卷笔试（名词解释 20 分 + 简答题 20 分 + 商业案例设计大题 60 分，其中核心环节编程逻辑/伪代码占 30 分）。

---

## 一、本章考情定位与星级权重

- **全书定位**：**最高核心章之一（★★★★★）**。Pandas 是连接“数据获取（爬虫/API）”与“数据可视化/商业决策”的中枢环节。
- **在期末试卷中的分值分布**：
  - **名词解释（20分）**：高频考查 `Series`/`DataFrame`、数据透视表、缺失值、Pearson 相关系数、假设检验与 $p$ 值、方差分析（ANOVA）、偏度/峰度等。
  - **简答题（20分）**：高频考查 `Series` vs `DataFrame`、`loc` vs `iloc`、缺失值/异常值处理、`merge`/`concat`/`join` 区别、`groupby` 机制、相关分析与方差分析适用场景。
  - **商业案例设计大题（60分，含 30 分编程逻辑/伪代码）**：**绝对核心得分阵地**！“数据清洗与预处理 + 数据转换/分组透视 + 统计检验/回归建模”三大环节几乎完全依赖本章 Pandas + SciPy/Statsmodels/Scikit-learn 技术栈。

| 知识模块 | 考频星级 | 主要考查题型 |
| :--- | :---: | :--- |
| 数据结构（Series/DataFrame）与索引切片（loc/iloc） | ★★★★★ | 名词解释、简答、大题数据结构定义 |
| 数据读写（Excel/CSV）与基础查看 | ★★★★☆ | 简答、大题流程起点与落盘 |
| 数据清洗与预处理（缺失/重复/异常/替换/类型） | ★★★★★ | 名词解释、简答、大题清洗伪代码 |
| 数据表重塑、合并（merge/concat）、分组与透视表 | ★★★★★ | 名词解释、简答、大题分析伪代码 |
| 时间序列处理（to_datetime/resample/rolling） | ★★★★☆ | 名词解释、大题（股票/销售趋势） |
| 统计分析与回归（描述统计/相关性/t检验/ANOVA/线性回归） | ★★★★★ | 名词解释、简答、大题建模与管理建议 |

---

## 二、完整知识框架与核心考点精讲

```text
Pandas 数据分析与统计分析
├── 1. Pandas 基础
│   ├── 数据结构：Series（一维带标签）、DataFrame（二维表格）
│   ├── 数据读写：read_excel / read_csv / to_excel / to_csv
│   ├── 数据查看：head / tail / shape / dtypes / info / describe
│   ├── 数据选择：loc（标签） vs iloc（整数位置）、列选择、行列联合选择
│   └── 标签修改：rename / set_index / reset_index
├── 2. Pandas 数据清洗与预处理
│   ├── 查找与替换：isin() / replace()（一对一、多对一、多对多，注意 inplace）
│   ├── 插入与删除：列赋值 / insert() / append(concat) / drop(axis=0/1)
│   ├── 缺失值处理：isna()/isnull() → dropna() / fillna()
│   ├── 重复值处理：duplicated() → drop_duplicates() / unique()
│   ├── 异常值处理：describe / IQR箱线图 / 3σ原则 → 剔除/截断/替换
│   └── 类型与文本：astype() / to_numeric() / str.strip/replace/contains/split
├── 3. 数据转换、重塑与聚合运算
│   ├── 排序与排名：sort_values() / sort_index() / rank(method='average'/'first')
│   ├── 条件筛选：布尔索引 & | ~
│   ├── 数据表重塑：转置(.T)、树形层次索引(stack/unstack)、宽转长(melt)
│   ├── 多表拼接：merge(主键关联) / concat(轴向堆叠) / join(索引连接) / append
│   ├── 分组聚合：groupby() [Split-Apply-Combine] + sum/mean/max/min/agg
│   ├── 数据透视表：pivot_table(values, index, columns, aggfunc)
│   └── 自定义映射：apply() / map()
├── 4. 时间序列处理
│   ├── 日期转换与索引：pd.to_datetime() + set_index('date') + 时间切片
│   ├── 重采样：resample('M'/'W'/'Q') + first()/last()/mean()/sum()
│   └── 滑动窗口：rolling(window=n).mean()/std()
└── 5. 商务统计分析与回归建模（第6章源码核心）
    ├── 描述性统计：均值/中位数/众数、极差/方差/标准差、偏度/峰度、频数/频率
    ├── 相关性分析：df.corr()、scipy.stats.pearsonr（Pearson vs Spearman）
    ├── 假设检验：scipy.stats.ttest_ind（独立样本t检验、p值判定）
    ├── 方差分析（ANOVA）：单因素/双因素手算公式（SST/SSA/SSE/F）与 statsmodels.anova_lm
    └── 线性回归：sklearn.linear_model.LinearRegression（一元/多元、R²、系数与预测）
```

---

### 2.1 Pandas 概述与核心数据结构

1. **Pandas 定位**（课件 Slide 3）：
   - 基于 **NumPy** 模块开发，不仅能直观展现数据结构，还具备强大的数据处理与分析功能。
   - 使用 `Series` 和 `DataFrame` 可在计算机内存中构建**虚拟数据库**。
2. **Series 对象**（Slides 6–7）：
   - 类似于 NumPy 一维数组的对象，但**不仅包含数据元素，还包含一组与之对应的行标签（`index`）**。
   - 初始化方式：传入列表 + `index` 参数，或直接传入字典（字典的键作为行标签，值作为数据元素）。
3. **DataFrame 对象**（Slides 8–10）：
   - **二维表格型数据结构**，形式上类似于 Excel 工作表，是实际工作与考试中的核心对象。
   - 参数 `index` 设置行标签，`columns` 设置列标签；用字典初始化时，**字典的键（key）形成列标签，值（value）为列数据元素**。
4. **数据选择与索引切片（`loc` vs `iloc`）**（Slides 26–32）：
   - **按行选择**：
     - `df.loc[行标签]`：依据**行标签**选择单行或多行；切片为**闭区间**（包含终点，如 `df.loc['a':'c']` 包含 `'c'`）。
     - `df.iloc[行序号]`：依据**整数位置序号**（从 0 开始）选择；切片为**左闭右开**（不包含终点，如 `df.iloc[0:3]` 取第 0、1、2 行）。
   - **按列选择**：
     - 直接指定列标签：`df['列名']`（返回 Series）或 `df[['列1', '列2']]`（返回 DataFrame）。
     - 使用 `iloc`：`df.iloc[:, 列序号]`。
   - **同时选择行与列**：`df.loc[行标签, 列标签]` 或 `df.iloc[行序号, 列序号]`。
5. **修改行标签和列标签**（Slides 34–36）：
   - 重命名：`df.rename(columns={'旧列名': '新列名'}, index={'旧行名': '新行名'}, inplace=True)`（`6.1.2` 源码常用）。
   - 整体替换：`df.columns = [...]`、`df.index = [...]`。
   - 将某列设为行索引 / 重置索引：`df.set_index('date')` / `df.reset_index()`。

---

### 2.2 数据读取、查看与导出

1. **读取 Excel 数据**（Slides 12–17）：
   ```python
   pd.read_excel('销量统计.xlsx', sheet_name=0, header=0, index_col='月份', usecols=[0, 1, 2])
   ```
   - `sheet_name`：指定工作表名称或序号（默认 0）。
   - `header`：指定作为列标签的行号（默认 0）。
   - `index_col`：指定作为行标签的列（如 `index_col='月份'` 或 `index_col='序号'`）。
   - `usecols`：指定读取的列。
2. **读取 CSV 数据**（Slides 18–19）：
   - **CSV（Comma-Separated Values）特征**：纯文本格式，一般用逗号分隔值；**只能存储文本，不能存储格式、公式、宏等**，占用存储空间小，可用 Excel 或记事本打开。
   - 常用参数：`pd.read_csv('data.csv', sep=',', nrows=100, index_col='date', encoding='utf-8')`，其中 **`nrows`** 用于只读取前几行数据。
3. **数据导出**：
   - `df.to_excel('合并股价数据.xlsx', index=False)`（`index=False` 避免写入无意义的默认数字索引）。
   - `df.to_csv('result.csv', index=False, encoding='utf-8-sig')`。
4. **查看数据**（Slides 21–24）：
   - `df.head(n)` / `df.tail(n)`：查看前/后 $n$ 行（默认 5 行）。
   - `df.shape`：返回元组 `(行数, 列数)`。
   - `df.dtypes` / `df.info()`：查看各列数据类型、非空值数量及内存占用。

---

### 2.3 数据清洗与预处理

1. **数据的查找与替换**（Slides 40–46）：
   - `isin(values)`：判断 DataFrame 或 Series 中元素是否包含在指定列表/集合中，返回布尔值。
   - `replace()`：支持**一对一替换**（`replace(旧值, 新值)`）、**多对一替换**（`replace([旧1, 旧2], 新值)`）、**多对多替换**（`replace({旧1: 新1, 旧2: 新2})`）。
   - **课件重点提醒（Slides 43–44）**：默认 `inplace=False`，直接调用 `df.replace(...)` 不会修改原表，必须设置 `inplace=True` 或重新赋值 `df = df.replace(...)`。
2. **插入与删除数据**（Slides 48–55）：
   - **插入列**：① 直接赋值在最右侧添加 `df['新列'] = 值`；② `df.insert(loc, column, value)` 在指定列位置插入。
   - **插入行**：课件介绍 `append()` 函数（Pandas 2.x 中已移除，改用 `pd.concat([df, new_row], ignore_index=True)`）。
   - **删除行列**：`df.drop(labels, axis=0/1, inplace=True)`（`axis=0` 删除行，`axis=1` 删除列；也可直接用 `index=...` 或 `columns=...`）。
3. **缺失值处理**（Slides 56–62）：
   - **查看/检测**：`df.isna()` / `df.isnull()`（返回布尔矩阵）、`df.isna().sum()`（统计各列缺失数）、`df.info()`。
   - **删除缺失值**：`df.dropna(axis=0, how='any', subset=['关键列'])`（`how='any'` 含任一空值即删，`how='all'` 全为空才删）。
   - **填充缺失值**：`df.fillna(value)`，可用固定值（如 0）、统计量（均值 `mean()`、中位数 `median()`、众数 `mode()[0]`）或时间序列前后向填充（`ffill()` / `bfill()`）。
4. **重复值处理**（Slides 63–67）：
   - **检测**：`df.duplicated(subset=['列'])`。
   - **删除**：`df.drop_duplicates(subset=None, keep='first', inplace=True)`（可删整行重复或指定列重复）。
   - **提取唯一值**：`df['列'].unique()`，返回的唯一值**按其在数据表中出现的顺序排列**。
5. **异常值识别与处理**（商业案例清洗必考）：
   - **识别方法**：
     - 描述统计法（`df.describe()` 检查极值、负销量/负价格等违反业务逻辑的值）；
     - **箱线图 IQR 法**：超出 $[Q_1 - 1.5\text{IQR},\ Q_3 + 1.5\text{IQR}]$（其中 $\text{IQR} = Q_3 - Q_1$）视为异常值；
     - **$3\sigma$ 原则**（正态分布假设下）：超出 $[\mu - 3\sigma,\ \mu + 3\sigma]$ 视为异常值。
   - **处理策略**：直接剔除（确认录入错误）、截断/缩尾（Winsorize 替换至上下界）、替换为中位数/均值、或单独分组分析（如高价值大客户订单不可盲目删除）。
6. **数据类型转换与字符串处理**：
   - 类型转换：`df['列'].astype(float)`、`pd.to_numeric(df['列'], errors='coerce')`（无法转换的脏字符强制转为 `NaN`）。
   - 字符串处理（`.str` 访问器）：`str.strip()`（去首尾空格）、`str.replace()`、`str.contains()`、`str.split()`。

---

### 2.4 数据转换、重塑与聚合运算

1. **排序与排名**（Slides 68–70）：
   - `df.sort_values(by='列名', ascending=False)`：按数值大小升序/降序排列；`df.sort_index()` 按索引排序。
   - `df['列'].rank(method='average', ascending=True)`：获取数据排名。
     - `method='average'`（默认）：遇到重复值时，返回重复值的**平均排名**；
     - `method='first'`：遇到重复值时，**越先出现的数据排名越靠前**。
2. **条件筛选**（Slides 71–72）：
   - 单条件：`df[df['产量'] > 100]`；
   - 多条件：`df[(df['城市'] == '重庆') & (df['销量'] >= 50)]`（与 `&`、或 `|`、非 `~`，每个条件必须加圆括号）。
3. **数据表重塑**（Slides 74–76 & `6.3.4`）：
   - **行列转置**：`df.T`（行列互换，如 `6.3.2` 中将按城市分析转置为按月份分析）。
   - **转换为树形结构（层次化索引）**：`df.stack()`（在维持行标签不变的情况下，把列标签也变成行标签，形成 `MultiIndex`）；逆操作为 `df.unstack()`。
   - **宽表转长表**：`df.melt(var_name='城市', value_name='销量')`（`6.3.4` 用于将二维矩阵整理为方差分析所需的长表格式）。
4. **数据表拼接与合并**（Slides 77–79 & `6.1.2`）：
   - **`pd.merge(left, right, on='key', how='inner')`**：类似 SQL `JOIN`，依据公共列（主键）横向合并；`how` 支持 `'inner'`（内连接，默认）、`'left'`（左连接）、`'right'`（右连接）、`'outer'`（外连接）。
   - **`pd.concat([df1, df2], axis=0/1)`**：沿指定轴直接堆叠（`axis=0` 纵向拼行，`axis=1` 横向拼列）。
   - **`df1.join(df2, how='left')`**：默认按**行索引**横向连接。
   - **`append()`**：课件中用于行追加合并，新版统一用 `pd.concat`。
5. **分组汇总（`groupby`）**（Slides 90–91）：
   - 核心机制：**Split-Apply-Combine（拆分—应用—合并）**。
   - 示例：`df.groupby('城市')['销量'].agg(['sum', 'mean', 'count'])`。
6. **数据透视表（`pivot_table`）**（Slides 92–95）：
   - 对数据表快速进行多维分组与交叉汇总：
     ```python
     pd.pivot_table(df, values=['销量', '销售额'], index='城市', columns='月份',
                    aggfunc='sum', fill_value=0, margins=True)
     ```
7. **自定义函数映射（`apply` / `map`）**：
   - `Series.map(dict_or_func)`：仅作用于 Series，实现元素级映射或字典值替换。
   - `DataFrame.apply(func, axis=0/1)`：沿列（`axis=0`）或沿行（`axis=1`）应用自定义函数，常用于派生复杂业务指标。

---

### 2.5 时间序列处理（Slides 97–99 股票案例核心）

1. **日期类型转换与索引设置**：
   - `df['date'] = pd.to_datetime(df['date'])`：将字符串日期转为标准 `datetime64` 类型。
   - `df.set_index('date', inplace=True)`：将日期设为行标签（DatetimeIndex），即可直接按年份/月份切片：`df.loc['2010':'2019']`。
2. **重采样（`resample`）**：
   - 改变时间序列的频率（如日频 → 月频 `'M'` / `'ME'`、周频 `'W'`、季频 `'Q'`）。
   - 典型应用（课件 Slide 98 步骤五）：每月第一天开盘买入、最后一天收盘卖出：
     ```python
     monthly_open = df['open'].resample('M').first()   # 每月首个交易日开盘价
     monthly_close = df['close'].resample('M').last()  # 每月最后交易日收盘价
     profit = ((monthly_close - monthly_open) * 1000).sum()
     ```
3. **滑动窗口（`rolling`）**：
   - 计算移动统计量（平滑短期波动、捕捉趋势）：
     ```python
     df['MA5'] = df['close'].rolling(window=5).mean()   # 5日移动平均线
     df['MA20'] = df['close'].rolling(window=20).mean() # 20日移动平均线
     df['VOL20'] = df['close'].rolling(window=20).std() # 20日滚动波动率
     ```

---

### 2.6 配套 `第6章/` 统计分析与回归建模精讲

#### （1）描述性统计分析（`6.4 描述性统计分析.py` & Slides 82–86）
- **Pandas 快速汇总**：`df.describe()`（返回个数 `count`、均值 `mean`、标准差 `std`、最小值 `min`、四分位数 `25%/50%/75%`、最大值 `max`）。
- **四大维度指标**：
  1. **集中趋势**：均值 `np.mean()`、中位数 `np.median()`、众数 `scipy.stats.mode()[0][0]`。
  2. **离散程度**：极差 `np.ptp()`（最大值减最小值）、方差 `np.var()`、标准差 `np.std()`。
  3. **分布形态**：
     - **偏度（Skewness）**：`s.skew()`。标准正态分布偏度 $\approx 0$；偏度 $>0$ 为**右偏（正偏）**，右侧长尾；偏度 $<0$ 为**左偏（负偏）**。
     - **峰度（Kurtosis）**：`s.kurt()`（Pandas 采用超额峰度，标准正态分布 $\approx 0$；$>0$ 为尖峰陡峭，长尾/极端值多；$<0$ 为平峰扁平）。
  4. **频数与频率分布**：`frequency = s.value_counts()`，`percentage = frequency / len(s)`；可视化用核密度图 `sns.kdeplot()` 与频数/频率直方图 `plt.hist(..., density=False/True)`。

#### （2）相关性分析（`6.1.3 股价数据相关性分析.py` & Slides 87–89）
- **衡量指标**：
  - **Pearson 相关系数 $r$**：衡量两连续变量间**线性相关**的强度与方向，$r \in [-1, 1]$。$|r|$ 越接近 1 线性相关越强，$>0$ 正相关，$<0$ 负相关，$0$ 表示无线性相关。
  - **Spearman 等级相关系数**：基于秩次（排名）的非参数相关系数，适用于**非正态分布、有序分类或非线性单调关系**。
- **代码实现**：
  - Pandas 相关系数矩阵：`df.corr(method='pearson')`（可切换 `'spearman'`）。
  - SciPy 带显著性检验：`r, p = scipy.stats.pearsonr(x, y)`。
- **显著性判定**：若 $p < 0.05$（或 $0.01$），拒绝“无相关”原假设，认为两变量存在统计显著的相关性。

#### （3）假设检验与独立样本 $t$ 检验（`6.2 假设检验.py`）
- **适用场景**：检验**两组独立样本**的总体均值是否存在显著差异（如品种 A 与品种 B 的产量差异）。
- **代码实现**：
  ```python
  from scipy.stats import ttest_ind
  stat, p_val = ttest_ind(x, y)
  ```
- **决策逻辑**：
  - $H_0: \mu_1 = \mu_2$（两组均值无显著差异）；$H_1: \mu_1 \neq \mu_2$（存在显著差异）。
  - 若 $p < \alpha$（常取 $\alpha = 0.05$），**拒绝 $H_0$**，结论为两组均值差异具有统计显著性；若 $p \ge \alpha$，**不拒绝 $H_0$**，无充分证据认为存在差异。

#### （4）方差分析 ANOVA（`6.3.2` / `6.3.3` / `6.3.4`）
用于检验**一个或多个分类自变量（因素）**对**连续因变量均值**的影响是否显著（解决 3 组及以上均值比较问题，避免多次 $t$ 检验导致第一类错误膨胀）。

1. **单因素方差分析（One-Way ANOVA，`6.3.2` 源码公式）**：
   - 设因素有 $m$ 个水平（列数），每水平做 $n$ 次试验（行数），总样本数 $N = nm$，各水平均值 $\bar{x}_j$，总均值 $\bar{x}$：
     - 总误差平方和：$SST = \sum_{i=1}^{n}\sum_{j=1}^{m}(x_{ij} - \bar{x})^2$
     - 组间误差平方和（因素引起）：$SSA = \sum_{j=1}^{m} n(\bar{x}_j - \bar{x})^2$
     - 组内误差平方和（随机误差）：$SSE = \sum_{i=1}^{n}\sum_{j=1}^{m}(x_{ij} - \bar{x}_j)^2$
     - 恒等式：$SST = SSA + SSE$
     - 均方与 $F$ 统计量：
       $$MSA = \frac{SSA}{m - 1}, \quad MSE = \frac{SSE}{nm - m}, \quad F = \frac{MSA}{MSE}$$
   - 判定：$F$ 值越大（对应 $p < 0.05$），说明组间差异远大于组内随机误差，该因素对结果有显著影响。

2. **无交互作用双因素方差分析（Two-Way ANOVA，`6.3.3` 源码公式）**：
   - 行因素（如月份）有 $n$ 个水平，列因素（如城市）有 $m$ 个水平：
     - $SST = \sum_{i,j}(x_{ij} - \bar{x})^2$
     - 行因素平方和：$SSR = \sum_{i=1}^{n} m(\bar{x}_{i\cdot} - \bar{x})^2$
     - 列因素平方和：$SSC = \sum_{j=1}^{m} n(\bar{x}_{\cdot j} - \bar{x})^2$
     - 随机误差平方和：$SSE = SST - SSR - SSC$
     - 均方与 $F$ 统计量：
       $$MSR = \frac{SSR}{n-1}, \quad MSC = \frac{SSC}{m-1}, \quad MSE = \frac{SSE}{(n-1)(m-1)}$$
       $$F_R = \frac{MSR}{MSE}, \quad F_C = \frac{MSC}{MSE}$$

3. **第三方模块快速实现（`6.3.4`）**：
   - 核心库：`statsmodels.formula.api.ols` + `statsmodels.stats.anova.anova_lm`。
   - 关键步骤：先用 `melt()`（单因素）或 `stack().reset_index()`（双因素）将二维宽表转为长表，再拟合 `ols('销量~C(城市)', df).fit()` 或 `ols('销量~C(月份) + C(城市)', df).fit()`，最后 `anova_lm(model)` 输出含 `F` 与 `PR(>F)`（即 $p$ 值）的方差分析表。

#### （5）线性回归分析（`6.5.3` & `6.5.4`）
- **模型形式**：
  - 一元线性回归：$Y = aX + b$（如单渠道广告费预测销量）；
  - 多元线性回归：$Y = a_1X_1 + a_2X_2 + \dots + a_kX_k + b$（如电视、电梯、手机 App 广告费共同预测销量）。
- **标准代码流程（Scikit-learn）**：
  1. 预检：`data.corr()` + 散点图/`sns.pairplot(..., kind='reg')` 确认线性趋势；
  2. 特征与目标划分：`X = data[['特征1', ...]]`（必须二维），`Y = data['目标']`；
  3. 建模训练：`Model = LinearRegression(); Model.fit(X, Y)`；
  4. **模型评估**：`score = Model.score(X, Y)` 计算决定系数 $R^2 \in (-\infty, 1]$，越接近 1 拟合优度越高；
  5. 参数解读与预测：`Model.coef_`（各特征边际贡献系数）、`Model.intercept_`（截距项）、`Model.predict([[50, 20, 60]])`。

---

## 三、高频名词解释库（15 个核心术语）

1. **Series（一维带标签数组）**：Pandas 的一维数据结构对象，类似于 NumPy 的一维数组，但除数据元素外，还包含一组与之对应的行标签（`index`），可通过列表或字典初始化。
2. **DataFrame（二维表格数据结构）**：Pandas 最核心的二维带标签数据结构，由行标签（`index`）、列标签（`columns`）和二维数据矩阵构成，形式类似于 Excel 表格或关系数据库中的表，各列可存储不同数据类型。
3. **CSV 文件（逗号分隔值文件）**：一种以纯文本形式存储表格数据的文件格式，通常以逗号分隔各字段；不能存储单元格格式、公式、宏等，占用空间小，跨平台兼容性强，常用 `pd.read_csv()` 读取。
4. **缺失值（Missing Value）**：数据采集、传输或录入过程中产生的空缺数据（在 Pandas 中常表示为 `NaN`、`None` 或 `NaT`），需通过识别（`isna`）后采取删除（`dropna`）或填充（`fillna`）等清洗策略。
5. **异常值（Outlier / 离群点）**：显著偏离数据主体分布规律或违背业务常识的极端观测值，常用箱线图 IQR 规则或 $3\sigma$ 原则识别，需结合业务场景决定剔除、截断或单独分析。
6. **数据透视表（Pivot Table）**：一种交互式多维汇总表，能够按指定的行维度、列维度对原始明细数据进行快速分组与聚合运算（求和、均值、计数等），在 Pandas 中由 `pivot_table()` 实现。
7. **分组聚合（GroupBy / Split-Apply-Combine）**：将数据按一个或多个分类键拆分为若干子集（Split），对各子集独立应用统计或转换函数（Apply），再将结果合并为新数据结构（Combine）的数据处理范式。
8. **时间序列重采样（Resampling）**：将时间序列数据从一种时间频率转换到另一种时间频率的过程（如将日交易数据降频聚合为月度数据，或低频插值为高频），在 Pandas 中通过 `resample()` 实现。
9. **滑动窗口（Rolling Window）**：沿时间序列或有序数据以固定长度窗口逐步向前滑动并计算窗口内统计量（如移动平均 MA、滚动标准差）的技术，用于平滑短期噪声与提取趋势，由 `rolling()` 实现。
10. **偏度与峰度（Skewness & Kurtosis）**：描述数据分布形态的统计量。偏度衡量分布的不对称方向和程度（标准正态为 0，$>0$ 右偏，$<0$ 左偏）；峰度衡量分布的陡峭程度与尾部厚度（超额峰度 $>0$ 为尖峰厚尾，$<0$ 为平峰）。
11. **Pearson 相关系数（皮尔逊相关系数）**：衡量两个连续数值变量之间线性相关程度与方向的统计量，取值范围 $[-1, 1]$，绝对值越接近 1 线性相关性越强，常配合 $p$ 值检验其统计显著性。
12. **假设检验与 $p$ 值**：基于样本数据对总体参数或分布假设进行统计推断的方法。先设定原假设 $H_0$ 与显著性水平 $\alpha$（常取 0.05）；$p$ 值是在 $H_0$ 成立条件下观测到当前样本及更极端结果的概率，若 $p < \alpha$ 则拒绝 $H_0$。
13. **独立样本 $t$ 检验**：用于检验两个相互独立的正态总体均值是否存在统计显著差异的参数检验方法，在 Python 中通过 `scipy.stats.ttest_ind(x, y)` 实现。
14. **方差分析（ANOVA）**：通过将总变异平方和（$SST$）分解为组间因素变异（$SSA$）与组内随机误差变异（$SSE$），构造 $F$ 统计量（$MSA/MSE$），检验一个或多个分类因素对连续因变量均值是否具有显著影响的统计方法。
15. **决定系数 $R^2$（拟合优度）**：回归分析中衡量模型对因变量总变异解释比例的指标，取值越接近 1，说明回归模型对样本数据的拟合效果越好，在 Scikit-learn 中通过 `Model.score(X, Y)` 计算。

---

## 四、高频简答题库（8 题，附采分点）

### 题 1：简述 Pandas 中 `Series` 与 `DataFrame` 的联系与区别。
- **采分点**：
  1. **维度与形态**：`Series` 是**一维**带标签数组（仅有行索引 `index`）；`DataFrame` 是**二维**表格型数据结构（同时具有行索引 `index` 和列标签 `columns`）。
  2. **内在联系**：`DataFrame` 可视为由多个**共享同一行索引 `index` 的 `Series`** 按列拼接而成的字典式容器；从 `DataFrame` 中提取单列或单行通常返回 `Series`。
  3. **数据类型与适用场景**：单个 `Series` 内部元素通常为同构类型；`DataFrame` 允许不同列拥有不同数据类型（数值、文本、日期并存），更贴合真实商业数据表，实际分析主要围绕 `DataFrame` 展开。

### 题 2：简述 `loc` 与 `iloc` 在选择数据时的核心区别。
- **采分点**：
  1. **索引依据不同**：`loc` 基于**行/列标签名称**（Label-based）定位；`iloc` 基于**行/列整数位置序号**（Integer-position-based，从 0 开始）定位。
  2. **切片边界规则不同**：`loc` 切片为**闭区间**（包含起点和终点，如 `df.loc['a':'c']` 包含 `'c'`）；`iloc` 切片遵循 Python 惯例为**左闭右开**（不包含终点，如 `df.iloc[0:3]` 不含索引 3）。
  3. **布尔索引支持**：`loc` 可直接接受带标签对齐的布尔 Series 筛选；`iloc` 仅接受纯位置布尔数组（如 `.values`）。

### 题 3：在商业数据分析中，如何识别和处理缺失值与异常值？
- **采分点**：
  1. **缺失值识别与处理**：
     - 识别：`isna()` / `isnull()` 配合 `.sum()` 或 `info()` 统计缺失比例。
     - 处理：① 缺失比例极低或关键主键缺失 → **删除**（`dropna()`）；② 数值型字段 → 用**均值/中位数**填充（偏态分布优先中位数）；③ 分类字段 → 用**众数**或 `'未知'` 填充；④ 时间序列 → 用**前向/后向填充**（`ffill`/`bfill`）或插值法。
  2. **异常值识别与处理**：
     - 识别：描述统计 `describe()` 极值检查、业务规则校验（如负销量）、**箱线图 IQR 法**（$[Q_1-1.5\text{IQR}, Q_3+1.5\text{IQR}]$）、**$3\sigma$ 原则**。
     - 处理：① 确认属录入/采集错误 → 剔除或视为缺失值重填；② 属极端但合法数值 → 缩尾/截断（拉回上下界）或做对数变换；③ 属重要商业信号（如 VIP 大额订单、刷单欺诈）→ **不可盲目删除**，应单独标记分组分析。

### 题 4：比较 `merge`、`concat`、`join`（及 `append`）在数据表拼接中的区别与适用场景。
- **采分点**：
  1. **`pd.merge()`**：按一个或多个**公共列（主键）**进行横向关联合并，类似 SQL 的 `JOIN`，支持 `inner/left/right/outer` 四种连接方式，适合**多源异构业务表关联**（如股票表与沪深 300 按 `date` 合并）。
  2. **`pd.concat()`**：沿指定轴（`axis=0` 纵向拼行，`axis=1` 横向拼列）直接堆叠多个 DataFrame，适合**同结构分期数据合并**（如 1–12 月销售表纵向合并）。
  3. **`df.join()`**：默认基于**行索引（`index`）**进行横向左连接，代码更简洁，适合索引已对齐的表合并。
  4. **`append()`**：课件中用于行方向追加数据，功能为 `concat(axis=0)` 的子集，新版 Pandas 已由 `concat` 统一替代。

### 题 5：简述 `groupby` 分组聚合的 Split-Apply-Combine 机制，并比较其与 `pivot_table` 的异同。
- **采分点**：
  1. **Split-Apply-Combine 三阶段**：① **Split（拆分）**：按指定分类列的值将 DataFrame 拆分为若干子组；② **Apply（应用）**：对每个子组独立执行聚合（`sum`/`mean`/`count`）、转换或过滤操作；③ **Combine（合并）**：将各组计算结果重新整合为新的 Series 或 DataFrame。
  2. **与 `pivot_table` 的相同点**：本质均实现分组聚合统计。
  3. **不同点**：`groupby` 输出一维或层次化索引的长格式结果，灵活性高（支持自定义 `agg`/`apply`）；`pivot_table` 直接生成行、列二维交叉矩阵，直观类似 Excel 数据透视表，且内置 `fill_value` 和 `margins`（行列总计）参数，更适合多维交叉报表展示。

### 题 6：比较相关性分析（Pearson vs Spearman）、独立样本 $t$ 检验与方差分析（ANOVA）的适用场景。
- **采分点**：
  1. **相关性分析**：研究**两个连续变量间的关联方向与紧密程度**（不区分严格因果）。**Pearson** 要求线性关系与正态分布；**Spearman** 基于秩次，适用于非正态、有序或非线性单调关系。
  2. **独立样本 $t$ 检验**：研究**一个二分类自变量（2 组）**对**一个连续因变量**均值的影响（如比较品种 A 与品种 B 的产量差异）。
  3. **方差分析（ANOVA）**：研究**一个或多个分类自变量（通常 $\ge 3$ 组水平）**对**一个连续因变量**均值的影响（如比较多个城市、多个月份对销量的影响）；可避免两两多次 $t$ 检验导致的整体假阳性率（第一类错误）膨胀。

### 题 7：简述方差分析（ANOVA）的核心方差分解思想及 $F$ 统计量的含义。
- **采分点**：
  1. **总变异分解**：将所有观测值围绕总均值的总误差平方和 $SST$，分解为由因素不同水平引起的**组间误差平方和 $SSA$**（双因素中分为行因素 $SSR$ 与列因素 $SSC$）和由随机抽样引起的**组内误差平方和 $SSE$**，满足 $SST = SSA + SSE$（双因素 $SST = SSR + SSC + SSE$）。
  2. **均方计算**：将各平方和除以对应自由度得到均方（单因素：$MSA = SSA/(m-1)$，$MSE = SSE/(nm-m)$），消除样本量与水平数的影响。
  3. **$F$ 统计量含义**：$F = MSA / MSE$，衡量“组间系统性差异”与“组内随机波动”的比值。若 $F$ 值显著大于 1（对应 $p < 0.05$），说明不同水平间存在显著均值差异，而非随机误差所致。

### 题 8：简述线性回归分析在商务数据分析中的完整流程与结果评估要点。
- **采分点**：
  1. **问题界定与变量选择**：明确业务预测目标 $Y$（因变量，如销量）与驱动因素 $X$（自变量，如各渠道广告费）。
  2. **前置探索校验**：计算相关系数矩阵 `corr()` 并绘制散点图/`pairplot`，确认 $X$ 与 $Y$ 存在近似线性关系。
  3. **模型拟合**：利用最小二乘法（`LinearRegression().fit(X, Y)`）求解回归系数 `coef_` 与截距 `intercept_`。
  4. **模型评估**：检验决定系数 $R^2$（`Model.score(X, Y)`）判断拟合优度，结合统计显著性检验确认自变量有效。
  5. **业务解读与决策**：依据回归系数大小与正负识别高 ROI 渠道（如手机 App vs 电梯广告边际贡献），并用 `predict()` 进行预算投入与销量预测。

---

## 五、数据清洗与分析编程逻辑 / 伪代码模板（适配期末 30 分大题）

> **答题策略**：闭卷手写代码不必纠结极个别冷门参数，重点做到**流程完整、数据结构清晰（写明 DataFrame/Series 及字段名）、核心函数名准确、注释点明业务含义与统计判定结论**。

### 模板一：股票交易数据获取、合并、清洗与时间序列分析（整合课件 Slide 97–99 + 练习 04 + `6.1.1`/`6.1.2`）

```python
import pandas as pd
import tushare as ts

# 1. 数据获取与原始落盘（DataFrame -> Excel/CSV）
df_stock = ts.get_hist_data('000061', start='2018-01-01', end='2019-01-01')
df_index = ts.get_hist_data('399300', start='2018-01-01', end='2019-01-01')
df_stock.to_excel('data/农产品.xlsx')
df_index.to_excel('data/沪深300.xlsx')

# 2. 数据读取、字段筛选与重命名
stock = pd.read_excel('data/农产品.xlsx')[['date', 'open', 'close', 'volume']]
stock.rename(columns={'close': 'price_农产品'}, inplace=True)
hs300 = pd.read_excel('data/沪深300.xlsx')[['date', 'close']].rename(
    columns={'close': 'price_沪深300'}
)

# 3. 多表按主键内连接合并 + 清洗（去重、缺失值处理、类型转换）
df = pd.merge(stock, hs300, on='date', how='inner')
df.drop_duplicates(subset=['date'], inplace=True)
df.dropna(subset=['price_农产品', 'price_沪深300'], inplace=True)
df['date'] = pd.to_datetime(df['date'])
df.set_index('date', inplace=True)
df.sort_index(inplace=True)  # 按交易日期升序排列

# 4. 时间范围切片 + 重采样计算月度定投收益 + 移动平均线
df_sub = df.loc['2018-01':'2018-12']
m_open = df_sub['open'].resample('M').first()       # 每月首个交易日开盘价
m_close = df_sub['price_农产品'].resample('M').last() # 每月最后交易日收盘价
total_profit = ((m_close - m_open) * 1000).sum()    # 每月买卖1000股总收益

df_sub['MA5'] = df_sub['price_农产品'].rolling(window=5).mean()
df_sub.to_excel('data/目标分析数据集.xlsx')
```

### 模板二：商务交易数据通用清洗 + 分组聚合 + 数据透视表（适配零售/电商/短视频大题）

```python
import pandas as pd

# 1. 读取数据与概览
df = pd.read_excel('原始业务数据.xlsx')
print(df.shape, df.info())

# 2. 数据清洗（去重 -> 类型转换 -> 缺失值 -> 异常值）
df.drop_duplicates(subset=['订单编号'], keep='first', inplace=True)
df['交易日期'] = pd.to_datetime(df['交易日期'])
df['销售额'] = pd.to_numeric(df['销售额'], errors='coerce')

# 缺失值处理：数值用中位数填充，分类用众数/默认值填充
df['销售额'].fillna(df['销售额'].median(), inplace=True)
df['城市'].fillna('未知', inplace=True)

# 异常值识别与过滤（业务规则 + IQR箱线图法）
Q1, Q3 = df['销售额'].quantile(0.25), df['销售额'].quantile(0.75)
IQR = Q3 - Q1
df_clean = df[(df['销售额'] > 0) & (df['销售额'] <= Q3 + 1.5 * IQR)].copy()

# 3. 特征衍生与多维分组聚合（Split-Apply-Combine）
df_clean['月份'] = df_clean['交易日期'].dt.month
city_summary = df_clean.groupby('城市').agg(
    总销售额=('销售额', 'sum'),
    客单价=('销售额', 'mean'),
    订单数=('订单编号', 'count')
).sort_values(by='总销售额', ascending=False)

# 4. 构建数据透视表（城市 × 月份交叉汇总）
pivot = pd.pivot_table(
    df_clean, values='销售额', index='城市', columns='月份',
    aggfunc='sum', fill_value=0, margins=True
)
```

### 模板三：统计检验与线性回归建模全流程（整合 `第6章/` 源码 + 练习 04 评估要求）

```python
import pandas as pd
from scipy.stats import pearsonr, ttest_ind
from statsmodels.formula.api import ols
from statsmodels.stats.anova import anova_lm
from sklearn.linear_model import LinearRegression

# (1) 描述统计（含偏度与峰度）
desc = df['销量'].describe()
skew_val, kurt_val = df['销量'].skew(), df['销量'].kurt()

# (2) 相关性分析（个股与大盘 / 广告费与销量）
r, p_corr = pearsonr(df['price_农产品'], df['price_沪深300'])
# 判定：if p_corr < 0.05 -> 存在统计显著线性相关

# (3) 独立样本 t 检验（比较两组均值差异）
group_a = df[df['品种'] == 'A']['产量']
group_b = df[df['品种'] == 'B']['产量']
t_stat, p_t = ttest_ind(group_a, group_b)
# 判定：if p_t < 0.05 -> 拒绝原假设，两组均值存在显著差异

# (4) 双因素方差分析 ANOVA（宽表先转长表，再 OLS + anova_lm）
df_long = data_matrix.stack().reset_index()
df_long.columns = ['月份', '城市', '销量']
model_anova = ols('销量 ~ C(月份) + C(城市)', data=df_long).fit()
anova_table = anova_lm(model_anova)  # 查看 F 值与 PR(>F)

# (5) 多元线性回归建模、拟合度评估与预测
X = ad_df[['电视广告费（万元）', '电梯广告费（万元）', '手机App广告费（万元）']]  # 二维DataFrame
Y = ad_df['销量（万盒）']                                                       # 一维Series
reg = LinearRegression()
reg.fit(X, Y)
r2_score = reg.score(X, Y)        # 模型拟合优度 R²
coefs = dict(zip(X.columns, reg.coef_))  # 各渠道边际贡献系数
intercept = reg.intercept_
pred_sales = reg.predict([[50, 20, 60]]) # 新预算方案销量预测
```

---

## 六、易错点与避坑清单（12 条高频失分点）

1. **修改操作忘记 `inplace=True` 或重新赋值**：`replace()`、`drop()`、`dropna()`、`fillna()`、`drop_duplicates()`、`rename()` 默认返回新对象而不改动原表（课件 Slide 43–44 专门设问）。
2. **`loc` 与 `iloc` 切片边界混淆**：`loc['a':'c']` **包含** `'c'`（闭区间），`iloc[0:3]` **不包含**第 3 行（左闭右开）。
3. **`axis=0` 与 `axis=1` 方向混淆**：
   - 在 `drop()` / `dropna()` / `concat()` 中：`axis=0` 操作**行**，`axis=1` 操作**列**；
   - 在 `sum()` / `mean()` 中：`axis=0` 是**跨行纵向聚合（得到每列的统计值）**，`axis=1` 是跨列横向聚合（得到每行的统计值）。
4. **布尔多条件筛选的语法陷阱**：必须使用 `&`（与）、`|`（或）、`~`（非）而非 Python 的 `and`/`or`/`not`，且**每个子条件必须加小括号**，否则因运算符优先级报错。
5. **`LinearRegression.fit(X, Y)` 特征维度报错**：即使是一元线性回归，自变量 `X` 也必须是**二维结构**，须写为 `data[['广告费（万元）']]`（双括号），不能写单括号 `Series`。
6. **`merge` 默认 `how='inner'` 导致样本静默丢失**：若两表交易日期或客户 ID 不完全重合，内连接会丢弃未匹配记录；需保留主表全部记录时应显式指定 `how='left'`。
7. **`rank()` 重复值排名方式混淆**：`method='average'` 取平均排名（如两个并列第 2 均记为 2.5），`method='first'` 按出现顺序先后排名（记为 2 和 3）。
8. **宽表直接做 `statsmodels` 方差分析失败**：`ols('销量~C(城市)', df)` 要求输入**长表（一列因素、一列观测值）**，二维交叉表必须先用 `melt()` 或 `stack().reset_index()` 重塑。
9. **偏态分布盲目用均值填充缺失值**：商业数据（如销售额、粉丝数、点击量）多呈明显右偏，均值易受极端大值拉高，应优先使用**中位数**填充。
10. **相关性与因果性混为一谈**：Pearson 相关系数 $|r|$ 很大且 $p < 0.05$ **仅代表线性关联显著，不能直接证明因果关系**，在案例管理建议中切忌武断下因果结论。
11. **$p$ 值判定方向写反**：**$p < \alpha$（如 0.05）才是“拒绝原假设、差异/相关显著”**；$p \ge 0.05$ 表示“不拒绝原假设，无显著差异”，切勿写反。
12. **单因素 ANOVA 自由度公式写错**：总样本 $N = nm$（$m$ 个水平、每水平 $n$ 次试验），组间自由度为 $m - 1$，组内自由度为 $nm - m$；双因素无交互作用随机误差自由度为 $(n-1)(m-1)$。
