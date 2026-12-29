# Data dictionary: nk-model.json

File: https://arthurgalichere.com/assets/data/economics/us/nk-model.json (generated 2026-12-29T20:07:28+00:00 UTC). Missing values are JSON null. Dates are the first day of the period (quarter, month or year). When a series exists in several versions, one row covers them, with a placeholder in the path: . First and last dates marked (varies) differ across those versions.

## Series

| path | meaning | units | transformation | first | last | n |
|---|---|---|---|---|---|---|
| series.y_hp |  |  |  | 1954-07-01 | 2026-07-01 | 289 |
| series.yh_hp |  |  |  | 1954-07-01 | 2026-07-01 | 289 |
| series.infl_hp |  |  |  | 1954-07-01 | 2026-07-01 | 289 |
| series.ff_hp |  |  |  | 1954-07-01 | 2026-07-01 | 289 |
| series.infl |  |  |  | 1954-07-01 | 2026-07-01 | 289 |
| series.ff |  |  |  | 1954-07-01 | 2026-07-01 | 289 |

## Other blocks (statistics, tables, settings)

Values shown for the first version when a block repeats (placeholders as above).

| path | content |
|---|---|
| dashboard | str: nk-model |
| country | values: code = US, name = United States |
| generated_at_utc | str: 2026-12-29T20:07:28+00:00 |
| data_generated_at_utc | str: 2026-12-29T02:33:30+00:00 |
| recessions | recession dates (peak, trough) used to shade the charts |
| means | values: infl = 3.1717, ff = 4.5939 |
| calibration.rho | values: a = 0.7383213245344677, th = 0.8159373073562596, z = 0.8765127608850439, nu = 0.0 |
| calibration.sd | values: a = 0.7529114003458122, th = 5.91314370380097, z = 1.7527303427908816, nu = 3.1936967047844522 |
| calibration.pricing | str: calvo |
| calibration.measure | str: demeaned |
| calibration.sample | list: 1954-07-01, 2026-07-01 |
| sources | values: y_hp = U.S. Bureau of Economic Analysis via FRED; population: BEA (B230RC0Q173SBEA); author's calculation, infl = U.S. Bureau of Economic Analysis (GDPDEF) via FRED; author's calculation, ff = Board of Governors of the Federal Reserve System via FRED, yh_hp = U.S. Bureau of Labor Statistics  … |
