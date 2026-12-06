# Python-Chapter 08 - PyEcharts数据可视化编程

## Slide 1：Python可视化扩展 ---- pyecharts

Chapter  10

- 李勇 博士/教授
- 重庆大学经济与工商管理学院

Python

## Slide 2：Outline

- 关于pyecharts
- 图表配置项
- 漏斗图
- 涟漪特效散点图
- 水球图
- 仪表盘
- 词云图

Python

## Slide 3：关于pyecharts

- pyecharts是基于ECharts图表库开发的Python第三方模块。
- ECharts是一个纯JavaScript的商业级图表库，兼容当前绝大部分浏览器，能够创建类型丰富、精美生动、可交互、可高度个性化定制的数据可视化效果。
- pyecharts则在Python与ECharts之间搭建起一座桥梁，让Python用户也能使用ECharts的强大功能。
- pyecharts模块使用命令“pip install pyecharts”即可安装。
- 导入通常写成“from pyecharts.charts import 图表类型关键词”。

Python

## Slide 4：Outline

- 关于pyecharts
- 图表配置项
- 漏斗图
- 涟漪特效散点图
- 水球图
- 仪表盘
- 词云图

Python

## Slide 5：图表配置项

一个简单的Echarts图表示例

Python

## Slide 6：图表配置项

一个简单的Echarts图表示例（pyecharts代码）

Python

## Slide 7：图表配置项

通过管理图表配置项，完善ECharts图表元素的特性配置

Python

## Slide 8：图表配置项

- 通过管理图表配置项，完善ECharts图表元素的特性配置
  - 配置项分为全局配置项和系列配置项两种，本节主要介绍全局配置项。
  - 全局配置项可通过pyecharts模块中的set_global_opts()函数进行设置。
  - 使用该函数设置全局配置项时，要先导入pyecharts模块的options子模块。
  - 全局配置项有很多内容，每个配置项对应options子模块中的一个函数。
  - 常见图表元素对应的配置项函数如下表所示。

Python

## Slide 9：图表配置项

通过管理图表配置项，完善ECharts图表元素的特性配置

Python

## Slide 10：图表配置项

每个配置项对应的函数有很多参数，下面以图例的配置项对应的LegendOpts()函数为例，简单介绍配置项函数的参数。

Python

## Slide 11：图表配置项

通过管理图表配置项，完善ECharts图表元素的特性配置

Python

## Slide 12：图表配置项

- 通过管理图表配置项，完善ECharts图表元素的特性配置
  - TitleOpts()函数为图表添加了图表标题，并设置位于左侧。
  - AxisOpts()函数为图表分别添加了y轴标题“销售业绩(元)”和x轴标题“产品”，并设置坐标轴标题位于轴的尾部。
  - TooltipOpts()函数设置将鼠标指针放在数据系列上时弹出的提示信息。
  - LegendOpts()函数设置了不显示图例。
  - ToolboxOpts()函数设置了工具箱以横向布局显示在图表中。
  - VisualMapOpts()函数设置了开启视觉映射的特性。
  - DataZoomOpts()函数设置了开启区域缩放功能，并设置其类型为滑块
  - pyecharts模块还内置了多种风格的图表主题，让用户可以更轻松地设置图表的外观。使用方法是，先导入pyecharts模块中的ThemeType对象，然后在图表的函数中使用InitOpts()函数设置初始化配置项。

Python

## Slide 13：Outline

- 关于pyecharts
- 图表配置项
- 漏斗图
- 涟漪特效散点图
- 水球图
- 仪表盘
- 词云图

Python

## Slide 14：漏斗图

- 用于呈现从上到下几个阶段的数据，各阶段数据逐渐变小；pyecharts模块Funnel()函数可以快速绘制漏斗图；
- 绘制一个漏斗图，展示电商网站上从浏览商品到完成交易各阶段人数的变化。

Python

## Slide 15：漏斗图

pyecharts模块Funnel()函数可以快速绘制漏斗图；

Python

## Slide 16：Outline

- 关于pyecharts
- 图表配置项
- 漏斗图
- 涟漪特效散点图
- 水球图
- 仪表盘
- 词云图

Python

## Slide 17：涟漪特效散点图

pyecharts模块中EffectScatter()函数能绘制带有涟漪特效的散点图。

Python

## Slide 18：涟漪特效散点图

pyecharts模块中EffectScatter()函数能绘制带有涟漪特效的散点图。

Python

## Slide 19：Outline

- 关于pyecharts
- 图表配置项
- 漏斗图
- 涟漪特效散点图
- 水球图
- 仪表盘
- 词云图

Python

## Slide 20：水球图

用于展示单个百分数。使用pyecharts模块中的Liquid()函数可以绘制水球图，获得酷炫的展示效果。

Python

## Slide 21：水球图

用于展示单个百分数。使用pyecharts模块中的Liquid()函数可以绘制水球图，获得酷炫的展示效果。

Python

## Slide 22：Outline

- 关于pyecharts
- 图表配置项
- 漏斗图
- 涟漪特效散点图
- 水球图
- 仪表盘
- 词云图

Python

## Slide 23：仪表盘

仪表盘同水球图一样，也适合用于展示单个百分数。使用pyecharts模块中的Gauge()函数可以绘制仪表盘。

Python

## Slide 24：仪表盘

仪表盘同水球图一样，也适合用于展示单个百分数。使用pyecharts模块中的Gauge()函数可以绘制仪表盘。

Python

## Slide 25：Outline

- 关于pyecharts
- 图表配置项
- 漏斗图
- 涟漪特效散点图
- 水球图
- 仪表盘
- 词云图

Python

## Slide 26：词云图

- 是一种用于展示高频关键词的图表，它通过文字、颜色、图形的搭配，产生极具冲击力的视觉效果。pyecharts模块中的WordCloud()函数可以绘制词云图。

Python

## Slide 27：词云图

pyecharts模块中的WordCloud()函数可以绘制词云图。

Python

## Slide 28：Matplotlib模块
		
		- - 课后练习

- 本节所有课堂示例代码，请同学们自行通过PyCharm或者Jupyter Notebook进行实际运行；
- 测试运行本节所有案例，会安排进行课堂汇报；
- 本节所安排的课后练习，不用提交正式作业。

Python

## Slide 29：THANKS

Python
