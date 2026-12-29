# Data dictionary: economic growth and development

Generated 2026-12-29T20:10:01+00:00 UTC. Annual data. Country codes: ISO 3166-1 alpha-3.

**world-gdp-per-capita-pwt.csv** (Penn World Table 11.0 and 10.01, see `pwt_version`)
- gdp_per_capita_rgdpna: real GDP at constant national prices over population, in 2021 USD (11.0) or 2017 USD (10.01); level at purchasing power parity in the base year, growth of the national accounts. The measure used on the pages.
- gdp_per_capita_rgdpe: expenditure-side real GDP at chained PPPs over population, same units.
- population_millions; labour_share: share of labour compensation in GDP (labsh).

**world-gdp-per-capita-maddison.csv** (Maddison Project Database 2023)
- gdp_per_capita_2011_usd: real GDP per capita, 2011 USD at purchasing power parity.

**world-development-indicators.csv** (World Bank, World Development Indicators)
- growth_*: growth of real GDP per capita, percent a year (world, advanced economies, other economies): 100 × the change of ln(total GDP in 2015 USD / total population) of the group, over the countries with data in both years; author's calculation. Advanced economies: USA, CAN, AUT, BEL, DNK, FIN, FRA, DEU, GRC, ISL, IRL, ITA, LUX, NLD, NOR, PRT, ESP, SWE, CHE, GBR, AUS, JPN, NZL, SGP, KOR, HKG, ISR.
- poverty_300, _420, _830: percent of the world population living on less than $3.00, $4.20 and $8.30 a day (2021 PPP); people_300_millions: the first rate times world population, author's calculation.
- life_expectancy_*: years; child_mortality_*: deaths under age 5 per 1,000 live births; wld world, hic high income, lmy low and middle income, lic low income.

**world-development-accounting.csv** (author's calculations from the PWT; relative to the United States = 1)
- capital_per_person: capital services at current PPPs (ck) per person; observed_output: rgdpna per person; predicted_output: capital_per_person^(1/3); implied_tfp: observed / predicted output.

**world-growth-facts.csv** (author's calculations from the PWT)
- gdp_pc_1960, gdp_pc_last: GDP per capita (rgdpna) in 1960 and in last_year; growth_1960_last, growth_1970_2010: average annual growth, 100 × ln(ratio) / years.
- investment_rate_mean, depreciation_mean: averages of csh_i and delta from 1980 to last_year (countries with all years; countries where investment exceeds GDP on average are left out); population_1970 in millions.

Please cite the original sources: Feenstra, Inklaar and Timmer (2015), American Economic Review 105(10), 3150-3182; Bolt and van Zanden (2024), Journal of Economic Surveys, and the original papers of each country listed in that database when the data are shown in a figure; World Bank.

© Arthur Galichère, arthurgalichere.com
