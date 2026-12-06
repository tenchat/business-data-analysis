# 第1章（下）：Python 函数、文件操作、异常处理与数据库操作 — 期末精读与考点总结

> **适用课程**：《商务数据分析方法与实现》（重庆大学经济与工商管理学院 李勇教授）  
> **对应课件**：`01-3-Python函数`、`01-4-Python文件操作`、`01-5-Python异常处理及数据库操作`  
> **考试形式**：闭卷笔试 —— 名词解释（20分，约5题）+ 简答题（20分）+ 商业案例分析与系统设计大题（60分，其中核心环节编程逻辑/伪代码占30分）

---

## 一、本章考情定位与星级权重

本章是 Python 编程从“语法片段”迈向“完整商务数据分析系统”的关键桥梁，在期末闭卷考试中**地位极高**，尤其直接支撑 60 分商业案例分析与系统设计大题的**“模块化封装”“数据持久化存储（文件/数据库）”“程序健壮性（异常处理）”**三大核心得分环节。

| 模块 | 核心内容 | 考情定位与常见题型 | 重要星级 |
| :--- | :--- | :--- | :---: |
| **1. Python 函数** | `def` 定义、参数传递（位置/关键字/默认/`*args`/`**kwargs`/解包）、可变与不可变参数、作用域与 `global`、`lambda` 与 `map`/`filter`/`sort` | 名词解释（匿名函数、作用域）、简答题（参数传递机制）、案例大题（业务计算与流程模块化封装） | ★★★★☆ |
| **2. 文件操作与序列化** | 路径与 `os` 模块、文本与二进制文件、编解码、`open()` 模式表、`with` 上下文管理、逐行读写、`seek`、CSV / `pickle` / `JSON` | **超高频核心**：名词解释（CSV/JSON/编码解码）、简答题（`with` 优势、文本与二进制区别）、案例大题（原始数据读取与结果持久化存储） | ★★★★★ |
| **3. 异常处理机制** | `try-except-else-finally` 执行逻辑、`raise` 主动抛异常、`assert` 断言、自定义异常类 | 简答题（`else` 与 `finally` 执行机制）、案例大题（网络请求/文件读写/数据库事务中的容错与日志记录） | ★★★★☆ |
| **4. 数据库操作** | 关系型/非关系型数据库、SQL 核心操作（CRUD）、Python DB-API 标准流程（`connect`→`cursor`→`execute`→`commit`/`rollback`→`close`）、`sqlite3` 与 `pymysql` | **超高频核心**：名词解释（数据库/游标/事务提交与回滚）、简答题（Python 操作数据库标准步骤）、案例大题（数据存储环节必考架构与伪代码） | ★★★★★ |

---

## 二、完整知识框架与核心考点精讲

### 模块一：Python 函数（对应课件 `01-3`）

#### 1. 函数的核心价值（为什么用函数）
- **任务分解**：将复杂任务分解为多个相对独立的部分，对每部分抽象化得到通用解决方案并用函数包裹。
- **代码重用**：一次编写、多处使用，减少代码冗余，使代码维护更容易。

#### 2. 函数的定义、调用与返回值
- **语法格式**：
  ```python
  def name(arg1, arg2, ..., argN):
      statements
      return value
  ```
- **函数对象**：运行 `def` 语句后会创建一个名为 `name` 的变量，其类型为 `<class 'function'>`。
- **返回值机制**：
  - `return` 可出现在函数体任意位置，一旦执行到 `return`，函数立即结束并将值返回调用处。
  - 若函数体中没有 `return` 语句，Python 会在末尾**默认隐式执行 `return None`**。
  - **多返回值**：`return a, b, c`（逗号隔开），本质上返回一个**元组（tuple）**，调用处可用多个变量解包接收（如 `r1, r2, r3, r4 = calculator(i, j)`）。

#### 3. 函数的参数传递与参数类型（高频考点）
- **参数传递本质**：调用函数时，实参自动**赋值**给形参变量。
- **不可变类型 vs 可变类型参数**（常考简答/排错）：
  - **不可变类型**（整型 `int`、浮点型 `float`、字符串 `str`、元组 `tuple`）：函数内部对形参重新赋值，**不会影响**外部实参原值。
  - **可变类型**（列表 `list`、字典 `dict`、集合 `set`）：函数内部原地修改形参元素，**会同步改变**外部实参。
  - **防护方法**：传入实参副本，如 `func(my_list.copy())` 或切片 `func(my_list[:])`。
- **五大参数机制汇总表**：

| 参数类型 | 语法形式（定义/调用） | 所属阶段 | 核心说明与内部类型 |
| :--- | :--- | :--- | :--- |
| **位置参数** | `myMinus(10, 8)` | 调用时 | 默认方式，按从左到右位置顺序依次赋值，顺序改变结果改变 |
| **关键字参数** | `myMinus(num2=8, num1=10)` | 调用时 | 以 `name=value` 指定对应关系，起到**数据标签**作用，与定义无关 |
| **默认参数** | `def myMod(x, y=2):` | 定义时 | 未传参时使用默认值，使该形参变为可选（如 `print` 的 `sep=' ', end='\n'`） |
| **可变位置参数** | `def priceAvg(*prices):` | 定义时 | 单星号 `*` 将任意数量位置参数收集为一个**元组（tuple）** |
| **可变关键字参数** | `def empDetailInfo(**emp_info):` | 定义时 | 双星号 `**` 将任意数量 `name=value` 参数收集为一个**字典（dict）** |
| **解包参数** | `func(*list_data)` / `func(**dict_data)` | 调用时 | 实参前加 `*` 将列表/元组解包为位置参数；加 `**` 将字典解包为关键字参数 |

#### 4. 变量作用域与 `global` / `nonlocal`
- **作用域的意义**：规定变量可见可用的范围，避免名称冲突，保持函数独立性。
- **课件核心分类**：
  - **局部变量（Local）**：在函数体内首次赋值创建，仅在函数体内可见，函数执行结束后被销毁；外部访问报 `NameError`。
  - **全局变量（Global）**：在所有函数之外创建，作用范围为**单个文件**。
  - **同名隐藏规则**：函数内定义与全局变量同名的局部变量时，局部作用域内可见的是局部变量，全局变量被**暂时隐藏**，不会修改全局变量。
  - **`global` 语句**：放在函数体开始处（`global rate`），声明该变量引用全局作用域变量，从而允许在函数内修改全局变量。
  - **工程规范**：全局变量会破坏函数独立性，除非有充分理由，函数应尽量通过**形参和返回值**通信。
- **知识拓展（LEGB 查找规则与 `nonlocal`）**：
  - **LEGB 顺序**：Python 查找变量按 **L（Local 局部）→ E（Enclosing 嵌套外层函数）→ G（Global 全局）→ B（Built-in 内置）** 依次寻找。
  - **`nonlocal`**：用于嵌套函数内部，声明修改外层函数（非全局）的变量。

#### 5. 匿名函数 `lambda` 与高阶函数
- **定义**：`lambda <args>: <expression>`。与 `def` 语句不同，`lambda` 是一个**表达式**，函数体只能包含**单个表达式**（相当于普通函数 `return` 后的表达式），类型为 `<class 'function'>`。
- **三大高频应用场景（课件原例）**：
  1. **列表自定义排序 `sort()`**：`stock_list.sort(key=lambda x: x[1])`（按二维列表第 2 列涨跌幅升序排序）。
  2. **映射函数 `map(func, iterable)`**：对序列中每个元素做统一变换（如将字符串涨跌幅转为浮点型：`map(lambda x: [x[0], float(x[1])], stock_list)`）。返回 `<class 'map'>` 迭代器，需用 `list()` 转为列表。
  3. **过滤/选择函数 `filter(func, iterable)`**：按条件筛选元素（如筛选上涨股票：`filter(lambda x: x[1] > 0, stock_list)`）。返回 `<class 'filter'>` 迭代器，需用 `list()` 转为列表。
- **知识拓展（`reduce`、递归、模块与包）**：
  - **`functools.reduce(func, iterable)`**：对序列元素进行累积聚合计算（如连乘、连加）。
  - **递归（Recursion）**：函数直接或间接调用自身，必须包含**基准终止条件**和**向终止条件收敛的递归步骤**。
  - **模块（Module）与包（Package）**：单个 `.py` 文件即模块，含 `__init__.py` 的目录即包；通过 `import mod`、`from mod import func`、`import mod as alias` 复用代码。

---

### 模块二：Python 文件操作与数据持久化（对应课件 `01-4`）

#### 1. 文件、路径与 `os` / `os.path` 目录操作
- **基本概念**：文件是存储在磁盘上的数据序列；文件名由**文件主名**和**扩展名**（1~4字符，标识类型）以 `.` 分隔构成；文件夹（目录）用于组织文件。
- **绝对路径 vs 相对路径**：
  - **绝对路径**：从根目录开始的完整路径（如 `/Users/xiezhilong/Documents/report.docx` 或 `C:\data\sales.csv`）。
  - **相对路径**：从**当前工作目录**开始的路径（如 `Documents/report.docx`、`data/sales/2020_01.csv`）。
- **常用目录与路径方法**：
  - `os.getcwd()`：获取当前工作目录。
  - `os.listdir(path=None)`：返回指定目录下的所有文件和子目录名列表（默认当前目录）。
  - `os.path.exists(path)`：检验文件或文件夹是否存在，返回布尔值 `True`/`False`。
  - `os.path.join(dir, filename)`：跨平台拼接路径（避免 Windows `\` 与 Linux/Mac `/` 冲突）。

#### 2. 文本文件、二进制文件与字符编码
- **本质区别**：计算机磁盘上所有文件底层均以二进制存储；**主要区别在于文本文件有统一字符编码，二进制文件没有**。
  - **文本文件**：内容为常规字符，无字体/颜色格式信息（如 `.py`、`.txt`、`.csv`、`.json`）。打开读取时自动**解码**为字符串，写入时自动**编码**为字节。
  - **二进制文件**：内容为特殊字节数据（如 Word、PDF、图像、可执行文件、`.pkl`）。
- **字符集与编解码**：
  - **ASCII 码**：0~127，仅表示英文字母、数字和基本符号。
  - **Unicode**：为全球每种语言的每个字符设定唯一编码，满足跨语言跨平台处理；`ord('你') -> 20320`，`chr(97) -> 'a'`。
  - **编码（Encode）**：Unicode 字符 → 特定规则（如 UTF-8）的原始字节。
  - **解码（Decode）**：原始字节 → Unicode 字符串。
  - **系统默认编码**：`sys.getdefaultencoding()`；Mac/Linux 默认 `utf-8`，中文 Windows 默认 `gbk`。打开文件时 `encoding` 必须与文件自身编码一致，否则报 `UnicodeDecodeError` 或出现乱码。

#### 3. 文件操作三步骤与 `open()` 模式表
- **标准三步骤**：① `open()` 打开物理文件返回文件对象（`<class '_io.TextIOWrapper'>`）→ ② 调用 `read()`/`write()` 读写 → ③ 调用 `close()` 关闭文件、终止连接、释放操作系统资源。
- **函数原型**：`open(file, mode='r', encoding=None)`（默认 `mode='rt'`）。
- **`open()` 模式全表**：

| 模式字符 | 含义 | 文件不存在时 | 文件已存在时 |
| :---: | :--- | :--- | :--- |
| **`r`** | 只读（默认） | 抛出 `FileNotFoundError` | 从文件开头读取 |
| **`w`** | 覆盖写入 | 自动创建新文件 | **清空原内容**后从头写入 |
| **`x`** | 独占创建写入 | 创建新文件并写入 | 抛出 `FileExistsError`（防止覆盖） |
| **`a`** | 追加写入 | 自动创建新文件 | 保留原内容，指针置于**文件末尾**追加 |
| **`t`** | 文本模式（默认） | 配合 `r/w/a/x` 使用（如 `rt`, `wt`） | 自动编解码为 `str` |
| **`b`** | 二进制模式 | 配合 `r/w/a` 使用（如 `rb`, `wb`） | 直接读写 `bytes`，**不指定 `encoding`** |
| **`+`** | 读写更新模式 | 与上述组合（`r+`/`w+`/`a+`） | 同时支持读和写 |

#### 4. 文件读写方法、文件指针与 `with` 上下文管理
- **写入方法**：
  - `f.write(text)`：将字符串 `text` 写入文件，返回写入的**字符数量**（需手动添加 `\n`）。
  - `f.writelines(lines)`：将字符串列表依次写入文件（**不会自动添加换行符**）。
- **读取方法与大文件最佳实践**：
  - `f.read()`：一次性读取全部内容为单个字符串（大文件易内存溢出）。
  - `f.read(size)`：读取最多 `size` 个字符（二进制模式下为字节数）。
  - `f.readline()`：每次读取一行（包含末尾 `\n`）。
  - `f.readlines()`：一次性读取所有行，返回每行字符串组成的列表。
  - **推荐方式：`for line in f:`**：文件对象本身是**可迭代对象**，逐行读取不一次性加载全文件进内存，**极大减轻大文件内存压力**；可配合 `line.rstrip()` 去换行符。
- **文件指针 `seek()` 与 `tell()`**：
  - 打开文件时指针位于开头，每次读取后指针向后移动直至文件尾部标记 **EOF**。
  - `f.seek(0)`：将文件指针移回文件开头，便于重新读取；`f.tell()`：返回当前指针偏移量。
- **`with` 上下文管理（必考）**：
  ```python
  with open('sales.txt', 'r', encoding='utf-8') as f:
      for line in f:
          print(line, end='')
  ```
  - **核心优势**：确保无论代码块内**是否发生异常**，退出 `with` 块时都会**自动调用 `close()` 释放资源**，避免忘记关闭导致的数据丢失或文件句柄泄漏。

#### 5. 结构化文件与对象序列化：CSV、Pickle、JSON
- **CSV（Comma-Separated Values，逗号分隔值）**：
  - 以纯文本形式按行存储表格数据，每行各字段用逗号分隔（首行常为标题行）。
  - 原生读写思路：`line.rstrip().split(',')` 解析字段；实际数据分析常用 `csv` 模块或 `pandas.read_csv()`。
- **Pickle 模块（Python 专用二进制序列化）**：
  - 将任意 Python 对象（字典、列表、模型等）直接序列化存入**二进制文件**（必须用 `wb`/`rb` 模式），并可原样还原。
  - 核心语法：`pickle.dump(obj, file)`（写入）、`pickle.load(file)`（读取重建）。
- **JSON（JavaScript Object Notation，跨语言文本数据交换格式）**：
  - **特点**：轻量级、文本格式、**语言无关**，易于人阅读编写和程序解析，**广泛用于网络 API 数据交换**。
  - **语法规则**：`[]` 表示数组、`{}` 表示对象、`:` 分隔键值对、`,` 分隔元素；**JSON 文本中字符串必须使用双引号 `""`**。
  - **核心方法**：
    - `json.dumps(obj, ensure_ascii=False)`：Python 对象 → JSON 字符串（**含中文时必须设置 `ensure_ascii=False`**，否则中文被转为 `\uXXXX` Unicode 编码）。
    - `json.loads(s)`：JSON 字符串 → Python 对象（字典/列表）。
    - *拓展文件直写*：`json.dump(obj, fp, ensure_ascii=False)` 与 `json.load(fp)`。

---

### 模块三：Python 异常处理机制（对应课件 `01-5` 前半部分）

#### 1. 异常处理概述
- 程序运行时出错会自动触发异常；若未捕获，Python 启动默认异常处理：**终止程序并打印 Traceback 错误信息**。
- 通过 `try` 语句捕获处理后，程序执行完异常处理块会**继续执行后续代码**，保障系统鲁棒性（如爬虫单页失败不中断整体抓取）。

#### 2. 完整的 `try-except-else-finally` 结构与执行逻辑
```python
try:
    statements1                 # 可能引发异常的监控代码
except Name1:
    statements2                 # 捕获指定单一异常
except (Name2, Name3):
    statements3                 # 同时捕获多种异常（元组形式）
except Name4 as err:
    statements4                 # 捕获异常并绑定实例对象 err 获取详情
except:
    statements5                 # 兜底捕获所有其他异常（须放最后）
else:
    statements6                 # 仅当 try 块【未发生任何异常】时执行
finally:
    statements7                 # 【无论是否发生异常】都必然执行（用于资源清理）
```
- **硬性语法规则**：
  1. `try` 语句中**必须至少有一个 `except` 或一个 `finally`**。
  2. 各子句若存在，必须严格按 **`try → except → else → finally`** 顺序出现。

#### 3. 常见内置异常速查
| 异常名称 | 触发场景（商务分析常见） |
| :--- | :--- |
| `IndexError` | 序列索引越界（如股票列表缺字段 `stock[2]`） |
| `KeyError` | 字典访问不存在的键 |
| `ValueError` | 类型正确但值非法（如 `float('abc')`、`split` 解包数量不匹配） |
| `TypeError` | 操作或函数应用于不适当的类型（如 `'3.19' * '100'`） |
| `ZeroDivisionError` | 除数为 0（如计算增长率或均价时分母为 0） |
| `FileNotFoundError` | `open()` 读取不存在的文件路径 |
| `UnicodeDecodeError` | 文件打开编码（如 `gbk`）与实际编码（`utf-8`）不匹配 |
| `NameError` | 使用未定义的变量（如在函数外访问局部变量） |
| `AssertionError` | `assert` 断言条件为 `False` 时触发 |

#### 4. `raise`、`assert` 与自定义异常
- **`raise` 主动触发异常**：支持 `raise IndexError`、`raise IndexError()`、`raise err`；触发的异常同样可被外层 `try...except` 捕获。
- **`assert` 断言语句**（开发调试用，条件式 `raise`）：
  - 语法：`assert condition, info`
  - 等价逻辑：`if __debug__: if not condition: raise AssertionError(info)`
  - 课件案例：`assert price > 0, '价格必须大于 0'`。
- **自定义异常类**（课件综合案例：记录重复股票信息）：
  - 继承内置 `Exception` 类，在 `__init__` 中保存业务上下文信息，可附加自定义处理方法（如写入错误日志 `duplicatedStock.txt`）：
  ```python
  class MyInputExc(Exception):
      def __init__(self, code, name):
          self.code = code
          self.name = name
      def log(self):
          with open('duplicatedStock.txt', 'a', encoding='utf-8') as f:
              f.write('重复输入：{} {}\n'.format(self.code, self.name))
  ```

---

### 模块四：Python 数据库操作（对应课件 `01-5` 后半部分）

#### 1. 数据库基础概念
- **数据库（Database）**：按照数据结构来组织、存储和管理数据的仓库，是一种“电子化的文件柜”。不仅支持长期存储，更支持跨平台、跨地域的数据操作，是**有组织、可共享、统一管理**的大量数据集合。
- **分类**：
  - **关系型数据库（RDBMS）**：基于二维表结构存储，通过 SQL 操作，支持事务（ACID），如 **SQLite**（轻量级嵌入式文件库）、**MySQL**、Oracle、SQL Server。
  - **非关系型数据库（NoSQL）**：如 MongoDB（文档型）、Redis（键值型），适合非结构化/高并发场景。

#### 2. SQL 核心操作（CRUD）速查
| 操作类型 | SQL 关键字 | 标准示例（以股票表 `stocks` 为例） |
| :--- | :--- | :--- |
| **建表（DDL）** | `CREATE TABLE` | `CREATE TABLE stocks (code VARCHAR(6) NOT NULL, name VARCHAR(20) NOT NULL, price REAL, PRIMARY KEY (code))` |
| **增（Create）** | `INSERT INTO` | `INSERT INTO stocks (code, name, price) VALUES (%s, %s, %s)` |
| **查（Read）** | `SELECT ... FROM ... WHERE` | `SELECT * FROM stocks WHERE code = %s AND name = %s` |
| **改（Update）** | `UPDATE ... SET ... WHERE` | `UPDATE stocks SET price = %s WHERE code = %s` |
| **删（Delete）** | `DELETE FROM ... WHERE` | `DELETE FROM stocks WHERE code = %s` |

#### 3. Python 操作数据库标准流程（5 步铁律，案例大题必背）
1. **导入数据库驱动模块**：`import sqlite3` 或 `import pymysql`。
2. **建立连接（Connection 对象）**：
   - SQLite：`conn = sqlite3.connect("example.db")`
   - MySQL：`conn = pymysql.connect(host="localhost", user="root", password="1234", db="test", port=3306, charset="utf8")`
3. **创建游标（Cursor 对象）**：`cursor = conn.cursor()`（用于向数据库发送 SQL 并接收结果）。
4. **执行 SQL 与事务控制**：
   - 单条执行：`cursor.execute(sql, parameters)`（**必须使用参数化占位符防止 SQL 注入**；SQLite 用 `?` 或 `:name`，pymysql 用 `%s`）。
   - 批量执行：`cursor.executemany(sql, seq_of_params)`（大幅提升批量入库效率）。
   - 增删改后必须**提交事务**：`conn.commit()`（不提交则修改不会持久化，其他连接不可见）；异常时**回滚事务**：`conn.rollback()`（恢复至上次 `commit()` 状态）。
   - 查询获取结果：`cursor.fetchone()`（单行）、`cursor.fetchmany(n)`（指定行数）、`cursor.fetchall()`（全部行）、`cursor.nextset()`（下一结果集）。
5. **关闭资源（先游标后连接）**：`cursor.close()` → `conn.close()`（通常放在 `finally` 块中确保释放）。

---

## 三、高频名词解释库（15 个核心术语，闭卷速背）

1. **函数（Function）**：将一组完成特定功能的相关语句打包并命名的代码块，通过任务分解与抽象化实现“一次编写、多处调用”的代码重用，减少代码冗余并提升可维护性。
2. **关键字参数（Keyword Argument）**：调用函数时采用 `形参名=实参值` 形式传递的参数，起到数据标签的作用，可以不依赖形参定义顺序准确传递数据，避免位置参数赋值混乱。
3. **可变参数（`*args` / `**kwargs`）**：在函数定义时于形参前加单星号 `*` 或双星号 `**`，分别用于收集任意数量的位置参数（打包为元组）和任意数量的关键字参数（打包为字典），提高函数接口的灵活性。
4. **变量作用域（Variable Scope）**：程序中变量可见且可用的有效范围，用于避免名称冲突、保持函数独立性；分为局部作用域（函数体内创建，结束即销毁）和全局作用域（单个文件内所有函数之外创建），同名时局部变量暂时隐藏全局变量。
5. **匿名函数（`lambda` 函数）**：Python 中使用 `lambda <参数>: <表达式>` 创建的临时、无名称的简单函数；它是一个表达式而非 `def` 语句，函数体仅含单个表达式，常配合 `sort()`、`map()`、`filter()` 使用。
6. **绝对路径与相对路径**：路径指明文件在计算机中的存储位置。绝对路径是从文件系统根目录开始的完整路径；相对路径是从程序当前工作目录（`os.getcwd()`）开始的相对位置描述。
7. **编码与解码（Encoding & Decoding）**：编码是指计算机将 Unicode 字符按照特定规则（如 UTF-8、GBK）转换为原始字节序列的过程；解码是指将原始字节序列按对应规则还原为 Unicode 字符串的过程。
8. **文本文件与二进制文件**：计算机底层均以二进制存储文件，二者主要区别在于是否有统一字符编码。文本文件有统一字符编码，读写时自动完成编解码返回字符串；二进制文件无统一字符编码，直接以特殊字节数据存储（如图像、PDF、`.pkl`）。
9. **上下文管理器（`with` 语句）**：Python 中用于自动管理资源访问的语法结构（如 `with open(...) as f:`），能够确保无论代码块执行过程中是否发生异常，退出时都会自动关闭文件或释放系统资源。
10. **CSV 文件（Comma-Separated Values）**：逗号分隔值文件，是一种以纯文本形式按行存储表格数据的通用格式，每行记录的各个字段值之间使用逗号分隔，首行通常为列标题，广泛用于商务数据分析的数据导入与导出。
11. **JSON（JavaScript Object Notation）**：一种轻量级、与编程语言无关的文本数据交换格式，采用 `[]` 表示数组、`{}` 表示对象且字符串必须用双引号表示，易于人阅读编写和程序解析，广泛用于网络 API 数据交互与结构化数据存储。
12. **Pickle 序列化**：Python 内置的二进制对象持久化机制，通过 `pickle.dump()` 将 Python 对象直接转换为二进制字节流写入文件，通过 `pickle.load()` 读取并原样重建为 Python 对象。
13. **异常处理机制（Exception Handling）**：程序运行期间遇到错误时自动触发异常并跳转到异常处理器（`try-except-else-finally`）进行捕获与恢复的机制，可避免程序因未处理错误而意外终止，保证系统健壮性。
14. **数据库（Database）**：按照特定数据结构组织、存储和管理数据的“电子化文件柜”，是有组织、可共享、统一管理的大量数据集合，支持长期持久化存储以及跨平台、跨地域的高效查询与事务操作。
15. **游标（Cursor）与事务（Commit / Rollback）**：游标是数据库连接创建的用于向数据库发送 SQL 语句并逐行获取查询结果的操作句柄；事务是一组不可分割的数据库操作单元，通过 `commit()` 提交使修改永久生效，发生异常时通过 `rollback()` 撤销操作、将数据库恢复至上次提交状态，保障数据一致性。

---

## 四、高频简答题库（8 题，含标准采分点）

### 简答题 1：Python 函数参数传递中，可变类型参数与不可变类型参数有何区别？如何防止函数意外修改外部列表？
- **采分点**：
  1. **传递本质**（1分）：参数传递本质上是实参向形参的赋值过程。
  2. **不可变类型**（2分）：整型、浮点型、字符串、元组等作为参数时，函数内部对形参重新赋值不会改变外部实参的值。
  3. **可变类型**（2分）：列表、字典、集合等作为参数时，函数内部原地修改其内容会同步影响外部实参。
  4. **防护方法**（1分）：调用时传入副本，如使用 `list.copy()` 或分片操作 `list[:]`。

### 简答题 2：简述 Python 中局部变量、全局变量的区别以及 `global` 语句的作用和工程使用建议。
- **采分点**：
  1. **局部变量**（1.5分）：在函数体内首次赋值创建，仅在函数体内可见，函数执行结束后销毁。
  2. **全局变量**（1.5分）：在所有函数之外创建，作用范围为整个当前文件。
  3. **同名规则与 `global` 作用**（2分）：同名时函数内局部变量会暂时隐藏全局变量；在函数体开头使用 `global 变量名` 可声明修改全局作用域中的变量。
  4. **工程建议**（1分）：全局变量会破坏函数的独立性与可维护性，除非有充分理由，函数间应优先通过形参和返回值通信。

### 简答题 3：说明文本文件与二进制文件的本质区别，以及在 Python 中读写中文文本文件时为何常出现乱码或 `UnicodeDecodeError`？如何解决？
- **采分点**：
  1. **本质区别**（2分）：磁盘上均以二进制存储，区别在于文本文件具有统一字符编码（读取自动解码为 `str`，写入自动编码为字节），而二进制文件没有统一字符编码。
  2. **乱码原因**（2分）：不同操作系统默认编码不同（Mac/Linux 默认 `utf-8`，中文 Windows 默认 `gbk`），当 `open()` 未指定 `encoding` 或指定编码与文件实际编码不一致时，解码失败导致乱码或报错。
  3. **解决方法**（1分）：在 `open()` 中显式指定与文件一致的 `encoding='utf-8'`（或 `'gbk'`）。

### 简答题 4：在读取超大型商业日志或交易文本文件时，为什么推荐使用 `with open(...)` 配合 `for line in file:`，而不是 `f.read()` 或 `f.readlines()`？
- **采分点**：
  1. **资源安全（`with` 优势）**（2分）：`with` 上下文管理器可确保无论文件读取过程中是否抛出异常，退出块时都会自动调用 `close()` 释放文件句柄，防止资源泄漏。
  2. **内存效率（`for` 逐行迭代优势）**（2分）：文件对象本身是可迭代对象，`for line in f:` 每次仅将一行读入内存，极大减轻大文件的内存压力。
  3. **对比缺陷**（1分）：`read()` 和 `readlines()` 会一次性将整个文件内容全部加载到内存中，处理 GB 级大文件时极易引发内存溢出（OOM）。

### 简答题 5：对比 CSV、JSON、Pickle 三种 Python 数据存储格式的特点与适用场景。
- **采分点**：
  1. **CSV**（2分）：纯文本、按行逗号分隔的二维表格格式；通用性强，适合 Excel/Pandas 表格型商业数据（如销售明细、股票日线）的导入导出。
  2. **JSON**（2分）：轻量级、跨语言文本格式，支持嵌套对象与数组（中文需 `ensure_ascii=False`）；适合 Web 爬虫 API 数据交换、配置文件与半结构化数据存储。
  3. **Pickle**（2分）：Python 专用二进制格式（`wb`/`rb`），可直接保存并原样还原任意 Python 复杂对象（如训练好的机器学习模型、嵌套字典）；但不跨语言且不可直接人工阅读。

### 简答题 6：简述完整 `try-except-else-finally` 语句的语法顺序及各子句的执行条件。
- **采分点**：
  1. **语法顺序与必选要求**（2分）：必须严格按 `try → except → else → finally` 顺序编写，且 `try` 后至少须包含一个 `except` 或一个 `finally`。
  2. **`except` 子句**（1分）：仅当 `try` 块中发生匹配的异常时执行，用于捕获并处理异常（支持单异常、多异常元组、`as err` 及兜底 `except`）。
  3. **`else` 子句**（1分）：仅当 `try` 块完全正常执行、**未发生任何异常**时执行。
  4. **`finally` 子句**（1分）：**无论是否发生异常**（甚至有 `return`），都必然执行，常用于关闭文件、断开数据库连接等资源清理工作。

### 简答题 7：简述 Python 操作关系型数据库（如 MySQL / SQLite）的标准步骤及各核心方法的作用。
- **采分点**（每步 1 分，共 5-6 分）：
  1. **导入驱动模块**：如 `sqlite3` 或 `pymysql`。
  2. **建立数据库连接**：调用 `connect()` 获取 `Connection` 对象。
  3. **创建游标对象**：调用 `conn.cursor()` 获取 `Cursor` 对象，用于发送 SQL 与接收结果。
  4. **执行 SQL 与事务控制**：调用 `cursor.execute()` / `executemany()` 执行参数化 SQL；查询用 `fetchone()`/`fetchmany()`/`fetchall()` 取数；增删改必须调用 `conn.commit()` 提交事务，出错时调用 `conn.rollback()` 回滚。
  5. **释放资源**：按先游标后连接的顺序调用 `cursor.close()` 与 `conn.close()`（建议放入 `finally`）。

### 简答题 8：在数据库编程中，`conn.commit()` 和 `conn.rollback()` 分别起什么作用？为什么执行 SQL 时推荐使用占位符（如 `?` 或 `%s`）而不是字符串拼接？
- **采分点**：
  1. **`commit()` 作用**（2分）：提交当前事务，使插入、更新、删除操作永久保存到数据库并对其他连接可见；若不提交，修改将丢失。
  2. **`rollback()` 作用**（1.5分）：发生异常时撤销当前事务中的所有未提交操作，将数据库恢复到上次 `commit()` 时的状态，保证数据一致性。
  3. **参数化占位符优势**（1.5分）：有效防止 SQL 注入攻击、自动处理字符串引号与特殊字符转义、便于 `executemany()` 批量高效执行。

---

## 五、数据存储与异常处理编程逻辑/伪代码模板（期末 60 分案例大题直用）

在期末商业案例分析与系统设计大题（60分，其中编程逻辑/伪代码占 30 分）中，**“数据存储与异常处理”**是必写环节。以下 3 套工业级标准模板可直接套用改写字段名：

### 模板 1：多文件批量读取（CSV）+ 清洗汇总 + 文本/JSON 持久化（含异常处理）
```python
import os
import json

def batch_process_sales(data_dir, out_txt_path, out_json_path):
    stat_dict = {}  # 数据结构：{月份: 月度净销售额}
    if not os.path.exists(data_dir):
        raise FileNotFoundError(f"数据目录不存在: {data_dir}")

    # 1. 遍历目录下所有 CSV 文件
    file_list = [f for f in os.listdir(data_dir) if f.endswith('.csv')]
    for file_name in sorted(file_list):
        file_path = os.path.join(data_dir, file_name)
        month_amount = 0.0
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                next(f)  # 跳过首行表头
                for line_no, line in enumerate(f, start=2):
                    try:
                        rec = line.rstrip().split(',')
                        price, sold, returned = float(rec[-3]), int(rec[-2]), int(rec[-1])
                        assert price >= 0 and sold >= returned, "单价或销量数据异常"
                        month_amount += price * (sold - returned)
                    except (ValueError, IndexError, AssertionError) as row_err:
                        # 单行脏数据记录日志，不中断整体批处理
                        print(f"[警告] {file_name} 第{line_no}行跳过: {row_err}")
            stat_dict[file_name[:7]] = round(month_amount, 2)
        except (FileNotFoundError, UnicodeDecodeError) as file_err:
            print(f"[错误] 文件读取失败 {file_name}: {file_err}")

    # 2. 持久化写入汇总文本文件与 JSON 文件
    with open(out_txt_path, 'w', encoding='utf-8') as f_out:
        total = sum(stat_dict.values())
        for m, amt in stat_dict.items():
            f_out.write(f"{m} : {amt:,.2f} 元\n")
        f_out.write(f"销售总额 : {total:,.2f} 元\n")

    with open(out_json_path, 'w', encoding='utf-8') as j_out:
        j_out.write(json.dumps(stat_dict, ensure_ascii=False, indent=2))
    return stat_dict
```

### 模板 2：数据库批量入库与事务安全模板（MySQL / `pymysql`，适配爬虫/分析结果入库）
```python
import pymysql

def save_records_to_mysql(records, db_config):
    """
    records: list[tuple]，例如 [('601988', '中国银行', 3.19), ('601288', '农业银行', 4.10)]
    """
    conn, cursor = None, None
    try:
        # 1. 建立连接与游标
        conn = pymysql.connect(
            host=db_config['host'], user=db_config['user'],
            password=db_config['password'], db=db_config['db'],
            port=db_config.get('port', 3306), charset='utf8mb4'
        )
        cursor = conn.cursor()

        # 2. 建表（幂等操作 IF NOT EXISTS）
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS stocks (
                code VARCHAR(10) NOT NULL,
                name VARCHAR(50) NOT NULL,
                price DECIMAL(10, 2),
                PRIMARY KEY (code)
            )
        """)

        # 3. 参数化批量写入（防 SQL 注入 + 幂等去重更新）
        sql = """
            INSERT INTO stocks (code, name, price)
            VALUES (%s, %s, %s)
            ON DUPLICATE KEY UPDATE name=VALUES(name), price=VALUES(price)
        """
        cursor.executemany(sql, records)

        # 4. 提交事务
        conn.commit()
        print(f"成功入库 {len(records)} 条记录。")
    except Exception as e:
        # 5. 异常回滚，保障数据一致性
        if conn:
            conn.rollback()
        print(f"[数据库异常] 已回滚事务，错误原因: {e}")
    finally:
        # 6. 无论成功或异常，严格按“先游标后连接”释放资源
        if cursor:
            cursor.close()
        if conn:
            conn.close()
```

### 模板 3：自定义业务异常 + 异常日志持久化（用于数据校验/重复拦截场景）
```python
class DuplicateRecordError(Exception):
    """自定义异常：拦截重复主键/重复数据"""
    def __init__(self, record_id, detail):
        self.record_id = record_id
        self.detail = detail

    def write_log(self, log_path='duplicate_log.txt'):
        with open(log_path, 'a', encoding='utf-8') as f:
            f.write(f"重复记录: {self.record_id}, 详情: {self.detail}\n")

# 在核心业务循环中调用
def ingest_items(raw_items):
    valid_store = {}
    for item_id, detail in raw_items:
        try:
            if item_id in valid_store:
                raise DuplicateRecordError(item_id, detail)
            valid_store[item_id] = detail
        except DuplicateRecordError as dup_err:
            dup_err.write_log()
        except Exception as err:
            print(f"其他数据异常: {err}")
    return valid_store
```

---

## 六、易错点与避坑清单（笔试防扣分指南）

1. **文件路径分隔符笔误提醒**：
   - **正确标准**：Windows 系统使用**反斜杠 `\`**（字符串中常写为 `'\\'` 或原始字符串 `r'C:\data'`），Mac OS / Linux 使用**正斜杠 `/`**。*（注：原课件 `01-4` Slide 4 文字中将两者符号写反，考试答题务必按真实操作系统标准作答，编程中统一推荐 `os.path.join()`）*。
2. **默认参数与位置参数顺序**：
   - 定义函数时，**默认参数必须放在非默认参数之后**（如 `def f(x, y=2):` 正确，`def f(y=2, x):` 报错）。
   - 同时使用 `*args` 和 `**kwargs` 时，顺序为：普通位置参数 → `*args` → 默认/关键字参数 → `**kwargs`。
3. **函数内修改全局变量忘记 `global`**：
   - 在函数内对全局变量仅**读取**不需要 `global`；一旦在函数内进行**赋值**（如 `rate = 0.1`），Python 会将其视为新的局部变量，外部全局变量不变；若先读后赋值则会报 `UnboundLocalError`。
4. **`map()` 与 `filter()` 的返回值类型**：
   - 在 Python 3 中，`map()` 和 `filter()` 返回的是**惰性迭代器对象**（`<class 'map'>` / `<class 'filter'>`），不是列表，直接打印看不到元素，必须用 `list(...)` 转换或 `for` 遍历。
5. **`open()` 模式的破坏性与二进制参数**：
   - `'w'` 模式会**立即清空**已有文件全部内容；追加日志务必使用 `'a'` 模式。
   - 二进制模式（`'rb'`/`'wb'`，如 `pickle` 操作）**不能传递 `encoding` 参数**，否则报 `ValueError`。
6. **JSON 中文乱码与引号规范**：
   - `json.dumps(obj)` 默认 `ensure_ascii=True`，中文会被转义成 `\uXXXX`；保存或输出中文 JSON 务必写 **`ensure_ascii=False`**。
   - 手写 JSON 示例时，**键名和字符串值必须全部用双引号 `""`**，不能用单引号 `''`。
7. **`try` 语句常见语法陷阱**：
   - 兜底的裸 `except:` 必须放在所有具体 `except ExceptionType:` 之后，否则后面分支永远无法到达。
   - `finally` 中调用 `file.close()` 时，若 `open()` 本身就失败（如文件不存在），`file` 变量尚未定义，会导致 `finally` 中报 `UnboundLocalError`——因此文件操作优先用 **`with open(...)`**，数据库操作在 `try` 前初始化 `conn, cursor = None, None` 并在 `finally` 中判空关闭。
8. **数据库操作三大丢分点**：
   - **忘记 `conn.commit()`**：执行 `INSERT`/`UPDATE`/`DELETE` 后不提交，数据不会落盘。
   - **占位符混用**：`sqlite3` 使用 `?`（或 `:name`），`pymysql` 使用 `%s`（即使参数是整数/浮点数也一律写 `%s`，不要写 `%d`）。
   - **关闭顺序颠倒**：规范顺序是先 `cursor.close()`，再 `conn.close()`。
