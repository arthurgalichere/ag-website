# Calibration data — arthurgalichere.com

Generated: 2026-12-29T02:31:26+00:00 (UTC). Page: https://arthurgalichere.com/dsge/calibration.html. Full file with definitions, sources and notes: https://arthurgalichere.com/assets/data/economics/us/calibration.json. Data dictionary: https://arthurgalichere.com/assets/data/economics/us/calibration.dictionary.md. Site index: https://arthurgalichere.com/llms.txt.

Values are at full precision. unit_code: share (fraction), years, pct_y (percent a year, annualised quarterly rate), pp_y (percentage points of an annual rate), pct_q (percent a quarter), pct (percent, not a rate per period), ratio, log (natural-log points), lp100_q (log points x 100 per quarter), autocorr, net_rate_q (net rate per quarter, x - 1), none. q_decimal: the value as a decimal per quarter, the form the models use. used_by: models whose decided calibration uses the row (the page's defaults, e.g. HP-filtered survival dynamics, are shown for all models). Models: rbc = The Canonical RBC Model; lag = RBC Model with an Investment Installation Lag; stock = The RBC Model with a Stock Market; nk = The Canonical New Keynesian Model; smd = Stock-market dynamics model (forthcoming); lsm = RBC model with labour search frictions (exploratory).

## Parameters (values the model pages use)

| id | symbol | value | unit | freq | models |
|---|---|---|---|---|---|
| beta | \beta | 0.9836389579 | ratio | Q | rbc, lag, stock, lsm |
| sigma | \sigma | 1 | none | - | rbc, lag, stock, lsm |
| theta | \theta | 3.393112884 | none | - | rbc, lag, stock |
| alpha | \alpha | 0.3333333333 | share | - | rbc, lag, stock, lsm |
| delta | \delta | 0.025 | net_rate_q | Q | rbc, lag, stock, lsm |
| g_x | g_X | 0.00501473261 (gross 1.005014733, log 0.005002200717) | net_rate_q | Q | rbc, lag, stock, lsm |
| rho_a | \rho_A | 0.976036 | autocorr | Q | rbc, lag, stock, lsm |
| sigma_a | \sigma_A | 0.886852 | lp100_q | Q | rbc, lag, stock, lsm |
| phi | \phi | 0.17 | share | - | lag |
| rho_phi | \rho_\phi | 0.737 | autocorr | Q | lag |
| sigma_phi | \sigma_\phi | 0.3569 | lp100_q | Q | lag |
| nk_beta | \beta | 0.99 | ratio | Q | nk |
| nk_sigma | \sigma | 1 | none | - | nk |
| nk_eta | \eta | 5 | none | - | nk |
| nk_eps | \varepsilon | 11 | none | - | nk |
| nk_xi | \xi | 0.7 | share | Q | nk |
| nk_omega | \omega | 75 | none | - | nk |
| nk_phi_pi | \phi_\pi | 1.5 | none | Q | nk |
| nk_phi_y | \phi_y | 0.125 | none | Q | nk |
| nk_rho_a | \rho_A | 0.7383213245 | autocorr | Q | nk |
| nk_rho_th | \rho_\theta | 0.8159373074 | autocorr | Q | nk |
| nk_rho_z | \rho_\zeta | 0.8765127609 | autocorr | Q | nk |
| nk_sd_a | \sigma_A | 0.7529114003 | lp100_q | Q | nk |
| nk_sd_th | \sigma_\theta | 5.913143704 | lp100_q | Q | nk |
| nk_sd_z | \sigma_\zeta | 1.752730343 | lp100_q | Q | nk |
| nk_sd_nu | \sigma_\nu | 3.193696705 | pp_y | Q | nk |
| lsm_theta | \theta | 1.36054055 | none | - | lsm |
| lsm_s | s | 0.1897639893 | share | Q | lsm |
| lsm_m | m | 0.8066591204 | none | Q | lsm |
| lsm_omega | \omega | 0.72 | share | - | lsm |
| lsm_varsig | \varsigma | 0.72 | share | - | lsm |
| lsm_b | b | 0.05951398779 | ratio | - | lsm |
| lsm_kappa | \kappa | 0.07832961003 | ratio | Q | lsm |
| lsm_mu | \mu | 0 | none | - | lsm |

## Data targets (US)

| id | value | per capita | unit | freq | q_decimal | stat | sample | used_by |
|---|---|---|---|---|---|---|---|---|
| c_y | 0.6371 |  | share | - |  | mean of quarterly ratios | 1947 Q1–2026 Q3 |  |
| i_y | 0.1738 |  | share | - |  | mean of quarterly ratios | 1947 Q1–2026 Q3 |  |
| g_y | 0.203 |  | share | - |  | mean of quarterly ratios | 1947 Q1–2026 Q3 |  |
| i_ci | 0.2143297571 |  | share | - |  | ratio of mean shares | 1947 Q1–2026 Q3 |  |
| k_y | 2.186692533 |  | years | - |  | mean of annual ratios | 1950–2024 |  |
| k_y_nonres | 1.167628907 |  | years | - |  | mean of annual ratios | 1950–2024 |  |
| hours | 0.2 |  | share | - |  | literature value |  | rbc, lag, stock, smd |
| g_output | 3.075249658 | 2.000880287 | pct_y | Q | 0.007688124145 | mean log growth x 400 | 1950 Q2–2026 Q3 |  |
| g_consumption | 3.180446925 | 2.106082639 | pct_y | Q | 0.007951117313 | mean log growth x 400 | 1950 Q2–2026 Q3 |  |
| r_bill | 0.8999861223 |  | pct_y | Q | 0.002249965306 | mean | 1950 Q1–2026 Q2 |  |
| r_bill_sd | 2.713128081 |  | pp_y | Q | 0.006782820202 | sd | 1950 Q1–2026 Q2 |  |
| inflation | 3.145829866 |  | pct_y | Q | 0.007864574665 | mean of annualised quarterly rates | 1950 Q1–2026 Q3 |  |
| fedfunds | 4.593876113 |  | pct_y | Q | 0.01148469028 | mean | 1954 Q3–2026 Q3 |  |
| tbill | 4.05731775 |  | pct_y | Q | 0.01014329438 | mean | 1950 Q1–2026 Q3 |  |
| pd | 40.14128697 |  | ratio | - |  | mean (arithmetic) | 1950 Q1–2026 Q3 |  |
| pd_sd | 0.4552873381 |  | log | - |  | sd of ln(P/D) | 1950 Q1–2026 Q3 |  |
| pd_ar1 | 0.9907955614 |  | autocorr | Q |  | first-order autocorrelation of ln(P/D) | 1950 Q1–2026 Q3 |  |
| dp | 3.053966808 |  | pct | - | 0.00763491702 | mean (arithmetic) | 1950 Q1–2026 Q3 |  |
| ret | 8.692528723 |  | pct_y | Q | 0.02173132181 | mean of quarterly returns x 4 (arithmetic) | 1950 Q1–2026 Q3 | rbc, lag, stock, smd, lsm |
| ret_sd | 11.75570296 |  | pct_y | Q | 0.0587785148 | sd of quarterly returns x 2 | 1950 Q1–2026 Q3 |  |
| premium | 7.845282932 |  | pct_y | Q | 0.01961320733 | mean of quarterly excess returns x 4 (arithmetic) | 1950 Q1–2026 Q3 |  |
| d_y | 3.834970684 |  | pct | - |  | mean of quarterly ratios | 1950 Q1–2026 Q3 |  |
| g_dividends | 4.121410232 | 3.047044596 | pct_y | Q | 0.01030352558 | mean log growth x 400 | 1950 Q2–2026 Q3 |  |
| nk_infl | 3.1717 |  | pct_y | Q | 0.00792925 | mean | 1954 Q3–2026 Q3 |  |
| nk_ff | 4.5939 |  | pct_y | Q | 0.01148475 | mean | 1954 Q3–2026 Q3 |  |
| s_surv | 97.698 |  | pct_q | Q | 0.97698 | mean over years of (1 - exit)^(1/4) | 1979–2023 | smd |
| rho_s | 0 |  | autocorr | Q |  | quarterly AR(1), time-aggregated from annual (HP 6.25) | 1979–2023 |  |
| sigma_s | 0.161197 |  | lp100_q | Q | 0.00161197 | sd of quarterly AR(1) innovations (HP 6.25) | 1979–2023 |  |
| rho_s_lin | 0.858995 |  | autocorr | Q |  | quarterly AR(1), time-aggregated from annual (linear trend) | 1979–2023 | smd |
| sigma_s_lin | 0.0928927 |  | lp100_q | Q | 0.000928927 | sd of quarterly AR(1) innovations (linear trend) | 1979–2023 | smd |
| eps_bds | 0.638199 |  | pct_q | Q | 0.00638199 | mean over years of 1 - (1 - x)^(1/4) | 1979–2023 | smd |
| m_data_bds | 3.98655 |  | ratio | - |  | inverse of the mean ratio | 1979–2023 |  |
| startup_q | 2.59092 |  | pct_q | Q | 0.0259092 | annual mean converted to a quarter | 1979–2023 |  |
| est_death_q | 2.93636 |  | pct_q | Q | 0.0293636 | mean | 1992 Q3–2025 Q2 |  |
| iss_gross | 0.326981 |  | pct_q | Q | 0.00326981 | mean of quarterly ratios | 1958 Q1–2010 Q4 |  |
| eps_ipo | 0.370176 |  | pct_q | Q | 0.00370176 | mean over years of 1 - (1 - x)^(1/4) | 1980–2026 |  |
| eps_ipo_listed | 0.350488 |  | pct_q | Q | 0.00350488 | mean over years of 1 - (1 - x)^(1/4) | 1980–2026 |  |
| eps_ipo_offer | 0.31322 |  | pct_q | Q | 0.0031322 | mean over years of 1 - (1 - x)^(1/4) | 1980–2026 |  |
| rho_sent_orth | 0.931216 |  | autocorr | Q |  | AR(1) of end-of-quarter values | 1965 Q3–2025 Q4 | smd |
| eq_share | 14.1035 |  | pct | - |  | mean | 1958 Q4–2025 Q4 |  |
| iss_net | -0.155903 |  | pct_q | Q | -0.00155903 | mean of quarterly ratios | 1952 Q1–2026 Q3 |  |
| U_mean | 5.672039474 |  | pct | - |  | mean of quarterly averages | 1951 Q1–2026 Q4 | lsm |
| pH_q | 0.75937477 |  | share | Q | 0.75937477 | mean of quarterly probabilities | 1951 Q1–2026 Q3 | lsm |
| s_q | 0.2069501136 |  | share | Q | 0.2069501136 | mean of quarterly probabilities | 1951 Q1–2026 Q3 |  |
| pJ_dfh | 0.9422119526 |  | share | Q | 0.9422119526 | mean of quarterly probabilities | 2001 Q1–2026 Q3 |  |
| pJ_dhi_78 | 0.9724906665 |  | share | Q | 0.9724906665 | mean of quarterly probabilities | 2001 Q1–2018 Q1 |  |
| h_share_112 | 0.311086606 |  | share | - |  | mean of quarterly ratios | 1964 Q1–2026 Q3 | lsm |
| repl_ratio_eff | 0.1108237909 |  | ratio | - |  | mean of quarterly ratios | 1951 Q1–2026 Q3 | lsm |
| labour_share_nfc | 0.6187685225 |  | share | - |  | mean of quarterly ratios | 1951 Q1–2026 Q3 |  |
| omega_reg | 0.6745256447 |  | share | - |  | 1 - OLS slope of ln p^H on ln(v/u) | 1951 Q1–2026 Q3 |  |
| mu_reg | 0.5329377649 |  | none | - |  | OLS coefficient on detrended log output | 1951 Q1–2026 Q3 |  |

## Implied parameters (trend growth: Per-capita output growth (default), 2.000880287 percent a year)

| id | value | relation | inputs | valid | used_by |
|---|---|---|---|---|---|
| beta_ret | 0.9836389579 | \beta = (1 + g_X)/(1 + r) | ret, g |  | rbc, lag, stock, lsm |
| beta_r_bill | 1.002758561 | \beta = (1 + g_X)/(1 + r) | r_bill, g |  |  |
| delta | 0.01485545917 | \delta = (I/Y)/(K/Y) - g_X | i_y, k_y, g |  |  |
| alpha | 0.3200161631 | \alpha = (r + \delta)\,K/Y | ret, delta (implied), k_y, g |  |  |
| kappa_bds | 0.9832551244 | \kappa = s\,/\,(1 - \varepsilon) | s_surv, eps_bds | yes | smd |
| m_bds | 3.607025395 | m = (1 - s)\,/\,\varepsilon | s_surv, eps_bds |  | smd |
| kappa_ipo | 0.9806099828 | \kappa = s\,/\,(1 - \varepsilon) | s_surv, eps_ipo | yes |  |
| m_ipo | 6.218663555 | m = (1 - s)\,/\,\varepsilon | s_surv, eps_ipo |  |  |
| kappa_ipo_listed | 0.9804162413 | \kappa = s\,/\,(1 - \varepsilon) | s_surv, eps_ipo_listed | yes |  |
| m_ipo_listed | 6.567985209 | m = (1 - s)\,/\,\varepsilon | s_surv, eps_ipo_listed |  |  |
| kappa_iss | 0.9801850188 | \kappa = s\,/\,(1 - \varepsilon) | s_surv, iss_gross | yes |  |
| kappa_dp | 0.9682672781 | \kappa = s\,(1/\beta - d/p^A)^{-1} | s_surv, dp, beta | no (outside s < kappa < 1) |  |
| lsm_x | 0.8059489883 | x = p^H/p^J | U_mean, pH_q, pJ_dfh, h_share_112, repl_ratio_eff, beta, g | yes |  |
| lsm_hire_cost | 0.1548072534 | (\kappa/p^J)/(wh) | U_mean, pH_q, pJ_dfh, h_share_112, repl_ratio_eff, beta, g | yes |  |
| lsm_hiring_share | 0.01898779368 | \kappa v / Y | U_mean, pH_q, pJ_dfh, h_share_112, repl_ratio_eff, beta, g | yes |  |
| lsm_labour_share | 0.6463524465 | whn/Y | U_mean, pH_q, pJ_dfh, h_share_112, repl_ratio_eff, beta, g | yes |  |
| lsm_z_mpl | 0.6575969404 | z/MPL,\ z = b + \text{leisure} | U_mean, pH_q, pJ_dfh, h_share_112, repl_ratio_eff, beta, g | yes |  |
| lsm_surplus | 0.3424030596 | (MPL - z)/MPL | U_mean, pH_q, pJ_dfh, h_share_112, repl_ratio_eff, beta, g | yes |  |

Implied with trend growth = TFP trend (1.622135483 percent a year): beta_ret 0.9827080283; beta_r_bill 1.001809536; delta 0.01580661906; alpha 0.32833574; kappa_bds 0.9832551244; m_bds 3.607025395; kappa_ipo 0.9806099828; m_ipo 6.218663555; kappa_ipo_listed 0.9804162413; m_ipo_listed 6.567985209; kappa_iss 0.9801850188; kappa_dp 0.9682672781; lsm_x 0.8059489883; lsm_hire_cost 0.1548072534; lsm_hiring_share 0.01898779368; lsm_labour_share 0.6463524465; lsm_z_mpl 0.6575969404; lsm_surplus 0.3424030596.

## Model steady states (model pages, baseline calibration)

- stock: d_y 0.1192; pd_annual 15.03; dp_annual 6.653; return_annual 8.693
- rbc: hours 0.2; k_y_annual 1.783244; i_y 0.214094; c_y 0.785906; r_annual 8.692529
- lsm: s 0.1897639893; labour_share 0.6463524465; z_over_MPL 0.6575969404; x 0.8059489883; I_Y 0.2140943266

## Values in the literature (W42-W43)

Each value a paper uses for a row above, in the paper's own units and frequency. checked: read in the paper itself (page or table in 'where'); otherwise transcribed from a calibration brief and still to be checked.

| row | paper | model type | freq | value | how set | moment or source | where | checked |
|---|---|---|---|---|---|---|---|---|
| beta | King and Rebelo (1999) | RBC | Q | 0.98795 | targeted | steady-state real rate = average return on the S&P 500, 6.5% a year; r = 0.065/4 and r = γ/β − 1 with γ = 1.004 | p. 953; eq. (3.19) p. 947; Table 2 p. 955 | yes |
| beta | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | Q | 0.98271 | implied | beta = g_X / R^s: real S&P 500 return 2.173% a quarter (1950Q1-2026Q3) and g_X 1.004064 | calibration brief (smd), §4 | yes |
| beta | Aoki and Nikolov (2015) | financial frictions with banks and bubbles | A | 0.958 | calibrated | jointly with the other parameters to the Table 1 moments | Table 2 | no |
| sigma | King and Rebelo (1999) | RBC | - | 1 | set | log utility, required for balanced growth with separable utility; asset-pricing and micro evidence (σ is estimated with a very large standard error) | p. 954, fn 32; Table 2 | yes |
| sigma | King and Rebelo (1999) | RBC | - | 3 | from_literature | asset-pricing evidence (Kocherlakota, 1996) | Table 4, p. 985 | yes |
| sigma | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | - | 1 | from_literature | King and Rebelo (1999) benchmark | calibration brief (smd), §4 | yes |
| theta | King and Rebelo (1999) | RBC | - | 3.48 | targeted | steady-state hours N = 0.2 of available time | p. 954, fn 31; Table 2 | yes |
| theta | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | - | 3.547068 | targeted | hours h = 0.2 in the model with firm exit | calibration brief (smd), §4 | yes |
| alpha | King and Rebelo (1999) | RBC | - | 0.3333 | set | labour share 0.667, “a standard value for the long run US labor income share” | p. 953–954, fn 28; Table 2 | yes |
| alpha | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | - | 0.3333 | from_literature | King and Rebelo (1999) | calibration brief (smd), §4 | yes |
| delta | King and Rebelo (1999) | RBC | Q | 0.025 | set | 10% a year, “a conventional value” | p. 954, fn 30; Table 2 | yes |
| delta | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | Q | 0.025 | from_literature | King and Rebelo (1999) | calibration brief (smd), §4 | yes |
| g_x | King and Rebelo (1999) | RBC | Q | 0.004 | targeted | average growth of per-capita output, 1.6% a year (γ = 1.004 gross per quarter) | p. 954, fn 29; Table 2 | yes |
| g_x | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | Q | 0.004064 | estimated | OLS linear trend of log measured TFP / (1 - alpha), 1947Q1-2026Q3 | calibration brief (smd), §4 | yes |
| rho_a | King and Rebelo (1999) | RBC | Q | 0.979 | estimated | AR(1) of log Solow residual minus a linear trend | p. 952–953; Table 2 | yes |
| rho_a | King and Rebelo (1999) | RBC | Q | 0.9892 | estimated | technology measured from the model’s output decision rule | Table 4, p. 985 | yes |
| rho_a | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | Q | 0.9761 | estimated | AR(1) of log measured TFP (Fernald) minus its linear trend, 1947Q1-2026Q3 | calibration brief (smd), §4 | yes |
| sigma_a | King and Rebelo (1999) | RBC | Q | 0.72 | estimated | standard deviation of the AR(1) innovations, 0.0072 in logs | p. 953; Table 2 | yes |
| sigma_a | King and Rebelo (1999) | RBC | Q | 0.12 | estimated | 0.0012 in logs | Table 4, p. 985 | yes |
| sigma_a | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | Q | 0.8864 | estimated | standard deviation of the AR(1) innovations, percent | calibration brief (smd), §4 | yes |
| lsm_theta | Galichère, RBC with labour search (draft, 2026) | RBC with search and matching | - | 3.48 | set | tex §3.2 (King and Rebelo's value); the code uses 2.3 | tex §3.2; MAIN_RBC_Labor_Market_Frictions.m | yes |
| lsm_s | Galichère, RBC with labour search (draft, 2026) | RBC with search and matching | Q | 0.12 | set | tex §3.2 and code ('need to be refined') | tex §3.2, §3.1 illustration | yes |
| lsm_m | Galichère, RBC with labour search (draft, 2026) | RBC with search and matching | Q | 0.66 | set | tex §3.2 and code | tex §3.2 | yes |
| lsm_omega | Galichère, RBC with labour search (draft, 2026) | RBC with search and matching | - | 0.72 | from_literature | Shimer (2005) | tex §3.2 and code | yes |
| lsm_omega | Hornstein, Krusell and Violante (2005) | search and matching (DMP), review | - | 0.72 | targeted | Shimer (2005) calibration: slope of ln f on ln(v/u) = 0.28 | calibration table | yes |
| lsm_omega | Kirsanova, Masst and Nolan (2024 draft) | NK with labour and housing search | - | 0.7 | set | calibrated because matching efficiencies are estimated | Table 2 | yes |
| lsm_omega | Petrongolo and Pissarides (2001) | matching function, survey | - |  | from_literature | constant-returns Cobb–Douglas; elasticity with respect to unemployment 0.5–0.7 | abstract and summary (range as reported in secondary sources; page to add) | no |
| lsm_varsig | Galichère, RBC with labour search (draft, 2026) | RBC with search and matching | - | 0.72 | set | tex 0.72; code 0.45 | tex §3.2; code | yes |
| lsm_varsig | Hornstein, Krusell and Violante (2005) | search and matching (DMP), review | - | 0.72 | set | Hosios condition in Shimer's calibration | calibration table | yes |
| lsm_varsig | Hornstein, Krusell and Violante (2005) | search and matching (DMP), review | - | 0.05 | targeted | Hagedorn and Manovskii (2008) calibration | calibration table | yes |
| lsm_b | Galichère, RBC with labour search (draft, 2026) | RBC with search and matching | - | 0.1 | set | code ('need to be refined'); tex target b/(wh) = 0.47 | code; tex §3.2 | yes |
| lsm_b | Hornstein, Krusell and Violante (2005) | search and matching (DMP), review | - | 0.4 | targeted | Shimer (2005): b = 0.4, relative to labour productivity, includes the value of leisure | calibration table | yes |
| lsm_b | Hornstein, Krusell and Violante (2005) | search and matching (DMP), review | - | 0.95 | targeted | Hagedorn and Manovskii (2008) calibration: vacancy costs and wage cyclicality (elasticity of wages to productivity 0.5) | calibration table, Table 2 | yes |
| lsm_kappa | Galichère, RBC with labour search (draft, 2026) | RBC with search and matching | Q | 0.06 | set | code ('need to be refined'); tex target κ/(wh) = 0.2 | code; tex §3.2 | yes |
| lsm_kappa | Kirsanova, Masst and Nolan (2024 draft) | NK with labour and housing search | Q | 0.5 | set | κ/(hw) = 0.5 ('difficult to set'; results robust in a neighbourhood) | Table 1, text | yes |
| lsm_mu | Galichère, RBC with labour search (draft, 2026) | RBC with search and matching | - | 0 | set |  | tex §3.2 and code | yes |
| k_y_nonres | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | A | 1.168 | check | private nonresidential fixed assets / GDP, 1950-2024; model 1.18 | calibration brief (smd), §4 | yes |
| hours | King and Rebelo (1999) | RBC | - | 0.2 | set | “about 20% of the available time in the USA in the postwar period” (no data source given) | p. 954, fn 31 | yes |
| hours | King and Rebelo (1999) | RBC | - | 0.214 | set | 60% of the population employed, 40 of 112 weekly non-sleeping hours | p. 985 | yes |
| ret | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | Q | 8.692 | targeted | mean real S&P 500 return, arithmetic, 1950Q1-2026Q3 (2.173% a quarter) | calibration brief (smd), §4 | yes |
| s_surv | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | Q | 97.698 | targeted | Census BDS firm exit, 1979-2023: mean over years of (1 - exit)^(1/4) | calibration brief (smd), §4 | yes |
| rho_s_lin | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | Q | 0.859 | estimated | linear-trend AR(1) of 100 x ln annual survival, 1979-2023, time-aggregated to a quarter | calibration brief (smd), §4 | yes |
| sigma_s_lin | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | Q | 0.0929 | estimated | standard deviation of the quarterly innovations, percent | calibration brief (smd), §4 | yes |
| rho_sent_orth | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | Q | 0.93 | from_data | AR(1) of the orthogonalised Baker-Wurgler index, 1965Q3-2025Q4 (0.9312); also the prior mean | calibration brief (smd), §4 | yes |
| U_mean | Kirsanova, Masst and Nolan (2024 draft) | NK with labour and housing search | - | 0.93 | targeted | employment rate 0.93 (data average) | Table 1, text | yes |
| pH_q | Hornstein, Krusell and Violante (2005) | search and matching (DMP), review | Q | 1.35 | targeted | Shimer (2005): job-finding rate 1.35 a quarter (continuous-time rate, about 0.45 a month) | calibration table | yes |
| pH_q | Kirsanova, Masst and Nolan (2024 draft) | NK with labour and housing search | Q | 0.28 | targeted | average unemployment duration of 40 weeks: 1 − (1 − weekly rate)^(52/4) | Table 1, section 3.2.1 | yes |
| s_q | Hornstein, Krusell and Violante (2005) | search and matching (DMP), review | Q | 0.1 | targeted | Shimer (2005): separation rate 0.10 a quarter (continuous-time rate) | calibration table | yes |
| pJ_dfh | Kirsanova, Masst and Nolan (2024 draft) | NK with labour and housing search | Q | 0.9907 | from_literature | daily filling rate 0.05 (Davis, Faberman and Haltiwanger 2013) over a quarter | Table 1, section 3.2.1 | yes |
| pJ_dfh | Davis, Faberman and Haltiwanger (2013) | vacancies and hiring, JOLTS micro data | D | 0.052 | estimated | average daily job-filling rate, 2001–2011 (26 working days a month, vacancies lapse at the layoff rate) | p. 595 (model), p. 597 (aggregate rate); Table III gives 0.050 for 2001–2006 | no |
| h_share_112 | Kirsanova, Masst and Nolan (2024 draft) | NK with labour and housing search | - | 0.3418 | targeted | hours share with 16 hours a day, 6 days a week | Table 1, text | yes |
| repl_ratio_eff | Kirsanova, Masst and Nolan (2024 draft) | NK with labour and housing search | - | 0.19 | from_data | OECD benefit-to-earnings data | Table 1 | yes |
| omega_reg | Barnichon (2010) | vacancy data, matching function | M | 0.58 | estimated | matching-function elasticity | abstract (working-paper version) | no |
| delta | King and Rebelo (1999) | RBC | Q | 0.025 | set | 10% a year, “a conventional value” | p. 954, fn 30; Table 2 | yes |
| delta | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | Q | 0.025 | from_literature | King and Rebelo (1999) | calibration brief (smd), §4 | yes |
| alpha | King and Rebelo (1999) | RBC | - | 0.3333 | set | labour share 0.667, “a standard value for the long run US labor income share” | p. 953–954, fn 28; Table 2 | yes |
| alpha | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | - | 0.3333 | from_literature | King and Rebelo (1999) | calibration brief (smd), §4 | yes |
| kappa_bds | Galichère, stock-market dynamics (2026) | RBC with firm exit and a stock market | Q | 0.983255 | implied | kappa = s / (1 - nu), nu = BDS startup employment share 0.6382% a quarter, 1979-2023 | calibration brief (smd), §4-5 | yes |

## Role of each row in a model's calibration (W44)

| row | model | role | weight | note |
|---|---|---|---|---|
| lsm_omega | lsm | set |  | Shimer (2005), 0.72 (D6) |
| lsm_varsig | lsm | set |  | Hosios, ς = ω (D4) |
| c_y | rbc | untargeted |  | the model has no government; PCE/GDP is not its concept |
| c_y | lag | untargeted |  | the model has no government; PCE/GDP is not its concept |
| c_y | stock | untargeted |  | the model has no government; PCE/GDP is not its concept |
| i_ci | rbc | check |  | model without government or trade: compare I/(C + I) |
| i_ci | lag | check |  | model without government or trade: compare I/(C + I) |
| i_ci | stock | check |  | model without government or trade: compare I/(C + I) |
| k_y | rbc | check |  | includes housing |
| k_y | lag | check |  | includes housing |
| k_y | stock | check |  | includes housing |
| k_y_nonres | smd | check |  | follows from R^s, s, delta, alpha; passes (1.18 vs 1.17) |
| k_y_nonres | rbc | check |  | model K/Y 1.78 years lies between nonresidential (1.17) and all private capital (2.19) |
| k_y_nonres | lag | check |  | model K/Y 1.78 years lies between nonresidential (1.17) and all private capital (2.19) |
| k_y_nonres | stock | check |  | model K/Y 1.78 years lies between nonresidential (1.17) and all private capital (2.19) |
| hours | smd | targeted |  | pins theta (h = 0.2) |
| hours | rbc | targeted |  | pins θ (h = 0.2) |
| hours | lag | targeted |  | pins θ (h = 0.2) |
| hours | stock | targeted |  | pins θ (h = 0.2) |
| g_output | rbc | targeted |  | per-capita growth = g_X (since 3 Dec 2026) |
| g_output | lag | targeted |  | per-capita growth = g_X (since 3 Dec 2026) |
| g_output | stock | targeted |  | per-capita growth = g_X (since 3 Dec 2026) |
| g_output | lsm | targeted |  | per-capita growth = g_X (shared) |
| r_bill | rbc | untargeted |  | would imply β > 1 (risk-free rate puzzle) |
| r_bill | lag | untargeted |  | would imply β > 1 (risk-free rate puzzle) |
| r_bill | stock | untargeted |  | would imply β > 1 (risk-free rate puzzle) |
| pd | stock | untargeted |  | compare with the model’s P/D |
| dp | smd | known_miss |  | untargeted; implied 9.59% a year against 3.05% in the data |
| dp | stock | untargeted |  | compare with the model’s D/P |
| ret | smd | targeted |  | pins beta with g_X |
| ret | rbc | targeted |  | pins β with g_X |
| ret | lag | targeted |  | pins β with g_X |
| ret | stock | targeted |  | pins β with g_X |
| ret | lsm | targeted |  | pins β with g_X (shared with the RBC models) |
| d_y | stock | untargeted |  | compare with the model’s D/Y = α − (g_X + δ)K/Y |
| s_surv | smd | targeted |  | survival s |
| rho_s_lin | smd | targeted |  | persistence of survival shocks (linear trend) |
| sigma_s_lin | smd | targeted |  | size of survival shocks |
| eps_bds | smd | targeted |  | pins kappa with s (same firms and years) |
| rho_sent_orth | smd | targeted |  | calibrated rho_kappa and prior mean |
| U_mean | lsm | targeted |  | n = 1 − U |
| pH_q | lsm | targeted |  | time-aggregated CPS job finding (D1) |
| s_q | lsm | implied |  | flow identity; the data value and JOLTS separations are checks |
| pJ_dfh | lsm | targeted |  | from data (D5); which measure is open (L5); changes x and m only |
| pJ_dhi_78 | lsm | check |  | alternative measure of p^J |
| h_share_112 | lsm | targeted |  | hours per worker (D2) |
| repl_ratio_eff | lsm | targeted |  | benefit only (D3) |
| labour_share_nfc | lsm | check |  | model whn/Y |
| omega_reg | lsm | check |  | compared with the literature value 0.72 (D6) |
| mu_reg | lsm | check |  | μ = 0 in the draft (L6) |
| beta_ret | rbc | implied |  | β = (1 + g_X)/(1 + r) |
| beta_ret | lag | implied |  | β = (1 + g_X)/(1 + r) |
| beta_ret | stock | implied |  | β = (1 + g_X)/(1 + r) |
| beta_ret | lsm | implied |  | β from the return target (shared) |
| kappa_bds | smd | implied |  | kappa = s / (1 - nu) |
| lsm_hire_cost | lsm | check |  | hiring cost per hire |
| lsm_labour_share | lsm | check |  | against the data labour share |
| lsm_z_mpl | lsm | check |  | feasibility: z < wh < MPL |

Papers: King and Rebelo (1999): King, R. G. and S. T. Rebelo (1999). Resuscitating Real Business Cycles. In J. B. Taylor and M. Woodford (eds.), Handbook of Macroeconomics 1B: 927-1007. Aoki and Nikolov (2015): Aoki, K. and K. Nikolov (2015). Bubbles, Banks and Financial Stability. Journal of Monetary Economics 74: 33-51. Galichère, stock-market dynamics (2026): Galichère, A. (2026). Stock Market Dynamics in the RBC Framework. Working paper (calibration decided 21 Nov 2026). Galichère, banks and bubbles (draft, 2026): Galichère, A. (2026). When Banks Ride the Bubble: Financial Stability and Real Activity. Draft of 13 May 2026. Galichère, RBC with labour search (draft, 2026): Galichère, A. (2026). RBC and Labor Market Frictions. Draft notes and MATLAB code (Models and Codes), state of 3 December 2026. Shimer (2005): Shimer, R. (2005). The Cyclical Behavior of Equilibrium Unemployment and Vacancies. American Economic Review 95(1): 25-49. Hornstein, Krusell and Violante (2005): Hornstein, A., P. Krusell and G. L. Violante (2005). Unemployment and Vacancy Fluctuations in the Matching Model: Inspecting the Mechanism. Federal Reserve Bank of Richmond Economic Quarterly 91(3). Petrongolo and Pissarides (2001): Petrongolo, B. and C. A. Pissarides (2001). Looking into the Black Box: A Survey of the Matching Function. Journal of Economic Literature 39(2): 390-431. Barnichon (2010): Barnichon, R. (2010). Building a Composite Help-Wanted Index. Economics Letters 109(3): 175-178. Davis, Faberman and Haltiwanger (2013): Davis, S. J., R. J. Faberman and J. C. Haltiwanger (2013). The Establishment-Level Behavior of Vacancies and Hiring. Quarterly Journal of Economics 128(2): 581-622. Kirsanova, Masst and Nolan (2024 draft): Kirsanova, T., Masst and C. Nolan (2024). Searching for flexibility. Draft (Models and Codes, RBC Model with Labour Search, Literature).
