# Python-Chapter 01 - 5 异常处理及数据库操作

## Slide 1：5 异常处理机制及数据库访问入门

Chapter  01

- 李勇 博士/教授
- 重庆大学经济与工商管理学院

Python

## Slide 2：Outline

- 异常处理概述
- try/except/else 语句
- try/finally 语句
- 完整的try语句
- raise语句
- assert语句
- 综合案例：记录股票信息
- Python数据库操作的一般方法
- 数据库操作实例：MySQL数据库

Python

## Slide 3：异常处理概述

- 当程序发生错误时，Python中的异常处理会自动被触发。这样可以跳到异常处理器中，对异常进行相应处理。
- 如果程序忽略发生的错误，Python 将启动默认的异常处理：停止程序并打印错误信息。
- 通过try语句可以捕获并处理发生的异常情况，这样程序在执行完try语句后将继续执行后面的代码，而不是停止程序。

Python

## Slide 4：Outline

- 异常处理概述
- try/except/else 语句
- try/finally 语句
- 完整的try语句
- raise语句
- assert语句
- 综合案例：记录股票信息
- Python数据库操作的一般方法
- 数据库操作实例：MySQL数据库

Python

## Slide 5：try/except/else 语句

程序在运行过程中，可能遇到不可控制的错误：

- def stockCalculator(stock):
- return (stock[0], stock[1] * stock[2])
- print(stockCalculator(['601988', 3.19, 100]))

('601988', 319.0)

➊

➋

➌

print(stockCalculator(['601988', 3.19]))

- Traceback (most recent call last):
- File "<pyshell#14>", line 1, in <module>
- print(stockCalculator(['601988', 3.19]))
- File "<pyshell#13>", line 2, in stockCalculator
- return (stock[0], stock[1] * stock[2])
- IndexError: list index out of range

➍

➎

➏

➐

➑

Python

## Slide 6：try/except/else 语句

- 若要捕获和处理异常，需要将可能发生错误的代码包装在try语句中，并通过 except子句捕捉和处理异常，其语法格式如下所示：

- try:
- statements1
- except name1:
- statements2
- except (name2,name3):
- statements3
- except name4 as err:
- statements4
- except:
- statements5
- else:
- statements6

Python

## Slide 7：try/except/else 语句

- 【例】编写函数，传入股票信息构成的列表：股票代码、交易价格和交易数量，返回股票代码和交易额构成的元组。当发生异常时，返回的交易额为0。

- def stockCalculator(stock):
- try:
- tran_amount = stock[1] * stock[2]
- except IndexError:
- print('列表中应包含股票代码、交易价格和交易金额。')
- tran_amount = 0
- except:
- print('发生了其他异常。')
- tran_amount = 0
- else:
- print('程序正常运行，没有发生异常。')
- return (stock[0], tran_amount)
- print(stockCalculator(['601988', 3.19, 100]))
- print(stockCalculator(['601988', 3.19]))
- print(stockCalculator(['601988', '3.19', '100']))

- 程序正常运行，没有发生异常。
- ('601988', 319.0)
- 列表中应包含股票代码、交易价格和交易金额。
- ('601988', 0)
- 发生了其他异常。
- ('601988', 0)

➊

➋

➌

➍

➎

➏

➐

➑

Python

## Slide 8：Outline

- 异常处理概述
- try/except/else 语句
- try/finally 语句
- 完整的try语句
- raise语句
- assert语句
- 综合案例：记录股票信息
- Python数据库操作的一般方法
- 数据库操作实例：MySQL数据库

Python

## Slide 9：try/finally 语句

- 如果希望能保证无论程序是否发生异常，都可以执行一些代码。 时可以利 try/finall 的形式来实现：
- 【例】编写函数，根据传入的文件名打开文件，并返回文件的第一行内容。

- try:
- statements1
- finally:
- statements2

- def readFile(fileName):
- try:
- file = open(fileName, 'rt')
- result = file.readline()
- finally:
- file.close()
- return result

➊

➋

➌

➍

➎

➏

Python

## Slide 10：Outline

- 异常处理概述
- try/except/else 语句
- try/finally 语句
- 完整的try语句
- raise语句
- assert语句
- 综合案例：记录股票信息
- Python数据库操作的一般方法
- 数据库操作实例：MySQL数据库

Python

## Slide 11：完整的try语句

在try语句中可以混合使except、else、finally 语句：

- try:
- statements1
- except name1:
- statements2
- except (name2,name3):
- statements3
- except name4 as err:
- statements4
- except:
- statements5
- else:
- statements6
- finally:
- statements2

- 在try语句中必须至少有一个except或一个finally。
- 如果有的话，必须按照
- try → except → else → finally 的顺序出现。

Python

## Slide 12：完整的try语句

- 【例】在try语句中同时使用except分句和finally分句，可对前面的readFile()函数进行优化，使其可以处理发生的异常，让程序可以正常结束，而不是意外终止。

- def readFile(fileName):
- try:
- file = open(fileName, 'rt')
- result = file.readline()
- except:
- print('文件读取错误。')
- result = ''
- finally:
- file.close()
- return result

➊

➋

➌

➍

➎

➏

➐

➑

➒

Python

## Slide 13：Outline

- 异常处理概述
- try/except/else 语句
- try/finally 语句
- 完整的try语句
- raise语句
- assert语句
- 综合案例：记录股票信息
- Python数据库操作的一般方法
- 数据库操作实例：MySQL数据库

Python

## Slide 14：raise语句

除了由运行期间数据不符合语法规则引起的异常外，也可以通过raise语句主动触发异常：

raise IndexError

- Traceback (most recent call last):
- File "<pyshell#18>", line 1, in <module>
- raise IndexError
- IndexError

➊

raise IndexError()

- Traceback (most recent call last):
- File "<pyshell#19>", line 1, in <module>
- raise IndexError()
- IndexError

➋

- err = IndexError()
- raise err

- Traceback (most recent call last):
- File "<pyshell#22>", line 1, in <module>
- raise err
- IndexError

➌

➍

Python

## Slide 15：raise语句

通过raise语句触发的异常也会被try语句的except分句捕获和处理。

- try:
- raise IndexError
- except IndexError:
- print('触发了 IndexError。')
- print('程序继续执行。')

- 触发了 IndexError。
- 程序继续执行。

➊

➋

➌

➍

➎

Python

## Slide 16：Outline

- 异常处理概述
- try/except/else 语句
- try/finally 语句
- 完整的try语句
- raise语句
- assert语句
- 综合案例：记录股票信息
- Python数据库操作的一般方法
- 数据库操作实例：MySQL数据库

Python

## Slide 17：assert语句

- 在程序开发期间 有时会使用assert语句验证程序运行状况。这通常是出于调试程序的目的。assert语句可以看作条件式的raise语句：

assert condition  , info

- 其中，condition是条件表达式，当其值为False时，assert 语句触发 AssertionError 异常，并使用info作为构造方法的参数创建异常实例。

- if __debug__:
- if not condition:
- raise AssertionError(info)

Python

## Slide 18：assert语句

【例】编写函数，利用assert语句控制股票价格必须大于0和数量必须大于等于0，否则触发异常。

- def stockTransAmount(price, quantity):
- assert price > 0, '价格必须大于 0'
- assert quantity >= 0, '数量不能为负数'
- return price * quantity

- Traceback (most recent call last):
- File "<pyshell#29>", line 1, in <module>
- stockTransAmount(0, 100)
- File "<pyshell#28>", line 2, in stockTransAmount
- assert price > 0, '价格必须大于 0'
- AssertionError: 价格必须大于 0

➊

➋

➌

stockTransAmount(0, 100)

stockTransAmount(3.19, -100)

- Traceback (most recent call last):
- File "<pyshell#30>", line 1, in <module>
- stockTransAmount(3.19, -100)
- File "<pyshell#28>", line 3, in stockTransAmount
- assert quantity >= 0, '数量不能为负数'
- AssertionError: 数量不能为负数

➍

➎

➏

Python

## Slide 19：Outline

- 异常处理概述
- try/except/else 语句
- try/finally 语句
- 完整的try语句
- raise语句
- assert语句
- 综合案例：记录股票信息
- Python数据库操作的一般方法
- 数据库操作实例：MySQL数据库

Python

## Slide 20：综合案例：记录股票信息

- 【例】编写程序，记录输入的股票代码和名称信息，输入为空字符串时结束输入并输出股票 信息列表。当输入的股票代码已经存在时，利用异常机制将输入的股票信息记录到文件 duplicatedStock.txt中。

Python

## Slide 21：综合案例：记录股票信息

- class MyInputExc(Exception):
- def __init__(self, code, name):
- self.code = code
- self.name = name
- def log(self):
- log_file = open('duplicatedStock.txt', 'a')
- log_file.write('重复输入：{} {}\n'.format(self.code,
- self.name))
- log_file.close()
- stocks = {}
- while True:
- try:
- input_str = input('请输入股票代码和名称（用逗号隔开）：')
- if len(input_str) == 0:
- break
- code, name = input_str.split(',')
- if code in stocks:
- raise MyInputExc(code, name)
- stocks[code] = name
- except MyInputExc as input_exc:
- input_exc.log()
- except:
- print(' 发生输入异常，请重新输入。')
- for code, name in stocks.items():
- print(code, name)

- 请输入股票代码和名称（用逗号隔开）：601988, 中国银行
- 请输入股票代码和名称（用逗号隔开）：601988, 中国银行
- 请输入股票代码和名称（用逗号隔开）：601288
- 发生输入异常，请重新输入。
- 请输入股票代码和名称（用逗号隔开）：601288, 农业银行
- 请输入股票代码和名称（用逗号隔开）：601398, 工商银行
- 请输入股票代码和名称（用逗号隔开）：601288, 农业银行
- 请输入股票代码和名称（用逗号隔开）：
- 601988 中国银行
- 601288 农业银行
- 601398 工商银行

➊

➋

➌

Python

## Slide 22：Outline

- 异常处理概述
- try/except/else 语句
- try/finally 语句
- 完整的try语句
- raise语句
- assert语句
- 综合案例：记录股票信息
- Python数据库操作的一般方法
- 数据库操作实例：MySQL数据库

Python

## Slide 23：Python数据库操作的一般方法

- 数据库（database）是按照数据结构来组织、存储和管理数据仓库的，是一种"电子化的文件柜"。
- 数据库不仅支持数据在计算机内的长期存储， 而且支持跨平台、跨地域的数据操作，是有组织、可共享、统一管理的大量数据的集合。
- 当前数据库分为关系型数据库和非关系型数据库。

Python

## Slide 24：Python数据库操作的一般方法

- 导入数据库访问模块。
- 创建一个与数据库关联的Connection对象。Connection对象的主要方法有：
  - cursor()返回连接的游标，用于访问和操作数据库中的数据。
  - commit()方法提交当前事务，如果不提交，则从其他数据库连接中看不到自上次调用 commit()方法以来的任何插入、删除和更新数据的操作，当前修改也不会保存到数据库文件中。
  - rollback()方法撤销当前事务，将数据库恢复至上次调用 commit()方法后的状态。
  - close()方法关闭数据库连接，释放系统资源。

Python

## Slide 25：Python数据库操作的一般方法

- 在建立连接后，通过cursor对象可以将操作数据的SQL 语句发送给数据库，得到相应的结果。
- cursor.execute()方法，用于执行一条SQL语句：

execute(sql [, parameters])

当 SQL 语句中需要使用变量值时，可以使用问号或命名变量作为占位符两种方式进行值的传递。

Python

## Slide 26：Python数据库操作的一般方法

【例】利用execute()方法创建表stocks、插入并查询数据。

- import sqlite3
- conn = sqlite3.connect("example.db")
- cursor = conn.cursor()
- cursor.execute("CREATE TABLE stocks (code text, name text, price real)")
- s_code, s_name, s_price = "601988", "中国银行", 3.19
- cursor.execute("INSERT INTO stocks VALUES (?, ?, ?)", (s_code, s_name, s_price))
- conn.commit()
- result = cursor.execute("SELECT * FROM stocks WHERE code =:1 AND name=:2 ",{"1": s_code, "2": s_name})
- for r in result:
- print(r)
- cursor.close()
- conn.close()

➊

➋

('601988', '中国银行', 3.19)

Python

## Slide 27：Outline

- 异常处理概述
- try/except/else 语句
- try/finally 语句
- 完整的try语句
- raise语句
- assert语句
- 综合案例：记录股票信息
- Python数据库操作的一般方法
- 数据库操作实例：MySQL数据库

Python

## Slide 28：数据库操作实例：MySQL数据库

- Python使用pymysql模块来访问和操作MySQL数据库，该模块主要方法如下所示：
  - execute()：执行一条SQL语句。
  - executemany()：利用一条 SQL 语句，重复执行可迭代参数中的每个值。
  - nextset()：移到下一个结果集合。
  - fetchall()：获取返回结果的全部行。
  - fetchmany()：获取返回结果中指定数量的行，输入参数控制返回行数。
  - fetchone()：获取返回结果中的一行数据。
  - commit()：提交事务。
  - rollback()：返回事务。

Python

## Slide 29：数据库操作实例：MySQL数据库

【例】使用pymysql模块操作MySQL数据库的代码如下所示：

➊

➋

➌

➍

- import pymysql
- conn = pymysql.connect(host="localhost", user="root", password="1234",
- db="test", port=3306, charset="utf8")
- cur = conn.cursor()
- cur.execute('''CREATE TABLE stocks ('code' varchar(6) NOT NULL,
- 'name' varchar(20) NOT NULL,
- PRIMARY KEY ('code'))''')
- cur.executemany("INSERT INTO stocks VALUES (%s, %s)",
- [("601988", "中国银行"), ("601288", "农业银行")])
- conn.commit()
- cur.execute("SELECT * FROM stocks")
- print(cur.fetchone())
- cur.close()
- conn.close()

('601988', ' 中国银行 ')

Python

## Slide 30：异常处理与数据库访问  
		
		- - 课后练习

- 本节所有课堂示例代码，请同学们自行通过PyCharm或者Jupyter Notebook进行实际运行；
- 本节两个综合案例，请同学们完成编程和运行，并得到正确的结果；将安排课堂汇报。
- 本节所安排的课后练习，不用提交正式作业。

Python

## Slide 31：THANKS

Python
