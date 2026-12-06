import tushare as ts
data = ts.get_hist_data('000061', start = '2018-01-01', end = '2019-01-01')
data.to_excel('农产品.xlsx')
data1 = ts.get_hist_data('399300', start = '2018-01-01', end = '2019-01-01')
data1.to_excel('沪深300.xlsx')

import pandas as pd
stock = pd.read_excel('农产品.xlsx')
stock = stock[['date', 'close']]
stock = stock.rename(columns = {'close':'price_农产品'})
stock1 = pd.read_excel('沪深300.xlsx')
stock1 = stock1[['date', 'close']]
stock1 = stock1.rename(columns = {'close':'price_沪深300'})
data_merge = pd.merge(stock, stock1, on = 'date', how = 'inner')
data_merge.to_excel('合并股价数据.xlsx', index = False)
