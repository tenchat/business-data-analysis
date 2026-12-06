# Python-Chapter 06 - Pandas数据分析编程

## Slide 1：Pandas数据分析

Chapter  08

- 李勇 博士/教授
- 重庆大学经济与工商管理学院

Python

## Slide 2：Outline

- 关于Pandas
- Pandas基础
- Pandas数据操作
- Pandas数据分析
- 综合案例

Python

## Slide 3：关于Pandas

- pandas模块是基于NumPy模块开发的，它不仅能直观地展现数据的结构，还具备强大的数据处理和分析功能。
- pandas模块是Python成为强大而高效的数据分析工具的重要因素之一。
- 本章主要包括pandas模块基础，数据操作方法，数据分析方法三部分。

Python

## Slide 4：Outline

- 关于Pandas
- Pandas基础
- Pandas数据操作
- Pandas数据分析
- 综合案例

Python

## Slide 5：Pandas基础

- 数据结构
- 读取数据
- 查看数据
- 选择数据
- 修改行标签和列标签

Python

## Slide 6：数据结构

- pandas模块中有两个重要的数据结构对象——Series和DataFrame。使用这两个数据结构对象可以在计算机内存中构建虚拟的数据库。
- Series是一种类似于NumPy模块创建的一维数组的对象，与一维数组不同的是，Series对象不仅包含数据元素，还包含一组与数据元素对应的行标签。

Python

## Slide 7：数据结构

series。通过index参数，或者字典数据，初始化series数据结构中的标签值。

Python

## Slide 8：数据结构

- DataFrame对象
  - DataFrame是一种二维的数据结构对象，其数据结构在形式上类似于Excel表格。
  - 相比Series对象，DataFrame对象在实际工作中的应用更为广泛。
  - pandas模块相关内容，都主要围绕DataFrame对象展开。

Python

## Slide 9：数据结构

- DataFrame对象
  - 参数columns用于设置列标签，参数index用于设置行标签

Python

## Slide 10：数据结构

- DataFrame对象
  - 为DataFrame对象传入了一个字典进行初始化，字典的键（key）是形成列标签，字典的值（value）则是数据结构的元素。

Python

## Slide 11：Pandas基础

- 数据结构
- 读取数据
- 查看数据
- 选择数据
- 修改行标签和列标签

Python

## Slide 12：读取数据

- 在用pandas模块可以从多种类型的文件中读取数据。
- 读取Excel工作簿数据。
  - 读取某个工作表的数据

Python

## Slide 13：读取数据

- 读取Excel工作簿数据。
  - 指定读取数据的列标签

Python

## Slide 14：读取数据

- 读取Excel工作簿数据。
  - 指定读取数据的列标签

Python

## Slide 15：读取数据

- 读取Excel工作簿数据。
  - 指定读取数据的行标签

Python

## Slide 16：读取数据

- 读取Excel工作簿数据。
  - 读取指定的列

Python

## Slide 17：读取数据

- 读取Excel工作簿数据。
  - 读取指定的列

Python

## Slide 18：读取数据

- 读取csv文件中的数据。
  - csv是一种存储数据的文本文件格式，只能存储文本，不能存储格式、公式、宏等，占存储空间通常较小。
  - csv文件一般用逗号分隔一系列值，它既可以用Excel程序打开，也可以用文本编辑器（如记事本）打开。

Python

## Slide 19：读取数据

- 读取csv文件中的数据。
  - 如果只想读取csv文件的前几行数据，可在read_csv()函数中设置参数nrows的值

Python

## Slide 20：Pandas基础

- 数据结构
- 读取数据
- 查看数据
- 选择数据
- 修改行标签和列标签

Python

## Slide 21：查看数据

查看数据的前几行

Python

## Slide 22：查看数据

查看数据的行数和列数

Python

## Slide 23：查看数据

查看数据的类型

Python

## Slide 24：查看数据

查看数据的类型

Python

## Slide 25：Pandas基础

- 数据结构
- 读取数据
- 查看数据
- 选择数据
- 修改行标签和列标签

Python

## Slide 26：选择数据

- 对读取的数据进行各种操作，需要先选择目标数据，主要包括选择行数据、列数据或者同时选择行列数据。
- 选择行数据

Python

## Slide 27：选择数据

- 选择行数据。在DataFrame中选择单行数据有loc和iloc两种方法，它们选择数据时的依据不同，下面分别介绍。使用loc方法可以依据行标签选择单行数据。

Python

## Slide 28：选择数据

选择单行数据。

Python

## Slide 29：选择数据

选择多行数据。

Python

## Slide 30：选择数据

- 选择列数据。选择列数据有两种方法：第一种是通过直接指定列标签来实现；第二种是使用iloc方法，通过指定行序号和列序号来实现。

Python

## Slide 31：选择数据

选择列数据。

Python

## Slide 32：选择数据

同时选择行与列数据。

Python

## Slide 33：Pandas基础

- 数据结构
- 读取数据
- 查看数据
- 选择数据
- 修改行标签和列标签

Python

## Slide 34：修改行标签和列标签

行标签和列标签是查找数据的依据，读取数据后，如果生成的标签不便于我们查找数据，可以修改标签。

Python

## Slide 35：修改行标签和列标签

Python

## Slide 36：修改行标签和列标签

Python

## Slide 37：Pandas基础
		
		- - 课后练习

- 本节所有课堂示例代码，请同学们自行通过PyCharm或者Jupyter Notebook进行实际运行；
- 本节所安排的课后练习，不用提交正式作业。

Python

## Slide 38：Outline

- 关于Pandas
- Pandas基础
- Pandas数据操作
- Pandas数据分析
- 综合案例

Python

## Slide 39：Pandas数据操作

- 数据的查找与替换
- 数据的处理
- 数据表的处理
- 数据的运算
- 案例：分析股票历史数据

Python

## Slide 40：数据的查找与替换

查找数据。pandas模块中的isin()函数，可以查看DataFrame是否包含某个值。

Python

## Slide 41：数据的查找与替换

查找数据。 pandas模块中的isin()函数，可以查看DataFrame是否包含某个值。

Python

## Slide 42：数据的查找与替换

查找数据。 pandas模块中的isin()函数，可以查看DataFrame是否包含某个值。

Python

## Slide 43：数据的查找与替换

- 替换数据。pandas模块中的replace()函数来进行数据替换。可对数据表中的数据进行一对一替换、多对一替换和多对多替换。
- 一对一替换
  - 并没有替换 Why？

Python

## Slide 44：数据的查找与替换

- 替换数据。pandas模块中的replace()函数来进行数据替换。可对数据表中的数据进行一对一替换、多对一替换和多对多替换。
- 一对一替换。
  - 这次成功了 Why？

Python

## Slide 45：数据的查找与替换

多对一替换。

Python

## Slide 46：数据的查找与替换

多对多替换。

Python

## Slide 47：Pandas数据操作

- 数据的查找与替换
- 数据的处理
- 数据表的处理
- 数据的运算
- 案例：分析股票历史数据

Python

## Slide 48：数据的处理

- pandas模块中常用的数据处理操作，包括：
  - 插入和删除
  - 缺失值和重复值的处理
  - 数据的排序和筛选等。
- 插入数据。
  - 插入一列新的数据的方法有两种：
    - 第一种是以赋值的方式在数据表的最右侧插入列数据；
    - 第二种是用insert()函数在数据表的指定位置插入列数据。
  - 插入数据行。可以使用append()函数

Python

## Slide 49：数据的处理

插入数据列。

Python

## Slide 50：数据的处理

插入数据列。

Python

## Slide 51：数据的处理

插入数据行。

Python

## Slide 52：数据的处理

- 删除数据。
  - pandas模块中的drop()函数，既可以删除指定的列，也可以删除指定的行。

Python

## Slide 53：数据的处理

- 删除数据。
  - pandas模块中的drop()函数，既可以删除指定的列，也可以删除指定的行。

Python

## Slide 54：数据的处理

- 删除数据。
  - pandas模块中的drop()函数，既可以删除指定的列，也可以删除指定的行。

Python

## Slide 55：数据的处理

- 删除数据。
  - pandas模块中的drop()函数，既可以删除指定的列，也可以删除指定的行。

Python

## Slide 56：数据的处理

- 处理缺失值
  - 获取的数据表中可能有部分数据为空值，这些空值就是我们所说的缺失值。
- 查看缺失值

Python

## Slide 57：数据的处理

查看缺失值

Python

## Slide 58：数据的处理

查看缺失值

Python

## Slide 59：数据的处理

删除缺失值

Python

## Slide 60：数据的处理

删除缺失值

Python

## Slide 61：数据的处理

填充缺失值

Python

## Slide 62：数据的处理

填充缺失值

Python

## Slide 63：数据的处理

- 处理重复值
  - 重复值的常用处理操作包括删除重复值和提取唯一值，前者可以使用drop_duplicates()函数来完成，后者可以使用unique()函数来完成。
- 删除重复行

Python

## Slide 64：数据的处理

删除重复行

Python

## Slide 65：数据的处理

删除某一列中的重复值

Python

## Slide 66：数据的处理

删除某一列中的重复值

Python

## Slide 67：数据的处理

- 获取唯一值
  - 使用pandas模块中的unique()函数可以获取某一列数据的唯一值。
  - 获取的唯一值是按照其在数据表中出现的顺序排列的。

Python

## Slide 68：数据的处理

- 排序数据值
  - 排序数据主要会用到sort_values()函数和rank()函数
    - sort_values()函数的功能是将数据按照大小进行升序排序或降序排序；
    - rank()函数的功能则是获取数据的排名。
- sort_values()函数

Python

## Slide 69：数据的处理

- rank()函数获取数据的排名
  - rank()函数的常用参数有两个：一个是method，用于指定数据有重复值时的处理方式；另一个是ascending，用于指定排序方式是升序还是降序。
  - 参数method设置为'average'，表示在数据有重复值时，返回重复值的平均排名；

Python

## Slide 70：数据的处理

- rank()函数获取数据的排名
  - 参数method设置为'first'，则表示在数据有重复值时，越先出现的数据排名越靠前。

Python

## Slide 71：数据的处理

筛选数据

Python

## Slide 72：数据的处理

筛选数据

Python

## Slide 73：Pandas数据操作

- 数据的查找与替换
- 数据的处理
- 数据表的处理
- 数据的运算
- 案例：分析股票历史数据

Python

## Slide 74：数据表的处理

- 数据表的处理。指对数据表进行行列转置、将数据表转换为树形结构、对多个数据表进行拼接等操作。
- 转置数据表的行列

Python

## Slide 75：数据表的处理

- 数据表的处理。指对数据表进行行列转置、将数据表转换为树形结构、对多个数据表进行拼接等操作。
- 转置数据表的行列

Python

## Slide 76：数据表的处理

- 将数据表转换为树形结构
  - 将数据表转换为树形结构就是在维持二维表格的行标签不变的情况下，把列标签也变成行标签，通俗来讲，就是为二维表格建立层次化的索引。

Python

## Slide 77：数据表的处理

- 数据表的拼接
  - 指将两个或多个数据表合并为一个数据表，包括pandas模块中的merge()函数、concat()函数和append()函数。
- merge()函数

Python

## Slide 78：数据表的处理

merge()函数

Python

## Slide 79：数据表的处理

- append()函数
  - append()函数，直接将一个或多个数据表中的数据合并到其他数据表中。

Python

## Slide 80：Pandas数据操作
		
		- - 课后练习

- 本节所有课堂示例代码，请同学们自行通过PyCharm或者Jupyter Notebook进行实际运行；
- 本节所安排的课后练习，不用提交正式作业。

Python

## Slide 81：Pandas数据操作

- 数据的查找与替换
- 数据的处理
- 数据表的处理
- 数据的运算
- 案例：分析股票历史数据

Python

## Slide 82：数据的运算

- 数据的运算，主要包括数据的统计运算、数值分布情况的获取、相关系数的计算、数据的分组汇总、数据透视表的创建等。
- 统计运算。
  - 常见的统计运算，包括求和、求平均值、求最值，分别要用到sum()函数、mean()函数、max()函数和min()函数。
  - 求和sum()函数

Python

## Slide 83：数据的运算

- 求和sum()函数
- 求平均值mean()函数

Python

## Slide 84：数据的运算

- 求最值max()函数和min()函数
- 对单列求最值

Python

## Slide 85：数据的运算

- 获取数值分布情况
  - pandas模块中的describe()函数可以按列获取数据表中所有数值数据的分布情况，包括数据的个数、均值、最值、方差、分位数等。

Python

## Slide 86：数据的运算

- 获取数值分布情况
  - 按列获取数值分布。

Python

## Slide 87：数据的运算

- 计算相关系数
  - 相关系数通常用来衡量两个或多个元素之间的相关程度，使用pandas模块中的corr()函数可以计算相关系数。

Python

## Slide 88：数据的运算

计算相关系数

Python

## Slide 89：数据的运算

- 计算相关系数
  - 查看某一列与其他列的相关系数

Python

## Slide 90：数据的运算

- 分组汇总数据
  - pandas模块中groupby()函数的功能是对数据进行分组。

Python

## Slide 91：数据的运算

- 分组汇总数据
  - 选择单列进行分组汇总

Python

## Slide 92：数据的运算

- 创建数据透视表
  - 数据透视表可对数据表中的数据进行快速分组和计算。pandas模块中pivot_table()函数可制作数据透视表。
  - 创建单列数据透视表

Python

## Slide 93：数据的运算

- 创建数据透视表
  - 创建多个计算列的数据透视表

Python

## Slide 94：数据的运算

- 创建数据透视表
  - 数据透视表灵活运用

Python

## Slide 95：数据的运算

- 创建数据透视表
  - 数据透视表灵活运用

Python

## Slide 96：Pandas数据操作

- 数据的查找与替换
- 数据的处理
- 数据表的处理
- 数据的运算
- 案例：分析股票历史数据

Python

## Slide 97：案例：分析股票历史数据

- 股市中每天都会产生大量的交易数据，分析一只股票的历史数据可以帮助我们预测这只股票的收益。
- Python的第三方模块Tushare是一个免费且专业的财经数据接口，它能获取指定股票的历史数据，并生成DataFrame类型的数据表，便于我们使用pandas模块对数据进行处理和分析
- 在开始编程之前，先使用“pip install tushare”命令安装Tushare模块；
- 【例】使用搜索引擎查询，“ST天业”上市时间为1994年1月3日、股票代码为600807；以该股票为例进行历史数据检索和分析。

Python

## Slide 98：案例：分析股票历史数据

- 步骤一：使用Tushare模块中的get_k_data()函数获取“ST天业”的股票历史数据；
- 步骤二：将获取到的数据存储为csv文件；
- 步骤三：读取csv文件，将date列作为行标签，并将该列数据转换为date（日期）类型，以便做数据分析；
- 步骤四：因为10年前的数据对于进行股票数据预测的左右不大，所以需要对数据进时间范围选择，这里只选择2010—2019年的数据；
- 步骤五：假设从2010年开始，每月第一天以开盘价买入1000股该股票，当月最后一天以收盘价全部卖出，计算出2010—2019年的收益。

Python

## Slide 99：案例：分析股票历史数据

Python

## Slide 100：Pandas数据操作
		
		- - 课后练习

- 本节所有课堂示例代码，请同学们自行通过PyCharm或者Jupyter Notebook进行实际运行；
- 测试运行本节综合案例，会安排进行课堂汇报；同学们可以尝试自己编写爬虫程序从“东方财富”网站下载股票交易数据；
- 本节所安排的课后练习，不用提交正式作业。

Python

## Slide 101：THANKS

Python
