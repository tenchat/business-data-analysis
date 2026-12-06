import tushare as ts

#data = ts.get_hist_data('000061', start = '2018-01-01', end = '2019-01-01')

#import pandas as pd
#pd.set_option('display.max_columns', None)

#data = ts.get_hist_data('000061', ktype = '5')

#data = ts.get_realtime_quotes('000061')
#data = ts.get_realtime_quotes(['000061', '000002', '000006'])
#data = data[['code', 'name', 'price', 'bid', 'ask', 'volume', 'amount', 'date', 'time']]

#data = ts.get_tick_data('000061', date = '2018-12-12', src = 'tt')

data = ts.get_index()
print(data.head(10))




