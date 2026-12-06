---
id: hw1
title: 作业 01 · 成绩管理系统（Python 基础语法综合练习）
kicker: HW 01 · 综合实战
stars: ★★★★☆ 关联 Unit 01 + Unit 02
tags:
  - 🧱 关联 Unit 01 基础语法
  - 📁 关联 Unit 02 函数与文件
  - 💾 三表持久化
  - 📝 期末案例建模练手
materials:
  - ../courseware/01-成绩管理系统-python基础语法部分综合练习.docx | 作业 01 需求文档（原始 Word DOCX）
  - ../markdown/练习01-成绩管理系统-Python基础语法综合练习.md | 作业 01 文本版（Markdown）
---

# 📋 作业总览与知识点关联

## 作业定位与期末大题映射 ★★★★★

> **实战价值提示**：《作业 01 · 成绩管理系统》是本课程**第一个全链路系统设计与编程综合实战**，直接对应期末闭卷笔试 **60 分商业案例分析与系统设计大题**的标准范式——涵盖**需求拆解 → 文件/内存双层数据结构设计 → 完整性约束校验 → 核心模块精细伪代码（30 分）→ 统计汇总输出**。吃透本作业，即可打通 Unit 01（基础语法与组合数据类型）与 Unit 02（函数、文件与异常处理）的全部实战壁垒。

### 系统四大模块与三表持久化联动架构

```mermaid
flowchart TD
  subgraph MOD["四大核心业务模块（窗口 Tkinter / 网页 Flask·Django 任选）"]
    direction LR
    M1["1. 学生信息管理<br/>增删改查 / 学号不可改"]:::s4
    M2["2. 课程信息管理<br/>增删改查 / 课程号不可改"]:::s4
    M3["3. 成绩信息管理<br/>选课 / 批量录入与暂存 / 补录 / 单删"]:::s5
    M4["4. 统计分析模块<br/>个人成绩单 / 课程五级分段统计"]:::s5
  end

  subgraph DB["同目录相对路径持久化层（TXT 内部格式 · *.dat / *.csv）"]
    direction LR
    F1[("student.dat<br/>主键：学号(8位)")]:::db
    F2[("course.dat<br/>主键：课程号(8位)")]:::db
    F3[("score.dat<br/>复合键：(学号, 课程号)")]:::db
  end

  M1 <-->|"增删改即刻写盘"| F1
  M2 <-->|"增删改即刻写盘"| F2
  M3 <-->|"外键校验 + 读写"| F3
  F1 -.->|"校验学号/姓名存在"| M3
  F2 -.->|"校验课程号/名称存在"| M3
  F1 -->|"关联专业/学院"| M4
  F2 -->|"关联学分"| M4
  F3 -->|"聚合计算/五级分桶"| M4

  classDef s5 fill:#fef2f2,stroke:#b91c1c,stroke-width:2px,color:#7f1d1d,font-weight:bold
  classDef s4 fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f,font-weight:bold
  classDef db fill:#e6f0ef,stroke:#0f3d3e,stroke-width:1.5px,color:#092627,font-weight:bold
```

## 与前置知识点显式关联表 ★★★★★

| 作业业务环节 | 关联单元 | 精确对应前置知识点 | 本作业中的落地方式 |
| :--- | :---: | :--- | :--- |
| **编码格式与字段校验** | **Unit 01** | 字符串 `str` 切片、`len()`、`isdigit()`、`startswith()`、成员检测 `in` | 校验 8 位学号（前 4 位年份 + 后 4 位顺序号）、8 位课程号前缀（`JCKC/ZYBX/ZYXX/BYSJ`）、性别（`男/女/M/F`） |
| **内存核心容器设计** | **Unit 01** | 字典 `dict`、不可变元组 `tuple`、列表 `list` | `students`/`courses` 用字典嵌套字典实现 O(1) 主键检索；`scores` 用不可变元组 `(学号, 课程号)` 作复合键天然防重复选课 |
| **查询筛选与五级统计** | **Unit 01** | `if-elif-else` 分支、`for`/`while` 循环、列表推导式、`max()`/`min()`/`sum()` | 按专业/学院批量查学生、个人成绩单极值与均分、课程五级分段（优秀/良好/中等/及格/不及格）人数统计 |
| **成绩单与统计表对齐** | **Unit 01** | 字符串 `format()` 格式控制标记（对齐、宽度、`.2f` 定点小数） | 输出定点 2 位小数成绩、对齐打印个人成绩单与课程分段人数表 |
| **模块化与参数设计** | **Unit 02** | 函数 `def` 封装、参数传递、多返回值（元组解包）、局部变量与作用域 | 将增删改查、选课、批量录入、统计分析拆分为高内聚独立函数，返回 `(ok, msg)` 状态元组 |
| **三表文件持久化** | **Unit 02** | 文件读写 `open()`、`with` 上下文管理器、`r`/`w` 模式、`utf-8` 编码、`csv` 模块与相对路径 | 读写同目录下的 `student.dat`、`course.dat`、`score.dat`；所有增删改操作**即刻生效写回文件** |
| **容错与输入健壮性** | **Unit 02** | `try-except-else-finally` 异常处理（`FileNotFoundError`、`ValueError`、`KeyError`） | 首次启动数据文件不存在时自动初始化空表；捕获非法数字成绩（非浮点或超出 `0~100`）防止程序崩溃 |

## 总体工程与界面规范 ★★★

- **存储格式与路径**：所有数据保存在数据文件中，文件内部为 **TXT 纯文本格式**（推荐逗号分隔），文件名后缀统一为 `*.dat`（或 `*.csv`），即 `student.dat`、`course.dat`、`score.dat`；整个系统存于同一文件夹，**文件路径必须使用相对路径**（如 `./student.dat`）。
- **实时持久化原则**：学生、课程、成绩的**增加、删除、修改结果必须即刻生效保存在数据文件中**；数据查询既可将数据文件装入内存检索，也可直接逐行检索数据文件。
- **编程界面要求（二选一）**：
  1. **窗口桌面界面**：如 Python 内置 `Tkinter` 图形界面；
  2. **网页 Web 界面**：如 Python `Django`、`Flask`、`Pyramid` 等 Web 框架。

---

# 🗂️ 需求与三表数据结构

## 一、持久化文件三表结构规范（`*.dat` / `*.csv`） ★★★★★

### 1. 学生数据表（`student.dat`）

| 字段名 | 数据类型与长度 | 主键 / 约束 | 业务规则与示例 |
| :--- | :---: | :---: | :--- |
| **学号** | 字符型（8 位） | **主键（不可修改）** | 前 4 位为入学年份 + 后 4 位为顺序号，如 `20200001` |
| **姓名** | 字符型（20 位） | 必填 | 中英文均可，如 `李中华` |
| **性别** | 字符型（4 位） | 枚举约束 | 仅允许 `男`/`女` 或 `M`/`F` |
| **出生日期** | 日期型（10 位） | 格式约束 | `YYYY-MM-DD`，如 `2002-05-01` |
| **专业** | 字符型（20 位） | 必填 | 支持按专业批量查询所有学生（列表展示） |
| **学院** | 字符型（20 位） | 必填 | 支持按学院批量查询所有学生（列表展示） |

### 2. 课程数据表（`course.dat`）

| 字段名 | 数据类型与长度 | 主键 / 约束 | 业务规则与示例 |
| :--- | :---: | :---: | :--- |
| **课程号** | 字符型（8 位） | **主键（不可修改）** | 前 4 位为课程类别代号 + 后 4 位顺序号，如 `ZYBX0001` |
| **课程名称** | 字符型（20 位） | 必填 | 中英文均可，如 `C语言程序设计`；支持按课程名查询 |
| **学分** | 整型（`int`） | 正整数约束 | 参与学生个人成绩单输出（如 `4`） |

> **课程号前 4 位类别代号清单（必背）**：
> - `JCKC`：基础课程
> - `ZYBX`：专业必修
> - `ZYXX`：专业选修
> - `BYSJ`：毕业设计

### 3. 成绩数据表（`score.dat`）

| 字段名 | 数据类型与长度 | 键与参照完整性约束 | 业务规则与示例 |
| :--- | :---: | :---: | :--- |
| **学号** | 字符型（8 位） | **复合主键 + 外键** | 必须在 `student.dat` 中存在，且与姓名一致；**修改成绩时不可修改** |
| **姓名** | 字符型（20 位） | 冗余外键一致 | 必须与学生表中对应学号的姓名一致 |
| **课程号** | 字符型（8 位） | **复合主键 + 外键** | 必须在 `course.dat` 中存在，且与课程名称一致；**修改成绩时不可修改** |
| **课程名称** | 字符型（20 位） | 冗余外键一致 | 必须与课程表中对应课程号的课程名称一致 |
| **成绩** | 定点实数（2 位小数） | 数值区间约束 | 保留 2 位小数（如 `92.50`）；选课后待录阶段可暂为空（`None` / `""`） |
| **日期** | 日期型（10 位） | 自动/手动更新 | 记录**成绩录入时或最后一次修改时的日期**（`YYYY-MM-DD`） |

---

## 二、业务完整性与操作红线约束 ★★★★★

| 约束类别 | 核心业务红线 | 违背后果与防御措施 |
| :--- | :--- | :--- |
| **主键不可变性** | 学生表**学号不可改**；课程表**课程号不可改**；成绩表**学生和课程信息不可改**（只能改成绩并更新日期） | 防止三表关联断裂；更新函数接口禁止修改主键值 |
| **外键存在性校验** | 写入或补录 `score.dat` 前，必须校验 `(学号, 姓名)` 在学生表存在、`(课程号, 课程名称)` 在课程表存在 | 杜绝“幽灵学生/幽灵课程”脏数据；优先按学号/课程号从主表自动带出姓名/课程名 |
| **删除保护规则** | 成绩信息删除**一次只能删除一条，不支持批量删除**（须同时输入学号和课程号精准定位） | 防止误操作清空整门课成绩；删除学生/课程前建议检查 `score.dat` 是否存在关联记录 |
| **即刻持久化** | 任何增、删、改完成后立即将最新数据写回对应 `.dat` 文件 | 防止程序异常退出导致内存修改丢失 |

---

## 三、内存运行层数据结构选型（Python 组合类型） ★★★★

> **期末大题拿分要点**：不仅要写出文件表字段，还要明确**内存加载后的 Python 容器选型及理由**。

```python
  # 1. 学生表内存结构：字典嵌套字典 {学号: {属性字典}}
  # 理由：以 8 位学号为键，实现 O(1) 主键查重、修改与删除
students = {
    "20200001": {
        "name": "李中华",
        "gender": "男",
        "birth": "2002-05-01",
        "major": "信息管理",
        "college": "经管学院"
    }
}

  # 2. 课程表内存结构：字典嵌套字典 {课程号: {属性字典}}
courses = {
    "ZYBX0001": {
        "course_name": "C语言程序设计",
        "credit": 4
    }
}

  # 3. 成绩/选课表内存结构：以不可变元组 (学号, 课程号) 为复合主键的字典
  # 理由：元组可哈希，天然保证“同一学生同一课程”唯一性，防止重复选课
scores = {
    ("20200001", "ZYBX0001"): {
        "stu_id": "20200001",
        "stu_name": "李中华",
        "course_id": "ZYBX0001",
        "course_name": "C语言程序设计",
        "score": 92.50,          # 选课未录入成绩时为 None
        "date": "2026-06-20"
    }
}
```

### 两种数据查询模式对比

| 查询方式 | 实现机制 | 优点 | 缺点与适用场景 |
| :--- | :--- | :--- | :--- |
| **装入内存查询（推荐）** | 启动时将 `.dat` 全部读入 `dict`，查询直接遍历内存字典 | 检索速度极快（主键 O(1)），便于多表联合统计分析 | 占用少量内存；适用于中小型教务数据与高频交互 |
| **直接检索数据文件** | 每次查询 `with open()` 逐行扫描 `.dat` 匹配条件 | 内存占用恒为 O(1)，始终读取磁盘最新状态 | 磁盘 I/O 频繁，多表联查代码繁琐；适用于超大日志文件 |

---

# 💻 核心模块编程逻辑与伪代码

> **写作规范**：以下 4 个核心模块均按期末 **30 分编程逻辑/伪代码大题**高分标准编写，包含**参数校验、外键联动、边界处理、文件即刻持久化与格式化输出**。

## 模块一：数据加载与持久化保存（相对路径 + 异常处理） ★★★★★

```python
import csv
import os
from datetime import date

  # 统一相对路径常量（三表均与程序同目录）
STU_FILE = "student.dat"
CRS_FILE = "course.dat"
SCR_FILE = "score.dat"

def load_students(filepath=STU_FILE):
    students = {}
    if not os.path.exists(filepath):
        return students
    try:
        with open(filepath, "r", encoding="utf-8", newline="") as f:
            reader = csv.DictReader(f)
            for row in reader:
                sid = row["stu_id"].strip()
                students[sid] = {
                    "name": row["name"].strip(),
                    "gender": row["gender"].strip(),
                    "birth": row["birth"].strip(),
                    "major": row["major"].strip(),
                    "college": row["college"].strip(),
                }
    except (OSError, KeyError) as e:
        print(f"读取学生文件失败：{e}")
    return students

def save_students(students, filepath=STU_FILE):
    fields = ["stu_id", "name", "gender", "birth", "major", "college"]
    with open(filepath, "w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        for sid, info in students.items():
            writer.writerow({"stu_id": sid, **info})

def load_courses(filepath=CRS_FILE):
    courses = {}
    if not os.path.exists(filepath):
        return courses
    with open(filepath, "r", encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            cid = row["course_id"].strip()
            courses[cid] = {
                "course_name": row["course_name"].strip(),
                "credit": int(row["credit"])
            }
    return courses

def save_courses(courses, filepath=CRS_FILE):
    fields = ["course_id", "course_name", "credit"]
    with open(filepath, "w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        for cid, info in courses.items():
            writer.writerow({"course_id": cid, **info})

def load_scores(filepath=SCR_FILE):
    scores = {}
    if not os.path.exists(filepath):
        return scores
    with open(filepath, "r", encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            key = (row["stu_id"].strip(), row["course_id"].strip())
            raw_score = row["score"].strip()
            scores[key] = {
                "stu_id": key[0],
                "stu_name": row["stu_name"].strip(),
                "course_id": key[1],
                "course_name": row["course_name"].strip(),
                "score": round(float(raw_score), 2) if raw_score != "" else None,
                "date": row["date"].strip()
            }
    return scores

def save_scores(scores, filepath=SCR_FILE):
    fields = ["stu_id", "stu_name", "course_id", "course_name", "score", "date"]
    with open(filepath, "w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        for rec in scores.values():
            out = rec.copy()
            out["score"] = f"{rec['score']:.2f}" if rec["score"] is not None else ""
            writer.writerow(out)
```

---

## 模块二：学生与课程信息管理（增删改查 + 编码校验） ★★★★

```python
VALID_COURSE_PREFIX = ("JCKC", "ZYBX", "ZYXX", "BYSJ")

  # ---------- 1. 学生信息增删改查 ----------
def add_student(students, stu_id, name, gender, birth, major, college):
    # 校验：学号 8 位数字（前4位入学年份+后4位顺序号）、主键唯一、性别合法
    if len(stu_id) != 8 or not stu_id.isdigit():
        return False, "学号必须为 8 位数字（前4位年份+后4位顺序号）"
    if stu_id in students:
        return False, f"学号 {stu_id} 已存在"
    if gender not in ("男", "女", "M", "F"):
        return False, "性别仅允许 男/女 或 M/F"
    students[stu_id] = {
        "name": name, "gender": gender, "birth": birth,
        "major": major, "college": college
    }
    save_students(students)   # 即刻写盘生效
    return True, "学生录入成功"

def update_student(students, stu_id, **new_fields):
    if stu_id not in students:
        return False, "学生不存在"
    # 硬约束：学号不可修改，仅允许更新其余属性字段
    allowed = {"name", "gender", "birth", "major", "college"}
    for k, v in new_fields.items():
        if k in allowed and v is not None:
            students[stu_id][k] = v
    save_students(students)
    return True, "学生信息修改成功"

def delete_student(students, scores, stu_id):
    if stu_id not in students:
        return False, "学生不存在"
    # 参照完整性保护：若成绩表存在关联记录则阻止删除
    if any(sid == stu_id for sid, _ in scores):
        return False, "该学生存在选课/成绩记录，禁止直接删除"
    del students[stu_id]
    save_students(students)
    return True, "学生删除成功"

def query_students(students, field, keyword):
    # 支持：field='name'（按姓名查单个）、field='major'（按专业查列表）、field='college'（按学院查列表）
    return [{"stu_id": sid, **info}
            for sid, info in students.items() if info.get(field) == keyword]

  # ---------- 2. 课程信息增删改查 ----------
def add_course(courses, course_id, course_name, credit):
    # 校验：课程号 8 位（前4位类别代号 + 后4位数字顺序号）、学分为正整数
    if len(course_id) != 8 or course_id[:4] not in VALID_COURSE_PREFIX or not course_id[4:].isdigit():
        return False, "课程号格式错误（示例：ZYBX0001）"
    if course_id in courses:
        return False, f"课程号 {course_id} 已存在"
    if not isinstance(credit, int) or credit <= 0:
        return False, "学分必须为正整数"
    courses[course_id] = {"course_name": course_name, "credit": credit}
    save_courses(courses)
    return True, "课程录入成功"

def update_course(courses, course_id, course_name=None, credit=None):
    if course_id not in courses:
        return False, "课程不存在"
    # 硬约束：课程号不可修改
    if course_name is not None:
        courses[course_id]["course_name"] = course_name
    if credit is not None:
        courses[course_id]["credit"] = int(credit)
    save_courses(courses)
    return True, "课程修改成功"

def query_course_by_name(courses, course_name):
    for cid, info in courses.items():
        if info["course_name"] == course_name:
            return {"course_id": cid, **info}
    return None
```

---

## 模块三：选课管理、批量/补录成绩与单条删除 ★★★★★

```python
  # ---------- 1. 学生视角选课信息管理 ----------
def enroll_courses_for_student(students, courses, scores, stu_id, selected_cids):
    if stu_id not in students:
        return False, "学号在学生表中不存在"
    stu_name = students[stu_id]["name"]
    added = 0
    for cid in selected_cids:
        if cid not in courses:
            continue
        key = (stu_id, cid)
        if key not in scores:   # 元组主键防重复选课
            scores[key] = {
                "stu_id": stu_id,
                "stu_name": stu_name,
                "course_id": cid,
                "course_name": courses[cid]["course_name"],
                "score": None,
                "date": ""
            }
            added += 1
    save_scores(scores)
    return True, f"选课提交成功，新增 {added} 门课程"

  # ---------- 2. 按课程批量录入成绩（支持暂存 SAVE） ----------
def batch_input_scores(courses, scores, course_name):
    # Step 1：按课程名称自动检索课程号
    crs = query_course_by_name(courses, course_name)
    if crs is None:
        print("课程号不存在，请重新输入课程名称！")
        return False
    cid = crs["course_id"]
    today = date.today().isoformat()   # 默认当前日期 YYYY-MM-DD

    # Step 2：检索所有选修该课程的学生记录
    enrolled_keys = [k for k in scores if k[1] == cid]
    if not enrolled_keys:
        print(f"课程 {cid} ({course_name}) 暂无选课学生")
        return False

    print(f"=== 正在录入 [{cid}] {course_name} 成绩（输入 SAVE 可暂存退出）===")
    for key in enrolled_keys:
        rec = scores[key]
        while True:
            raw = input(f"学号 {rec['stu_id']} 姓名 {rec['stu_name']} 成绩：").strip()
            if raw.upper() == "SAVE":
                save_scores(scores)    # 暂存已录入成绩
                print("已暂存当前已录入成绩，下次可继续录入。")
                return True
            try:
                val = round(float(raw), 2)
                if not (0 <= val <= 100):
                    raise ValueError("成绩超出 0~100 范围")
                rec["score"] = val
                rec["date"] = today
                break
            except ValueError:
                print("输入无效，请输入 0~100 的数字或 SAVE 暂存。")

    # Step 3：全部录入完毕，提交写盘
    save_scores(scores)
    print("该课程成绩批量提交成功！")
    return True

  # ---------- 3. 补录单个学生成绩（严格外键校验） ----------
def supplement_score(students, courses, scores, stu_id, course_id, score_val, record_date=None):
    if stu_id not in students or course_id not in courses:
        return False, "外键校验失败：学号或课程号在主表中不存在"
    try:
        val = round(float(score_val), 2)
        if not (0 <= val <= 100):
            return False, "成绩必须在 0~100 之间"
    except ValueError:
        return False, "成绩必须为合法数字"
    key = (stu_id, course_id)
    scores[key] = {
        "stu_id": stu_id,
        "stu_name": students[stu_id]["name"],
        "course_id": course_id,
        "course_name": courses[course_id]["course_name"],
        "score": val,
        "date": record_date or date.today().isoformat()
    }
    save_scores(scores)
    return True, "补录成绩成功"

  # ---------- 4. 成绩修改（仅改成绩与日期） & 单条删除（禁批量） ----------
def update_score(scores, stu_id, course_id, new_score):
    key = (stu_id, course_id)
    if key not in scores:
        return False, "未找到该条成绩记录"
    scores[key]["score"] = round(float(new_score), 2)
    scores[key]["date"] = date.today().isoformat()   # 刷新最后修改日期
    save_scores(scores)
    return True, "成绩修改成功"

def delete_single_score(scores, stu_id, course_id):
    # 需求红线：一次只能删除一条成绩，不支持批量删除
    key = (stu_id, course_id)
    if key not in scores:
        return False, "未找到该条成绩记录"
    del scores[key]
    save_scores(scores)
    return True, "单条成绩删除成功"

  # ---------- 5. 三维成绩查询（按课程 / 按学生 / 按学生+课程） ----------
def query_scores(scores, stu_key=None, course_key=None):
    result = []
    for rec in scores.values():
        match_stu = (stu_key is None or rec["stu_id"] == stu_key or rec["stu_name"] == stu_key)
        match_crs = (course_key is None or rec["course_id"] == course_key or rec["course_name"] == course_key)
        if match_stu and match_crs:
            result.append(rec)
    return result
```

---

## 模块四：个人成绩单与课程五级分段统计分析 ★★★★★

```python
  # ---------- 1. 学生个人成绩单（含最高/最低/总平均分） ----------
def student_transcript(courses, scores, stu_key):
    # 筛选该学生所有已录入成绩的记录
    recs = [r for r in scores.values()
            if (r["stu_id"] == stu_key or r["stu_name"] == stu_key) and r["score"] is not None]
    if not recs:
        print(f"提示：未查询到学生 [{stu_key}] 的有效成绩记录。")
        return None

    print("-" * 58)
    print("{:<10}{:<18}{:<6}{:<8}{:<12}".format("课程号", "课程名称", "学分", "成绩", "日期"))
    print("-" * 58)
    for r in recs:
        credit = courses[r["course_id"]]["credit"]   # 关联课程表取学分
        print("{:<10}{:<18}{:<6}{:<8.2f}{:<12}".format(
            r["course_id"], r["course_name"], credit, r["score"], r["date"]))
    print("-" * 58)

    max_rec = max(recs, key=lambda x: x["score"])
    min_rec = min(recs, key=lambda x: x["score"])
    avg_score = sum(r["score"] for r in recs) / len(recs)
    print(f"最高成绩：{max_rec['course_name']}（{max_rec['score']:.2f}）")
    print(f"最低成绩：{min_rec['course_name']}（{min_rec['score']:.2f}）")
    print(f"总平均成绩：{avg_score:.2f}")
    return {"max": max_rec, "min": min_rec, "avg": round(avg_score, 2)}

  # ---------- 2. 课程成绩统计分析（明细表 + 五级分段人数统计） ----------
def course_score_analysis(students, scores, course_key):
    recs = [r for r in scores.values()
            if (r["course_id"] == course_key or r["course_name"] == course_key) and r["score"] is not None]
    if not recs:
        print(f"提示：课程 [{course_key}] 暂无有效成绩记录。")
        return None

    # 输出明细表（关联学生表获取专业、学院）
    print("-" * 74)
    print("{:<10}{:<10}{:<14}{:<14}{:<8}{:<12}".format(
        "学号", "姓名", "专业", "学院", "成绩", "日期"))
    print("-" * 74)
    for r in recs:
        s_info = students[r["stu_id"]]
        print("{:<10}{:<10}{:<14}{:<14}{:<8.2f}{:<12}".format(
            r["stu_id"], r["stu_name"], s_info["major"], s_info["college"], r["score"], r["date"]))

    # 五级分段统计：优秀>=90 / 良好80-89 / 中等70-79 / 及格60-69 / 不及格<60
    levels = {
        "优秀（90以上）": 0,
        "良好（80-89）": 0,
        "中等（70-79）": 0,
        "及格（60-69）": 0,
        "不及格（60以下）": 0
    }
    for r in recs:
        s = r["score"]
        if s >= 90:
            levels["优秀（90以上）"] += 1
        elif s >= 80:
            levels["良好（80-89）"] += 1
        elif s >= 70:
            levels["中等（70-79）"] += 1
        elif s >= 60:
            levels["及格（60-69）"] += 1
        else:
            levels["不及格（60以下）"] += 1

    print("-" * 30)
    print("{:<18}{}".format("成绩等级", "人数"))
    print("-" * 30)
    for lvl, cnt in levels.items():
        print("{:<18}{}".format(lvl, cnt))
    return levels
```

---

# ✏️ 作业考点自测

:::qa [作业自测 1 · 外键校验与主键不可变性]
**1. 在《成绩管理系统》三表架构中，为什么规定学生表“学号不可修改”、课程表“课程号不可修改”，且写入 `score.dat` 前必须执行外键存在性校验？删除学生记录时应如何保护数据一致性？**
---
**参考答案：**
1. **主键不可修改的原因**：学号和课程号是跨表关联的唯一标识（主键），`score.dat` 通过学号与课程号引用学生表与课程表。若允许直接修改主表主键，会导致 `score.dat` 中的历史成绩变成无法关联的“孤儿记录”，破坏三表参照完整性。
2. **外键存在性校验的作用**：确保成绩表中录入或补录的 `(学号, 姓名)` 真实存在于 `student.dat`、`(课程号, 课程名称)` 真实存在于 `course.dat`，从源头杜绝错录、幻读和统计汇总（如联表查学分、专业、学院）时触发 `KeyError`。
3. **删除保护策略**：删除学生或课程前，应先检索 `scores` 中是否存在对应 `stu_id` 或 `course_id` 的选课/成绩记录；若存在则**拒绝删除并提示**（限制删除），或经二次确认后级联清理关联记录。

**采分点：**主键作为跨表关联标识不可改（2 分）；外键校验防脏数据与联表 `KeyError`（2 分）；删除前检查关联记录的保护机制（2 分）。
:::

:::qa [作业自测 2 · 内存数据结构选型]
**2. 成绩管理系统内存运行阶段，为什么推荐用“字典嵌套字典”存储学生表和课程表，而用“以 `(学号, 课程号)` 元组为键的字典”存储成绩表，而不是全部用列表（`list`）存储？**
---
**参考答案：**
1. **检索与查重效率**：列表按学号或课程号查找、查重、修改、删除都需要线性扫描，时间复杂度为 O(n)；字典底层基于哈希表，以学号/课程号为键可实现 **O(1)** 常数级精准定位与主键查重。
2. **复合主键防重复选课**：成绩表由“学生 + 课程”共同决定唯一记录。Python **元组（`tuple`）不可变且可哈希**，将 `(stu_id, course_id)` 作为字典键，可天然防止同一学生重复选修同一门课程，同时也支持 O(1) 精准修改单条成绩或执行“一次仅删一条成绩”的删除规则。

**采分点：**列表 O(n) 与字典 O(1) 哈希查找效率对比（2 分）；元组不可变可哈希特性（2 分）；复合键天然防重复选课与精准单条删改（2 分）。
:::

:::qa [作业自测 3 · 五级分段统计边界与逻辑]
**3. 编写课程成绩五级分段统计逻辑时，某同学将分支写成 `if s > 90 ... elif s > 80 ... elif s > 70 ... elif s > 60 ... else ...`，请指出其中的边界缺陷并给出正确写法；若某学生选了课但尚未录入成绩（`score` 为 `None`），统计时应如何处理？**
---
**参考答案：**
1. **边界缺陷**：使用严格大于 `>` 会导致 **90、80、70、60 四个临界分数全部掉入下一档**（例如 60.00 分会被误判为“不及格”，90.00 分会被误判为“良好”）。正确写法必须使用**闭区间 `>=`**：`s >= 90`（优秀）、`elif s >= 80`（良好）、`elif s >= 70`（中等）、`elif s >= 60`（及格）、`else`（不及格）。
2. **空成绩边界处理**：在筛选该课程记录阶段，必须先过滤 `r["score"] is not None`（只统计已录入有效成绩的学生），否则执行 `s >= 90` 会抛出 `TypeError: '>=' not supported between instances of 'NoneType' and 'int'`；同时若过滤后有效列表为空，需提前提示“暂无成绩记录”并 `return`，避免后续求平均分触发 `ZeroDivisionError`。

**采分点：**指出 `>` 导致 90/80/70/60 临界值降档错误并改为 `>=`（3 分）；过滤 `None` 防 `TypeError` 及空列表防除零错误（3 分）。
:::

:::qa [作业自测 4 · 文件持久化与异常处理]
**4. 作业要求数据文件内部为 TXT 格式、后缀为 `*.dat`，使用相对路径同目录存放，且“增删改结果即刻生效”。请说明用 Python 实现该持久化机制时的 4 个关键工程要点。**
---
**参考答案：**
1. **相对路径定位**：直接使用 `"student.dat"` 等相对路径（或基于 `os.path.dirname(__file__)` 拼接），确保整个系统文件夹拷贝到任意电脑均可直接运行，不依赖绝对盘符路径。
2. **`with` 上下文管理器与编码统一**：所有读写均使用 `with open(path, mode, encoding="utf-8", newline="") as f`，保证异常退出时自动关闭文件句柄、防止中文字段乱码及 Windows 下 `csv` 写入产生多余空行。
3. **增删改即刻写盘**：在 `add_*`、`update_*`、`delete_*` 及批量录入的 `SAVE` 暂存分支末尾立即调用 `save_*()` 将最新内存字典序列化写回 `.dat` 文件，防止断电或崩溃丢失数据。
4. **冷启动与异常容错**：加载文件前先用 `os.path.exists()` 判断或捕获 `FileNotFoundError`，首次运行无文件时安全返回空字典 `{}` 而非报错崩溃。

**采分点：**相对路径可移植性（1.5 分）；`with` + `utf-8` 编码规范（1.5 分）；增删改/暂存即刻写盘（1.5 分）；文件不存在冷启动容错（1.5 分）。
:::

:::qa [作业自测 5 · 批量录入暂存与个人成绩单联表逻辑]
**5. 简述“按课程批量录入成绩（支持暂存）”与“学生个人成绩单”两个功能的数据流转步骤，指出各自需要关联哪几张数据表。**
---
**参考答案：**
1. **按课程批量录入成绩（关联 `course.dat` + `score.dat`）**：
   - 第一步：输入或选择课程名称，检索 `course.dat` 自动带出课程号；若不存在则提示重新输入。
   - 第二步：按课程号筛选 `score.dat` 中所有已选修该课程的学生学号与姓名列表。
   - 第三步：逐一输入成绩（校验 0~100 并保留 2 位小数），自动填充当前系统日期；若中途触发“暂存（`SAVE`）”，立即将当前已录进度写回 `score.dat` 并退出，全部录完后最终提交写盘。
2. **学生个人成绩单（关联 `score.dat` + `course.dat`）**：
   - 第一步：按学号或姓名从 `score.dat` 筛选该学生所有已录入成绩的记录。
   - 第二步：逐条按 `course_id` 关联 `course.dat` 查出对应**学分**，按“课程号、课程名称、学分、成绩、日期”格式输出成绩明细表。
   - 第三步：基于筛选出的有效成绩列表计算并输出**最高成绩课程及分数、最低成绩课程及分数、总平均成绩**（保留 2 位小数）。

**采分点：**批量录入关联两表及“查课→列选课生→暂存/提交”流程（3 分）；个人成绩单关联两表取学分及三项统计指标输出（3 分）。
:::
