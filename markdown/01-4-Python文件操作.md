# Python-Chapter 01 - 4 文件操作

## Slide 1：4 Python文件操作

Chapter  01

- 李勇 博士/教授
- 重庆大学经济与工商管理学院

Python

## Slide 2：Outline

- 文件与路径
- 文本文件与二进制文件
- 操作文件
- 综合案例：销售统计
- 使用 pickle 存储 Python对象
- 使用 JSON 格式存储 Python 对象

Python

## Slide 3：文件与路径

- 文件指的是存储在磁盘上的数据序列，它可以包含任何数据内容。
- 文件名通常由文件主名和扩展名构成。主名和扩展名之间用一个圆点“ .”隔开。扩展名由 1～4 个字符组成，用于表示文件的类型。
- 计算机中使用“文件夹”（也常常称为目录）来组织文件。文件夹可以包含文件和其他文件夹。

Python

## Slide 4：文件与路径

- 路径指明了文件在计算机中存储的位置。路径中包含了存储文件的各级文件夹。文件夹之间用斜线隔开。
- 在Windows中使用反斜杠“/”来分隔，在Mac OS和 Linux中使用正斜杠“\”作为路径分隔符。
- 有两种方式表示文件路径：
  - 绝对路径：从根目录开始的路径。
  - 相对路径：从当前工作目录开始的路径。

Python

## Slide 5：文件与路径

- 每个运行在计算机上的程序，都有一个“当前工作目录”。在 Python 中，可以用os模块中的getcwd()方法获取当前工作目录：
- 假如在根目录的 Users 文件夹下有一个文件夹 xiezhilong， 其中有一个 Documents 文件夹，存储了 report.docx 文件。
  - 绝对路径描述：/Users/xiezhilong/Documents/report.docx
  - 相对路径描述：Documents/report.docx

- import os
- os.getcwd()

'/Users/xiezhilong'

➊

➋

Python

## Slide 6：文件与路径

- listdir(path=None)方法返回指定目录中包含的文件和子目录列表，默认情况下返回当前工作目录中的信息。
- exists(path)用于检验文件是否存在，其中path 是文件或文件夹的路径。

os.listdir('data/sales')

- ['2020_04.csv', '2020_01.csv', '2020_02.csv', '2020_03.csv']

➊

- print(os.path.exists ('data/sales/2020_01.csv'))
- print(os.path.exists ('data/sales/2020_12.csv'))

- True
- False

➋

➌

Python

## Slide 7：Outline

- 文件与路径
- 文本文件与二进制文件
- 操作文件
- 综合案例：销售统计
- 使用 pickle 存储 Python对象
- 使用 JSON 格式存储 Python 对象

Python

## Slide 8：文本文件与二进制文件

- 计算机上存储的文件都是以二进制存储的，一般可以采取以下文本文件和二进制文件方式读取。
- 文本文件：文件内容是常规的字符，不会包含字体、大小和颜色等信息，例如带有.py扩展名的Python源文件。
- 二进制文件：文件内容是特殊的字节数据，例如Word文档、PDF文档、图像文件和编译后的可执行文件。

Python

## Slide 9：文本文件与二进制文件

- 字符集。
  - 最常用的美国标准信息交换代码（American Standard Code for Information Interchange，ASCII码）定义了从0到127的整数对应的字符。
  - Unicode 突破了ASCII 码只能表示英文字母和符号的限制， 为每种语言的每个字符设定了唯一的编码，以满足跨语言、跨平台进行文本转换和处理的要求。

- print(ord('a'))
- print(chr(97))

a

➊

➋

ord('你')

20320

➌

Python

## Slide 10：文本文件与二进制文件

- 计算机将Unicode字符按照特定编码规则（例如UTF8编码）翻译为原始字节形式的过程被称为编码。反过来，把原始字节翻译为Unicode字符串的过程则被称为解码。
- 文本文件和二进制文件的主要区别在于文本文件有统一字符编码， 但二进制文件没有。当打开一个文本文件时，读取数据会自动将其内容解码，并将解码的内容返回为一个 字符串；向文件中写入数据时，会将写入的字符串自动进行编码。

在这一部分，我们主要讨论的是如何利用Python读写文本文件。

Python

## Slide 11：Outline

- 文件与路径
- 文本文件与二进制文件
- 操作文件
- 综合案例：销售统计
- 使用 pickle 存储 Python对象
- 使用 JSON 格式存储 Python 对象

Python

## Slide 12：操作文件

- 操作文件的步骤。在Python中，操作文件包含3个步骤：
  - （1）调用open()函数打开物理文件，返回一个文件对象。
  - （2）调用文件对象的read()或write()方法读写文件。
  - （3）调用文件对象关闭文件。

Python

## Slide 13：操作文件

- 打开文件。在读写文件内容前，需要创建文件对象指向磁盘中的物理文件。Python通过内置的open()函数打开文件并创建该对象。参数 file是需要打开的物理文件的绝对路径或相对路径字符串。

open(file, mode='r', encoding=None)

- emp_file = open('data/employees.txt')
- type(emp_file)

<class '_io.TextIOWrapper'>

➊

➋

➌

emp_file

- <_io.TextIOWrapper name='data/employees.txt' mode='r' encoding='UTF-8'>

Python

## Slide 14：操作文件

参数mode是打开文件的模式，如表所示，默认值为'r'。

Python

## Slide 15：操作文件

- 参数encoding是指定文本文件读取数据时解码或写入数据时编码所用的规则，为默认值None时使用的规则取决于操作系统。通过sys模块的方法可以查看当前默认编码

- import sys
- sys.getdefaultencoding()

'utf-8'

➊

➋

- emp_file = open('data/employees.txt', mode='a', encoding='utf-8')
- emp_file

- <_io.TextIOWrapper name='data/employees.txt' mode='a' encoding='utf-8'>

➌

➍

- 通常来说，在Mac OS和Linux系统中默认编码为utf-8。在中文Windows系统中默认编码为gbk。打开文件时的编码格式要与文本本身使用编码格式一致。

Python

## Slide 16：操作文件

- 关闭文件。在操作完文件后，必须将文件关闭，这点非常重要。
- 调用文件对象的close()方法可以关闭文件，终止文件对象与磁盘物理文件的连接、释放操作系统资源。

emp_file.close()

➊

Python

## Slide 17：操作文件

- 写入文本文件。在Python中，当指定open()函数的mode 参数值为'w'、'x'和'a'时，可以向创建的文件对象中写入数据。
- 使用文件对象的write()方法就可以将文本写入文件中。
- 其中，text是要写入文件的字符串。该方法会返回写入文件的字符数量。

emp_file.write(text)

Python

## Slide 18：操作文件

- 写入文本文件。
  - 【例】用户输入商品名称和销售额，将输入的明细和合计信息存储到文件sales.txt 中。

- sales = []
- sale_amt = 0
- while True:
- sale_info = input('请输入商品名称和销售额（用逗号隔开，直接回车结束）：')
- if len(sale_info) == 0:
- break
- goods_name, amount = sale_info.split(',')
- sale_amt = sale_amt + float(amount)
- sales.append([goods_name, amount])
- sale_file = open('sales.txt', 'w', encoding='utf-8')
- sale_file.write('销售明细 :\n')
- for goods_name, amount in sales:
- sale_file.write(goods_name + ',' + amount + '\n')
- sale_file.write('销售额合计：{:.2f} 元 \n'.format(sale_amt))
- sale_file.close()

- 请输入商品名称和销售额（用逗号隔开，直接回车结束）：笔记本 ,1000
- 请输入商品名称和销售额（用逗号隔开，直接回车结束）：钢笔 ,800
- 请输入商品名称和销售额（用逗号隔开，直接回车结束）：铅笔 ,500
- 请输入商品名称和销售额（用逗号隔开，直接回车结束）：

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

## Slide 19：操作文件

- 读取文本文件。使用open()函数打开文件时，mode参数的默认值是“rt”，即以文本文件的形式读取文件。
- 对于可读的文件对象，可以使用以下四种内置方法读取内容：

Python

## Slide 20：操作文件

- 读取文本文件。当打开文本文件时，会有一个指针指向文件开头的字符。每次读取数据后，指针会往后移动到相应位置。直到指向文件尾部标记EOF。

- in_file = open('sales.txt', encoding='utf-8')
- print(in_file.readline())

销售明细 :

➊

➋

➌

➍

print(in_file.readline())

笔记本,1000

- in_file.seek(0)
- in_file.readline()

'销售明细 :\n'

- 文件内容全部读取后，指针指向文件尾部。如果需要从头读取文件内容，需要通过文件对象的 seek() 方法将指针移动到文件开头，或者使用 open() 函数重新打开文件。

Python

## Slide 21：操作文件

- 读取文本文件。使用for循环逐行读取。在绝大多数情况下，对于文本文件的读取都是逐行读取。文件对象本身是一个可迭代对象。因此，推荐使用for循环来逐行读取文本文件内容。

- in_file = open('sales.txt', encoding='utf-8')
- for line in in_file:
- print(line, end='')
- in_file.close()

- 销售明细 :
- 笔记本 ,1000
- 钢笔 ,800
- 铅笔 ,500
- 销售额合计：2300.00 元

➊

➋

➌

➍

特别是在读取非常大的文本文件时，使用这种方式不会一次性将整个文件读入内存中，而是逐行读取，从而减轻内存压力。

Python

## Slide 22：操作文件

读取文本文件。文件作为可迭代对象，可以使用列表推导式和map()函数对每行进行相应处理，生成新的列表。

- in_file = open('sales.txt', encoding='utf-8')
- lines = [line.rstrip() for line in in_file]
- print(lines)
- in_file.close()

- [' 销售明细 :', ' 笔记本 ,1000', ' 钢笔 ,800', ' 铅笔 ,500', ' 销售额合计：2300.00 元 ']

➊

➋

➌

➍

- in_file = open('sales.txt', encoding='utf-8')
- lines = [line.rstrip() for line in in_file]

- [' 销售明细 :', ' 笔记本 ,1000', ' 钢笔 ,800', ' 铅笔 ,500', ' 销售额合计：2300.00 元 ']

➎

➏

Python

## Slide 23：操作文件

- 使用with语句自动管理。with语句适用于对资源进行访问的场合，确保不管使用过程中是否发生异常都会释放资源，比如文件使用后自动关闭。

- with open('sales.txt', encoding='utf-8') as sales_file:
- for line in sales_file:
- print(line, end='')

- 销售明细 :
- 笔记本 ,1000
- 钢笔 ,800
- 铅笔 ,500
- 销售额合计：2300.00 元

➊

➋

➌

Python

## Slide 24：Outline

- 文件与路径
- 文本文件与二进制文件
- 操作文件
- 综合案例：销售统计
- 使用 pickle 存储 Python对象
- 使用 JSON 格式存储 Python 对象

Python

## Slide 25：综合案例：销售统计

- 【例】某便利店每个月的销售数据，按照年份和月份命名的方式存储在data/sales目录下。如2020_01.csv 是2020年1月的销售数据。文件第一行是标题，从第二行开始是具体销售数据，数据之间用逗号隔开，如图所示。现需要统计每个月的销售额以及总销售额，并将统计结果写入文本文件statistic.txt中。

- 以纯文本形式按行存储表格数据，每行的值之间使用逗号分隔，是一种通用的文件格式，称为csv（comma-separated values）文件。Python 提供了丰富的第三方库对这类文件进行操作，例如csv模块和pandas等。

Python

## Slide 26：综合案例：销售统计

- import os
- stat_dic = {}
- file_list = [name for name in os.listdir('data/sales') if name.endswith('.csv')]
- for file_name in file_list:
- with open(os.path.join('data/sales', file_name), encoding='utf-8') as sales_file:
- first_line_flag = True
- month_amount = 0
- for line in sales_file:
- if first_line_flag:
- first_line_flag = False
- continue
- rec = line.rstrip().split(',')
- month_amount += float(rec[-3]) * (int(rec[-2]) - int(rec[-1]))
- month_name = file_name[:4] + '年' + file_name[5:7] + '月'
- stat_dic[month_name] = month_amount
- stat_list = list(stat_dic.items())
- stat_list.sort(key=lambda x: x[0])
- out_file = open('statistic.txt', 'wt', encoding='utf-8')
- total_amount = 0
- for month, amount in stat_list:
- total_amount += amount
- out_file.write('{} : {:,.2f} 元 \n'.format(month, amount))
- out_file.write('销售总额 : {:,.2f} 元 \n'.format(total_amount))
- out_file.close()

- 2020年01月 : 612,361.06 元
- 2020年02月 : 16,194.54 元
- 2020年03月 : 707,344.34 元
- 2020年04月 : 727,424.93 元
- 销售总额 : 2,063,324.87 元

➊

➋

➌

➍

➎

➏

➐

➑

➒

利用函数将一些

Python

## Slide 27：Outline

- 文件与路径
- 文本文件与二进制文件
- 操作文件
- 综合案例：销售统计
- 使用 pickle 存储 Python对象
- 使用 JSON 格式存储 Python 对象

Python

## Slide 28：使用 pickle 存储 Python对象

- 在Python中，提供的pickle模块能够将Python对象直接存储到文件中。在需要使用数据时，直接从文件中读取，并还原为Python 对象。
- pickle操作的不是文本文件， 而是二进制文件。
- 将 Python对象存储到pickle文件的语法是：
- 从pickle文件中将二进制数据读取出来重建为Python 对象的语法是：

pickle.dump(obj, file)

pickle.load(file)

Python

## Slide 29：使用 pickle 存储 Python对象

- 【例】在上一节案例中， 将统计信息的 stat_dic 字典使用 pickle 模块存储在二进制文件 statistic.pkl 中，然后再次从文件中读取数据，重建为字典后，打印每个月的销售额。

- import os,pickle
- stat_dic = {}
- file_list = [name for name in os.listdir('data/sales') if name.endswith('.csv')]
- for file_name in file_list:
- with open(os.path.join('data/sales', file_name), encoding='utf-8') as sales_file:
- first_line_flag = True
- month_amount = 0
- for line in sales_file:
- if first_line_flag:
- first_line_flag = False
- continue
- rec = line.rstrip().split(',')
- month_amount += float(rec[-3]) * (int(rec[-2]) - int(rec[-1]))
- month_name = file_name[:4] + '年' + file_name[5:7] + '月'
- stat_dic[month_name] = month_amount
- out_file = open('statistic.pkl', 'wb')
- pickle.dump(stat_dic, out_file)
- out_file.close()
- in_file = open('statistic.pkl', 'rb')
- read_dic = pickle.load(in_file)
- for month, amount in read_dic.items():
- print('{}销售额：{:,.2f}元 '.format(month, amount))

- 2020年04月销售额：663,464.03元
- 2020年01月销售额：566,218.23元
- 2020年02月销售额：12,538.74元
- 2020年03月销售额：650,070.04元

➊

➋

➌

➍

➎

➏

➐

➑

Python

## Slide 30：Outline

- 文件与路径
- 文本文件与二进制文件
- 操作文件
- 综合案例：销售统计
- 使用 pickle 存储 Python对象
- 使用 JSON 格式存储 Python 对象

Python

## Slide 31：使用JSON格式存储Python对象

- JSON（javascript object notation）是一种和语言无关的轻量级数据交换格式，采用文本格式来存储和表示数据。这种格式便于阅读和编写，也易于程序的解析和生成。
- JSON独立于编程语言， 常常用于网络数据交换。
- JSON语法规则与Python中的字典和列表非常相似：
  - （1）利用一对方括号[]表示数组；
  - （2）利用一对花括号{}表示对象；
  - （3）利用冒号分割键值对；
  - （4）利用逗号分隔数组的元素或对象的键值对。

在 JSON 格式的文本中，只能使用双引号表示字符值。

Python

## Slide 32：使用JSON格式存储Python对象

- 通过第三方库json实现JSON 格式字符串与 Python 字典、列表相互转换。
- 将Python对象转换为JSON格式字符串的语法是：
- 将JSON格式字符串转换为Python对象的语法是：

- obj是需要转换为JSON格式字符串的Python 对象，ensure_ascii 默认值为True。 如果对象中含有中文字符，应将该参数设置为 False，否则返回字符串中的中文为 Unicode 字节编码。该方法返回结果则是转换后的字符串。

json.dumps(obj, ensure_ascii=True)

s是JSON格式字符串，该方法返回结果是对应的Python 对象。

json.loads(s)

Python

## Slide 33：使用JSON格式存储Python对象

【例】将上一节例子中的字典stat_dic转换为JSON格式字符串的代码如下所示：

- import json
- stat_dic = {'2020年04月': 663464.03, '2020年01月': 566218.23,
- '2020年02月': 12538.74, '2020年03月': 650070.04}
- json_str = json.dumps(stat_dic, ensure_ascii=False)
- print(type(json_str))
- print(json_str)

- <class 'str'>
- {"2020年04月": 663464.03, "2020年01月": 566218.23, "2020年02月": 12538.74, "2020年03月": 650070.04}

➊

➋

➌

➍

➎

Python

## Slide 34：使用JSON格式存储Python对象

【例】相反，将上面代码中的json_str转换为Python字典的代码如下所示：

- converted_dic = json.loads(json_str)
- print(type(converted_dic))
- print(converted_dic)

- <class 'dict'>
- {'2020年04月': 663464.03, '2020年01月': 566218.23, '2020年02月': 12538.74, '2020年03月': 650070.04}

➊

➋

➌

Python

## Slide 35：Python 文件操作  
		
		- - 课后练习

- 本节所有课堂示例代码，请同学们自行通过PyCharm或者Jupyter Notebook进行实际运行；
- 本节综合案例：销售统计，请同学们完成编程和运行，并得到正确的结果；将安排课堂汇报。
- 本节所安排的课后练习，不用提交正式作业。

Python

## Slide 36：THANKS

Python
