# Python-Chapter 04 - Numpy基础

## Slide 1：Numpy数据分析

Chapter  07

- 李勇 博士/教授
- 重庆大学经济与工商管理学院

Python

## Slide 2：Outline

- 关于Numpy
- 多维数组对象ndarray
- 访问数组元素
- 排序
- 数组重塑
- Numpy数组间运算
- 综合练习

Python

## Slide 3：关于Numpy

- 在数据分析和处理过程中，需要同时对大量数据进行运算。使用Python中的列表处理这些数据，运算效率低下。如何运用线性代数的向量和矩阵计算方式，提高运算效率呢？
- NumPy就是专门用来进行向量和矩阵运算的三方模块。NumPy（numerical python）是Python进行数值计算最重要的三方模块。它也是很多其他科学计算模块的基础模块。NumPy不需要使用for或者while循环就可以完成整个数组的运算。
- 在使用NumPy之前，需要导入NumPy模块。

Python

## Slide 4：Outline

- 关于Numpy
- 多维数组对象ndarray
- 访问数组元素
- 排序
- 数组重塑
- Numpy数组间运算
- 综合练习

Python

## Slide 5：多维数组对象ndarray

- NumPy中利用一种N维数组对象ndarray来存储和处理数据。该对象可定义维度，适合做代数运算。虽然和Python内置的列表相似，但ndarray是标量元素之间的运算。
- 【例】已知人民币兑100外币的外汇牌价汇率为：美元680.6、欧元800.05、英镑882.6和港币87.79。现有10万元人民币，计算可以兑换的外币数量。

Python

## Slide 6：多维数组对象ndarray

- 创建ndarray数组。常用创建ndarray数组的方法有：array()、arange()、ones()、zeros()、empty()和full()等。
- array()方法。通过NumPy的array()方法，可以将输入的列表、元组、数组或其他序列类型转换为ndarray数组。

Python

## Slide 7：多维数组对象ndarray

- arange()方法。在Python内置函数中，可以利用range()函数得到产生整数的一个可迭代对象。与该方法类似，在NumPy中，通过arange()方法可以得到一个NumPy数组

Python

## Slide 8：多维数组对象ndarray

- ones()、zeros()、empty()和full()方法。
  - ones()方法：产生全1数组。
  - zeros()方法：产生全0数组。
  - empty()方法：产生新数组，只分配空间不填充任何值。
  - full()方法：利用指定值填充产生的数组。

Python

## Slide 9：多维数组对象ndarray

- ndarray数组的属性。NumPy数组有三个重要属性：dtype、ndim和shape。
  - dtype属性

Python

## Slide 10：多维数组对象ndarray

- ndarray数组的属性。NumPy数组有三个重要属性：dtype、ndim和shape。
  - dtype属性

Python

## Slide 11：多维数组对象ndarray

- ndarray数组的属性。
  - ndim属性	。NumPy数组可以是多维的。ndim属性用来查看数组的维数。
  - shape属性。通过shape属性得到的是数组的形状。

Python

## Slide 12：Outline

- 关于Numpy
- 多维数组对象ndarray
- 访问数组元素
- 排序
- 数组重塑
- Numpy数组间运算
- 综合练习

Python

## Slide 13：访问数组元素

- 【例】利用Numpy二维数组存储中国银行、农业银行、工商银行和建设银行股票2020年9月21日至9月25日每天的收盘价格，其中每行是一只股票的收盘价格。
- 那我们可以如何访问和使用数组中的元素呢？

Python

## Slide 14：访问数组元素

- 普通索引。与Python内置列表相似，可以通过下标索引（整数索引）的方式获取NumPy数组中的元素。
- NumPy对索引进行了扩展，可以通过将每个维度的索引值列在中括号中的方式来获取对应位置的元素，下面代码中获取的元素也是中国银行2020年9月22日的收盘价。

Python

## Slide 15：访问数组元素

- 切片。切片用于获取数组中的一小块数据，其表示形式和Python内置列表的切片相似：在中括号中用冒号连接给出切片起始位置、截止位置（不包含）和步长。
- 【例】获取中国银行和农业银行的收盘价信息

Python

## Slide 16：访问数组元素

- 【例】获取中国银行和农业银行的收盘价信息
- 整数索引和切片可以混合使用，得到低维度的切片。

Python

## Slide 17：访问数组元素

- 在对切片赋值时，可以将一个标量值赋给切片，这样的赋值操作会被扩散到整个切片区域。
- 可以使用数组或列表对切片赋值。数组或列表的形状与切片的形状一致或者可广播。

Python

## Slide 18：访问数组元素

- 布尔索引。NumPy数组的比较运算是矢量化的，即数组和标量进行比较时，得到的是数组中每个元素与标量比较结果组成的布尔数组。
- 可以将这个布尔型的数组用于数组索引。例如，在close_pirce中筛选出“农业银行”的收盘价数据。

Python

## Slide 19：访问数组元素

- 布尔索引。
- 布尔索引可以和整数索引、切片混合使用。例如，获取除“农业银行”以外的其他银行2020年9月23日至9月25日的收盘数据。
- 使用&（与）、|（或）之类的布尔运算符组合多个条件。例如，获取“中国银行”和“工商银行”的收盘价数据。

Python

## Slide 20：访问数组元素

- 布尔索引。
- 布尔索引也可以用于设置数组中特定元素的值。例如，在收集收盘价数据时，如果发生错误，可能录入的收盘价为负数。可以使用布尔索引将所有负数的收盘价赋值为0。

Python

## Slide 21：访问数组元素

- 花式索引。花式索引是利用整数列表对数据进行索引。只需要传入一个用于指定顺序的整数列表或ndarray数组，就可以得到按照特定顺序选取的子集。
- 在➊初始化bank_array数组后，➋在索引位置给出的是列表[3,2,1]。从结果可以看到，得到的子集是按照序号3、2、1顺序的银行名称数组。

Python

## Slide 22：Numpy数组
		
		- - 课后练习

- 本节所有课堂示例代码，请同学们自行通过PyCharm或者Jupyter Notebook进行实际运行；
- 本节所安排的课后练习，不用提交正式作业。

Python

## Slide 23：Outline

- 关于Numpy
- 多维数组对象ndarray
- 访问数组元素
- 排序
- 数组重塑
- Numpy数组间运算
- 综合练习

Python

## Slide 24：排序

- NumPy提供了两种结果不同的排序形式，sort()排序
- 和argsort()排序 。
- sort()方法，返回值排序后的结果。NumPy允许通过axis参数指定按照特定维度（轴）进行排序：axis=0代表按列对元素进行排序，axis=1代表按行排序，不输入参数时， 默认按行排序。
- argsort()方法返回的是按照元素排序后，元素在原数组中的下标列表。该方法同样可以使用axis参数改变排序规则：axis=0代表按列对元素进行排序，axis=1代表按行排序，不输入参数时， 默认按行排序。

Python

## Slide 25：排序

- 【例】利用第11.2节中的股票收盘价数据， 找出中国银行、 农业银行、 工商银行和建设银行股票在2020年9月21日至9月25日的最低收盘价和最高收盘价。

Python

## Slide 26：排序

- 【例】利用第11.2节中的股票收盘价数据， 将中国银行、 农业银行、 工商银行和建设银行按2020年9月22日收盘价进行排序。

Python

## Slide 27：Outline

- 关于Numpy
- 多维数组对象ndarray
- 访问数组元素
- 排序
- 数组重塑
- Numpy数组间运算
- 综合练习

Python

## Slide 28：数组重塑

- 在NumPy中，resize()、reshape()、swapaxes()和flatten()等方法改变数组形状，对数组进行重塑。
- resize()和reshape()方法。 resize()方法是“就地修改”即改变数组本身），reshape()方法则是生成新的数组。

Python

## Slide 29：数组重塑

transpose()和swapaxes()方法 ，转换数组的维度，产生新的数组。

Python

## Slide 30：数组重塑

transpose()和swapaxes()方法 ，转换数组的维度，产生新的数组。

Python

## Slide 31：数组重塑

flatten()方法返回一个折叠成一维的数组。像是reshape()方法的反向操作。

Python

## Slide 32：Outline

- 关于Numpy
- 多维数组对象ndarray
- 访问数组元素
- 排序
- 数组重塑
- Numpy数组间运算
- 综合练习

Python

## Slide 33：Numpy数组间运算

- 数组之间的四则运算。对于多个形状一致的数组，可以直接对它们进行加、减、乘、除等运算，运算结果是一个由对应位置上的元素分别进行四则运算后的数组。

代码运行结果

Python

## Slide 34：Numpy数组间运算

数组之间的四则运算。

代码运行结果

Python

## Slide 35：Numpy数组间运算

- 数组之间的四则运算。
- 【例】股票涨跌幅是对涨跌值的描述， 计算公式为：
- 涨跌幅=（当前交易日收盘价–前一交易日收盘价） /前一交易日收盘价

Python

## Slide 36：Numpy数组间运算

- 数组元素的统计运算。使用NumPy模块中的一些函数可以对数组元素进行统计运算，如求和sum()、求平均值mean()、求最大值max()和最小值min()等。

代码运行结果

Python

## Slide 37：Outline

- 关于Numpy
- 多维数组对象ndarray
- 访问数组元素
- 排序
- 数组重塑
- Numpy数组间运算
- 综合练习

Python

## Slide 38：Numpy数组
		
		- - 课后练习

- 本节所有课堂示例代码，请同学们自行通过PyCharm或者Jupyter Notebook进行实际运行；
- 本节所安排的课后练习，不用提交正式作业。

Python

## Slide 39：第三次作业： Numpy 综合练习

- 作业名称：各地区GDP数据分析处理-- Numpy程序
- 作业要求：见第三次作业描述文件。
- 作业提交时间：第11教学周星期四。
- 提交方式：
  - 1、以文件夹的方式打包所有提交文件，要求如下：
    - 文件夹名称：学号+姓名
    - 文件夹内必须包含：assignment01.py源代码文件；所有数据文件；assignment03.doc 作业运行说明文件（作业说明文件末班见附件）
  - 2、将安排课堂汇报。

Python

## Slide 40：THANKS

Python
