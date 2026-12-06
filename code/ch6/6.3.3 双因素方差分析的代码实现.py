import pandas as pd 
data = pd.read_excel('销量统计.xlsx', index_col='月份')

#计算均值
col_mean = data.mean()
print('各城市的样本均值为')
for index, value in col_mean.items():
    print(index, str(value))
row_mean = data.T.mean()
print('各月份的样本均值为')
for index, value in row_mean.items():
    print(index, str(value))
data_mean = col_mean.mean()
print('所有样本的总均值为' + str(data_mean))

#计算样本数
n = data.shape[0]
m = data.shape[1] 

#计算误差平方和
SST = ((data - data_mean) ** 2).sum().sum()
SSR = ((row_mean - data_mean) ** 2 * m).sum()
SSC = ((col_mean - data_mean) ** 2 * n).sum()
SSE = SST - SSR - SSC
print('总误差平方和SST为' + str(SST))
print('行因素的误差平方和SSR为' + str(SSR))
print('列因素的误差平方和SSC为' + str(SSC))
print('随机误差平方和SSE为' + str(SSE))

#计算统计量
MSR = SSR / (n - 1)
MSC = SSC / (m - 1)
MSE = SSE / ((n - 1) * (m - 1))
FR = MSR / MSE
FC = MSC / MSE
print('行因素的均方MSR为' + str(MSR))
print('列因素的均方MSC为' + str(MSC))
print('随机误差项的均方MSE为' + str(MSE))
print('行因素的统计量FR值为' + str(FR))
print('列因素的统计量FC值为' + str(FC))
