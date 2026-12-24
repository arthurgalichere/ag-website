# Data dictionary: nk-shocks.json

File: https://arthurgalichere.com/assets/data/economics/us/nk-shocks.json (generated 2026-12-24T23:03:21+00:00 UTC). Missing values are JSON null. Dates are the first day of the period (quarter, month or year). When a series exists in several versions, one row covers them, with a placeholder in the path: . First and last dates marked (varies) differ across those versions.

## Series

| path | meaning | units | transformation | first | last | n |
|---|---|---|---|---|---|---|
| series.a | Technology |  |  | 1954-07-01 | 2026-07-01 | 289 |
| series.th | Labour preference |  |  | 1954-07-01 | 2026-07-01 | 289 |
| series.z | Demand |  |  | 1954-07-01 | 2026-07-01 | 289 |
| series.nu | Monetary policy |  |  | 1954-07-01 | 2026-07-01 | 289 |
| series.e_a |  |  |  | 1954-10-01 | 2026-07-01 | 288 |
| series.e_th |  |  |  | 1954-10-01 | 2026-07-01 | 288 |
| series.e_z |  |  |  | 1954-10-01 | 2026-07-01 | 288 |
| series.e_nu |  |  |  | 1954-10-01 | 2026-07-01 | 288 |
| series.yh_hp |  |  |  | 1954-07-01 | 2026-07-01 | 289 |
| series.tfp_util_hp |  |  |  | 1954-07-01 | 2026-07-01 | 289 |

## Other blocks (statistics, tables, settings)

Values shown for the first version when a block repeats (placeholders as above).

| path | content |
|---|---|
| dashboard | str: nk-shocks |
| country | values: code = US, name = United States |
| generated_at_utc | str: 2026-12-24T23:03:21+00:00 |
| data_generated_at_utc | str: 2026-12-10T22:36:42+00:00 |
| recessions | recession dates (peak, trough) used to shade the charts |
| structural | values: beta = 0.99, sigma = 1.0, eta = 5.0, eps = 11.0, omega = 75.0, xi = 0.7, phi_pi = 1.5, phi_y = 0.125 |
| notes_rho | values: a = 0.9, th = 0.9, z = 0.5, nu = 0.0 |
| labels | values: a = Technology, th = Labour preference, z = Demand, nu = Monetary policy |
| identification.rho | values: a = 0.9, th = 0.9, z = 0.5, nu = 0.0 |
| identification.columns.a | list: 0.9781204522155552, -0.1584618362474998, -0.2404276978443053 |
| identification.columns.th | list: -0.16302007536925922, 0.026410306041249963, 0.04007128297405087 |
| identification.columns.z | list: 0.22849570964562152, 0.3571901814714865, 0.5643472359129326 |
| identification.columns.nu | list: -0.43306112348428605, -0.34187082405345215, 0.43306112348428605 |
| identification.ratio | list: -5.999999999999999, -6.000000000000001, -6.000000000000002 |
| identification.det_three | float: -1.0606165741262893e-17 |
| fixed_point.path | table of 8 rows; fields: iteration, a, th, z, nu |
| fixed_point.rho | values: a = 0.7383213245344677, th = 0.8158890754762504, z = 0.8765073985145366, nu = 0.0 |
| fixed_point.iterations | int: 7 |
| matrix.rows | list: y, yh, pi, R |
| matrix.columns | list: a, th, z, nu |
| properties.a | values: sd_state = 1.113421327747276, rho = 0.7383213245344677, rho_se = 0.03994539362657339, rho_used = 0.7383213245344677, rho_notes = 0.9, sd_innov = 0.7529114003458122, skew = 0.33722882680066996, ex_kurt = 2.255789823259658, jb_p = 3.58906339452271e-15, innov_ar1 = 0.0679841827908405, mean_inno … |
| properties.th | values: sd_state = 10.319112396976072, rho = 0.8158890754898683, rho_se = 0.03383028690361932, rho_used = 0.8158890754762504, rho_notes = 0.9, sd_innov = 5.91366094206003, skew = 6.645937679781429, ex_kurt = 79.96642509639489, jb_p = 0.0, innov_ar1 = 0.10145632364478693, mean_innov_rec = 6.647394511 … |
| properties.z | values: sd_state = 3.720227007974656, rho = 0.8765073983995839, rho_se = 0.027813862645802028, rho_used = 0.8765073985145366, rho_notes = 0.5, sd_innov = 1.7528769071937327, skew = -0.7680608862161059, ex_kurt = 12.742413455010153, jb_p = 0.0, innov_ar1 = 0.0883357523749229, mean_innov_rec = -2.4100 … |
| properties.nu | values: sd_state = 3.188579216997337, rho = 0.7805232808778655, rho_se = 0.036984554238190456, rho_used = 0.0, rho_notes = 0.0, sd_innov = 3.194017639404845, skew = -0.7500597359340052, ex_kurt = 1.5926308587750366, jb_p = 3.362273276939523e-13, innov_ar1 = 0.7804867873286011, mean_innov_rec = -0.01 … |
| correlations.threshold | float: 0.11785113019775793 |
| correlations.n | int: 288 |
| technology_check | values: n = 289, start = 1954-07-01, end = 2026-07-01, corr = 0.45962622512116863, sd_yh = 1.113421327747276, sd_tfp = 0.9323856546077431, ar1_yh = 0.7383213245344677, ar1_tfp = 0.6630023818674462, corr_y_yh = 0.2382780361727977, corr_y_tfp = -0.1288843036462997 |
| robustness | table of 7 rows; fields: label, converged, n, rho, nu_ar1, sd_innov, corr |
| zlb.rate | float: 0.25 |
| zlb.mean_nu | float: -2.9621992341110905 |
| romer | table of 10 rows; fields: label, quarter, sign, in_sample |
| calibration.rho | values: a = 0.7383213245344677, th = 0.8158890754762504, z = 0.8765073985145366, nu = 0.0 |
| calibration.sd | values: a = 0.7529114003458122, th = 5.91366094206003, z = 1.7528769071937327, nu = 3.194017639404845 |
| calibration.pricing | str: calvo |
| calibration.measure | str: demeaned |
| calibration.sample | list: 1954-07-01, 2026-07-01 |
| sources | values: y_hp = U.S. Bureau of Economic Analysis via FRED; population: BEA (B230RC0Q173SBEA); author's calculation, infl = U.S. Bureau of Economic Analysis (GDPDEF) via FRED; author's calculation, ff = Board of Governors of the Federal Reserve System via FRED, yh_hp = U.S. Bureau of Labor Statistics  … |
| downloads | values: csv = /downloads/economics/us/us-nk-shocks.csv, mat = /downloads/economics/us/us-nk-shocks.mat |
