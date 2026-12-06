# Python-Chapter 01 - 1 概述

## Slide 1：1 Python概述

Chapter  01

- 李勇 博士/教授
- 重庆大学经济与工商管理学院

Python

## Slide 2：Outline

- 关于Python
- Python发展历程
- Python版本
- Python主体框架
- Python安装与配置
- 一个Python程序实例

Python

## Slide 3：关于Python

Python 是一种解释执行的高级语言。 1990 年由吉多·范罗苏姆开发。

Python

## Slide 4：关于Python

- 使用 Python 的理由
  - 开源免费：可以自由使用和分发，甚至可以用于商业用途。
  - 语法简单：
  - 丰富的库：除了大量内置的标准库，还有NumPy、Pandas等来自世界各地优秀成熟的众多第三方库。
  - 编程乐趣：Python 使得编程不再是一件枯燥无味的事。随手就可以快速写出一段优美而简短的代码来处理遇到的问题。

Python

## Slide 5：关于Python

Python 可以做什么？

Python

## Slide 6：Outline

- 关于Python
- Python发展历程
- Python版本
- Python主体框架
- Python安装与配置
- 一个Python程序实例

Python

## Slide 7：Python发展历程

- Python语言发明于1989年，1991年公开发行。
- Python的名字来源于英国喜剧团 Monty Python,原因是Python的创始人 Guido van Rossum（荷兰人）是该剧团的粉丝。
- Python是初学者学习编程的最好语言，是一种不受局限、 跨平台的开源编程语言，功能强大、易写易读，能在Windows、Mac和Linux等平台上运行。
- 自1993年发布Python1.0，至今已更新发布到Python3.10。
- Python可以应用于众多领域，如：数据分析、组件集成、网络服务、图像处理、数值计算和科学计算等众多领域。
- 目前业内几乎所有大中型互联网企业都在使用Python，如：Youtube、Dropbox、BT、Quora（中国知乎）、豆瓣、知乎、Google、Yahoo!、Facebook、NASA、阿里、百度、腾讯、汽车之家、美团等。

Python

## Slide 8：Outline

- 关于Python
- Python发展历程
- Python版本
- Python主体框架
- Python安装与配置
- 一个Python程序实例

Python

## Slide 9：Python版本

- 1992年，Python之父发布Python的web框架Zope1.
- Python 1.0 - January 1994.
- Python 2.0 - October 16, 2000.
- Python 2.4 - November 30, 2004.
- Python 2.5 - September 19, 2006.
- Python 2.6 - October 1, 2008
- Python 2.7 - July 3, 2010
- Python 3.0 - December 3, 2008
- Python 3.1 - June 27, 2009
- Python 3.2 - February 20, 2011
- Python 3.3 - September 29, 2012
- Python 3.4 - March 16, 2014
- Python 3.5 - September 13, 2015
- Python 3.10 - October 4, 2021

Python

## Slide 10：Outline

- 关于Python
- Python发展历程
- Python版本
- Python主体框架
- Python安装与配置
- 一个Python程序实例

Python

## Slide 11：Python主体框架

Python

## Slide 12：Python主体框架

- Python整体架构分为三个主要的部分：
  - Python模块资源库，包括内建库以及用户自定义的第三方模块库。比如在执行 import os时，这个os就是Python内建的模块，当然用户还可以通过自定义模块来扩展 Python系统。
  - Python运行时环境，包括对象/类型系统(Object/Type structures)，内存分配器（Memory Allocator）和运行时状态（Current State of Python）。
  - Python内核，解释器（interpreter）。Scanner 对应词法分析，将文件输入的 Python源代码或从命令行输入的Python代码切分为一个一个的token；Parser 对应语法分析部分，在Scanner 的分析结果上进行语法分析，建立抽象语法树（AST）；Compiler 是根据建立的AST生成指令集合— —Python 字节码；最后由 Code Evaluator 来解释并执行这些字节码。

Python

## Slide 13：Outline

- 关于Python
- Python发展历程
- Python版本
- Python主体框架
- Python安装与配置
- 一个Python程序实例

Python

## Slide 14：Python安装与配置

安装标准Python，在Python官网中下载标准 Python 的安装程序。

Python

## Slide 15：Python安装与配置

- 安装好 Python 后，可以通过两种方式编写和运行 Python 程序：
  - 实验和测试用的交互式命令行模式
  - 可多次运行的源文件模式

Python

## Slide 16：Python安装与配置

- 使用 Anaconda 开发Python程序
  - Anaconda 是一个开源的 Python 发行版， 包含 numpy、pandas 和 matplotlib 等 180 多个数据分析和科学计算常用的包。
  - 在 Anaconda 的官方网站 https://www.anaconda.com 可以下载不同版本的安装程序， 包括个人版、团队版和企业版等。

Python

## Slide 17：Python安装与配置

- 使用 Anaconda 开发Python程序
  - Anaconda 中包含的 Jupyter Notebook 是基于网页的用于交互计算的应用程序。
  - 可以通过菜单栏启动Jupyter Notebook，或者在终端中输入以下命令：
      - jupyter notebook

- 启动Jupyter Notebook后，保持终端不要关闭。计算机打开浏览器并自动显示“ http://localhost:8888”后，在浏览器中利用Jupyter Notebook 新建和编辑Python 程序。

Python

## Slide 18：Python安装与配置

- 使用PyCharm进行Python程序开发
  - 在PyCharm官网下载安装文件
  - 安装PyCharm
  - 设置PyCharm运行参数
  - 运营PyCharm开发程序

Python

## Slide 19：Outline

- 关于Python
- Python发展历程
- Python版本
- Python主体框架
- Python安装与配置
- 一个Python程序实例

Python

## Slide 20：一个Python程序实例

例题：按年份使用折线图，输出我国人口统计图

Python

## Slide 21：THANKS

Python
