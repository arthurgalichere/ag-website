# Data dictionary: labour-market.json

File: https://arthurgalichere.com/assets/data/economics/us/labour-market.json (generated 2026-12-10T22:38:43+00:00 UTC). Missing values are JSON null. Dates are the first day of the period (quarter, month or year). When a series exists in several versions, one row covers them, with a placeholder in the path: . First and last dates marked (varies) differ across those versions.

## Series

| path | meaning | units | transformation | first | last | n |
|---|---|---|---|---|---|---|
| quarterly.values.unrate | Unemployment rate | Percent | level as published | 1948-01-01 | 2026-10-01 | 316 |
| quarterly.values.U_dec | Unemployment rate | Share | level as published | 1948-01-01 | 2026-10-01 | 316 |
| quarterly.values.nrou | Noncyclical rate of unemployment (CBO) | Percent | level as published | 1949-01-01 | 2026-10-01 | 312 |
| quarterly.values.u_gap | Unemployment gap (unemployment rate minus CBO noncyclical rate) | Percentage points | level as published | 1949-01-01 | 2026-10-01 | 312 |
| quarterly.values.lfpr | Labour force participation rate | Percent | level as published | 1948-01-01 | 2026-10-01 | 316 |
| quarterly.values.lfpr_men | Participation rate, men | Percent | level as published | 1948-01-01 | 2026-10-01 | 316 |
| quarterly.values.lfpr_women | Participation rate, women | Percent | level as published | 1948-01-01 | 2026-10-01 | 316 |
| quarterly.values.emratio | Employment–population ratio | Percent | level as published | 1948-01-01 | 2026-10-01 | 316 |
| quarterly.values.un_us | United States | Percent | level as published | 1955-01-01 | 2025-07-01 | 283 |
| quarterly.values.un_gb | United Kingdom | Percent | level as published | 1983-01-01 | 2026-04-01 | 174 |
| quarterly.values.un_jp | Japan | Percent | level as published | 1955-01-01 | 2026-07-01 | 287 |
| quarterly.values.un_fr | France | Percent | level as published | 1983-01-01 | 2026-07-01 | 175 |
| quarterly.values.f_month | Job-finding hazard (Shimer 2012) | Per month | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.x_month | Separation hazard (Shimer 2012) | Per month | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.F_month | Job-finding probability (Shimer method) | Percent a month | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.X_month | Separation probability (Shimer method) | Percent a month | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.pH_q | Job-finding probability, model quarter p^H | Probability | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.s_q | Separation probability, model concept s | Probability | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.U_star | Flow steady-state unemployment | Share | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.u_search | Searchers at the start of the quarter, U + s(1 − U) | Share | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.flow_ue | Unemployed to employed (BLS flows) | Percent a month | level as published | 1990-01-01 | 2026-10-01 | 147 |
| quarterly.values.flow_un | Unemployed to out of the labour force | Percent a month | level as published | 1990-01-01 | 2026-10-01 | 147 |
| quarterly.values.flow_eu | Employed to unemployed (BLS flows) | Percent a month | level as published | 1990-01-01 | 2026-10-01 | 147 |
| quarterly.values.flow_en | Employed to out of the labour force | Percent a month | level as published | 1990-01-01 | 2026-10-01 | 147 |
| quarterly.values.flow_ne | Out of the labour force to employed | Percent a month | level as published | 1990-01-01 | 2026-10-01 | 147 |
| quarterly.values.flow_nu | Out of the labour force to unemployed | Percent a month | level as published | 1990-01-01 | 2026-10-01 | 147 |
| quarterly.values.v_rate | Vacancy rate (Barnichon to 2000, JOLTS from 2001) | Percent of the labour force | level as published | 1951-01-01 | 2026-07-01 | 303 |
| quarterly.values.v_rate_jolts | Job openings per member of the labour force (JOLTS) | Percent of the labour force | level as published | 2001-01-01 | 2026-07-01 | 103 |
| quarterly.values.v_rate_hwi | Composite help-wanted index, scaled to JOLTS | Percent of the labour force | level as published | 1951-01-01 | 2014-10-01 | 256 |
| quarterly.values.tight_vU | Tightness v/U | Ratio | level as published | 1951-01-01 | 2026-07-01 | 303 |
| quarterly.values.tight_model | Tightness v/u, model searchers | Ratio | level as published | 1951-01-01 | 2026-07-01 | 303 |
| quarterly.values.jolts_openings_rate | Job openings rate | Percent | level as published | 2001-01-01 | 2026-07-01 | 103 |
| quarterly.values.jolts_hires_q | Hires | Percent of employment a quarter | level as published | 2001-01-01 | 2026-07-01 | 103 |
| quarterly.values.jolts_seps_q | Total separations | Percent of employment a quarter | level as published | 2001-01-01 | 2026-07-01 | 103 |
| quarterly.values.jolts_quits_q | Quits | Percent of employment a quarter | level as published | 2001-01-01 | 2026-07-01 | 103 |
| quarterly.values.jolts_layoffs_q | Layoffs and discharges | Percent of employment a quarter | level as published | 2001-01-01 | 2026-07-01 | 103 |
| quarterly.values.vac_yield | Vacancy yield (hires per opening of the previous month) | Ratio, monthly | level as published | 2001-01-01 | 2026-07-01 | 103 |
| quarterly.values.f_daily_dfh | Daily job-filling rate (Davis, Faberman and Haltiwanger method) | Per working day | level as published | 2001-01-01 | 2026-07-01 | 103 |
| quarterly.values.pJ_dfh | Vacancy-filling probability over a quarter, DFH method | Probability | level as published | 2001-01-01 | 2026-07-01 | 103 |
| quarterly.values.dhi_duration | DHI-DFH mean vacancy duration | Working days | level as published | 2001-01-01 | 2018-01-01 | 69 |
| quarterly.values.pJ_dhi_78 | Vacancy-filling probability, DHI-DFH duration, 78 working days | Probability | level as published | 2001-01-01 | 2018-01-01 | 69 |
| quarterly.values.pJ_dhi_65 | Vacancy-filling probability, DHI-DFH duration, 65 working days | Probability | level as published | 2001-01-01 | 2018-01-01 | 69 |
| quarterly.values.awh_prod | Average weekly hours, production and nonsupervisory employees, private | Hours | level as published | 1964-01-01 | 2026-07-01 | 251 |
| quarterly.values.awh_all | Average weekly hours, all employees, private | Hours | level as published | 2006-04-01 | 2026-07-01 | 82 |
| quarterly.values.h_share_112 | Hours per worker / 112 hours a week | Share | level as published | 1964-01-01 | 2026-07-01 | 251 |
| quarterly.values.h_share_96 | Hours per worker / 96 hours a week | Share | level as published | 1964-01-01 | 2026-07-01 | 251 |
| quarterly.values.h_share_all_112 | Hours per worker (all employees) / 112 hours a week | Share | level as published | 2006-04-01 | 2026-07-01 | 82 |
| quarterly.values.nh_112 | Total hours n·h | Share | level as published | 1964-01-01 | 2026-07-01 | 251 |
| quarterly.values.comp_per_employee | Compensation per employee | Dollars a year | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.ui_per_unemployed | UI benefits per unemployed person | Dollars a year | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.repl_ratio_eff | Effective UI replacement ratio | Ratio | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.labour_share_nfc | Labour share, nonfinancial corporations | Share of gross value added | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.labshare_index | Labour share, nonfarm business (BLS index) | Index 2017=100 | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.prod_hour | Output per hour | Index 2017=100 | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.prod_worker | Output per worker | Index 2017=100 | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.real_comp_hour | Real hourly compensation, all workers | Index 2017=100 | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.hpw_index | Average weekly hours per worker, nonfarm business (index) | Index 2017=100 | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.hours_index | Hours worked, nonfarm business (index) | Index 2017=100 | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.earn_all | All full-time wage and salary workers | 1982–84 dollars a week | level as published | 1979-01-01 | 2026-07-01 | 190 |
| quarterly.values.earn_women | Women | 1982–84 dollars a week | level as published | 1979-01-01 | 2026-07-01 | 190 |
| quarterly.values.earn_men | Men | 1982–84 dollars a week | level as published | 1979-01-01 | 2026-07-01 | 190 |
| quarterly.values.earn_ratio | Women's median weekly earnings relative to men's | Percent | level as published | 1979-01-01 | 2026-07-01 | 190 |
| quarterly.values.gdp | Real GDP | Billions of chained 2017 dollars | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.unemp | Unemployed persons | Thousands | level as published | 1948-01-01 | 2026-10-01 | 316 |
| quarterly.values.clf | Civilian labour force | Thousands | level as published | 1948-01-01 | 2026-10-01 | 316 |
| quarterly.values.emp_cps | Employed persons (household survey) | Thousands | level as published | 1948-01-01 | 2026-10-01 | 316 |
| quarterly.values.payems | Payroll employment, total nonfarm | Thousands | level as published | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.values.z_m | Matching efficiency (residual of the matching-function regression) | Log points | level as published | 1951-01-01 | 2026-07-01 | 303 |
| quarterly.values.u_mean_full | Mean since 1951 | Percent | mean of the quarterly unemployment rate since 1951 Q1 | 1951-01-01 | 2026-10-01 | 304 |
| quarterly.cycles.unrate | Unemployment rate | Percent | cycle of the level (deviation from trend, in the units shown); HP filter, λ 1600 | 1948-01-01 | 2026-10-01 | 316 |
| quarterly.cycles.lfpr | Labour force participation rate | Percent | cycle of the level (deviation from trend, in the units shown); HP filter, λ 1600 | 1948-01-01 | 2026-10-01 | 316 |
| quarterly.cycles.real_comp_hour | Real hourly compensation, all workers | Index 2017=100 | cycle of the level (deviation from trend, in the units shown); HP filter, λ 1600 | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.cycles.v_rate | Vacancy rate (Barnichon to 2000, JOLTS from 2001) | Percent of the labour force | cycle of the level (deviation from trend, in the units shown); HP filter, λ 1600 | 1951-01-01 | 2026-07-01 | 303 |
| quarterly.cycles.tight_vU | Tightness v/U | Ratio | cycle of the level (deviation from trend, in the units shown); HP filter, λ 1600 | 1951-01-01 | 2026-07-01 | 303 |
| quarterly.cycles.pH_q | Job-finding probability, model quarter p^H | Probability | cycle of the level (deviation from trend, in the units shown); HP filter, λ 1600 | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.cycles.s_q | Separation probability, model concept s | Probability | cycle of the level (deviation from trend, in the units shown); HP filter, λ 1600 | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.cycles.hpw_index | Average weekly hours per worker, nonfarm business (index) | Index 2017=100 | cycle of the level (deviation from trend, in the units shown); HP filter, λ 1600 | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.cycles.prod_worker | Output per worker | Index 2017=100 | cycle of the level (deviation from trend, in the units shown); HP filter, λ 1600 | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.cycles.prod_hour | Output per hour | Index 2017=100 | cycle of the level (deviation from trend, in the units shown); HP filter, λ 1600 | 1948-01-01 | 2026-07-01 | 315 |
| quarterly.cycles.gdp_q |  |  | cycle of the level (deviation from trend, in the units shown); HP filter, λ 1600 | 1948-01-01 | 2026-07-01 | 315 |
| beveridge.u |  |  |  | 1951-01-01 | 2026-07-01 | 303 |
| beveridge.v |  |  |  | 1951-01-01 | 2026-07-01 | 303 |

## Other blocks (statistics, tables, settings)

Values shown for the first version when a block repeats (placeholders as above).

| path | content |
|---|---|
| dashboard | str: labour-market |
| generated_at_utc | str: 2026-12-10T22:38:43+00:00 |
| country | values: code = US, name = United States |
| recessions | recession dates (peak, trough) used to shade the charts |
| variables.unrate | values: label = Unemployment rate, units = Percent, digits = 2, source = U.S. Bureau of Labor Statistics, Current Population Survey (UNRATE) via FRED (Federal Reserve Bank of St. Louis), fred_id = UNRATE |
| variables.unemp | values: label = Unemployed persons, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey (UNEMPLOY) via FRED (Federal Reserve Bank of St. Louis), fred_id = UNEMPLOY |
| variables.unemp_lt5 | values: label = Unemployed for less than 5 weeks, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey (UEMPLT5) via FRED (Federal Reserve Bank of St. Louis), fred_id = UEMPLT5 |
| variables.clf | values: label = Civilian labour force, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey (CLF16OV) via FRED (Federal Reserve Bank of St. Louis), fred_id = CLF16OV |
| variables.emp_cps | values: label = Employed persons (household survey), units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey (CE16OV) via FRED (Federal Reserve Bank of St. Louis), fred_id = CE16OV |
| variables.nilf | values: label = Not in the labour force, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey (LNS15000000) via FRED (Federal Reserve Bank of St. Louis), fred_id = LNS15000000 |
| variables.emratio | values: label = Employment–population ratio, units = Percent, digits = 2, source = U.S. Bureau of Labor Statistics, Current Population Survey (EMRATIO) via FRED (Federal Reserve Bank of St. Louis), fred_id = EMRATIO |
| variables.lfpr | values: label = Labour force participation rate, units = Percent, digits = 2, source = U.S. Bureau of Labor Statistics, Current Population Survey (CIVPART) via FRED (Federal Reserve Bank of St. Louis), fred_id = CIVPART |
| variables.lfpr_men | values: label = Participation rate, men, units = Percent, digits = 2, source = U.S. Bureau of Labor Statistics, Current Population Survey (LNS11300001) via FRED (Federal Reserve Bank of St. Louis), fred_id = LNS11300001 |
| variables.lfpr_women | values: label = Participation rate, women, units = Percent, digits = 2, source = U.S. Bureau of Labor Statistics, Current Population Survey (LNS11300002) via FRED (Federal Reserve Bank of St. Louis), fred_id = LNS11300002 |
| variables.fl_ue | values: label = Flows from unemployment to employment, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey, labour force status flows (LNS17100000) via FRED (Federal Reserve Bank of St. Louis), fred_id = LNS17100000 |
| variables.fl_ne | values: label = Flows from outside the labour force to employment, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey, labour force status flows (LNS17200000) via FRED (Federal Reserve Bank of St. Louis), fred_id = LNS17200000 |
| variables.fl_eu | values: label = Flows from employment to unemployment, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey, labour force status flows (LNS17400000) via FRED (Federal Reserve Bank of St. Louis), fred_id = LNS17400000 |
| variables.fl_nu | values: label = Flows from outside the labour force to unemployment, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey, labour force status flows (LNS17600000) via FRED (Federal Reserve Bank of St. Louis), fred_id = LNS17600000 |
| variables.fl_en | values: label = Flows from employment to outside the labour force, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey, labour force status flows (LNS17800000) via FRED (Federal Reserve Bank of St. Louis), fred_id = LNS17800000 |
| variables.fl_un | values: label = Flows from unemployment to outside the labour force, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey, labour force status flows (LNS17900000) via FRED (Federal Reserve Bank of St. Louis), fred_id = LNS17900000 |
| variables.payems | values: label = Payroll employment, total nonfarm, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Current Employment Statistics (PAYEMS) via FRED (Federal Reserve Bank of St. Louis) |
| variables.jolts_openings | values: label = Job openings, total nonfarm, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSJOL) via FRED (Federal Reserve Bank of St. Louis), fred_id = JTSJOL |
| variables.jolts_hires | values: label = Hires, total nonfarm, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSHIL) via FRED (Federal Reserve Bank of St. Louis), fred_id = JTSHIL |
| variables.jolts_seps | values: label = Total separations, total nonfarm, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSTSL) via FRED (Federal Reserve Bank of St. Louis), fred_id = JTSTSL |
| variables.jolts_quits | values: label = Quits, total nonfarm, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSQUL) via FRED (Federal Reserve Bank of St. Louis), fred_id = JTSQUL |
| variables.jolts_layoffs | values: label = Layoffs and discharges, total nonfarm, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSLDL) via FRED (Federal Reserve Bank of St. Louis), fred_id = JTSLDL |
| variables.jolts_openings_rate | values: label = Job openings rate, units = Percent, digits = 2, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSJOR) via FRED (Federal Reserve Bank of St. Louis), fred_id = JTSJOR |
| variables.jolts_hires_rate | values: label = Hires rate (monthly), units = Percent of employment, digits = 2, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSHIR) via FRED (Federal Reserve Bank of St. Louis), fred_id = JTSHIR |
| variables.jolts_seps_rate | values: label = Total separations rate (monthly), units = Percent of employment, digits = 2, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSTSR) via FRED (Federal Reserve Bank of St. Louis), fred_id = JTSTSR |
| variables.jolts_quits_rate | values: label = Quits rate (monthly), units = Percent of employment, digits = 2, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSQUR) via FRED (Federal Reserve Bank of St. Louis), fred_id = JTSQUR |
| variables.jolts_layoffs_rate | values: label = Layoffs and discharges rate (monthly), units = Percent of employment, digits = 2, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSLDR) via FRED (Federal Reserve Bank of St. Louis), fred_id = JTSLDR |
| variables.awh_prod | values: label = Average weekly hours, production and nonsupervisory employees, private, units = Hours, digits = 2, source = U.S. Bureau of Labor Statistics, Current Employment Statistics (AWHNONAG) via FRED (Federal Reserve Bank of St. Louis), fred_id = AWHNONAG |
| variables.awh_all | values: label = Average weekly hours, all employees, private, units = Hours, digits = 2, source = U.S. Bureau of Labor Statistics, Current Employment Statistics (AWHAETP) via FRED (Federal Reserve Bank of St. Louis), fred_id = AWHAETP |
| variables.dhi_duration | values: label = DHI-DFH mean vacancy duration, units = Working days, digits = 2, source = DHI Hiring Indicators, DHI-DFH Mean Vacancy Duration Measure (discontinued April 2018) (DHIDFHMVDM) via FRED (Federal Reserve Bank of St. Louis), fred_id = DHIDFHMVDM |
| variables.un_us | values: label = United States, units = Percent, digits = 2, source = OECD, Infra-annual labour statistics (harmonised unemployment rates) (LRHUTTTTUSM156S) via FRED (Federal Reserve Bank of St. Louis), fred_id = LRHUTTTTUSM156S |
| variables.un_gb | values: label = United Kingdom, units = Percent, digits = 2, source = OECD, Infra-annual labour statistics (harmonised unemployment rates) (LRHUTTTTGBM156S) via FRED (Federal Reserve Bank of St. Louis), fred_id = LRHUTTTTGBM156S |
| variables.un_jp | values: label = Japan, units = Percent, digits = 2, source = OECD, Infra-annual labour statistics (harmonised unemployment rates) (LRHUTTTTJPM156S) via FRED (Federal Reserve Bank of St. Louis), fred_id = LRHUTTTTJPM156S |
| variables.un_fr | values: label = France, units = Percent, digits = 2, source = OECD, Infra-annual labour statistics (harmonised unemployment rates) (LRHUTTTTFRM156S) via FRED (Federal Reserve Bank of St. Louis), fred_id = LRHUTTTTFRM156S |
| variables.nrou | values: label = Noncyclical rate of unemployment (CBO), units = Percent, digits = 2, source = U.S. Congressional Budget Office (NROU) via FRED (Federal Reserve Bank of St. Louis), fred_id = NROU |
| variables.gdp | values: label = Real GDP, units = Billions of chained 2017 dollars, digits = 1, source = U.S. Bureau of Economic Analysis, National Income and Product Accounts (GDPC1) via FRED (Federal Reserve Bank of St. Louis), fred_id = GDPC1 |
| variables.coe | values: label = Compensation of employees, units = Billions of dollars, SAAR, digits = 1, source = U.S. Bureau of Economic Analysis, National Income and Product Accounts (COE) via FRED (Federal Reserve Bank of St. Louis), fred_id = COE |
| variables.ui | values: label = Unemployment insurance benefits, units = Billions of dollars, SAAR, digits = 2, source = U.S. Bureau of Economic Analysis, National Income and Product Accounts, Table 2.1 (W825RC1Q027SBEA) via FRED (Federal Reserve Bank of St. Louis), fred_id = W825RC1Q027SBEA |
| variables.hpw_index | values: label = Average weekly hours per worker, nonfarm business (index), units = Index 2017=100, digits = 2, source = U.S. Bureau of Labor Statistics, Productivity and Costs (nonfarm business sector) (PRS85006023) via FRED (Federal Reserve Bank of St. Louis), fred_id = PRS85006023 |
| variables.hours_index | values: label = Hours worked, nonfarm business (index), units = Index 2017=100, digits = 2, source = U.S. Bureau of Labor Statistics, Productivity and Costs (nonfarm business sector) (HOANBS) via FRED (Federal Reserve Bank of St. Louis), fred_id = HOANBS |
| variables.prod_hour | values: label = Output per hour, units = Index 2017=100, digits = 2, source = U.S. Bureau of Labor Statistics, Productivity and Costs (nonfarm business sector) (OPHNFB) via FRED (Federal Reserve Bank of St. Louis), fred_id = OPHNFB |
| variables.prod_worker | values: label = Output per worker, units = Index 2017=100, digits = 2, source = U.S. Bureau of Labor Statistics, Productivity and Costs (nonfarm business sector) (PRS85006163) via FRED (Federal Reserve Bank of St. Louis), fred_id = PRS85006163 |
| variables.labshare_index | values: label = Labour share, nonfarm business (BLS index), units = Index 2017=100, digits = 2, source = U.S. Bureau of Labor Statistics, Productivity and Costs (nonfarm business sector) (PRS85006173) via FRED (Federal Reserve Bank of St. Louis), fred_id = PRS85006173 |
| variables.real_comp_hour | values: label = Real hourly compensation, all workers, units = Index 2017=100, digits = 2, source = U.S. Bureau of Labor Statistics, Productivity and Costs (nonfarm business sector) (COMPRNFB) via FRED (Federal Reserve Bank of St. Louis), fred_id = COMPRNFB |
| variables.comp_nfc | values: label = Compensation of employees, nonfinancial corporate business, units = Billions of dollars, SAAR, digits = 1, source = U.S. Bureau of Economic Analysis, National Income and Product Accounts, Table 1.14 (A460RC1Q027SBEA) via FRED (Federal Reserve Bank of St. Louis), fred_id = A460RC1Q027 … |
| variables.gva_nfc | values: label = Gross value added, nonfinancial corporate business, units = Billions of dollars, SAAR, digits = 1, source = U.S. Bureau of Economic Analysis, National Income and Product Accounts, Table 1.14 (A455RC1Q027SBEA) via FRED (Federal Reserve Bank of St. Louis), fred_id = A455RC1Q027SBEA |
| variables.earn_all | values: label = All full-time wage and salary workers, units = 1982–84 dollars a week, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey, median usual weekly real earnings (LES1252881600Q) via FRED (Federal Reserve Bank of St. Louis), fred_id = LES1252881600Q |
| variables.earn_women | values: label = Women, units = 1982–84 dollars a week, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey, median usual weekly real earnings (LES1252882800Q) via FRED (Federal Reserve Bank of St. Louis), fred_id = LES1252882800Q |
| variables.earn_men | values: label = Men, units = 1982–84 dollars a week, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey, median usual weekly real earnings (LES1252881900Q) via FRED (Federal Reserve Bank of St. Louis), fred_id = LES1252881900Q |
| variables.f_month | values: label = Job-finding hazard (Shimer 2012), units = Per month, digits = 3, source = U.S. Bureau of Labor Statistics, Current Population Survey (UNEMPLOY, UEMPLT5, CLF16OV) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.x_month | values: label = Separation hazard (Shimer 2012), units = Per month, digits = 4, source = U.S. Bureau of Labor Statistics, Current Population Survey (UNEMPLOY, UEMPLT5, CLF16OV) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.F_month | values: label = Job-finding probability (Shimer method), units = Percent a month, digits = 1, source = U.S. Bureau of Labor Statistics, Current Population Survey via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.X_month | values: label = Separation probability (Shimer method), units = Percent a month, digits = 2, source = U.S. Bureau of Labor Statistics, Current Population Survey via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.pH_q | values: label = Job-finding probability, model quarter p^H, units = Probability, digits = 3, source = U.S. Bureau of Labor Statistics, Current Population Survey via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.s_q | values: label = Separation probability, model concept s, units = Probability, digits = 4, source = U.S. Bureau of Labor Statistics, Current Population Survey via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.U_star | values: label = Flow steady-state unemployment, units = Share, digits = 4, source = U.S. Bureau of Labor Statistics, Current Population Survey via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.U_dec | values: label = Unemployment rate, units = Share, digits = 4, source = U.S. Bureau of Labor Statistics, Current Population Survey (UNRATE) via FRED (Federal Reserve Bank of St. Louis) |
| variables.u_search | values: label = Searchers at the start of the quarter, U + s(1 − U), units = Share, digits = 4, source = U.S. Bureau of Labor Statistics, Current Population Survey via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.flow_ue | values: label = Unemployed to employed (BLS flows), units = Percent a month, digits = 1, source = U.S. Bureau of Labor Statistics, Current Population Survey, labour force status flows via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.flow_un | values: label = Unemployed to out of the labour force, units = Percent a month, digits = 1, source = U.S. Bureau of Labor Statistics, Current Population Survey, labour force status flows via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.flow_eu | values: label = Employed to unemployed (BLS flows), units = Percent a month, digits = 2, source = U.S. Bureau of Labor Statistics, Current Population Survey, labour force status flows via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.flow_en | values: label = Employed to out of the labour force, units = Percent a month, digits = 2, source = U.S. Bureau of Labor Statistics, Current Population Survey, labour force status flows via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.flow_ne | values: label = Out of the labour force to employed, units = Percent a month, digits = 2, source = U.S. Bureau of Labor Statistics, Current Population Survey, labour force status flows via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.flow_nu | values: label = Out of the labour force to unemployed, units = Percent a month, digits = 2, source = U.S. Bureau of Labor Statistics, Current Population Survey, labour force status flows via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.u_gap | values: label = Unemployment gap (unemployment rate minus CBO noncyclical rate), units = Percentage points, digits = 2, source = U.S. Bureau of Labor Statistics, Current Population Survey (UNRATE); U.S. Congressional Budget Office (NROU) via FRED (Federal Reserve Bank of St. Louis); author's calcula … |
| variables.v_rate | values: label = Vacancy rate (Barnichon to 2000, JOLTS from 2001), units = Percent of the labour force, digits = 2, source = Barnichon, R. (2010), Building a composite Help-Wanted Index, Economics Letters 109(3), 175-178; data: Federal Reserve Bank of San Francisco; U.S. Bureau of Labor Statistics,  … |
| variables.v_rate_jolts | values: label = Job openings per member of the labour force (JOLTS), units = Percent of the labour force, digits = 2, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSJOL); U.S. Bureau of Labor Statistics, Current Population Survey (CLF16OV) via FRED (Federal Rese … |
| variables.v_rate_hwi | values: label = Composite help-wanted index, scaled to JOLTS, units = Percent of the labour force, digits = 2, source = Barnichon, R. (2010), Building a composite Help-Wanted Index, Economics Letters 109(3), 175-178; data: Federal Reserve Bank of San Francisco; author's calculation |
| variables.tight_vU | values: label = Tightness v/U, units = Ratio, digits = 3, source = Barnichon, R. (2010), Building a composite Help-Wanted Index, Economics Letters 109(3), 175-178; data: Federal Reserve Bank of San Francisco; U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey; U.S. Bureau of Lab … |
| variables.tight_model | values: label = Tightness v/u, model searchers, units = Ratio, digits = 3, source = Barnichon, R. (2010), Building a composite Help-Wanted Index, Economics Letters 109(3), 175-178; data: Federal Reserve Bank of San Francisco; U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey; U … |
| variables.jolts_hires_q | values: label = Hires, units = Percent of employment a quarter, digits = 2, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSHIR) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.jolts_seps_q | values: label = Total separations, units = Percent of employment a quarter, digits = 2, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSTSR) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.jolts_quits_q | values: label = Quits, units = Percent of employment a quarter, digits = 2, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSQUR) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.jolts_layoffs_q | values: label = Layoffs and discharges, units = Percent of employment a quarter, digits = 2, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSLDR) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.vac_yield | values: label = Vacancy yield (hires per opening of the previous month), units = Ratio, monthly, digits = 3, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSHIL, JTSJOL) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.f_daily_dfh | values: label = Daily job-filling rate (Davis, Faberman and Haltiwanger method), units = Per working day, digits = 4, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey (JTSJOL, JTSHIL, JTSLDR) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.pJ_dfh | values: label = Vacancy-filling probability over a quarter, DFH method, units = Probability, digits = 3, source = U.S. Bureau of Labor Statistics, Job Openings and Labor Turnover Survey via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.pJ_dhi_78 | values: label = Vacancy-filling probability, DHI-DFH duration, 78 working days, units = Probability, digits = 3, source = DHI-DFH Mean Vacancy Duration Measure (DHIDFHMVDM) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.pJ_dhi_65 | values: label = Vacancy-filling probability, DHI-DFH duration, 65 working days, units = Probability, digits = 3, source = DHI-DFH Mean Vacancy Duration Measure (DHIDFHMVDM) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.h_share_112 | values: label = Hours per worker / 112 hours a week, units = Share, digits = 3, source = U.S. Bureau of Labor Statistics, Current Employment Statistics (AWHNONAG) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.h_share_96 | values: label = Hours per worker / 96 hours a week, units = Share, digits = 3, source = U.S. Bureau of Labor Statistics, Current Employment Statistics (AWHNONAG) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.h_share_all_112 | values: label = Hours per worker (all employees) / 112 hours a week, units = Share, digits = 3, source = U.S. Bureau of Labor Statistics, Current Employment Statistics (AWHAETP) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.nh_112 | values: label = Total hours n·h, units = Share, digits = 3, source = U.S. Bureau of Labor Statistics, Current Employment Statistics (AWHNONAG); U.S. Bureau of Labor Statistics, Current Population Survey (UNRATE) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.comp_per_employee | values: label = Compensation per employee, units = Dollars a year, digits = 0, source = U.S. Bureau of Economic Analysis, National Income and Product Accounts (COE); U.S. Bureau of Labor Statistics, Current Employment Statistics (PAYEMS) via FRED (Federal Reserve Bank of St. Louis); author's calcula … |
| variables.ui_per_unemployed | values: label = UI benefits per unemployed person, units = Dollars a year, digits = 0, source = U.S. Bureau of Economic Analysis, National Income and Product Accounts (W825RC1Q027SBEA); U.S. Bureau of Labor Statistics, Current Population Survey (UNEMPLOY) via FRED (Federal Reserve Bank of St. Louis) … |
| variables.repl_ratio_eff | values: label = Effective UI replacement ratio, units = Ratio, digits = 3, source = U.S. Bureau of Economic Analysis, National Income and Product Accounts (W825RC1Q027SBEA, COE); U.S. Bureau of Labor Statistics, Current Population Survey (UNEMPLOY); U.S. Bureau of Labor Statistics, Current Employmen … |
| variables.labour_share_nfc | values: label = Labour share, nonfinancial corporations, units = Share of gross value added, digits = 3, source = U.S. Bureau of Economic Analysis, National Income and Product Accounts, Table 1.14 (A460RC1Q027SBEA, A455RC1Q027SBEA) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.earn_ratio | values: label = Women's median weekly earnings relative to men's, units = Percent, digits = 1, source = U.S. Bureau of Labor Statistics, Current Population Survey (LES1252882800Q, LES1252881900Q) via FRED (Federal Reserve Bank of St. Louis); author's calculation |
| variables.z_m | values: label = Matching efficiency (residual of the matching-function regression), units = Log points, digits = 3, source = author's calculation |
| variables.u_mean_full | values: label = Mean since 1951, units = Percent, digits = 2, source = U.S. Bureau of Labor Statistics, Current Population Survey (UNRATE) via FRED (Federal Reserve Bank of St. Louis); author's calculation, reference = True, ref_of = unrate, method = mean of the quarterly unemployment rate since 195 … |
| variables.unemp_q | values: label = Unemployed persons, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey (UNEMPLOY) via FRED (Federal Reserve Bank of St. Louis), fred_id = UNEMPLOY |
| variables.clf_q | values: label = Civilian labour force, units = Thousands, digits = 0, source = U.S. Bureau of Labor Statistics, Current Population Survey (CLF16OV) via FRED (Federal Reserve Bank of St. Louis), fred_id = CLF16OV |
| quarterly.lambda | float: 1600.0 |
| quarterly.cycle_units | str: Cycles: percent deviations from trend (100 × log), HP λ = 1600 |
| beveridge.jolts_from | str: 2001 Q1 |
| lecture_facts | table of 14 rows; fields: id, fact, value, unit, lecture, sample |
| lsm_targets.samples | table of 4 rows; fields: id, from, to |
| lsm_targets.rows | table of 22 rows; fields: id, series, name, unit, role, model, lit, samples |
| matching_function | table of 5 rows; fields: id, estimator, x, note, sample, n, slope, slope_se, omega, omega_se, mu, mu_se |
| shock_processes.s | values: label = Separation probability s, transform = 100 × ln, linear trend, rho = 0.9025160734, rho_se = 0.02510523223, rho_low = 0.8533098182, rho_high = 0.9517223286, rho_kendall = 0.9147522061, sigma = 9.011223292, n = 303, sample = 1951 Q1–2026 Q3 |
| shock_processes.z_m | values: label = Matching efficiency z^m (regression residual), transform = linear trend, rho = 0.7963064291, rho_se = 0.03456262812, rho_low = 0.728563678, rho_high = 0.8640491802, rho_kendall = 0.8074909812, sigma = 0.04037010147, n = 303, sample = 1951 Q1–2026 Q3 |
| shock_processes.b | values: label = Effective replacement ratio b/(wh), transform = 100 × ln, linear trend, rho = 0.8754892114, rho_se = 0.02803333312, rho_low = 0.8205438785, rho_high = 0.9304345443, rho_kendall = 0.8874577514, sigma = 17.58246385, n = 303, sample = 1951 Q1–2026 Q3 |
| shock_processes.b_pre2020 | values: label = Effective replacement ratio, 1951–2019, transform = 100 × ln, linear trend, rho = 0.9433125029, rho_se = 0.01964409005, rho_low = 0.9048100864, rho_high = 0.9818149194, rho_kendall = 0.9571890881, sigma = 7.605762783, n = 276, sample = 1951 Q1–2019 Q4 |
| moments.lambdas | values: hp1600 = 1600.0, hp1e5 = 100000.0 |
| moments.samples | table of 3 rows; fields: id, from, to |
| moments.variables | table of 13 rows; fields: key, label |
| moments.tables.hp1600|full | table of 13 rows; fields: key, sd, ar1, corr_gdp, corr_prod_worker, corr_prod_hour, rel_sd_gdp, sample, n |
| moments.tables.hp1600|1951–2019 | table of 13 rows; fields: key, sd, ar1, corr_gdp, corr_prod_worker, corr_prod_hour, rel_sd_gdp, sample, n |
| moments.tables.hp1600|1985–2019 | table of 13 rows; fields: key, sd, ar1, corr_gdp, corr_prod_worker, corr_prod_hour, rel_sd_gdp, sample, n |
| moments.tables.hp1e5|full | table of 13 rows; fields: key, sd, ar1, corr_gdp, corr_prod_worker, corr_prod_hour, rel_sd_gdp, sample, n |
| moments.tables.hp1e5|1951–2019 | table of 13 rows; fields: key, sd, ar1, corr_gdp, corr_prod_worker, corr_prod_hour, rel_sd_gdp, sample, n |
| moments.tables.hp1e5|1985–2019 | table of 13 rows; fields: key, sd, ar1, corr_gdp, corr_prod_worker, corr_prod_hour, rel_sd_gdp, sample, n |
| lsm.shared | values: beta = 0.9836378036, alpha = 0.3333333333, delta = 0.025, g_x = 0.005014977763, rho_a = 0.976122, sigma_a = 0.886379, generated_at_utc = 2026-12-10T22:36:42+00:00 |
| lsm.original.tex | values: I_Y = 0.2, h = 0.2, U = 0.06, b_over_wh = 0.47, kappa_over_wh = 0.2, labour_share = 0.6, beta = 0.984, theta = 3.48, alpha = 0.3333333333333333, delta = 0.025, s = 0.12, m = 0.66, omega = 0.72, varsig = 0.72, g_x = 0.005, mu = 0.0 |
| lsm.original.code | values: h = 0.25, U = 0.06, beta = 0.984, theta = 2.3, b = 0.1, kappa = 0.06, s = 0.12, m = 0.66, omega = 0.72, varsig = 0.45, g_x = 0.005, mu = 0.0, rho_a = 0.986 |
| lsm.open_for_debate | table of 10 rows; fields: item, status |
| lsm.steady_state.inputs | values: U = 0.05672039474, pH = 0.75937477, pJ = 0.9422119526, omega = 0.72, h = 0.311086606, b_over_wh = 0.1108238054, varsig = 0.72, beta = 0.9836378036, g_x = 0.005014977763, alpha = 0.3333333333, delta = 0.025 |
| lsm.steady_state.parameters | values: theta = 1.36053186, b = 0.05951306603, kappa = 0.07832834416, s = 0.1897639893, m = 0.8066591204, omega = 0.72, varsig = 0.72 |
| lsm.steady_state.values | values: n = 0.9432796053, u = 0.2357208957, x = 0.8059489883, v = 0.1899790174, K_Y_q = 7.132753594, K_Y_annual = 1.783188399, I_Y = 0.2140894405, C_Y = 0.7669227784, Y_n = 0.8308257023, MPL = 0.5538838015, wh = 0.5370061587, z = 0.3642322937, leisure_value = 0.3047192276 |
| lsm.steady_state.checks | values: hire_cost_over_qwage = 0.1548071695, hiring_cost_share_Y = 0.01898778104, labour_share = 0.6463523664, wh_over_MPL = 0.9695285496, z_over_MPL = 0.6575969412, leisure_over_MPL = 0.5501500979, z_over_wh = 0.6782646488, fundamental_surplus = 0.3424030588, feasible = True |
| lsm.steady_state.choices | values: pJ = DFH daily filling rate, 78 working days (default until L5), omega = Shimer (2005): 0.72 (literature reference, D6; the regression is shown beside it), varsig = Hosios: ς = ω (D4), h = hours per worker / 112 hours (D2), b = effective UI replacement ratio (D3), samples = full samples (def … |
| lsm.alternatives | table of 6 rows; fields: id, label, inputs, parameters, values, checks |
| method.short_term_factor | float: 1.1 |
| method.redesign | str: 1994-02 |
| method.dfh_days | int: 26 |
| method.hours_endowment | values: 112 = 112.0, 96 = 96.0 |
| method.kmn_pj | float: 0.9906060535 |
| source_info.missing_series | list:  |
| source_info.barnichon | bool: True |
| source_info.splice | values: scale = 0.03251536567, overlap = 2001-01–2007-12, jolts_from = 2001 Q1 |
| source_info.first_quarter | values: unrate = 1948 Q1, lfpr = 1948 Q1, lfpr_men = 1948 Q1, lfpr_women = 1948 Q1, emratio = 1948 Q1, un_us = 1955 Q1, un_gb = 1983 Q1, un_jp = 1955 Q1, un_fr = 1983 Q1, flow_ue = 1990 Q1, flow_un = 1990 Q1, flow_eu = 1990 Q1, flow_en = 1990 Q1, flow_ne = 1990 Q1, flow_nu = 1990 Q1, f_month = 1948  … |
| downloads | values: monthly_csv = downloads/economics/us/us-labour-market-monthly.csv, quarterly_csv = downloads/economics/us/us-labour-market-quarterly.csv, mat = downloads/economics/us/us-labour-market.mat |
