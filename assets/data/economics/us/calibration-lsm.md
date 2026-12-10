# Calibration file: lsm — RBC model with labour search frictions (exploratory)

Generated 2026-12-10T22:38:43+00:00 (UTC). Quarterly model. JSON: https://arthurgalichere.com/assets/data/economics/us/calibration-lsm.json. Data page: https://arthurgalichere.com/economics/labour-market.html. Calibration page: https://arthurgalichere.com/dsge/calibration.html.

Per-model calibration file (feedback W56). Shared parameters from the RBC models (decided 3 Dec 2026). Targets: the site's values on four samples, with the roles decided on 3 Dec 2026 22:55 (D1: CPS worker flows; D2: hours per worker; D3: UI benefit only; D4: Hosios; D5: p^J from data, value open, L5; D6: ω from the literature and the regression). The steady state is the proposal computed from these data; the calibration chat chooses the final numbers from them (D7, L15).

## Shared parameters (the RBC models, same data vintage)

| beta | g_X | alpha | delta | rho_A | sigma_A | rbc-model.json generated |
|---|---|---|---|---|---|---|
| 0.9836378 | 0.005014978 | 0.3333 | 0.0250 | 0.976122 | 0.886379 | 2026-12-10T22:36:42+00:00 |

## Targets and data (sample means of quarterly values)

Samples: full = 1951 Q1 to the latest quarter (default), 1951–2019, 1985–2019, 2001–latest (JOLTS). Each cell: value (first–last).

| id | role | full | 1951–2019 | 1985–2019 | 2001–latest | unit | literature |
|---|---|---|---|---|---|---|---|
| U_mean | targeted | 5.67204 (1951 Q1–2026 Q4) | 5.76594 (1951 Q1–2019 Q4) | 5.89619 (1985 Q1–2019 Q4) | 5.64936 (2001 Q1–2026 Q4) | percent | Shimer (2005), as tabulated by Hornstein, Krusell and Violante (2005): u ≈ 0.07 |
| f_month | reported | 0.546272 (1951 Q1–2026 Q3) | 0.557524 (1951 Q1–2019 Q4) | 0.479686 (1985 Q1–2019 Q4) | 0.415211 (2001 Q1–2026 Q3) | per month | Shimer (2005): about 0.45 a month |
| x_month | reported | 0.0312323 (1951 Q1–2026 Q3) | 0.0322658 (1951 Q1–2019 Q4) | 0.0286742 (1985 Q1–2019 Q4) | 0.0233408 (2001 Q1–2026 Q3) | per month |  |
| pH_q | targeted | 0.759375 (1951 Q1–2026 Q3) | 0.76485 (1951 Q1–2019 Q4) | 0.722235 (1985 Q1–2019 Q4) | 0.680711 (2001 Q1–2026 Q3) | probability | Kirsanova, Masst and Nolan (2024 draft, UK): 0.28 |
| s_q | implied | 0.20695 (1951 Q1–2026 Q3) | 0.215913 (1951 Q1–2019 Q4) | 0.173026 (1985 Q1–2019 Q4) | 0.127824 (2001 Q1–2026 Q3) | probability | Shimer (2005): 0.10 a quarter; tex illustration 0.12 |
| U_star | check | 0.0568384 (1951 Q1–2026 Q3) | 0.0577757 (1951 Q1–2019 Q4) | 0.0588405 (1985 Q1–2019 Q4) | 0.056483 (2001 Q1–2026 Q3) | share |  |
| jolts_seps_q | check | 10.8243 (2001 Q1–2026 Q3) | 10.6711 (2001 Q1–2019 Q4) | 10.6711 (2001 Q1–2019 Q4) | 10.8243 (2001 Q1–2026 Q3) | percent of employment |  |
| jolts_hires_q | check | 11.0184 (2001 Q1–2026 Q3) | 10.8618 (2001 Q1–2019 Q4) | 10.8618 (2001 Q1–2019 Q4) | 11.0184 (2001 Q1–2026 Q3) | percent of employment |  |
| v_rate | reported | 2.63096 (1951 Q1–2026 Q3) | 2.39012 (1951 Q1–2019 Q4) | 2.89689 (1985 Q1–2019 Q4) | 3.47612 (2001 Q1–2026 Q3) | percent |  |
| tight_vU | reported | 0.519977 (1951 Q1–2026 Q3) | 0.453955 (1951 Q1–2019 Q4) | 0.544369 (1985 Q1–2019 Q4) | 0.724698 (2001 Q1–2026 Q3) | ratio | Shimer (2005) normalises v/u = 1 |
| tight_model | reported | 0.121408 (1951 Q1–2026 Q3) | 0.100685 (1951 Q1–2019 Q4) | 0.139078 (1985 Q1–2019 Q4) | 0.20836 (2001 Q1–2026 Q3) | ratio |  |
| vac_yield | reported | 1.05154 (2001 Q1–2026 Q3) | 1.17084 (2001 Q1–2019 Q4) | 1.17084 (2001 Q1–2019 Q4) | 1.05154 (2001 Q1–2026 Q3) | ratio | Davis, Faberman and Haltiwanger (2013) |
| f_daily_dfh | reported | 0.0403677 (2001 Q1–2026 Q3) | 0.0449753 (2001 Q1–2019 Q4) | 0.0449753 (2001 Q1–2019 Q4) | 0.0403677 (2001 Q1–2026 Q3) | per working day | Davis, Faberman and Haltiwanger (2013): 0.052 (2001–2011); Kirsanova, Masst and Nolan: 0.05 |
| pJ_dfh | open (L5) | 0.942212 (2001 Q1–2026 Q3) | 0.965198 (2001 Q1–2019 Q4) | 0.965198 (2001 Q1–2019 Q4) | 0.942212 (2001 Q1–2026 Q3) | probability | Kirsanova, Masst and Nolan (2024 draft): 0.9906 (daily 0.05, 91 days) |
| pJ_dhi_78 | open (L5) | 0.972491 (2001 Q1–2018 Q1) | 0.972491 (2001 Q1–2018 Q1) | 0.972491 (2001 Q1–2018 Q1) | 0.972491 (2001 Q1–2018 Q1) | probability |  |
| pJ_dhi_65 | open (L5) | 0.951141 (2001 Q1–2018 Q1) | 0.951141 (2001 Q1–2018 Q1) | 0.951141 (2001 Q1–2018 Q1) | 0.951141 (2001 Q1–2018 Q1) | probability |  |
| awh_prod | input | 34.8417 (1964 Q1–2026 Q3) | 34.9561 (1964 Q1–2019 Q4) | 34.0157 (1985 Q1–2019 Q4) | 33.7227 (2001 Q1–2026 Q3) | hours |  |
| h_share_112 | targeted | 0.311087 (1964 Q1–2026 Q3) | 0.312108 (1964 Q1–2019 Q4) | 0.303712 (1985 Q1–2019 Q4) | 0.301095 (2001 Q1–2026 Q3) | share | Kirsanova, Masst and Nolan: 0.3418 (16 h × 6 days) |
| h_share_96 | alternative | 0.362934 (1964 Q1–2026 Q3) | 0.364126 (1964 Q1–2019 Q4) | 0.35433 (1985 Q1–2019 Q4) | 0.351278 (2001 Q1–2026 Q3) | share |  |
| nh_112 | reported | 0.292949 (1964 Q1–2026 Q3) | 0.293526 (1964 Q1–2019 Q4) | 0.285817 (1985 Q1–2019 Q4) | 0.284054 (2001 Q1–2026 Q3) | share | King and Rebelo (1999): 0.2 |
| repl_ratio_eff | targeted | 0.110824 (1951 Q1–2026 Q3) | 0.106305 (1951 Q1–2019 Q4) | 0.0893922 (1985 Q1–2019 Q4) | 0.109517 (2001 Q1–2026 Q3) | ratio | Kirsanova, Masst and Nolan (UK, OECD): 0.19; Shimer (2005): b = 0.4 (includes leisure) |
| labour_share_nfc | check | 0.61877 (1951 Q1–2026 Q3) | 0.623547 (1951 Q1–2019 Q4) | 0.612768 (1985 Q1–2019 Q4) | 0.586865 (2001 Q1–2026 Q3) | share |  |

## Matching function: ln p^H = c + (1 − ω) ln x + μ Ŷ + e (Newey–West s.e., 4 lags)

| id | estimator | sample | n | ω | s.e. | μ | s.e. | R² | note |
|---|---|---|---|---|---|---|---|---|---|
| baseline | OLS | 1951 Q1–2026 Q3 | 303 | 0.6745 | 0.0746 | 0.5329 | 0.1818 | 0.3772 | x = v/u, u = model searchers U + s(1 − U) |
| vU | OLS | 1951 Q1–2026 Q3 | 303 | 0.8082 | 0.0322 | 0.2963 | 0.1678 | 0.5239 | x = v/U (usual measure) |
| pre2020 | OLS | 1951 Q1–2019 Q4 | 276 | 0.6605 | 0.0771 | 0.6309 | 0.2362 | 0.3931 | pre-COVID sample |
| jolts | OLS | 2001 Q1–2026 Q3 | 103 | 0.6565 | 0.0736 | 2.1583 | 0.6940 | 0.6957 | JOLTS vacancies only |
| iv | IV | 1951 Q1–2026 Q3 | 301 | 0.6284 | 0.0765 | 0.5669 | 0.1857 |  | 2SLS, instruments: ln x and Ŷ lagged one and two quarters |

Literature: Shimer (2005) 1 − ω = 0.28 (ω = 0.72); Petrongolo and Pissarides (2001) 0.5–0.7; Barnichon (2010) 0.58.

## Shock processes (linear trend, AR(1), quarterly)

| series | transform | rho | s.e. | 95% range | rho (Kendall-corrected) | sigma | sample |
|---|---|---|---|---|---|---|---|
| Separation probability s | 100 × ln, linear trend | 0.9025 | 0.0251 | 0.8533–0.9517 | 0.9148 | 9.0112 | 1951 Q1–2026 Q3 |
| Matching efficiency z^m (regression residual) | linear trend | 0.7963 | 0.0346 | 0.7286–0.8640 | 0.8075 | 0.0404 | 1951 Q1–2026 Q3 |
| Effective replacement ratio b/(wh) | 100 × ln, linear trend | 0.8755 | 0.0280 | 0.8205–0.9304 | 0.8875 | 17.5825 | 1951 Q1–2026 Q3 |
| Effective replacement ratio, 1951–2019 | 100 × ln, linear trend | 0.9433 | 0.0196 | 0.9048–0.9818 | 0.9572 | 7.6058 | 1951 Q1–2019 Q4 |

## Steady state implied by the targets (brief §2; proposal of 3 Dec 2026, not final: CAL decides, L15)

Choices: pJ: DFH daily filling rate, 78 working days (default until L5); omega: Shimer (2005): 0.72 (literature reference, D6; the regression is shown beside it); varsig: Hosios: ς = ω (D4); h: hours per worker / 112 hours (D2); b: effective UI replacement ratio (D3); samples: full samples (default, W47): U, p^H and b/(wh) from 1951 Q1, h from 1964 (CES hours).

| inputs | U | pH | pJ | omega | h | b_over_wh | varsig | beta | g_x | alpha | delta |
|---|---|---|---|---|---|---|---|---|---|---|---|
| value | 0.056720 | 0.759375 | 0.942212 | 0.720000 | 0.311087 | 0.110824 | 0.720000 | 0.983638 | 0.005015 | 0.333333 | 0.025000 |

| parameters | theta | b | kappa | s | m | omega | varsig |
|---|---|---|---|---|---|---|---|
| value | 1.360532 | 0.059513 | 0.078328 | 0.189764 | 0.806659 | 0.720000 | 0.720000 |

| checks | hire_cost_over_qwage | hiring_cost_share_Y | labour_share | wh_over_MPL | z_over_MPL | leisure_over_MPL | z_over_wh | fundamental_surplus | feasible |
|---|---|---|---|---|---|---|---|---|---|
| value | 0.1548 | 0.0190 | 0.6464 | 0.9695 | 0.6576 | 0.5502 | 0.6783 | 0.3424 | True |

Alternatives:

- p^J = 0.9725: DHI-DFH duration, 78 working days: theta 1.3605; b 0.0595; kappa 0.0808; s 0.1898; m 0.8138; omega 0.7200; varsig 0.7200; checks: hire_cost_over_qwage 0.155; hiring_cost_share_Y 0.019; labour_share 0.646; wh_over_MPL 0.970; z_over_MPL 0.658; leisure_over_MPL 0.550; z_over_wh 0.678; fundamental_surplus 0.342; feasible True
- p^J = 0.9906: Kirsanova, Masst and Nolan (daily 0.05, 91 days): theta 1.3605; b 0.0595; kappa 0.0824; s 0.1898; m 0.8181; omega 0.7200; varsig 0.7200; checks: hire_cost_over_qwage 0.155; hiring_cost_share_Y 0.019; labour_share 0.646; wh_over_MPL 0.970; z_over_MPL 0.658; leisure_over_MPL 0.550; z_over_wh 0.678; fundamental_surplus 0.342; feasible True
- p^J = 0.7100: 0.71 (attributed to den Haan, Ramey and Watson 2000; not verified): theta 1.3605; b 0.0595; kappa 0.0590; s 0.1898; m 0.7452; omega 0.7200; varsig 0.7200; checks: hire_cost_over_qwage 0.155; hiring_cost_share_Y 0.019; labour_share 0.646; wh_over_MPL 0.970; z_over_MPL 0.658; leisure_over_MPL 0.550; z_over_wh 0.678; fundamental_surplus 0.342; feasible True
- ω = ς = 0.6745: site regression (1951 Q1–2026 Q3): theta 1.3679; b 0.0591; kappa 0.0954; s 0.1898; m 0.8146; omega 0.6745; varsig 0.6745; checks: hire_cost_over_qwage 0.190; hiring_cost_share_Y 0.023; labour_share 0.642; wh_over_MPL 0.963; z_over_MPL 0.657; leisure_over_MPL 0.550; z_over_wh 0.682; fundamental_surplus 0.343; feasible True
- pre-COVID sample 1951–2019 for U, p^H and b/(wh): theta 1.3636; b 0.0570; kappa 0.0785; s 0.1990; m 0.8108; omega 0.7200; varsig 0.7200; checks: hire_cost_over_qwage 0.155; hiring_cost_share_Y 0.020; labour_share 0.645; wh_over_MPL 0.968; z_over_MPL 0.653; leisure_over_MPL 0.550; z_over_wh 0.675; fundamental_surplus 0.347; feasible True
- h with 96 hours a week (16 h × 6 days): theta 1.0802; b 0.0693; kappa 0.0975; s 0.1898; m 0.8067; omega 0.7200; varsig 0.7200; checks: hire_cost_over_qwage 0.165; hiring_cost_share_Y 0.020; labour_share 0.645; wh_over_MPL 0.968; z_over_MPL 0.635; leisure_over_MPL 0.528; z_over_wh 0.656; fundamental_surplus 0.365; feasible True

## Original calibration in the model folder (brief §3, record)

- tex: I_Y 0.2000; h 0.2000; U 0.0600; b_over_wh 0.4700; kappa_over_wh 0.2000; labour_share 0.6000; beta 0.9840; theta 3.4800; alpha 0.3333; delta 0.0250; s 0.1200; m 0.6600; omega 0.7200; varsig 0.7200; g_x 0.0050; mu 0.0000
- code: h 0.2500; U 0.0600; beta 0.9840; theta 2.3000; b 0.1000; kappa 0.0600; s 0.1200; m 0.6600; omega 0.7200; varsig 0.4500; g_x 0.0050; mu 0.0000; rho_a 0.9860

## Open for debate (brief §10)

- Leisure in the outside option: with log utility and bargained hours the leisure lost by working is about 0.55–0.6 of the marginal product of a worker, which limits the benefit b (brief §4, §10.1). (open)
- Bargained hours are inefficiently low when α > 0, the (1 − α)² factor (§10.2). (note)
- Full participation: the model has no out-of-the-labour-force state; three-state CPS flows and JOLTS are published for a version with a participation margin (§10.3, D1). (open)
- Volatility puzzle: with Nash bargaining the model gives too little unemployment volatility from TFP alone (Shimer 2005); the fundamental surplus fraction governs it (Ljungqvist and Sargent 2017) (§10.4). (open)
- Separations are exogenous; they matter in recessions (Elsby, Michaels and Solon 2009; Fujita and Ramey 2009) (§10.5). (open)
- Constant matching elasticity ω (Cobb–Douglas) (§10.6). (open)
- Labour share of the model (about 0.66 with α = 1/3) against the data; measurement of proprietors' income (§10.7). (open)
- Vacancy data: JOLTS from December 2000 only; Barnichon's index is scaled to JOLTS, so v is used for cyclical moments and p^J pins the level (§10.8). (open)
- Alternatives to Hosios: a hiring-cost target, a labour-share target, or Hagedorn–Manovskii (§10.9, D4). (kept)
- Hours per worker 0.33 (n = employment rate) against total hours 0.2 in the RBC (§10.10, D2). (decided (D2))
