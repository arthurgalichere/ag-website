# Data dictionary: nominal NIPA series and price indexes

Files: us-nipa-nominal-prices.csv and .mat (generated 2026-12-24T23:10:46+00:00 UTC), 1947Q1 to 2026Q3, quarterly, seasonally adjusted. Source: BEA, National Income and Product Accounts, via FRED; author's calculations. Dates are the first day of the quarter.

Real value = nominal value / price index × 100, in 2017 dollars. Real components do not add up; for a sum of components use the aggregates below, whose price is a Fisher index. Test on total PCE: the Fisher index of its three components against BEA's own deflator, quarterly inflation: correlation 0.99999, mean difference +0.00027, largest 0.014 percentage points.

| column | series | units | construction |
|---|---|---|---|
| gdp_nominal | Gross domestic product | Billions of dollars, annual rate | as published (GDP) |
| gdp_price | Gross domestic product | Index, 2017 = 100 | nominal value / chain-type quantity (GDP / GDPC1) |
| pce_nominal | Personal consumption expenditures | Billions of dollars, annual rate | as published (PCEC) |
| pce_price | Personal consumption expenditures | Index, 2017 = 100 | nominal value / chain-type quantity (PCEC / PCECC96) |
| pce_durables_nominal | PCE, durable goods | Billions of dollars, annual rate | as published (PCDG) |
| pce_durables_price | PCE, durable goods | Index, 2017 = 100 | nominal value / chain-type quantity (PCDG / DDURRA3Q086SBEA) |
| pce_nondurables_nominal | PCE, nondurable goods | Billions of dollars, annual rate | as published (PCND) |
| pce_nondurables_price | PCE, nondurable goods | Index, 2017 = 100 | nominal value / chain-type quantity (PCND / DNDGRA3Q086SBEA) |
| pce_services_nominal | PCE, services | Billions of dollars, annual rate | as published (PCESV) |
| pce_services_price | PCE, services | Index, 2017 = 100 | nominal value / chain-type quantity (PCESV / DSERRA3Q086SBEA) |
| gpdi_nominal | Gross private domestic investment | Billions of dollars, annual rate | as published (GPDI) |
| gpdi_price | Gross private domestic investment | Index, 2017 = 100 | nominal value / chain-type quantity (GPDI / GPDIC1) |
| nonresidential_nominal | Private fixed investment, nonresidential | Billions of dollars, annual rate | as published (PNFI) |
| nonresidential_price | Private fixed investment, nonresidential | Index, 2017 = 100 | nominal value / chain-type quantity (PNFI / A008RA3Q086SBEA) |
| structures_nominal | Private fixed investment, nonresidential structures | Billions of dollars, annual rate | as published (B009RC1Q027SBEA) |
| structures_price | Private fixed investment, nonresidential structures | Index, 2017 = 100 | nominal value / chain-type quantity (B009RC1Q027SBEA / B009RA3Q086SBEA) |
| equipment_nominal | Private fixed investment, equipment | Billions of dollars, annual rate | as published (Y033RC1Q027SBEA) |
| equipment_price | Private fixed investment, equipment | Index, 2017 = 100 | nominal value / chain-type quantity (Y033RC1Q027SBEA / Y033RA3Q086SBEA) |
| ipp_nominal | Private fixed investment, intellectual property products | Billions of dollars, annual rate | as published (Y001RC1Q027SBEA) |
| ipp_price | Private fixed investment, intellectual property products | Index, 2017 = 100 | nominal value / chain-type quantity (Y001RC1Q027SBEA / Y001RA3Q086SBEA) |
| residential_nominal | Private fixed investment, residential | Billions of dollars, annual rate | as published (PRFI) |
| residential_price | Private fixed investment, residential | Index, 2017 = 100 | nominal value / chain-type quantity (PRFI / A011RA3Q086SBEA) |
| pce_nds_nominal | PCE, nondurable goods plus services | Billions of dollars, annual rate | sum of pce_nondurables and pce_services |
| pce_nds_price | PCE, nondurable goods plus services | Index, 2017 = 100 | chained Fisher index of pce_nondurables and pce_services |
| fixed_investment_nominal | Private fixed investment | Billions of dollars, annual rate | sum of nonresidential and residential |
| fixed_investment_price | Private fixed investment | Index, 2017 = 100 | chained Fisher index of nonresidential and residential |
| equipment_ipp_nominal | Equipment plus intellectual property products | Billions of dollars, annual rate | sum of equipment and ipp |
| equipment_ipp_price | Equipment plus intellectual property products | Index, 2017 = 100 | chained Fisher index of equipment and ipp |
| gpdi_durables_nominal | Gross private domestic investment plus PCE durable goods | Billions of dollars, annual rate | sum of gpdi and pce_durables |
| gpdi_durables_price | Gross private domestic investment plus PCE durable goods | Index, 2017 = 100 | chained Fisher index of gpdi and pce_durables |

© Arthur Galichère, arthurgalichere.com
