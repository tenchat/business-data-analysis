// Auto-generated from notebooks/*.ipynb
window.LAB_NOTEBOOKS = [
  {
    "id": "01",
    "shortTitle": "01 基础语法",
    "badge": "Ch01 上",
    "title": "Python 基础语法与组合数据结构",
    "filename": "01_Python基础语法与组合数据结构.ipynb",
    "cells": [
      {
        "type": "markdown",
        "source": "# 01 | Python 基础语法与组合数据结构\n\n> **对应章节**：第 1 章（上）Python 概述、基础语法、序列、控制结构、字典与集合 + 综合练习 01（成绩管理系统）  \n> **使用方式**：每个模块先读上方 **核心知识点与闭卷速记**，再直接点击下方代码格的 `▶` 运行并观察结果，可随时修改参数做实验。\n\n### 本册知识点覆盖清单\n1. Python 主体框架与解释器四步流程（Scanner → Parser → Compiler → Code Evaluator）\n2. 变量命名、运算符优先级、浮点精度陷阱（`0.1 + 0.2`）、显隐式类型转换与真假值规则\n3. 字符串双向索引/切片、`format()` 6 大格式控制标记与高频方法（`split`/`join`/`strip`/`find` vs `index`）\n4. 列表（`append`/`extend`/`pop`/`copy`/`sort`）与元组（单元素逗号、解包、顶层不可变）\n5. 控制结构（三元表达式、`break`/`continue`/`for...else`）与循环高阶应用（推导式、`zip`/`map`/`enumerate`）\n6. 字典（`get`/`setdefault`/频次统计）与集合（去重、交并差补 `& | - ^`、`discard` vs `remove`）\n7. 综合实战：迷你《成绩管理系统》数据结构与 CRUD + 五级分段统计"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 1：表达式、浮点精度、类型转换与真假值\n\n**核心知识点与闭卷速记**：\n- **Python 三层主体框架**：① 模块资源库（内建库 + 第三方库）；② 运行时环境（对象/类型系统、内存分配器、运行时状态）；③ 内核解释器（`Scanner 词法分析 → Parser 语法分析生成 AST → Compiler 编译为字节码 → Code Evaluator 执行`）。\n- **运算符优先级**：`()` > `**` > `* / // %` > `+ -`；`/` 除法结果**恒为浮点数**。\n- **浮点精度陷阱**：浮点数采用二进制表示（最大 16 位有效数字），`0.1 + 0.2 == 0.3` 为 `False`（实际为 `0.30000000000000004`），判等须用误差容限 `abs(a - b) < 1e-9`。\n- **类型转换**：`int('10.8')` 会报 `ValueError`，必须先 `float('10.8')` 再 `int()`；`input()` 恒返回字符串 `str`。\n- **固有假值对象**：`False`, `None`, `0`, `0.0`, `\"\"`, `[]`, `()`, `{}`, `set()`；其余所有对象均为真。\n- **模块导入 4 种方式**：`import mod`、`import mod as alias`、`import mod.sub as alias`、`from mod import func`。"
      },
      {
        "type": "code",
        "source": "print(\"0.1 + 0.2 == 0.3 ->\", 0.1 + 0.2 == 0.3)\nprint(\"安全浮点比较 ->\", abs((0.1 + 0.2) - 0.3) < 1e-9)\n\nraw_str = \"128.6\"\nparsed_int = int(float(raw_str))\nprint(\"字符串转整数:\", parsed_int)\n\nprev_close, curr_close = 10.0, 10.55\npct_change = (curr_close - prev_close) / prev_close\nprint(f\"股票涨跌幅: {pct_change:.2%}\")"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 2：字符串切片、`format()` 格式化与常用方法\n\n**核心知识点与闭卷速记**：\n- **双向索引与切片**：正向 `0 ~ len-1`，反向 `-1 ~ -len`；切片 `s[start:end:step]` **左闭右开**；反转字符串 `s[::-1]`。\n- **`format()` 6 大格式控制标记（严格按顺序）**：`<填充><对齐><长度><,><.精度><类型>`\n  - 对齐：`<` 左对齐、`>` 右对齐、`^` 居中；`,` 千分位分隔符；类型：`f` 浮点数、`%` 百分比、`d` 十进制整数。\n- **高频易混方法**：`find(sub)` 找不到返回 **`-1`**，`index(sub)` 找不到抛 **`ValueError`**；`split()` 按分隔符切分为列表，`join()` 将列表拼接为字符串；`strip()` 去除两侧指定字符（默认空白）。"
      },
      {
        "type": "code",
        "source": "raw_record = \"  ***600519,贵州茅台,1680.5,0.0235***  \"\nparts = raw_record.strip().strip(\"*\").split(\",\")\n\ncode_str, name, price, rate = parts[0], parts[1], float(parts[2]), float(parts[3])\nprint(\"拆解字段:\", parts)\nprint(\"是否沪市(60开头):\", code_str.startswith(\"60\"))\nprint(\"代码倒序切片:\", code_str[::-1])\n\nreport = \"股票[{}] {}: 收盘价={:,.2f}元, 涨跌幅={:.2%}\".format(code_str, name, price, rate)\nprint(report)"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 3：列表（`list`）与元组（`tuple`）核心辨析\n\n**核心知识点与闭卷速记**：\n- **`append(x)` vs `extend(iterable)`**：`append` 将 `x` 作为**单个元素**加到末尾（若 `x` 是列表会嵌套）；`extend` 拆解可迭代对象，**扁平追加**多个元素。\n- **队列与排序**：`append()` + `pop(0)` 可实现 FIFO 先进先出队列；`list.sort()` **原地排序返回 `None`**，`sorted(list)` 返回新列表。\n- **直接赋值 vs 浅拷贝 vs 深拷贝**：`b = a` 共享同一内存；`a.copy()` 浅拷贝新外层容器；`copy.deepcopy(a)` 递归完全独立。\n- **元组三大要点**：① 单元素元组必须加逗号 `(3.14,)`；② 不可变性**仅指顶层引用不可改**，内嵌列表允许修改；③ 为什么需要元组：可作字典键/集合元素、防数据被意外修改、访问速度更快。"
      },
      {
        "type": "code",
        "source": "stocks_a = [\"600000\", \"601988\"]\nstocks_b = [\"600000\", \"601988\"]\nnew_codes = [\"601288\", \"601398\"]\n\nstocks_a.append(new_codes)\nstocks_b.extend(new_codes)\nprint(\"append(嵌套):\", stocks_a)\nprint(\"extend(扁平):\", stocks_b)\n\nstocks_copy = stocks_b.copy()\nstocks_copy.sort(reverse=True)\nprint(\"原列表不变:\", stocks_b)\nprint(\"副本降序排:\", stocks_copy)\n\nsingle_t = (3.14,)\ncode_t, name_t, price_t = (\"600036\", \"招商银行\", 35.6)\nprint(\"单元素元组:\", single_t, type(single_t))\nprint(\"序列解包:\", code_t, name_t, price_t)\n\nrate_info = ([\"活期\", 0.003], [\"一年定期\", 0.0175])\nrate_info[0][1] = 0.0035\nprint(\"元组内嵌列表可修改:\", rate_info)"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 4：控制结构与循环高阶应用（`for...else` / 推导式 / `zip` / `map` / `enumerate`）\n\n**核心知识点与闭卷速记**：\n- **代码块**：Python 用缩进（通常 4 个空格）标识代码块，严禁混用空格与 Tab。\n- **三元表达式**：`True_expr if condition else False_expr`。\n- **循环控制三剑客**：`break` 结束最内层循环；`continue` 跳过本次进入下一轮；`for/while ... else` **仅当循环正常结束且从未触发 `break`** 时执行 `else` 块（经典应用：素数判断）。\n- **循环高阶工具**：列表推导式 `[expr for x in iter if cond]`；`zip()` 并列配对（以最短序列为准）；`map()` 返回惰性迭代器需 `list()` 转换；`enumerate(seq, start=1)` 带序号遍历。"
      },
      {
        "type": "code",
        "source": "def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0:\n            break\n    else:\n        return True\n    return False\n\nprint(\"素数判断:\", {x: is_prime(x) for x in [1, 2, 3, 4, 17, 18]})\n\nsales_qty = [10, -3, 0, 25, 8, -1]\nrevenues = [q * 12.5 for q in sales_qty if q > 0]\nprint(\"过滤无效销量后的销售额:\", revenues)\n\ncodes = [\"600000\", \"000001\", \"601318\", \"300750\"]\nprices = [7.5, 11.2, 45.8, 198.0]\nsh_stocks = {c: p for c, p in zip(codes, prices) if c.startswith(\"60\")}\nprint(\"沪市股票字典:\", sh_stocks)\n\nscore = 72\nprint(\"三元表达式:\", \"及格\" if score >= 60 else \"不及格\")"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 5：字典（`dict`）与集合（`set`）核心操作\n\n**核心知识点与闭卷速记**：\n- **字典五大特点**：无序（按哈希散列快速查找）、可变、**键唯一且必须为不可变类型**（`str`/`int`/`tuple`）、值可为任意类型、按键取值。\n- **`get(k, d)` vs `setdefault(k, d)`**：键不存在时，`get()` 仅返回默认值**不修改字典**；`setdefault()` 会**将 `k: d` 写入字典**。\n- **频次统计黄金模板**：`dept_count[dept] = dept_count.get(dept, 0) + 1`。\n- **集合要点**：元素唯一且不可变；**空集合必须用 `set()`**（`{}` 是空字典）；四大集合运算：并集 `|`、交集 `&`、差集 `-`、对称差/补集 `^`；删除元素时 `discard(x)` 不存在不报错，`remove(x)` 抛 `KeyError`。"
      },
      {
        "type": "code",
        "source": "employees = [(\"张三\", \"研发部\"), (\"李四\", \"市场部\"), (\"王五\", \"研发部\"), (\"赵六\", \"财务部\"), (\"钱七\", \"研发部\")]\ndept_count = {}\nfor _, dept in employees:\n    dept_count[dept] = dept_count.get(dept, 0) + 1\nprint(\"各部门人数:\", dept_count)\n\nday1_rise = {\"600000\", \"601988\", \"601288\", \"600519\"}\nday2_rise = {\"601988\", \"600519\", \"000001\", \"300750\"}\nprint(\"连续两天上涨(交集 &):\", day1_rise & day2_rise)\nprint(\"至少一天上涨(并集 |):\", day1_rise | day2_rise)\nprint(\"仅第1天上涨(差集 -):\", day1_rise - day2_rise)\nprint(\"仅其中一天上涨(对称差 ^):\", day1_rise ^ day2_rise)"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 6：综合实战 —— 迷你《成绩管理系统》（对应练习 01）\n\n**期末大题数据结构设计加分点**：\n- **学生表 `students`**：用“字典嵌套字典” `{学号: {属性字典}}`，实现 $O(1)$ 主键查重、修改与删除（学号 8 位主键不可修改）。\n- **成绩表 `scores`**：用**元组 `(学号, 课程号)` 作为复合主键**，天然防止同一学生重复选修同一课程。"
      },
      {
        "type": "code",
        "source": "students = {}\nscores = {\n    (\"20240001\", \"ZYBX0001\"): 95.0,\n    (\"20240002\", \"ZYBX0001\"): 82.5,\n    (\"20240003\", \"ZYBX0001\"): 74.0,\n    (\"20240004\", \"ZYBX0001\"): 61.0,\n    (\"20240005\", \"ZYBX0001\"): 52.5,\n}\n\ndef add_student(stu_id, name, gender):\n    if len(stu_id) != 8 or stu_id in students or gender not in (\"男\", \"女\"):\n        return False\n    students[stu_id] = {\"name\": name, \"gender\": gender}\n    return True\n\ndef course_grade_stats(course_id):\n    buckets = {\"优秀(>=90)\": 0, \"良好(80-89)\": 0, \"中等(70-79)\": 0, \"及格(60-69)\": 0, \"不及格(<60)\": 0}\n    vals = [v for (_, cid), v in scores.items() if cid == course_id]\n    for v in vals:\n        if v >= 90:\n            buckets[\"优秀(>=90)\"] += 1\n        elif v >= 80:\n            buckets[\"良好(80-89)\"] += 1\n        elif v >= 70:\n            buckets[\"中等(70-79)\"] += 1\n        elif v >= 60:\n            buckets[\"及格(60-69)\"] += 1\n        else:\n            buckets[\"不及格(<60)\"] += 1\n    return buckets, round(sum(vals) / len(vals), 2)\n\nprint(\"录入张伟:\", add_student(\"20240001\", \"张伟\", \"男\"))\nprint(\"重复学号:\", add_student(\"20240001\", \"张伟\", \"男\"))\nbuckets, avg_score = course_grade_stats(\"ZYBX0001\")\nprint(\"五级分段统计:\", buckets)\nprint(\"课程平均分:\", avg_score)"
      }
    ]
  },
  {
    "id": "02",
    "shortTitle": "02 函数与数据库",
    "badge": "Ch01 下",
    "title": "函数、文件操作、异常处理与数据库",
    "filename": "02_函数_文件_异常与数据库操作.ipynb",
    "cells": [
      {
        "type": "markdown",
        "source": "# 02 | Python 函数、文件操作、异常处理与数据库操作\n\n> **对应章节**：第 1 章（下）`01-3` 函数、`01-4` 文件操作、`01-5` 异常处理与数据库操作  \n> **考情定位**：直接支撑期末 60 分商业案例大题的 **“模块化封装”“数据持久化（CSV/JSON/数据库）”“程序容错（`try-except-else-finally`）”** 三大高频得分点。\n\n### 本册知识点覆盖清单\n1. 函数多值返回、5 大参数机制（位置/关键字/默认/`*args`/`**kwargs`/解包）、可变参数防护、作用域与 `global`\n2. 匿名函数 `lambda` 与 `sort()` / `map()` / `filter()` 三大商务场景\n3. 文件路径（`os.path`）、`open()` 模式、`with` 上下文管理、大文件逐行迭代、`CSV`/`JSON`/`Pickle` 序列化\n4. `try-except-else-finally` 执行链路、`raise`、`assert` 与自定义业务异常类\n5. 关系型数据库 `sqlite3` / `pymysql` 5 步铁律（建表、参数化防注入、批量写入 `executemany`、事务 `commit`/`rollback`、规范关闭）"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 1：函数参数传递、作用域与 `lambda` 高阶应用\n\n**核心知识点与闭卷速记**：\n- **多返回值**：`return a, b, c` 本质上返回一个**元组（tuple）**，无 `return` 时默认返回 `None`。\n- **不可变 vs 可变参数**：不可变类型（`int`/`str`/`tuple`）函数内重赋值不影响外部；可变类型（`list`/`dict`）原地修改会同步改变外部实参，须传副本 `.copy()` 或 `[:]` 防护。\n- **五大参数顺序**：普通位置参数 → `*args`（收集为**元组**）→ 默认/关键字参数 → `**kwargs`（收集为**字典**）。\n- **作用域（LEGB）与 `global`**：同名局部变量会暂时隐藏全局变量；函数内修改全局变量须在开头声明 `global 变量名`。\n- **匿名函数 `lambda <args>: <expr>`**：只能含单个表达式，常配合 `sort(key=...)`、`map()`、`filter()` 使用（`map`/`filter` 返回迭代器，须 `list()` 转换）。"
      },
      {
        "type": "code",
        "source": "def calc_stats(*prices):\n    return round(sum(prices) / len(prices), 2), max(prices), min(prices)\n\ndef safe_append(lst, val):\n    new_lst = lst.copy()\n    new_lst.append(val)\n    return new_lst\n\nprint(\"均值/最大/最小:\", calc_stats(10.0, 12.0, 14.0))\n\norig = [1, 2, 3]\nprint(\"追加后新列表:\", safe_append(orig, 4), \"| 原列表未变:\", orig)\n\nraw_stocks = [[\"浦发银行\", \"-0.52\"], [\"招商银行\", \"2.15\"], [\"工商银行\", \"0.85\"], [\"中国银行\", \"-1.10\"]]\nconverted = list(map(lambda x: [x[0], float(x[1])], raw_stocks))\nrising = list(filter(lambda x: x[1] > 0, converted))\nrising.sort(key=lambda x: x[1], reverse=True)\nprint(\"上涨股票降序:\", rising)"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 2：文件操作（`with` + 逐行迭代）与 CSV / JSON / Pickle 序列化\n\n**核心知识点与闭卷速记**：\n- **文本文件 vs 二进制文件**：底层均以二进制存储，本质区别在于**文本文件有统一字符编码**（UTF-8/GBK，自动编解码为 `str`），二进制文件无统一编码（`'rb'`/`'wb'` 不能传 `encoding`）。\n- **`open()` 常用模式**：`r` 只读（不存在报错）、`w` 覆盖写（清空原内容）、`x` 独占新建（已存在报错）、`a` 追加写、`t` 文本、`b` 二进制。\n- **大文件最佳实践**：使用 `with open(...) as f:`（无论是否异常都自动 `close()` 防资源泄漏）配合 `for line in f:` 逐行迭代（避免 `read()`/`readlines()` 导致大文件内存溢出）。\n- **三种持久化格式对比**：\n  - **CSV**：纯文本逗号分隔二维表，适合 Excel/Pandas 表格交换；\n  - **JSON**：跨语言轻量级文本格式，**键和字符串必须双引号**，中文务必设 **`ensure_ascii=False`**；\n  - **Pickle**：Python 专用二进制序列化（`'wb'`/`'rb'`），可直接保存/还原任意 Python 对象或模型。"
      },
      {
        "type": "code",
        "source": "import os, json, pickle, tempfile\n\ntmp_dir = tempfile.mkdtemp(prefix=\"bda_\")\ncsv_path = os.path.join(tmp_dir, \"sales.csv\")\njson_path = os.path.join(tmp_dir, \"summary.json\")\npkl_path = os.path.join(tmp_dir, \"summary.pkl\")\n\nwith open(csv_path, \"w\", encoding=\"utf-8\") as f:\n    f.write(\"城市,单价,销量,退货量\\n重庆,100.0,12,2\\n成都,80.0,10,0\\n重庆,50.0,6,1\\n\")\n\ncity_sales = {}\nwith open(csv_path, \"r\", encoding=\"utf-8\") as f:\n    next(f)\n    for line in f:\n        city, price, sold, ret = line.rstrip().split(\",\")\n        city_sales[city] = city_sales.get(city, 0.0) + float(price) * (int(sold) - int(ret))\n\nwith open(json_path, \"w\", encoding=\"utf-8\") as f:\n    json.dump(city_sales, f, ensure_ascii=False, indent=2)\n\nwith open(pkl_path, \"wb\") as f:\n    pickle.dump(city_sales, f)\n\nwith open(json_path, \"r\", encoding=\"utf-8\") as f:\n    print(\"JSON 文件内容:\\n\" + f.read())\n\nwith open(pkl_path, \"rb\") as f:\n    print(\"Pickle 还原结果:\", pickle.load(f))"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 3：异常处理（`try-except-else-finally`、`assert` 与自定义异常）\n\n**核心知识点与闭卷速记**：\n- **严格语法顺序**：`try → except → else → finally`（`try` 后至少须有一个 `except` 或 `finally`）。\n  - `except`：捕获指定异常（具体异常在前，兜底 `except:` 在最后）；\n  - `else`：**仅当 `try` 块未发生任何异常时**执行；\n  - `finally`：**无论是否发生异常**都必然执行（用于关闭文件/数据库连接）。\n- **主动抛异常与断言**：`raise` 主动触发异常；`assert cond, info` 条件为假时抛出 `AssertionError`。\n- **自定义异常类**：继承 `Exception`，可保存业务上下文并附带日志记录方法。"
      },
      {
        "type": "code",
        "source": "class DuplicateStockError(Exception):\n    def __init__(self, code, name):\n        super().__init__(f\"重复股票: {code} {name}\")\n        self.code = code\n        self.name = name\n\nraw_rows = [\n    (\"600000\", \"浦发银行\", \"7.5\"),\n    (\"600000\", \"浦发银行\", \"7.6\"),\n    (\"601988\", \"中国银行\", \"N/A\"),\n    (\"601288\", \"农业银行\", \"-2.0\"),\n    (\"600519\", \"贵州茅台\", \"1680.0\"),\n]\n\nvalid_dict, duplicates, errors = {}, [], []\nprocessed = 0\n\nfor code_s, name, price_str in raw_rows:\n    try:\n        price = float(price_str)\n        assert price > 0, \"价格必须大于0\"\n        if code_s in valid_dict:\n            raise DuplicateStockError(code_s, name)\n    except DuplicateStockError as e:\n        duplicates.append(e.code)\n    except (ValueError, AssertionError) as e:\n        errors.append((code_s, str(e)))\n    else:\n        valid_dict[code_s] = (name, price)\n    finally:\n        processed += 1\n\nprint(\"有效记录:\", valid_dict)\nprint(\"重复拦截:\", duplicates)\nprint(\"脏数据错误:\", errors)\nprint(\"总处理条数:\", processed)"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 4：Python 数据库操作 5 步铁律（SQLite 实操 + PyMySQL 考场迁移）\n\n**核心知识点与闭卷 5 步铁律（简答 & 60 分大题必背）**：\n1. **导入驱动**：`import sqlite3` 或 `import pymysql`；\n2. **建立连接**：`conn = sqlite3.connect(\"example.db\")` 或 `pymysql.connect(host=..., user=..., password=..., db=..., port=3306, charset='utf8mb4')`；\n3. **创建游标**：`cursor = conn.cursor()`；\n4. **执行参数化 SQL 与事务控制**：\n   - 使用占位符防 SQL 注入（**SQLite 用 `?`，PyMySQL 一律用 `%s`**）；批量写入用 `executemany()`；\n   - 查询用 `fetchone()` / `fetchmany(n)` / `fetchall()`；\n   - 增删改必须 **`conn.commit()`** 落盘；异常必须 **`conn.rollback()`** 回滚保证一致性；\n5. **释放资源（先游标后连接）**：`finally` 中先 `cursor.close()` 再 `conn.close()`。"
      },
      {
        "type": "code",
        "source": "import sqlite3\n\nrecords = [\n    (\"600000\", \"浦发银行\", 7.5),\n    (\"600036\", \"招商银行\", 35.6),\n    (\"600519\", \"贵州茅台\", 1680.0),\n    (\"601988\", \"中国银行\", 4.2),\n]\n\nconn, cursor = None, None\ntry:\n    conn = sqlite3.connect(\":memory:\")\n    cursor = conn.cursor()\n    cursor.execute('''\n        CREATE TABLE IF NOT EXISTS stocks (\n            code TEXT PRIMARY KEY,\n            name TEXT NOT NULL,\n            price REAL\n        )\n    ''')\n    cursor.executemany(\"INSERT INTO stocks (code, name, price) VALUES (?, ?, ?)\", records)\n    conn.commit()\n\n    try:\n        cursor.execute(\"INSERT INTO stocks (code, name, price) VALUES (?, ?, ?)\", records[0])\n        conn.commit()\n    except sqlite3.IntegrityError as e:\n        conn.rollback()\n        print(\"捕获主键冲突并回滚:\", e)\n\n    cursor.execute(\"SELECT code, name, price FROM stocks WHERE price > ? ORDER BY price DESC\", (10.0,))\n    print(\"股价 > 10 元的股票:\", cursor.fetchall())\nfinally:\n    if cursor:\n        cursor.close()\n    if conn:\n        conn.close()"
      }
    ]
  },
  {
    "id": "03",
    "shortTitle": "03 网络爬虫",
    "badge": "Ch02-03",
    "title": "网络爬虫三大解析技术与数据清洗",
    "filename": "03_网络爬虫解析与数据清洗实战.ipynb",
    "cells": [
      {
        "type": "markdown",
        "source": "# 03 | 网络爬虫三大解析技术与数据清洗\n\n> **对应章节**：第 2–3 章 网络爬虫基础与编程 + 综合练习 02（上市公司分红数据网络爬虫）  \n> **考情定位**：全书超级核心章（★★★★★），期末大题第 4 小问（30 分）爬虫逻辑必须细化到“确定 URL → 构造 `headers`/`params` → `requests.get()` 获取源码/JSON → 正则/BS4/XPath 提取字段 → 翻页延时与清洗 → 保存 CSV/数据库”。\n\n### 核心理论速记（高频名词/简答）\n- **HTTP 状态码**：`200` 成功、`301/302` 重定向、`403` 拒绝访问（常见于未伪装 UA 或 IP 被封）、`404` 不存在、`500` 服务器错误。\n- **GET vs POST**：GET 获取资源，参数拼在 URL（`params`），可缓存；POST 提交数据（如模拟登录），参数在请求体（`data`/`json`），默认不缓存。\n- **`requests.get()` 4 大参数**：`headers`（伪装 `User-Agent`/Cookie）、`params`（URL 查询参数）、`timeout`（超时秒数防挂起）、`proxies`（代理 IP 池防封禁）。\n- **响应 3 种提取**：静态 HTML 用 **`response.text`**；动态 Ajax JSON 用 **`response.json()`**；图片/音视频二进制用 **`response.content`**（配 `'wb'` 模式保存）。\n- **静态 vs 动态判断**：下拉滚动自动加载新数据，或在 `F12 → Network (XHR/Fetch)` 中看到数据位于 JSON 数据包中，即为 Ajax 动态网页（抓包直连 JSON 接口，或用 `Selenium` 渲染）。"
      },
      {
        "type": "markdown",
        "source": "---\n## 准备离线模拟网页 HTML 与 Ajax JSON 数据\n\n先运行此单元格加载模拟的当当网榜单 HTML、豆瓣电影 JSON 与东方财富分红接口 JSON（与课件原结构一致，离线 100% 可运行）。"
      },
      {
        "type": "code",
        "source": "MOCK_DANGDANG_HTML = '''\n<html><body>\n  <ul class=\"bang_list\">\n    <li>\n      <div class=\"list_num\">1.</div>\n      <div class=\"name\"><a href=\"https://product.dangdang.com/1001.html\">Python数据分析实战</a></div>\n      <div class=\"publisher_info\"><a href=\"#\">张三</a></div>\n      <div class=\"publisher_info\"><span>2024-03-01</span><a href=\"#\">机械工业出版社</a></div>\n      <div class=\"price\"><span class=\"price_n\">¥59.80</span></div>\n    </li>\n    <li>\n      <div class=\"list_num\">2.</div>\n      <div class=\"name\"><a href=\"https://product.dangdang.com/1002.html\">商务统计学精要</a></div>\n      <div class=\"publisher_info\"><a href=\"#\">李四</a></div>\n      <div class=\"publisher_info\"><span>2023-11-15</span><a href=\"#\">人民邮电出版社</a></div>\n      <div class=\"price\"><span class=\"price_n\">¥78.50</span></div>\n    </li>\n    <li>\n      <div class=\"list_num\">3.</div>\n      <div class=\"name\"><a href=\"https://product.dangdang.com/1003.html\">珍藏版商业智能</a></div>\n      <div class=\"publisher_info\"><a href=\"#\">王五</a></div>\n      <div class=\"publisher_info\"><span>2024-01-20</span><a href=\"#\">高等教育出版社</a></div>\n      <div class=\"price\"><span class=\"price_n\">¥999.00</span></div>\n    </li>\n  </ul>\n</body></html>\n'''\n\nMOCK_DOUBAN_JSON = [\n    {\"rank\": 1, \"title\": \"千与千寻\", \"score\": \"9.4\"},\n    {\"rank\": 2, \"title\": \"疯狂动物城\", \"score\": \"9.2\"},\n    {\"rank\": 3, \"title\": \"哪吒之魔童降世\", \"score\": \"8.4\"},\n]\n\nMOCK_DIVIDEND_API = {\n    \"result\": {\n        \"data\": [\n            {\"SECURITY_CODE\": \"600519\", \"SECURITY_NAME_ABBR\": \"贵州茅台\", \"IMPL_PLAN_PROFILE\": \"10派308.76元(含税)\", \"BASIC_EPS\": 59.49},\n            {\"SECURITY_CODE\": \"000858\", \"SECURITY_NAME_ABBR\": \"五粮液\", \"IMPL_PLAN_PROFILE\": \"10转2派46.7元(含税)\", \"BASIC_EPS\": 7.78},\n            {\"SECURITY_CODE\": \"600036\", \"SECURITY_NAME_ABBR\": \"招商银行\", \"IMPL_PLAN_PROFILE\": \"10送1转3派19.72元\", \"BASIC_EPS\": 5.63},\n            {\"SECURITY_CODE\": \"600036\", \"SECURITY_NAME_ABBR\": \"招商银行\", \"IMPL_PLAN_PROFILE\": \"10送1转3派19.72元\", \"BASIC_EPS\": 5.63},\n            {\"SECURITY_CODE\": \"601988\", \"SECURITY_NAME_ABBR\": \"中国银行\", \"IMPL_PLAN_PROFILE\": \"不分配不转增\", \"BASIC_EPS\": None},\n        ]\n    }\n}\nprint(\"模拟数据加载完成。\")"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 1：解析技术一 —— 正则表达式（`re` 模块）\n\n**核心知识点与闭卷速记**：\n- 基于**纯字符串**模式匹配，速度快、适合非结构化文本或 JS 变量，但复杂嵌套 HTML 易写错。\n- 核心组合：**`(.*?)`**（非贪婪分组捕获）+ **`re.S`**（让 `.` 可匹配换行符 `\n`）。\n- 4 个提取函数：`re.findall()` 返回所有匹配列表（最常用）；`re.search()` 扫全文返回首个匹配对象（用 `.group()` 取值）；`re.match()` 必须从开头匹配；`re.finditer()` 返回省内存迭代器。"
      },
      {
        "type": "code",
        "source": "import re\n\nbook_links_names = re.findall(\n    r'<div class=\"name\"><a href=\"(.*?)\".*?>(.*?)</a></div>',\n    MOCK_DANGDANG_HTML,\n    re.S\n)\nbook_prices = [float(p) for p in re.findall(r'<span class=\"price_n\">¥(.*?)</span>', MOCK_DANGDANG_HTML, re.S)]\n\nprint(\"链接与书名:\", book_links_names)\nprint(\"价格列表:\", book_prices)"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 2：解析技术二 —— `BeautifulSoup`（`bs4`）\n\n**核心知识点与闭卷速记**：\n- 将 HTML 解析为对象树：`soup = BeautifulSoup(html, 'lxml')`，**语法最直观易学**。\n- 4 种定位方式：标签名（`soup.div` 仅首个）、属性（`find_all(class_='...')` 注意 **`class_`** 下划线）、标签+属性、CSS 选择器 **`soup.select()`**（`.` 表 class、`#` 表 id、`>` 表直接子层级、空格表任意后代）。\n- 取文本：`tag.text` 取全部文本（最常用），`tag.string` 仅取直系文本；取属性：`tag['href']`。"
      },
      {
        "type": "code",
        "source": "from bs4 import BeautifulSoup\nimport pandas as pd\n\nsoup = BeautifulSoup(MOCK_DANGDANG_HTML, \"lxml\")\nbooks = []\nfor li in soup.select(\".bang_list li\"):\n    pub_divs = li.select(\".publisher_info\")\n    books.append({\n        \"排名\": int(li.select(\".list_num\")[0].text.replace(\".\", \"\").strip()),\n        \"书名\": li.select(\".name a\")[0].text.strip(),\n        \"作者\": pub_divs[0].select(\"a\")[0].text.strip(),\n        \"出版日期\": pub_divs[1].select(\"span\")[0].text.strip(),\n        \"出版社\": pub_divs[1].select(\"a\")[0].text.strip(),\n        \"价格\": float(li.select(\".price .price_n\")[0].text.replace(\"¥\", \"\").strip()),\n    })\n\ndf_books = pd.DataFrame(books)\nprint(df_books)"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 3：解析技术三 —— `XPath`（`lxml.etree`）\n\n**核心知识点与闭卷速记**：\n- 底层 C 语言 `libxml2` 实现，**解析速度极快**，适合中大型爬虫。\n- 实例化：`tree = etree.HTML(html)`。\n- 路径语法：`/` 单层级、`//` 任意层级、**索引从 `1` 开始**（如 `li[2]`）、属性定位 `[@class=\"...\"]`、逻辑 `and`/`or`、`/text()` 取直系文本、`/@href` 取属性值。"
      },
      {
        "type": "code",
        "source": "from lxml import etree\n\ntree = etree.HTML(MOCK_DANGDANG_HTML)\ntitles = tree.xpath('//ul[@class=\"bang_list\"]/li//div[@class=\"name\"]/a/text()')\npublishers = tree.xpath('//ul[@class=\"bang_list\"]/li/div[@class=\"publisher_info\"][2]/a/text()')\nsecond_href = tree.xpath('//ul[@class=\"bang_list\"]/li[2]//div[@class=\"name\"]/a/@href')[0]\n\nprint(\"全部书名:\", titles)\nprint(\"全部出版社:\", publishers)\nprint(\"第2本书链接:\", second_href)"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 4：Ajax JSON 解析与《上市公司分红数据》清洗实战（对应练习 02）\n\n**核心知识点与闭卷速记**：\n- **爬虫数据清洗四大核心工作**：① 缺失值处理（`isnull`/`dropna`/`fillna`）；② 重复值处理（`duplicated`/`drop_duplicates`）；③ 异常值处理（按业务阈值置空后删除/填充）；④ 乱码与格式转换（统一 `utf-8`、正则提取“10送1转3派19.72元”并折算为每股数值）。\n- **常见反爬与应对**：UA 检测 → 伪装浏览器 `headers`；IP 限流 → `time.sleep()` 延时 + `proxies` 代理 IP 池；登录 Cookie → `requests.Session()`；JS 动态渲染 → 抓包 JSON 接口或 `Selenium`。"
      },
      {
        "type": "code",
        "source": "import re\nimport pandas as pd\n\ntop_movies = [(m[\"title\"], float(m[\"score\"])) for m in MOCK_DOUBAN_JSON if float(m[\"score\"]) >= 9.0]\nprint(\"高分动画电影:\", top_movies)\n\ndef parse_dividend_ratio(text, keyword):\n    s = str(text)\n    base_m = re.search(r\"(\\d+(?:\\.\\d+)?)(?=[送转派])\", s)\n    val_m = re.search(rf\"{keyword}(\\d+(?:\\.\\d+)?)\", s)\n    if base_m and val_m:\n        base, val = float(base_m.group(1)), float(val_m.group(1))\n        return round(val / base, 4) if base != 0 else 0.0\n    return 0.0\n\nrows = []\nfor item in MOCK_DIVIDEND_API[\"result\"][\"data\"]:\n    prof = item.get(\"IMPL_PLAN_PROFILE\", \"\")\n    rows.append({\n        \"股票代码\": item[\"SECURITY_CODE\"],\n        \"公司名称\": item[\"SECURITY_NAME_ABBR\"],\n        \"每股送股\": parse_dividend_ratio(prof, \"送\"),\n        \"每股转股\": parse_dividend_ratio(prof, \"转\"),\n        \"每股派息\": parse_dividend_ratio(prof, \"派\"),\n        \"每股收益\": item[\"BASIC_EPS\"],\n    })\n\ndf_div = pd.DataFrame(rows).drop_duplicates(subset=[\"股票代码\"], keep=\"first\").reset_index(drop=True)\ndf_div[\"每股收益\"] = df_div[\"每股收益\"].fillna(df_div[\"每股收益\"].mean())\nprint(\"\\n清洗后的分红数据表:\")\nprint(df_div)"
      }
    ]
  },
  {
    "id": "04",
    "shortTitle": "04 NumPy",
    "badge": "Ch04-05",
    "title": "NumPy 数值计算与矩阵分析",
    "filename": "04_NumPy数值计算与矩阵分析.ipynb",
    "cells": [
      {
        "type": "markdown",
        "source": "# 04 | NumPy 数值计算与矩阵分析\n\n> **对应章节**：第 4–5 章 NumPy 基础与数据分析编程 + 综合练习 03（全国各地区 GDP 分析 + 线性方程组求解）  \n> **高频必考点**：`ndarray` 与 `list` 区别、**视图 vs 副本**、**布尔索引**、**广播机制**、**`axis=0/1` 方向**、**`argsort()` 联动排名**。\n\n### `ndarray` vs `list` 核心区别（高频简答）\n1. **同质 vs 异质**：`ndarray` 所有元素必须同一 `dtype`；`list` 可混放任意类型。\n2. **内存与速度**：`ndarray` 内存连续存储 + 底层 C 语言实现，支持**免循环矢量化运算**与广播机制，比 `list` 循环快几十至上百倍。\n3. **核心属性**：`dtype`（数据类型）、`ndim`（维数）、`shape`（形状元组）、`size`（总元素数）；类型转换 `astype()` 总返回新副本。"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 1：布尔索引、花式索引与视图（View）vs 副本（Copy）\n\n**核心知识点与闭卷速记**：\n- **视图（View）**：共享底层内存，修改会污染原数组（普通切片、`reshape()`、`ravel()`、`transpose()`/`.T`）。\n- **副本（Copy）**：独立新内存，修改不影响原数组（`.copy()`、**布尔索引**、**花式索引**、`flatten()`、`astype()`）。\n- **布尔索引避坑**：多条件必须用位运算符 **`&`（与）、`|`（或）、`~`（非）**，且**每个条件必须加小括号 `()`**！\n- **`reshape()` vs `resize()`**：`reshape()` 返回新数组不改原数组；`resize()` 就地修改返回 `None`。"
      },
      {
        "type": "code",
        "source": "import numpy as np\n\nbanks = np.array([\"中国银行\", \"农业银行\", \"工商银行\", \"建设银行\"])\nclose_price = np.array([\n    [3.18, 3.20, 3.19, 3.22, 3.25],\n    [3.15, 3.14, -4.95, 3.18, 3.20],\n    [4.92, 4.95, 4.93, 4.98, 5.02],\n    [6.15, 6.18, 6.20, 6.17, 6.25],\n])\n\nclean_price = close_price.copy()\nclean_price[clean_price < 0] = 0.0\nprint(\"异常负值置零后:\\n\", clean_price)\n\nboc_icbc = clean_price[(banks == \"中国银行\") | (banks == \"工商银行\")]\nprint(\"\\n中行与工行收盘价:\\n\", boc_icbc)\nprint(\"花式索引重排银行:\", banks[[3, 0, 2]])\n\narr = np.arange(6)\nview_slice = arr[1:4]\nview_slice[0] = 99\nprint(\"切片是视图，修改后原数组变为:\", arr)"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 2：矢量化运算、广播机制（Broadcasting）与 `axis=0/1`\n\n**核心知识点与闭卷速记**：\n- **广播三步规则（从最右侧维度向左比对）**：① 维数少的左侧补 `1`；② 对应维度相等或至少一方为 `1` 即兼容，否则报 `ValueError`；③ 长度为 `1` 的维度自动逻辑扩展。例如 `(3, 4)` 与 `(3,)` 报错，必须把 `(3,)` 变形为 `(3, 1)`！\n- **`axis` 轴向口诀**：对二维矩阵，`axis=0` **沿纵轴跨行**（聚合得到每列统计值）；`axis=1` **沿横轴跨列**（聚合得到每行统计值）。\n- **无循环股票涨跌幅公式**：`(P[:, 1:] - P[:, :-1]) / P[:, :-1]`（分母是前期值 `P[:, :-1]`）。"
      },
      {
        "type": "code",
        "source": "P = np.array([\n    [10.0, 10.5, 10.2, 11.0],\n    [20.0, 19.6, 20.0, 20.8],\n    [50.0, 51.0, 52.0, 51.5],\n])\n\npct = np.round((P[:, 1:] - P[:, :-1]) / P[:, :-1], 4)\nstock_mean = P.mean(axis=1)\nday_mean = P.mean(axis=0)\ndev = P - stock_mean.reshape(-1, 1)\n\nprint(\"日涨跌幅矩阵:\\n\", pct)\nprint(\"每只股票均值 (axis=1):\", stock_mean)\nprint(\"每天市场均值 (axis=0):\", np.round(day_mean, 2))\nprint(\"广播去中心化矩阵:\\n\", np.round(dev, 3))"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 3：`sort()` vs `argsort()` 联动排名与矩阵转置（对应练习 03 任务一）\n\n**核心知识点与闭卷速记**：\n- `sort()` 返回排好序的**值**；`argsort()` 返回排序后元素在原数组中的**下标索引**（降序用 `np.argsort(-col)`）。\n- **商业价值（联动排序）**：因 `ndarray` 同质性，地区名与 GDP 数值需拆分存储；用 `argsort()` 拿到下标后，通过花式索引同步重排地区名与数值。\n- **转置**：`gdp_matrix.T`（或 `.transpose()`）实现“地区×年份”与“年份×地区”互换。"
      },
      {
        "type": "code",
        "source": "regions = np.array([\"广东\", \"江苏\", \"山东\", \"浙江\", \"重庆\"])\nyears = np.array([2019, 2020, 2021])\ngdp_matrix = np.array([\n    [107671.0, 110761.0, 124370.0],\n    [ 99632.0, 102719.0, 116364.0],\n    [ 71068.0,  73129.0,  83096.0],\n    [ 62352.0,  64613.0,  73516.0],\n    [ 23606.0,  25003.0,  27894.0],\n])\n\ncol_2021 = gdp_matrix[:, np.where(years == 2021)[0][0]]\ndesc_idx = np.argsort(-col_2021)\nfor rank, (reg, val) in enumerate(zip(regions[desc_idx], col_2021[desc_idx]), start=1):\n    print(f\"第{rank}名 - {reg} - {val:.1f}\")\n\ngdp_growth = np.round((gdp_matrix[:, 1:] - gdp_matrix[:, :-1]) / gdp_matrix[:, :-1], 3)\nprint(\"\\n2020-2021 增长率矩阵:\\n\", gdp_growth)\nprint(\"\\n转置矩阵 (行=年份, 列=地区) 形状:\", gdp_matrix.T.shape)"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 4：线性代数 —— 线性方程组 $Ax = b$ 解的判定与求解（对应练习 03 任务二）\n\n**核心知识点与闭卷速记**：\n- 矩阵乘法用 `A @ B` 或 `np.dot(A, B)`（`*` 是逐元素相乘）。\n- 构造增广矩阵 $B = [A \\mid b]$，利用 `np.linalg.matrix_rank()` 比较 $r(A)$、$r(B)$ 与未知数个数 $n$：\n  - $r(A) < r(B)$ → **无解**；\n  - $r(A) = r(B) = n$ → **唯一解**（调用 `np.linalg.solve(A, b)`）；\n  - $r(A) = r(B) < n$ → **无穷多解**（自由变量个数为 $n - r(A)$）。"
      },
      {
        "type": "code",
        "source": "def solve_linear_system(A, b):\n    A = np.array(A, dtype=float)\n    b = np.array(b, dtype=float).reshape(-1, 1)\n    n = A.shape[1]\n    aug = np.hstack((A, b))\n    rA = np.linalg.matrix_rank(A)\n    rB = np.linalg.matrix_rank(aug)\n    if rA < rB:\n        return \"无解\", None\n    elif rA == rB == n:\n        x = np.linalg.solve(A, b) if A.shape[0] == n else np.linalg.lstsq(A, b, rcond=None)[0]\n        return \"唯一解\", x.flatten()\n    else:\n        return f\"无穷多解(自由变量数={n - rA})\", None\n\nprint(\"方程组1:\", solve_linear_system([[2, 1], [1, -1]], [5, 1]))\nprint(\"方程组2:\", solve_linear_system([[1, 2], [2, 4]], [3, 7]))\nprint(\"方程组3:\", solve_linear_system([[1, 2], [2, 4]], [3, 6]))"
      }
    ]
  },
  {
    "id": "05",
    "shortTitle": "05 Pandas统计",
    "badge": "Ch06",
    "title": "Pandas 数据分析与商务统计建模",
    "filename": "05_Pandas数据分析与商务统计建模.ipynb",
    "cells": [
      {
        "type": "markdown",
        "source": "# 05 | Pandas 数据分析与商务统计建模\n\n> **对应章节**：第 6 章 Pandas 数据分析编程 + 综合练习 04（股票交易数据分析）+ 第 6 章全部 10 份统计分析源码  \n> **考情定位**：**全课程最高分值阵地（★★★★★）**，覆盖数据清洗、多表拼接、分组透视、时间序列以及描述统计/相关性/$t$ 检验/方差分析 ANOVA/多元线性回归。\n\n### 核心基础速记（`Series` / `DataFrame` / `loc` vs `iloc` / 读写）\n- **`Series` vs `DataFrame`**：`Series` 是一维带标签数组；`DataFrame` 是二维表格（行标签 `index` + 列标签 `columns`），各列可不同类型。\n- **`loc` vs `iloc`**：`loc` 按**标签名**选取，切片为**闭区间**（含终点）；`iloc` 按**整数位置**选取，切片为**左闭右开**（不含终点）。\n- **Excel/CSV 读写**：`pd.read_excel(..., sheet_name=0, index_col=...)`、`pd.read_csv(..., nrows=..., encoding='utf-8')`；导出加 `index=False` 避免写出无意义数字索引。"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 1：数据清洗全链路（去重、缺失值、IQR 异常值与类型转换）\n\n**核心知识点与闭卷速记**：\n- **修改生效陷阱**：`replace()`、`drop()`、`dropna()`、`fillna()`、`drop_duplicates()`、`rename()` 默认 `inplace=False`，必须重新赋值或传 `inplace=True`。\n- **缺失值策略**：关键主键缺失用 `dropna()`；偏态数值（如销售额）优先用**中位数**填充；分类字段用众数或 `'未知'`；时间序列用 `ffill()`/`bfill()`。\n- **异常值识别**：① 业务规则（负销量/负价格）；② **箱线图 IQR 法**（超出 $[Q_1 - 1.5\text{IQR},\\ Q_3 + 1.5\text{IQR}]$）；③ **$3\\sigma$ 原则**（超出 $[\\mu - 3\\sigma,\\ \\mu + 3\\sigma]$）。"
      },
      {
        "type": "code",
        "source": "import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\n    \"order_id\": [\"O01\", \"O02\", \"O02\", \"O03\", \"O04\", \"O05\", \"O06\", \"O07\", \"O08\"],\n    \"city\":     [\"重庆\", \"成都\", \"成都\", \"重庆\", None, \"上海\", \"成都\", \"上海\", \"重庆\"],\n    \"amount\":   [\"120\", \"150\", \"150\", \"135\", \"140\", \"bad_val\", \"160\", \"145\", \"9999\"],\n})\n\ndf = df.drop_duplicates(subset=[\"order_id\"], keep=\"first\").copy()\ndf[\"amount\"] = pd.to_numeric(df[\"amount\"], errors=\"coerce\")\ndf[\"amount\"] = df[\"amount\"].fillna(df[\"amount\"].median())\ndf[\"city\"] = df[\"city\"].fillna(\"未知\")\n\nQ1 = df[\"amount\"].quantile(0.25)\nQ3 = df[\"amount\"].quantile(0.75)\nIQR = Q3 - Q1\ndf_clean = df[(df[\"amount\"] >= Q1 - 1.5 * IQR) & (df[\"amount\"] <= Q3 + 1.5 * IQR)].reset_index(drop=True)\nprint(df_clean)"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 2：多表合并（`merge`/`concat`）、分组聚合（`groupby`）、透视表与排名\n\n**核心知识点与闭卷速记**：\n- **拼接三剑客对比**：`pd.merge()` 按**公共主键**横向关联（类似 SQL `JOIN`，默认 `how='inner'`，保留主表全量需写 `how='left'`）；`pd.concat()` 沿指定轴堆叠（`axis=0` 拼行，`axis=1` 拼列）；`df.join()` 按**行索引**横向左连接。\n- **`groupby` 机制**：**Split（拆分）→ Apply（应用）→ Combine（合并）**。\n- **`pivot_table`**：生成行×列二维交叉汇总表，内置 `fill_value` 和 `margins=True`（行列总计）。\n- **`rank()` 重复值规则**：`method='average'` 取平均排名（如 3.5）；`method='first'` 按出现顺序先后排名（3 和 4）。"
      },
      {
        "type": "code",
        "source": "df_sales = pd.DataFrame({\n    \"prod_id\": [\"P1\", \"P2\", \"P1\", \"P3\", \"P2\", \"P1\"],\n    \"city\":    [\"重庆\", \"重庆\", \"成都\", \"成都\", \"成都\", \"重庆\"],\n    \"month\":   [\"1月\", \"1月\", \"1月\", \"2月\", \"2月\", \"2月\"],\n    \"qty\":     [10, 20, 15, 20, 25, 12],\n})\ndf_prod = pd.DataFrame({\"prod_id\": [\"P1\", \"P2\", \"P3\"], \"price\": [100.0, 50.0, 80.0]})\n\ndf_merged = pd.merge(df_sales, df_prod, on=\"prod_id\", how=\"left\")\ndf_merged[\"revenue\"] = df_merged[\"qty\"] * df_merged[\"price\"]\n\ncity_agg = df_merged.groupby(\"city\").agg(\n    总销售额=(\"revenue\", \"sum\"),\n    订单数=(\"qty\", \"count\")\n).sort_values(by=\"总销售额\", ascending=False)\nprint(\"按城市分组汇总:\\n\", city_agg)\n\npivot = pd.pivot_table(\n    df_merged, values=\"revenue\", index=\"city\", columns=\"month\",\n    aggfunc=\"sum\", fill_value=0, margins=True\n)\nprint(\"\\n城市 × 月份 数据透视表:\\n\", pivot)\n\ns = pd.Series([80, 90, 90, 70])\nprint(\"\\nrank(average):\", s.rank(method=\"average\").tolist())\nprint(\"rank(first):\", s.rank(method=\"first\").tolist())"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 3：时间序列处理（`to_datetime` / `resample` / `rolling`，对应课件 Slide 97–99）\n\n**核心知识点与闭卷速记**：\n- 先用 `pd.to_datetime()` 转标准日期并 `set_index('date')`，即可直接按时间段切片（如 `df.loc['2024-01':'2024-02']`）。\n- **重采样 `resample()`**：改变时间频率（如日频转月频 `'ME'`/`'M'`），配合 `.first()` / `.last()` 计算每月首日开盘买入、末日收盘卖出的定投收益。\n- **滑动窗口 `rolling(window=n)`**：计算移动平均线（如 5 日均线 `MA5`）或滚动波动率。"
      },
      {
        "type": "code",
        "source": "dates = pd.date_range(\"2024-01-02\", periods=45, freq=\"B\")\nnp.random.seed(42)\nopens = np.round(10.0 + np.cumsum(np.random.normal(0.03, 0.2, len(dates))), 2)\ncloses = np.round(opens + np.random.normal(0.02, 0.15, len(dates)), 2)\n\ndf_ts = pd.DataFrame({\"date\": dates.strftime(\"%Y-%m-%d\"), \"open\": opens, \"close\": closes})\ndf_ts[\"date\"] = pd.to_datetime(df_ts[\"date\"])\ndf_ts = df_ts.set_index(\"date\").sort_index()\n\nmonthly_open = df_ts[\"open\"].resample(\"ME\").first()\nmonthly_close = df_ts[\"close\"].resample(\"ME\").last()\ntotal_profit = ((monthly_close - monthly_open) * 1000).sum()\ndf_ts[\"MA5\"] = df_ts[\"close\"].rolling(window=5).mean()\n\nprint(f\"每月买卖 1000 股累计收益: {total_profit:.2f} 元\")\nprint(df_ts.tail())"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 4：描述性统计、相关性分析与独立样本 $t$ 检验（对应源码 `6.1.3` / `6.2` / `6.4`）\n\n**核心知识点与闭卷速记**：\n- **分布形态**：**偏度 `skew()`**（正态 $\u0007pprox 0$，$>0$ 右偏长尾，$<0$ 左偏）；**峰度 `kurt()`**（$>0$ 尖峰陡峭/极端值多，$<0$ 平峰）。\n- **相关性**：**Pearson** 衡量线性相关（要求正态连续）；**Spearman** 基于秩次（适用非正态/单调关系）。注意：**相关显著（$p < 0.05$）不等于因果关系！**\n- **独立样本 $t$ 检验**：比较 **2 组**独立样本均值差异（`scipy.stats.ttest_ind(a, b)`）；**$p < 0.05$ 拒绝原假设 $H_0$，认为差异显著**。"
      },
      {
        "type": "code",
        "source": "from scipy.stats import pearsonr, ttest_ind\n\nyield_a = pd.Series([52, 55, 53, 56, 54, 58])\nyield_b = pd.Series([44, 46, 45, 47, 43, 45])\n\nprint(\"品种 A 描述统计:\\n\", yield_a.describe())\nprint(f\"偏度 skew = {yield_a.skew():.4f}, 峰度 kurt = {yield_a.kurt():.4f}\")\n\nr, p_corr = pearsonr(yield_a, yield_b)\nprint(f\"Pearson 相关系数 r = {r:.4f}, p = {p_corr:.4f}\")\n\nt_stat, p_t = ttest_ind(yield_a, yield_b)\nprint(f\"独立样本 t 检验: t = {t_stat:.4f}, p = {p_t:.6f} ->\", \"差异显著\" if p_t < 0.05 else \"无显著差异\")"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 5：单因素与双因素方差分析 ANOVA（对应源码 `6.3.2`–`6.3.4`）\n\n**核心知识点与闭卷速记**：\n- **适用场景**：检验一个或多个分类因素（通常 $\\ge 3$ 组水平）对连续因变量均值的影响是否显著（避免多次 $t$ 检验导致第一类错误膨胀）。\n- **核心方差分解公式（高频简答）**：\n  - 单因素：$SST = SSA + SSE$，$MSA = \frac{SSA}{m-1}$，$MSE = \frac{SSE}{nm-m}$，$F = \frac{MSA}{MSE}$；\n  - 双因素无交互：$SST = SSR + SSC + SSE$，误差自由度为 $(n-1)(m-1)$。\n- **代码避坑**：`statsmodels` 的 `ols('销量 ~ C(城市)', df)` 要求输入**长表**，二维宽表必须先用 `melt()` 或 `stack().reset_index()` 重塑！"
      },
      {
        "type": "code",
        "source": "from statsmodels.formula.api import ols\nfrom statsmodels.stats.anova import anova_lm\n\ncity_sales = pd.DataFrame({\n    \"北京\": [120, 125, 130, 122],\n    \"上海\": [140, 145, 138, 142],\n    \"重庆\": [100, 105, 102, 108],\n}, index=[\"1月\", \"2月\", \"3月\", \"4月\"])\n\ndf_long = city_sales.melt(var_name=\"城市\", value_name=\"销量\")\nmodel_oneway = ols(\"销量 ~ C(城市)\", data=df_long).fit()\nprint(\"单因素方差分析表:\\n\", anova_lm(model_oneway))\n\ndf_two = city_sales.stack().reset_index()\ndf_two.columns = [\"月份\", \"城市\", \"销量\"]\nmodel_twoway = ols(\"销量 ~ C(月份) + C(城市)\", data=df_two).fit()\nprint(\"\\n双因素方差分析表:\\n\", anova_lm(model_twoway))"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 6：多元线性回归建模与预测（对应源码 `6.5.3` / `6.5.4`）\n\n**核心知识点与闭卷速记**：\n- 标准 5 步：`corr()`/`pairplot` 预检 → 划分特征 `X` 与目标 `Y` → `LinearRegression().fit(X, Y)` → `score(X, Y)` 评估决定系数 $R^2$ → 解读 `coef_` 边际贡献并用 `predict()` 预测。\n- **高频坑点**：即使是一元线性回归，自变量 `X` 也必须是**二维 DataFrame**（如 `df[['广告费']]`），传一维 `Series` 会直接报 `ValueError`。"
      },
      {
        "type": "code",
        "source": "from sklearn.linear_model import LinearRegression\n\nad_df = pd.DataFrame({\n    \"电视广告\": [10, 20, 30, 40, 50, 60, 70, 80],\n    \"电梯广告\": [5,  8,  10, 12, 15, 18, 20, 22],\n    \"手机App\":  [15, 25, 30, 35, 45, 55, 65, 75],\n    \"销量\":     [28, 46, 58, 72, 91, 108, 125, 143],\n})\n\nX = ad_df[[\"电视广告\", \"电梯广告\", \"手机App\"]]\nY = ad_df[\"销量\"]\n\nmodel = LinearRegression()\nmodel.fit(X, Y)\n\nprint(f\"拟合优度 R²: {model.score(X, Y):.4f}\")\nprint(\"回归系数:\", dict(zip(X.columns, np.round(model.coef_, 4))))\nprint(f\"截距项: {model.intercept_:.4f}\")\npred = model.predict(pd.DataFrame([[50, 20, 60]], columns=X.columns))[0]\nprint(f\"新预算 [50, 20, 60] 预测销量: {pred:.2f}\")"
      }
    ]
  },
  {
    "id": "06",
    "shortTitle": "06 数据可视化",
    "badge": "Ch07-08",
    "title": "Matplotlib 与 PyEcharts 数据可视化",
    "filename": "06_Matplotlib与PyEcharts数据可视化实战.ipynb",
    "cells": [
      {
        "type": "markdown",
        "source": "# 06 | Matplotlib 与 PyEcharts 数据可视化\n\n> **对应章节**：第 7 章 Matplotlib + 第 8 章 PyEcharts + 综合练习 05（股票交易数据可视化）+ 第 11/12 章源码  \n> **考情定位**：可视化是商业案例大题最后一环的必得分板块；**直方图 vs 柱形图**、**中文乱码配置**、**次坐标轴 `twinx()`**、**商务图表选型原则**、**Matplotlib vs PyEcharts 对比** 均为简答高频题。\n\n### 商务图表选型五原则（简答题必背）\n1. **比较类**：柱形图 `bar`（类别少）、条形图 `barh`（类别多/名称长）、雷达图（多维综合画像）。\n2. **趋势类**：折线图 `plot`（变化斜率）、面积图 `stackplot`（累积体量）、玫瑰图（周期性）。\n3. **占比类**：饼图/圆环图 `pie`（类别 $\\le 6$ 项）、树状图 `squarify`（类别多时替代拥挤饼图）。\n4. **分布类**：**直方图 `hist`**（连续变量分箱频数，矩形无间隙，区别于柱形图）、**箱形图 `boxplot`**（五数概括 + 异常值 + 多组对比）。\n5. **关系类**：散点图 `scatter`（两变量）、气泡图（三变量）、**双轴组合图 `twinx()`**（不同量纲双指标联动）。"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 1：Matplotlib 2×2 股票多维分析仪表盘（对应练习 05 核心模板）\n\n**核心知识点与闭卷固定采分点**：\n- **Matplotlib 四层体系**：`Figure`（画布）→ `Axes`（坐标系/子图）→ `Axis`（坐标轴）→ `Artist`（所有可见图元）。\n- **中文与负号配置（必写两行）**：`plt.rcParams['font.sans-serif'] = ['Microsoft YaHei']` 与 `plt.rcParams['axes.unicode_minus'] = False`。\n- **`subplot(nrows, ncols, index)`**：编号**从 `1` 开始**（从左到右、从上到下）。\n- **`twinx()` 次坐标轴**：主轴和次轴须分别设置 `ylabel()` 与 `legend()` 并错开 `loc`（如 `'upper left'` 与 `'upper right'`）。\n- **保存顺序**：若要导出图片，必须**先 `plt.savefig(..., dpi=300)`，再 `plt.show()`**（反过来会保存空白图）。"
      },
      {
        "type": "code",
        "source": "import numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.linear_model import LinearRegression\n\nplt.rcParams[\"font.sans-serif\"] = [\"Microsoft YaHei\", \"SimHei\"]\nplt.rcParams[\"axes.unicode_minus\"] = False\n\nnp.random.seed(7)\ndays = np.arange(1, 31)\nclose = np.round(20 + np.cumsum(np.random.normal(0.1, 0.5, 30)), 2)\nvolume = np.random.randint(1000, 5000, 30)\nmkt_ret = np.random.normal(0.05, 1.2, 30)\nret_a = 1.2 * mkt_ret + np.random.normal(0, 0.4, 30)\nret_b = 0.8 * mkt_ret + np.random.normal(0.1, 0.6, 30)\nret_c = 0.5 * mkt_ret + np.random.normal(-0.05, 1.0, 30)\n\nfig = plt.figure(figsize=(12, 8))\n\nax1 = plt.subplot(2, 2, 1)\nax1.bar(days, volume, color=\"skyblue\", alpha=0.6, label=\"成交量(手)\")\nax1.set_ylabel(\"成交量(手)\")\nax1.legend(loc=\"upper left\")\nax1_r = ax1.twinx()\nax1_r.plot(days, close, color=\"r\", linewidth=2, marker=\"o\", markersize=3, label=\"收盘价(元)\")\nax1_r.set_ylabel(\"收盘价(元)\")\nax1_r.legend(loc=\"upper right\")\nplt.title(\"股票量价联动（双轴组合图）\")\n\nplt.subplot(2, 2, 2)\nX_m = mkt_ret.reshape(-1, 1)\nreg = LinearRegression().fit(X_m, ret_a)\nplt.scatter(mkt_ret, ret_a, color=\"coral\", edgecolor=\"k\", label=\"交易日样本\")\norder = np.argsort(mkt_ret)\nplt.plot(mkt_ret[order], reg.predict(X_m)[order], color=\"navy\", linewidth=2, label=\"线性趋势线\")\nplt.xlabel(\"大盘收益率(%)\")\nplt.ylabel(\"个股收益率(%)\")\nplt.title(\"个股与大盘相关性\")\nplt.legend()\nplt.grid(True, linestyle=\"dotted\")\n\nplt.subplot(2, 2, 3)\nplt.hist(ret_a, bins=10, color=\"c\", edgecolor=\"white\")\nplt.xlabel(\"日收益率(%)\")\nplt.ylabel(\"频数\")\nplt.title(\"日收益率分布直方图\")\nplt.grid(True, axis=\"y\", linestyle=\"dotted\")\n\nplt.subplot(2, 2, 4)\nplt.boxplot([ret_a, ret_b, ret_c], tick_labels=[\"股票A\", \"股票B\", \"股票C\"], showmeans=True)\nplt.ylabel(\"日收益率(%)\")\nplt.title(\"多股收益率箱形图\")\nplt.grid(True, axis=\"y\", linestyle=\"dotted\")\n\nplt.tight_layout()\nplt.show()\nprint(\"2×2 股票仪表盘绘制完成。\")"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 2：极坐标雷达图（首尾闭合）与 `squarify` 矩形树图（对应源码 `11.3.4` / `11.3.5`）\n\n**核心知识点与闭卷避坑**：\n- **雷达图首尾闭合**：`angles` 和 `values` 必须用 `np.concatenate((arr, [arr[0]]))` 追加首元素，否则极坐标多边形会出现缺口！\n- **矩形树图（Treemap）**：借助 `squarify.plot()` 以矩形面积和颜色展示多项目占比，需配 `plt.axis('off')` 隐藏坐标轴。"
      },
      {
        "type": "code",
        "source": "import squarify as sf\n\nmetrics = [\"盈利能力\", \"偿债能力\", \"成长能力\", \"营运能力\", \"估值性价比\"]\nvalues = [85, 78, 92, 80, 70]\n\nangles = np.linspace(0, 2 * np.pi, len(metrics), endpoint=False)\nangles = np.concatenate((angles, [angles[0]]))\nstats = np.concatenate((values, [values[0]]))\n\nfig = plt.figure(figsize=(11, 4.5))\n\nax1 = plt.subplot(1, 2, 1, projection=\"polar\")\nax1.plot(angles, stats, \"o-\", linewidth=2, label=\"企业A\")\nax1.fill(angles, stats, alpha=0.25)\nax1.set_thetagrids(angles[:-1] * 180 / np.pi, metrics)\nax1.set_title(\"企业多维财务雷达图\")\nax1.legend(loc=\"upper right\")\n\nplt.subplot(1, 2, 2)\ncities = [\"北京\", \"上海\", \"广州\", \"深圳\", \"重庆\", \"成都\"]\nsales = [520, 480, 360, 410, 290, 310]\nsf.plot(sizes=sales, label=cities, value=[f\"{v}万\" for v in sales], alpha=0.8, edgecolor=\"white\", linewidth=2)\nplt.axis(\"off\")\nplt.title(\"各城市销售额矩形树图\")\n\nplt.tight_layout()\nplt.show()\nprint(\"雷达图与矩形树图绘制完成。\")"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 3：PyEcharts 交互式商业图表与 `Tab` 网页集成（对应第 8 章 & 第 12 章源码）\n\n**核心知识点与闭卷速记**：\n- **PyEcharts vs Matplotlib**：Matplotlib 输出静态图（PNG/PDF）、偏科研；PyEcharts 基于 JS **ECharts**，输出交互式 HTML 网页、天然支持中文、内置商业主题与漏斗/水球/仪表盘/词云/K 线/地图。\n- **7 大全局配置项 `set_global_opts()`（口诀：标轴图提工视缩）**：`TitleOpts`、`AxisOpts`、`LegendOpts`、`TooltipOpts`（`{a}`系列/`{b}`类目/`{c}`数值）、`ToolboxOpts`、`VisualMapOpts`、`DataZoomOpts`。\n- **数据格式铁律**：`Series` 须 `.tolist()`；漏斗图/词云图传二元组列表；水球图传 `0~1` 小数列表；**K 线图严格按 `[开盘 open, 收盘 close, 最低 lowest, 最高 highest]` 顺序**！"
      },
      {
        "type": "code",
        "source": "import os, tempfile\nfrom pyecharts.charts import Funnel, WordCloud, Kline, Tab\nfrom pyecharts import options as opts\nfrom pyecharts.globals import ThemeType\n\nstages = [\"浏览商品\", \"加入购物车\", \"生成订单\", \"支付订单\", \"完成交易\"]\ncounts = [10000, 4200, 2100, 1500, 1380]\n\nfunnel = (\n    Funnel(init_opts=opts.InitOpts(theme=ThemeType.LIGHT))\n    .add(\"转化环节\", [list(z) for z in zip(stages, counts)], sort_=\"descending\", gap=6)\n    .set_global_opts(\n        title_opts=opts.TitleOpts(title=\"电商流量转化漏斗\"),\n        tooltip_opts=opts.TooltipOpts(trigger=\"item\", formatter=\"{a}<br/>{b}: {c}\"),\n    )\n)\n\nwords = [(\"干货满满\", 320), (\"求链接\", 280), (\"保姆级教程\", 210), (\"太快了\", 165), (\"已三连\", 150), (\"避坑\", 120)]\nwc = (\n    WordCloud()\n    .add(\"\", words, word_size_range=[14, 60], shape=\"circle\")\n    .set_global_opts(title_opts=opts.TitleOpts(title=\"评论高频词云\"))\n)\n\nk_dates = [\"2024-06-03\", \"2024-06-04\", \"2024-06-05\", \"2024-06-06\"]\nk_ohlc = [\n    [10.2, 10.8, 10.0, 11.0],\n    [10.8, 10.5, 10.3, 11.1],\n    [10.5, 11.2, 10.4, 11.4],\n    [11.2, 11.6, 11.0, 11.8],\n]\nkline = (\n    Kline()\n    .add_xaxis(k_dates)\n    .add_yaxis(\"日K线\", k_ohlc)\n    .set_global_opts(\n        title_opts=opts.TitleOpts(title=\"股票日K线走势\"),\n        yaxis_opts=opts.AxisOpts(is_scale=True),\n        datazoom_opts=[opts.DataZoomOpts(type_=\"slider\")],\n        toolbox_opts=opts.ToolboxOpts(is_show=True),\n    )\n)\n\nout_html = os.path.join(tempfile.gettempdir(), \"pyecharts_report.html\")\ntab = Tab()\ntab.add(funnel, \"流量转化漏斗\")\ntab.add(wc, \"评论舆情词云\")\ntab.add(kline, \"股票K线走势\")\ntab.render(out_html)\nprint(\"PyEcharts 集成网页已生成:\", out_html)"
      }
    ]
  },
  {
    "id": "07",
    "shortTitle": "07 60分大题",
    "badge": "考前冲刺",
    "title": "期末 60 分商业案例全链路与高频避坑",
    "filename": "07_期末60分商业案例大题与易错题专项训练.ipynb",
    "cells": [
      {
        "type": "markdown",
        "source": "# 07 | 期末 60 分商业案例全链路与高频避坑对照\n\n> **考前冲刺压轴手册**：集中汇总全书 10 大最高频闭卷易错点标准代码、《练习 06 短视频平台数据综合分析》端到端可运行全链路（含 `jieba` 词频统计），以及期末 60 分商业案例设计大题的**五步满分答题模板**。"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 1：全书 10 大高频笔试易错点（标准正确写法速览）\n\n这 10 个细节覆盖闭卷手写代码与改错题 90% 的失分点：\n1. 浮点数禁止直接 `==` 比较（用 `abs(a - b) < 1e-9`）\n2. 空集合必须用 `set()`（`{}` 是空字典）\n3. JSON 输出中文必须加 `ensure_ascii=False`\n4. NumPy/Pandas 布尔多条件必须用 `& | ~` 且**每条件加括号**\n5. 二维数组 `axis=0` 按列、`axis=1` 按行\n6. 广播 `(N, M)` 减 `(N,)` 须先 `reshape(-1, 1)`\n7. `replace`/`drop`/`fillna` 需重新赋值或 `inplace=True`\n8. `iloc` 左闭右开 vs `loc` 闭区间\n9. `LinearRegression.fit(X, Y)` 的 `X` 必须是二维 DataFrame（双括号 `df[['col']]`）\n10. 极坐标雷达图角度与数值必须首尾闭合"
      },
      {
        "type": "code",
        "source": "import json\nimport numpy as np\nimport pandas as pd\nfrom sklearn.linear_model import LinearRegression\n\nprint(\"1. 浮点安全比较:\", abs((0.1 + 0.2) - 0.3) < 1e-9)\n\nempty_set = set()\nempty_set.add(\"600519\")\nprint(\"2. 空集合必须用 set():\", empty_set)\n\nprint(\"3. JSON保留中文:\", json.dumps({\"城市\": \"重庆\"}, ensure_ascii=False))\n\narr = np.array([5, 12, 18, 25, 30])\nprint(\"4. 布尔多条件用 & 且加括号:\", arr[(arr > 10) & (arr < 25)])\n\nprices = np.array([[10.0, 12.0, 14.0], [20.0, 22.0, 24.0]])\nprint(\"5. 每只股票(每行)均值用 axis=1:\", prices.mean(axis=1))\n\nrow_means = prices.mean(axis=1).reshape(-1, 1)\nprint(\"6. 广播去中心化需 reshape(-1, 1):\\n\", prices - row_means)\n\ndf = pd.DataFrame({\"status\": [\"异常\", \"正常\"]})\ndf[\"status\"] = df[\"status\"].replace(\"异常\", \"待核查\")\nprint(\"7. replace 需重新赋值或 inplace=True:\", df[\"status\"].tolist())\n\ndf_idx = pd.DataFrame({\"v\": [10, 20, 30, 40]}, index=[0, 1, 2, 3])\nprint(\"8. iloc 左闭右开(3行) vs loc 闭区间(4行):\", len(df_idx.iloc[0:3]), \"vs\", len(df_idx.loc[0:3]))\n\ndf_reg = pd.DataFrame({\"ad\": [1, 2, 3, 4], \"sales\": [3, 5, 7, 9]})\nreg = LinearRegression().fit(df_reg[[\"ad\"]], df_reg[\"sales\"])\nprint(\"9. 线性回归 X 必须二维 df[['ad']], 斜率:\", round(float(reg.coef_[0]), 2))\n\nangles = np.linspace(0, 2 * np.pi, 5, endpoint=False)\nangles_closed = np.concatenate((angles, [angles[0]]))\nprint(\"10. 雷达图首尾闭合长度:\", len(angles_closed))"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 2：期末 60 分大题端到端原型 —— 短视频平台数据综合分析（对应练习 06）\n\n**大题第 4 小问（30 分核心）写作心法**：\n不要只写“清洗数据、做相关性分析、画词云”这种笼统功能说明，要像下面这段代码一样，把 **去重 → “1.5万”转数值 → 异常过滤 → `pd.cut` 分层 → `merge` 关联 → `groupby` 对比 → `pearsonr` 检验 → `jieba` 分词词频统计** 逐行写清楚（考场按顺序标行号 `1, 2, 3...` 即可拿满分）。"
      },
      {
        "type": "code",
        "source": "import jieba\nfrom collections import Counter\nfrom scipy.stats import pearsonr\n\nraw_acc = pd.DataFrame({\n    \"account_id\": [\"A01\", \"A02\", \"A03\", \"A04\", \"A04\"],\n    \"fans_raw\":   [\"120万\", \"25.5万\", \"8500\", \"3.2万\", \"3.2万\"],\n})\n\nraw_vid = pd.DataFrame({\n    \"video_id\":     [\"V1\", \"V2\", \"V3\", \"V4\", \"V5\"],\n    \"account_id\":   [\"A01\", \"A02\", \"A03\", \"A04\", \"A01\"],\n    \"duration_sec\": [90, 75, 180, 60, 120],\n    \"play_raw\":     [\"50万\", \"12万\", \"0\", \"2.5万\", \"30万\"],\n    \"like_num\":     [15000, 6000, 10, 1500, 9000],\n    \"comment_num\":  [1200, 600, 2, 180, 800],\n    \"comment_text\": [\n        \"干货满满求链接讲解很清楚\",\n        \"节奏刚好干货满满已三连\",\n        \"无效视频\",\n        \"保姆级教程太实用了求链接\",\n        \"讲解太快了没看懂求慢速教程\",\n    ],\n})\n\ndef parse_cn_num(s):\n    text = str(s).strip()\n    if \"万\" in text:\n        return int(float(text.replace(\"万\", \"\")) * 10000)\n    if \"亿\" in text:\n        return int(float(text.replace(\"亿\", \"\")) * 1e8)\n    return int(float(text))\n\nclean_acc = raw_acc.drop_duplicates(subset=[\"account_id\"], keep=\"first\").copy()\nclean_acc[\"fans_num\"] = clean_acc[\"fans_raw\"].apply(parse_cn_num)\nclean_acc[\"account_tier\"] = pd.cut(\n    clean_acc[\"fans_num\"], bins=[-1, 49999, 499999, float(\"inf\")], labels=[\"尾部\", \"腰部\", \"头部\"]\n).astype(str)\n\nclean_vid = raw_vid.drop_duplicates(subset=[\"video_id\"], keep=\"first\").copy()\nclean_vid[\"play_num\"] = clean_vid[\"play_raw\"].apply(parse_cn_num)\nclean_vid = clean_vid[clean_vid[\"play_num\"] > 0].copy()\nclean_vid[\"interact_rate\"] = (clean_vid[\"like_num\"] + clean_vid[\"comment_num\"]) / clean_vid[\"play_num\"]\n\ndf_all = pd.merge(clean_vid, clean_acc, on=\"account_id\", how=\"left\")\nprint(\"各层级账号平均互动率:\\n\", df_all.groupby(\"account_tier\")[\"interact_rate\"].mean().round(4))\n\nr_val, p_val = pearsonr(df_all[\"duration_sec\"], df_all[\"interact_rate\"])\nprint(f\"\\n视频时长与互动率相关性: r = {r_val:.4f}, p = {p_val:.4f}\")\n\nall_comments = \"\".join(df_all[\"comment_text\"])\nwords = [w for w in jieba.lcut(all_comments) if len(w) > 1]\nprint(\"\\n评论高频词 Top 8:\", Counter(words).most_common(8))"
      },
      {
        "type": "markdown",
        "source": "---\n## 模块 3：期末 60 分商业案例设计大题 —— 五步满分答题框架\n\n1. **第一步：提炼管理问题（6–8 分）**\n   - 紧扣题干提炼 4–5 个可量化问题，按“**现状摸底 → 结构对比 → 归因相关 → 时间趋势 → 文本舆情**”展开。\n2. **第二步：数据处理逻辑流程图 + 文字说明（8–10 分）**\n   - 必须画图 + 每步说明：`问题与指标定义 → 多源数据获取（爬虫/CSV/数据库）→ 数据清洗与预处理 → 结构化分表存储 → 多维统计建模 → 可视化与决策应用`。\n3. **第三步：各阶段数据结构设计（8–10 分）**\n   - 写清**实体名 + 字段名 + 数据类型**（`int`/`float`/`str`/`datetime`），体现获取→清洗→分析的结构演进；相同阶段直接注明“**同【XX阶段】**”省时。\n4. **第四步：核心环节带行号精细伪代码（30 分重中之重）**\n   - 严禁只写笼统功能说明！按顺序标行号 `1, 2, 3...`，写清 `requests`/解析、`dropna`/`fillna`/`merge`/`groupby`、`pearsonr`/`anova_lm`/`LinearRegression`、`plt`/`pyecharts`。\n5. **第五步：基于设想结果的商业管理建议（6–8 分）**\n   - 采用“*假设分析结果显示…… → 业务归因 → 具体可执行措施*”句式，与第一步的 4–5 个管理问题逐一闭环呼应。"
      }
    ]
  }
];
