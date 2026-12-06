import pandas as pd
from scipy.stats import pearsonr
data = pd.read_excel('合并股价数据.xlsx')
corr = pearsonr(data['price_农产品'], data['price_沪深300'])
print('相关系数r值为' + str(corr[0]) + '，显著性水平P值为' + str(corr[1]))

