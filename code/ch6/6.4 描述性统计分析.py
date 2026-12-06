import pandas as pd
data = pd.read_excel('销售业绩统计.xlsx', index_col = '序号')
print(data.head())

#计算均值、中位数和众数
from numpy import mean, median
from scipy.stats import mode
mean = mean(data['销售业绩（万元）'])
median = median(data['销售业绩（万元）'])
mode = mode(data['销售业绩（万元）'])[0][0]
print('均值：' + str(mean))
print('中位数：' + str(median))
print('众数：' + str(mode))

#计算极差、方差和标准差
from numpy import ptp, var, std
ptp = ptp(data['销售业绩（万元）'])
var = var(data['销售业绩（万元）'])
std = std(data['销售业绩（万元）'])
print('极差：' + str(ptp))
print('方差：' + str(var))
print('标准差：' + str(std))

#计算标准正态分布的偏度和峰度
import numpy as np
standard_normal = pd.Series(np.random.normal(0, 1, size = 1000000))
normal_p = standard_normal.skew()
normal_f = standard_normal.kurt()
print('标准正态分布的偏度：' + str(normal_p))
print('标准正态分布的峰度：' + str(normal_f))

#计算销售业绩的偏度和峰度
p = data['销售业绩（万元）'].skew()
f = data['销售业绩（万元）'].kurt()
print('偏度：' + str(p))
print('峰度：' + str(f))

#绘制标准正态分布和销售业绩分布图
import seaborn as sns
import matplotlib.pyplot as plt
plt.rcParams['font.sans-serif'] = ['SimHei']
plt.rcParams['axes.unicode_minus'] = False
sns.kdeplot(standard_normal, shade = True, label = '标准正态分布')
sns.kdeplot(data['销售业绩（万元）'], shade = True, label = '销售业绩分布')
plt.show()

#计算销售业绩的频数和频率
frequency = data['销售业绩（万元）'].value_counts()
percentage = frequency / len(data['销售业绩（万元）'])
print(frequency.head())
print(percentage.head())

#绘制销售业绩的频数直方图
import matplotlib.pyplot as plt
plt.rcParams['font.sans-serif'] = ['SimHei']
plt.rcParams['axes.unicode_minus'] = False
plt.hist(data['销售业绩（万元）'], bins = 9, density = False, color = 'g', edgecolor = 'k', alpha = 0.75)
plt.xlabel('销售业绩')
plt.ylabel('频数')
plt.title('销售业绩频数分布直方图')
plt.show()

#绘制销售业绩的频率直方图
plt.hist(data['销售业绩（万元）'], bins = 9, density = True, color = 'g', edgecolor = 'k', alpha = 0.75)
plt.xlabel('销售业绩')
plt.ylabel('频率/组距')
plt.title('销售业绩频率分布直方图')
plt.show()

#绘制销售业绩的频率直方图
plt.hist(data['销售业绩（万元）'], bins = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55], density = True, color = 'g', edgecolor = 'k', alpha = 0.75)
plt.xlabel('销售业绩')
plt.ylabel('频率/组距')
plt.title('销售业绩频率分布直方图')
plt.show()
