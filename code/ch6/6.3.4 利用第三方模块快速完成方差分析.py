import pandas as pd
from statsmodels.formula.api import ols
from statsmodels.stats.anova import anova_lm

#读取数据
data = pd.read_excel('销量统计.xlsx', index_col='月份')

#城市因素的单因素方差分析
df_city = data.melt(var_name='城市', value_name='销量')
model_city = ols('销量~C(城市)', df_city).fit()
anova_table = anova_lm(model_city)
print(anova_table)

#月份因素的单因素方差分析
df_month = data.T.melt(var_name='月份', value_name='销量')
model_month = ols('销量~C(月份)', df_month).fit()
anova_table = anova_lm(model_month)
print(anova_table)

#城市和月份因素的双因素方差分析
df_twoway = data.stack().reset_index()
df_twoway.columns = ['月份', '城市', '销量']
model_twoway = ols('销量~C(月份) + C(城市)', df_twoway).fit()
anova_table = anova_lm(model_twoway)
print(anova_table)