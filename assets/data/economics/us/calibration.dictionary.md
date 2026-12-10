# Data dictionary: calibration.json

File: https://arthurgalichere.com/assets/data/economics/us/calibration.json (generated 2026-12-10T22:40:36+00:00 UTC). Missing values are JSON null. Dates are the first day of the period (quarter, month or year). When a series exists in several versions, one row covers them, with a placeholder in the path: . First and last dates marked (varies) differ across those versions.

## Series

| path | meaning | units | transformation | first | last | n |
|---|---|---|---|---|---|---|

## Other blocks (statistics, tables, settings)

Values shown for the first version when a block repeats (placeholders as above).

| path | content |
|---|---|
| dashboard | str: calibration |
| country | values: code = US, name = United States |
| generated_at_utc | str: 2026-12-10T22:40:36+00:00 |
| data_generated_at_utc | str: 2026-12-10T22:36:42+00:00 |
| models | table of 6 rows; fields: id, name, url |
| parameters | table of 34 rows; fields: id, group, symbol, name, models, digits, source, value, unit_code, freq, literature, roles |
| targets | table of 51 rows; fields: id, group, name, symbol, unit, models, definition, source, sample, digits, note, value |
| implied.gy | table of 18 rows; fields: id, symbol, name, formula, value, inputs, digits, unit_code, freq, used_by, literature, roles |
| implied.gx | table of 18 rows; fields: id, symbol, name, formula, value, inputs, digits, unit_code, freq, used_by, literature, roles |
| growth_bases.gy | values: label = Per-capita output growth (default), annual = 2.000977859, text = the average growth of real GDP per person, 1950 Q2–2026 Q3, the RBC models’ \(g_X\) (as King and Rebelo, 1999) |
| growth_bases.gx | values: label = TFP trend, annual = 1.622215868, text = the trend of measured TFP (Fernald, Hicks-neutral) divided by labour’s share, the alternative |
| implied_default | str: gy |
| lsm_choices | values: pJ = DFH daily filling rate, 78 working days (default until L5), omega = Shimer (2005): 0.72 (literature reference, D6; the regression is shown beside it), varsig = Hosios: ς = ω (D4), h = hours per worker / 112 hours (D2), b = effective UI replacement ratio (D3), samples = full samples (def … |
| model_values.stock | values: d_y = 0.1192, pd_annual = 15.03, dp_annual = 6.654, return_annual = 8.693 |
| model_values.rbc | values: hours = 0.2, k_y_annual = 1.783188, i_y = 0.214089, c_y = 0.785911, r_annual = 8.693108 |
| model_values.lsm | values: s = 0.1897639893, labour_share = 0.6463523664, z_over_MPL = 0.6575969412, x = 0.8059489883, I_Y = 0.2140894405 |
| papers | table of 11 rows; fields: id, cite, short, model_type, country, freq, sample, models_on_site |
