import pandas as pd
data = pd.read_excel('广告费与销量统计表.xlsx', index_col = '序号')
print(data.head())

X = data[['广告费（万元）']]
Y = data['销量（万盒）']

corr = data.corr()
print(corr)

import matplotlib.pyplot as plt
plt.rcParams['font.sans-serif'] = ['SimHei']
plt.rcParams['axes.unicode_minus'] = False
plt.scatter(X, Y)
plt.xlabel('广告费（万元）')
plt.ylabel('销量（万盒）')
plt.show()

from sklearn.linear_model import LinearRegression
Model = LinearRegression()
Model.fit(X, Y)

score = Model.score(X, Y)
print(score)

plt.scatter(X, Y)
plt.plot(X, Model.predict(X))
plt.xlabel('广告费（万元）')
plt.ylabel('销量（万盒）')
plt.show()

y = Model.predict([[80]])
print(y)

a = Model.coef_[0]
b = Model.intercept_
print(a)
print(b)
