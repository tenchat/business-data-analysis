# Python-Chapter 01 - 3 函数

## Slide 1：3 Python函数

Chapter  01

- 李勇 博士/教授
- 重庆大学经济与工商管理学院

Python

## Slide 2：Outline

- 函数概述
- 函数的定义与调用
- 函数的参数
- 变量作用域
- 匿名函数lambda
- 综合案例：个人贷款计算器

Python

## Slide 3：函数概述

- 利用函数将一些相关语句组合在一起，从而让它们可以在程序中多次执行。
- 任务分解，将复杂任务分解成多个相对独立的部分，对每个部分进行抽象化，得到针对某一问题通用的解决方案，然后用函数包裹这些代码。
- 代码重用，利用函数将代码打包后，可以在多处使用。 在使用过程中不再关注针对具体问题的解决方案。一次编写，多处使用，减少代码冗余，使代码维护更容易。

Python

## Slide 4：Outline

- 函数概述
- 函数的定义与调用
- 函数的参数
- 变量作用域
- 匿名函数lambda
- 综合案例：个人贷款计算器

Python

## Slide 5：函数的定义与调用

- Python中使用def语句创建函数，其格式如下所示：
- 关键字def后面的name 就是函数名；圆括号中的 arg1、arg2和argN等是函数的参数，用于传入值，参数可以是 0个或者多个；缩进的代码块 statements 属于该函数，称为函数体。

- def name(arg1, arg2, ...,argN):
- statements

- def repeator(s, n):
- result = s * n
- print(result)

➊

➋

➌

Python

## Slide 6：函数的定义与调用

- 定义语句运行后会新建一个名 为 repeator 的变量名，其类型为 function，即函数。
- 与内置函数一样，定义并创建完函数后，可以通过函数名调用执行。

type(repeator)

<class 'function'>

➊

repeator('金融科技', 3)

金融科技金融科技金融科技

➋

Python

## Slide 7：函数的定义与调用

- 定义函数返回值。在很多情况下，函数需要将计算结果返回到调用处。在这类函数的函数体中，通常包含一条 return 语句：
- return 语句不一定出现在函数体的最后， 而是可以在任何位置。 只要执行到 return 语 句， 函数就结束， 将 value 返回到调用处。
- 实际上，即使在创建函数时，没有在函数体中添加return语句，Python也会默默地在函数体最后添加一条return None。

- def name(arg1, arg2, ...,argN):
- statements
- return value

Python

## Slide 8：函数的定义与调用

对repeator函数进行改造，对重复后的字符串不在函数体中打印，而是返回到调用处，由调用者来处理：

- def repeator2(s, n):
- result = s * n
- return result
- ret_val = repeator2('金融科技', 3)
- ret_val

'金融科技金融科技金融科技'

➊

➋

➌

➍

➎

Python

## Slide 9：函数的定义与调用

Python中， 还允许在函数中返回多个值。只需将返回值以逗号隔开，放在return关键字后面即可：

- def calculator(m, n):
- return m + n, m - n, m * n, m / n
- i, j = 10, 8
- result1, result2, result3, result4 = calculator(i, j)
- print('{} 和 {} 的加减乘除运算结果是：{}，{}，{}，{}'.format(i, j,
- result1, result2, result3, result4))

10 和 8 的加减乘除运算结果是：18，2，80，1.25

➊

➋

➌

➍

➎

Python

## Slide 10：函数的定义与调用

- 案例：个人所得税计算器
  - 所谓个人所得税（personal income tax），是以个人取得的各项应税所得为对象征收的一种税， 是调整征税机关与自然人（居民、非居民个人）之间在个人所得税的征纳与管理过程中所发生社会关系的法律规范的总称。；
  - 个人综合所得适用 7 级超额累进税率，即把征税对象的数额划分为若干等级，对每个 等级部分的数额分别规定相应税率，分别计算税额，各级税额之和为应纳税额。也就是说征税对象数额超过某一等级时，仅就超过部分，按高一级的税率计算征税额。因此，通常应交所得税计算公式为：

应交所得税 = 应税所得 * 适用税率 – 速算扣除数

Python

## Slide 11：函数的定义与调用

- 案例：个人所得税计算器
  - 公式中的速算扣除数是按全额累进方法计算出的税额比按超额累进方法计算出的税额多，即有重复计算的部分，如表所示：
  - 编写程序，实现个人所得税计算器。用户输入全年综合所得以及各项扣除之和后，计算出应纳税额和税后收入。

Python

## Slide 12：案例：个人所得税计算器

Python

## Slide 13：案例：个人所得税计算器

Python

> **讲稿备注**：def getTaxRateAndDeduction(tax_income):     if tax_income <= 36000:         tax_rate, deduction = 0.03, 0     elif tax_income <= 144000:         tax_rate, deduction = 0.1, 2520     elif tax_income <= 300000:         tax_rate, deduction = 0.2, 16920     elif tax_income <= 420000:         tax_rate, deduction = 0.25, 31920     elif tax_income <= 660000:         tax_rate, deduction = 0.30, 52920     elif tax_income <= 960000:         tax_rate, deduction = 0.35, 85920     else:         tax_rate, deduction = 0.4, 181920     return tax_rate, deduction  def getTaxAmt(year_income, reduce_amt):     tax_income = year_income - reduce_amt - 60000     if tax_income < 0:         return 0     else:         rate, deduction_amt = getTaxRateAndDeduction(tax_income)         tax = tax_income * rate - deduction_amt         return tax  user_year_income = float(input(' 请输入全年综合所得：')) print(' 各项扣除之和是指专项扣除、专项附加扣除和依法确定的其他扣除之和。') user_reduce_amt = float(input(' 请输入全年各项扣除之和：')) user_tax = getTaxAmt(user_year_income, user_reduce_amt) print(' 全年应纳税额为：{:.2f} 元 \n 全年税后收入为：{:.2f} 元 '.format(                             user_tax, user_year_income - user_tax))

## Slide 14：Outline

- 函数概述
- 函数的定义与调用
- 函数的参数
- 变量作用域
- 匿名函数lambda
- 综合案例：个人贷款计算器

Python

## Slide 15：函数的参数

参数的传递。参数的传递过程，实际上是一个赋值的过程。在调用函数时，调用者的实际参数自动赋值给函数的形式参数变量。

- def avg(m, n):
- return (m + n) /2
- avg(10, 8)

➊

➋

➌

9.0

Python

## Slide 16：函数的参数

- 不可变和可变类型参数。在函数中，不可变类型包括：整型、浮点型、字符串和元组，可变类型有：列表、字典和集合等。可变和不可变类型参数的表现有所不同。
- 下面是一个以不可变类型浮点型为参数例子：

- def priceChanger(p):
- p = p + 10
- print('改变后的价格：{:.2f}'.format(p))
- price = 10.8
- priceChanger(price)

➊

➋

➌

改变后的价格：20.80

print(price)

10.8

➍

➎

➏

Python

## Slide 17：函数的参数

- 下面是一个以可变类型为参数例子：
- 可使用copy方法或者使用分片操作创建新列表，以防止修改：

- def contentChanger(name_list):
- name_list[0], name_list[1] = name_list[1], name_list[0]
- print('函数中的 name_list:', name_list)
- bank_name = ['农业银行', '建设银行']
- contentChanger(bank_name)
- print(' 调用函数后的 bak_name:', bank_name)

➊

➋

➌

- 函数中的 name_list: [' 建设银行 ', ' 农业银行 ']
- 调用函数后的 bak_name: [' 建设银行 ', ' 农业银行 ']

➍

➎

- bank_name = ['农业银行', '建设银行']
- contentChanger(bank_name.copy())
- print('调用函数后的 bak_name:', bank_name)

- 函数中的 name_list: ['建设银行', '农业银行']
- 调用函数后的 bak_name: ['农业银行', '建设银行']

➐

➑

➒

Python

## Slide 18：函数的参数

- 位置参数调用，是调用函数为形参赋值的一种默认方式。实参与形参按照从左到右的位置顺序依次赋值：
- 赋值顺序改变将得到不同的结果：

- def myMinus(num1, num2):
- return num1 - num2
- myMinus(10, 8)

➊

➋

➌

myMinus(8, 10)

-2

➍

Python

## Slide 19：函数的参数

- 关键字参数调用，为了避免位置参数赋值带来的混乱，Python 允许调用函数时通过关键字参数的形式指定形参与实参的对应关系。调用者使用name=value的形式来指定函数中的哪个形参接受某个值。关键字参数起到了数据标签的作用。

➊

- print(myMinus(num1=10, num2=8))
- print(myMinus(num2=8, num1=10))

➋

位置参数和关键字参数是调用函数时，对形参赋值的两种方式，与函数定义无关。

Python

## Slide 20：函数的参数

- 指定默认参数，在函数定义时，可以为参数指定值。当调用者没有提供对应参数值时，就可以使用指定的默认值。指定默认参数值在Python的函数中广泛存在。如函数print，在查看其帮助时，其函数的部分描述如下：

help(print)

- Help on built-in function print in module builtins:
- print(...)
- print(value, ..., sep=' ', end='\n', file=sys.stdout, flush=False)
- Prints the values to a stream, or to sys.stdout by default. Optional keyword arguments:
- file: a file-like object (stream); defaults to the current sys.stdout.
- sep: string inserted between values, default a space.
- end: string appended after the last value, default a newline.
- flush: whether to forcibly flush the stream.

➊

- print('中国银行', '农业银行', '工商银行', '建设银行')
- print('中国银行', '农业银行', '工商银行', '建设银行', sep='_')

- 中国银行 农业银行 工商银行 建设银行
- 中国银行_农业银行_工商银行_建设银行

➋

➌

Python

## Slide 21：函数的参数

指定默认参数。在定义函数时，为形参指定默认值， 就可以让该形参在调用时变为可选。

- def myMod(x, y=2):
- return x % y
- print(myMod(15,4))
- print(myMod(15))

➊

➋

➌

➍

Python

## Slide 22：函数的参数

- 任意数量任意参数。使用星号“*”收集位置参数。单个星号将一组可变数量的位置参数组合成参数值的元组。在函数内部可通过访问元组中的每个元素来使用参数。

- def priceAvg(*prices):
- total_price = 0
- for p in prices:
- total_price += p
- return total_price / len(prices)
- priceAvg(10.0, 20.0, 30.0)

20.0

➊

➋

➌

➍

➎

➏

Python

## Slide 23：函数的参数

- 任意数量任意参数。
  - 【例】在一些竞赛中，为取得一个相对公平的分数，通常选手最终得分是去掉最高分和最低分后的平均分。编写函数，输入选手的姓名以及各个评委给出的分数，打印出选手姓名和最终得分。

- def finalScore(name, *scores):
- if len(scores) < 3:
- print('{} 的评分不足 3 个。'.format(name))
- else:
- max_score = max(scores)
- min_score = min(scores)
- score_list = list(scores)
- score_list.remove(max_score)
- score_list.remove(min_score)
- print('{} 的最终得分为 :{:.1f} 分。'.format(name,
- sum(score_list)/len(score_list)))
- finalScore('宋俊', 10, 8.5)
- finalScore('张宁', 9.9, 10, 8.5, 9.0, 9.2, 10)

- 宋俊的评分不足 3 个。
- 张宁的最终得分为 :9.5 分。

➊

➋

➌

Python

## Slide 24：函数的参数

- 任意数量关键字参数。针对形参的关键字参数赋值形式，利用Python定义函数时，在形参前面加上双星号“ **”来定义收集关键字参数的形参。此时形参是字典类型。当调用函数时，参数赋值使用 name=value 的形式时，name是形参字典的一个键，value是该键对应的值。
- 结合字典方法，这种关键字参数收集器可以轻松实现更加灵活的函数功能。

Python

## Slide 25：函数的参数

任意数量关键字参数。【例】编写函数，实现简单的人事信息展示功能。注意：除了姓名外，其他信息可能不完整。

- def empDetailInfo(**emp_info):
- if 'name' not in emp_info.keys():
- print('必须有姓名信息。')
- else:
- print(emp_info['name'] + ' 的信息如下：')
- print('部门：' + emp_info.get('department', ''))
- print('电话号码：' + emp_info.get('phone', ''))
- print('电子邮箱：' + emp_info.get('email', ''))
- empDetailInfo(name='张珊', department='管理', email='zhangs@163.com')
- print('-' * 30)
- empDetailInfo(name='赵柳', department='财务', phone='186123456789')

- 张珊的信息如下：
- 部门：管理
- 电话号码：
- 电子邮箱：zhangs@163.com
- -----------------------------
- 赵柳的信息如下：
- 部门：财务
- 电话号码：186123456789
- 电子邮箱：

➊

➋

➌

➍

➎

➏

➐

Python

## Slide 26：函数的参数

- 解包参数。在调用函数时，实参也可以使用“*”和“**”语法。此时不是收集参数，正好相反，实参前加上“*”或“**”执行的是参数解包。
- 通常来说，在列表、元组等类型的实参值前加上“ *”，将这些类型的元素解包成位置参数的形式；在字典类型的实参值前加上“**”，将字典的元组解包成关键字参数的形式。

Python

## Slide 27：函数的参数

解包参数。【例】对人事信息展示例子的函数定义进行改造：

- def empDetailInfo(name, department='', phone='', email=''):
- if name and len(name) > 0:
- print(name + ' 的信息如下：')
- print('部门：' + department)
- print('电话号码：' + phone)
- print('电子邮箱：' + email)
- else:
- print('必须有姓名信息。')

➊

➋

➌

➍

➎

➏

➐

- emp_info1 = ['张明', '管理', '18612345683', 'zhangming@qq.com']
- empDetailInfo(*emp_info1)
- empDetailInfo('张明', '管理', '18612345683', 'zhangming@qq.com')

- 张明 的信息如下：
- 部门：管理
- 电话号码：18612345683
- 电子邮箱：zhangming@qq.com
- 张明 的信息如下：
- 部门：管理
- 电话号码：18612345683
- 电子邮箱：zhangming@qq.com

➒

➓

➑

当调用者的数据存储在列表中时，通过在前面加上“ *”对列表解包来实现位置参数形式的调用。

Python

## Slide 28：函数的参数

解包参数。【例续】当调用者的数据存储在字典中时，可以通过在字典前加上“**”对字典解包来实现关键字参数形式的调用：

- emp_info2 = {'name':'张珊', 'department':'管理', 'email':'zhangs@163.com'}
- empDetailInfo(**emp_info2)
- empDetailInfo(name='张珊', department='管理', email='zhangs@163.com')

- 张珊 的信息如下：
- 部门：管理
- 电话号码：
- 电子邮箱：zhangs@163.com
- 张珊 的信息如下：
- 部门：管理
- 电话号码：
- 电子邮箱：zhangs@163.com

➊

➋

➌

Python

## Slide 29：Outline

- 函数概述
- 函数的定义与调用
- 函数的参数
- 变量作用域
- 匿名函数lambda
- 综合案例：个人贷款计算器

Python

## Slide 30：变量作用域

- Python 中规定每个变量都有它的作用域， 即变量只有在作用域范围内才是可见可用的。
- 作用域能避免程序代码中的名称冲突，在一个函数中定义的变量名称不会干扰另外一个函数内的变量。这有助于使函数更加独立。
- 在赋值时变量就和某一个特定的作用域绑定了。根据作用域范围的大小，可以将作用域分为全局作用域和局部作用域。

Python

## Slide 31：变量作用域

- 局部变量，是指仅仅在局部作用域内可用。在局部作用域之外，该变量不可见。
- 如果变量是在函数体内被创建（首次赋值）的，这个变量就只能在该函数体内使用，是这个函数体的局部变量。函数执行结束后，局部变量被销毁。

- def avg(x, y):
- avg_price = (x + y) / 2
- print(avg_price)
- avg(10.0, 20.0)

➊

➋

➌

15.0

print(avg_price)

- Traceback (most recent call last):
- File "<pyshell#5>", line 1, in <module>
- print(avg_price)
- NameError: name 'avg_price' is not defined

➍

➎

Python

## Slide 32：变量作用域

- 全局变量。全局作用域是相对于局部作用域来说的概念。
- 在 Python中，全局作用域的作用范围是单个文件。相对于局部变量，在所有函数之外创建的变量，在整个文件范围内都是可见的，即全局变量。

- rate = 0.03
- def taxCalculator(tax_income):
- return tax_income * rate
- tax = taxCalculator(20000)
- print('利用税率 {:.2%} 计算的应纳税额为 :{:.2f} 元 '.format(rate, tax))

利用税率 3.00% 计算的应纳税额为 :600.00 元

➊

➋

➌

➍

➎

- 通过全局变量可以在函数之间进行通信，也就是共享信息。但全局变量破坏了函数的独立性，因此除非有充分的理由，否则函数应该尽量地依赖形参和返回值，而不是全局变量。

Python

## Slide 33：变量作用域

同名的局部变量和全局变量。在同名情况下，在局部作用域内，可见的是局部变量，全局变量被暂时隐藏。

- rate = 0.03 # 全局变量 rate
- def taxCalculator2(tax_income):
- if tax_income < 3000:
- rate = 0.03 # 局部变量 rate
- else:
- rate = 0.1 # 局部变量 rate
- print('利用税率 {:.2%} 计算的应纳税额为 :{:.2f}元'.format(rate, tax_income * rate))
- taxCalculator2(20000)
- print('调用函数后的税率是：{:.2%}'.format(rate))

- 利用税率 10.00% 计算的应纳税额为 :2000.00元
- 调用函数后的税率是：3.00%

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

## Slide 34：变量作用域

- global 语句。关键字global语句通常放在函数体的开始部分，其语法如下：
- 在global后面是需要声明为全局变量的变量列表。

global variable_names

- rate = 0.03 # 全局变量 rate
- def taxCalculator2(tax_income):
- global rate
- if tax_income < 3000:
- rate = 0.03 # 局部变量 rate
- else:
- rate = 0.1 # 局部变量 rate
- print('利用税率 {:.2%} 计算的应纳税额为 :{:.2f}元'.format(rate, tax_income * rate))
- taxCalculator2(20000)
- print('调用函数后的税率是:{:.2f} '.format(rate))

- 利用税率 10.00% 计算的应纳税额为 :2000.00元
- 调用函数后的税率是: 10.00%

➊

➋

➌

➍

➎

➏

➐

➑

➒

➓

Python

## Slide 35：Outline

- 函数概述
- 函数的定义与调用
- 函数的参数
- 变量作用域
- 匿名函数lambda
- 综合案例：个人贷款计算器

Python

## Slide 36：匿名函数lambda

- Python中提供了一项非常有用的功能：利用lambda函数来替代def，创建一个临时简单函数。
- 与 def 语句不同，lambda 是一个表达式。
- 定义匿名函数的语法如下所示：
- 匿名函数的函数体只有一个表达式， 类似于普通函数 return 后面的表达式

lambda <args>: <expression>

- getSecondItem = lambda x: x[1]
- print(type(getSecondItem))
- print(getSecondItem(['600000','浦发银行']))

- <class 'function'>
- 浦发银行

➊

➋

➌

Python

## Slide 37：匿名函数lambda

【例1】列表排序：有二维列表存储了股票的名称和涨跌幅。编写程序，将列表按照涨跌幅的升序排列。

- stock_list = [['招商银行', 0.0124],
- ['兴业银行', 0.0111],
- ['中国银行', -0.0078],
- ['宁波银行', 0.0036],
- ['浦发银行', 0.0000],
- ['工商银行', -0.0071]]
- stock_list.sort(key=lambda x: x[1])
- for name, pct in stock_list:
- print(name, pct)

- 中国银行 -0.0078
- 工商银行 -0.0071
- 浦发银行 0.0
- 宁波银行 0.0036
- 兴业银行 0.0111
- 招商银行 0.0124

➊

➋

➌

Python

## Slide 38：匿名函数lambda

- 【例2】映射函数 map：当收集股票信息时，无论是从文件读取，还是从网络获取，元素通常来说都是字符串类型。但是对于涨跌幅来说，应该是浮点型数据。因此，常常需要对每个涨跌幅进行数据转换。

- stock_list = [['招商银行', '0.0124'], ['兴业银行', '0.0111'],
- ['中国银行', '-0.0078'],['宁波银行', '0.0036'],
- ['浦发银行', '0.0000'], ['工商银行', '-0.0071']]
- stock_map = map(lambda x: [x[0], float(x[1])], stock_list)
- print(type(stock_map))

<class 'map'>

➊

➋

- stock_list = list(stock_map)
- print(stock_list)

- [['招商银行', 0.0124], ['兴业银行', 0.0111], ['中国银行', -0.0078], ['宁波银行', 0.0036], ['浦发银行', 0.0], ['工商银行', -0.0071]]

➌

Python

## Slide 39：匿名函数lambda

【例3】选择函数 filter：利用filter函数筛选出列表中上涨的股票信息。

- stock_list = [['招商银行', 0.0124], ['兴业银行', 0.0111],
- ['中国银行', -0.0078],['宁波银行', 0.0036],
- ['浦发银行', 0.0000], ['工商银行', -0.0071]]
- stock_filter = filter(lambda x: x[1]>0, stock_list)
- print(type(stock_filter))

<class 'filter'>

➊

➋

- stock_list = list(stock_filter)
- print(stock_list)

[['招商银行', 0.0124], ['兴业银行', 0.0111], ['宁波银行', 0.0036]]

➌

Python

## Slide 40：Outline

- 函数概述
- 函数的定义与调用
- 函数的参数
- 变量作用域
- 匿名函数lambda
- 综合案例：个人贷款计算器

Python

## Slide 41：综合案例：个人贷款计算器

- 个人贷款的还款方式分为等额本息还款和等额本金还款两种方式。 在前面案例中，分别实现了两种还款方式。利用函数，可以实现更加复杂的系统。
- 现要求编写个人贷款计算器，根据用户输入的贷款金额、贷款期限、还款方式和贷款年利率，打印出支付总利息和每个月的详细信息（包含还款本金、利息和剩余金额），其中贷款年利率默认为 4.9%。

Python

## Slide 42：综合案例：个人贷款计算器

Python

## Slide 43：综合案例：个人贷款计算器

等额本息还款方式函数

- # 等额本息贷款
- def loanByAvgAmtAndInterest(loan_amt, loan_month, month_rate):
- repaid_amt = 0
- #每月还款的等额本息计算公式
- need_paid_per_month = loan_amt * ((month_rate * (1 + month_rate) ** loan_month)/
- ((1 + month_rate) ** loan_month - 1))
- need_paid_interest = 0
- for i in range(1, loan_month + 1):
- #每月还款的利息
- interest_amt = (loan_amt - repaid_amt) * month_rate
- #所有利息的和
- need_paid_interest = need_paid_interest + interest_amt
- #每月还款的等额本息中的本金
- repaid_amt_for_month = need_paid_per_month - interest_amt
- #已还款的本金金额
- repaid_amt = repaid_amt + repaid_amt_for_month
- print('第{}个月需还:{:.2f},其中本金{:.2f},利息{:.2f}。本金余额:{:.2f }'.format(i,
- need_paid_per_month,repaid_amt_for_month,interest_amt,loan_amt - repaid_amt))
- print('等额本息贷款支付的利息总额为：{:.2f}元'.format(need_paid_interest))

➊

➋

➌

➍

➎

➏

➐

➑

➒

➓

Python

## Slide 44：综合案例：个人贷款计算器

等额本金还款方式函数

- # 等额本金贷款
- def loanByAvgAmt(loan_amt, loan_month, month_rate):
- repaid_amt = 0
- #每月还款的等额本金
- loan_amt_per_month = loan_amt / loan_month
- need_paid_interest = 0
- for i in range(1, loan_month + 1):
- #每月还款的利息
- interest_amt = (loan_amt - repaid_amt) * month_rate
- #所有利息的和
- need_paid_interest = need_paid_interest + interest_amt
- #每月还款的总额：还款本金 + 当月利息
- amt_for_month = loan_amt_per_month + interest_amt
- #已还款的本金金额
- repaid_amt = repaid_amt + loan_amt_per_month
- print('第{}个月需还:{:.2f},其中本金{:.2f},利息{:.2f}。本金余额:{:.2f }'.format(i,amt_for_month,
- loan_amt_per_month,interest_amt,loan_amt - repaid_amt))
- print('等额本金贷款支付的利息总额为：{:.2f}元'.format(need_paid_interest))

➊

➋

➌

➍

➎

➏

➐

➑

➒

➓

Python

## Slide 45：综合案例：个人贷款计算器

个人贷款计算器函数及主函数

- def loanCaculator(loan_amt, loan_month, loan_type , year_rate = 0.049):
- month_rate = year_rate / 12
- if loan_type == 1:
- loanByAvgAmt(loan_amt, loan_month, month_rate)
- elif loan_type == 2:
- loanByAvgAmtAndInterest(loan_amt, loan_month, month_rate)
- else:
- print('贷款方式输入错误。')
- amount = float(input('请输入贷款金额：'))
- month = int(input('请输入贷款期限（月）：'))
- type_selector = int(input('请输入还款方式（1为等额本金，2为等额本息）：'))
- rate_str = input('请输入贷款年利率（直接回车为默认利率4.9%）：')
- if rate_str and len(rate_str) > 0:
- loanCaculator(amount, month, type_selector, float(rate_str))
- else:
- loanCaculator(amount, month, type_selector)

➊

➋

➌

➍

➎

➏

➐

➑

➒

➓

Python

## Slide 46：综合案例：个人贷款计算器

运行并输入数据

Python

## Slide 47：综合案例：个人贷款计算器

运行并输入数据

Python

## Slide 48：Python 函数  
		
		- - 课后练习

- 本节所有课堂示例代码，请同学们自行通过PyCharm或者Jupyter Notebook进行实际运行；
- 本节综合案例，请同学们完成编程和运行，并得到正确的结果；将安排课堂汇报。
- 本节所安排的课后练习，不用提交正式作业。

Python

## Slide 49：THANKS

Python
