import pandas as pd
data = pd.read_excel('样本数据.xlsx')
print(data.head())


x = data[data['品种'] == 'A']['产量']
y = data[data['品种'] == 'B']['产量']

from scipy.stats import ttest_ind
print(ttest_ind(x, y))
