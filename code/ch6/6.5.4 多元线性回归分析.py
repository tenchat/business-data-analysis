import pandas as pd
data = pd.read_excel('不同广告方式与销量统计表.xlsx', index_col = '序号')
print(data.head())

X = data[['电视广告费（万元）', '电梯广告费（万元）', '手机App广告费（万元）']]
Y = data['销量（万盒）']

corr = data.corr()
print(corr)

import seaborn as sns
import matplotlib.pyplot as plt
plt.rcParams['font.sans-serif'] = ['SimHei']
plt.rcParams['axes.unicode_minus'] = False
sns.pairplot(data, x_vars = ['电视广告费（万元）', '电梯广告费（万元）', '手机App广告费（万元）'], y_vars = '销量（万盒）')
plt.show()

from sklearn.linear_model import LinearRegression
Model = LinearRegression()
Model.fit(X, Y)

score = Model.score(X, Y)
print(score)

sns.pairplot(data, x_vars = ['电视广告费（万元）', '电梯广告费（万元）', '手机App广告费（万元）'], y_vars = '销量（万盒）', kind = 'reg')
plt.show()

y = Model.predict([[50, 20, 60]])
print(y)

a = Model.coef_
b = Model.intercept_
print(a)
print(b)

feature = ['电视广告费（万元）', '电梯广告费（万元）', '手机App广告费（万元）']
a = zip(feature, Model.coef_)
for i in a:
    print(i)


