# Test Results / 测试记录

## Test Suites / 测试套件

| Test File | Coverage / 覆盖内容 | Command / 运行命令 |
| --- | --- | --- |
| `tests/scoring.test.js` | Perfect scores (120 pts) across 4 gender/grade groups, tier boundaries, male pull-up gaps, mixed weighted totals (60/80/90 boundaries), all strength & endurance bonus thresholds, BMI rounding boundaries, invalid/empty/NaN input rejection | `node tests/scoring.test.js` |
| `tests/page.test.js` | Page input handling, real-time calculation, 0–59 seconds validation, gender switch field reset, negative sit-and-reach input, clear all, grade change (`onGradeChange`), safe clipboard guard (`copyReference`) | `node tests/page.test.js` |
| `tests/table-audit.test.js` | Independent audit of all 470 scoring thresholds against `tests/gdut-standard.fixture.json` | `node tests/table-audit.test.js` |

## Current Verification Status / 当前验证状态

- **Local automated test execution (2026-12-23, Windows, Node.js v20.13.1)**:
  - `node tests/scoring.test.js`: **PASS** (`scoring tests passed`, exit code `0`)
  - `node tests/page.test.js`: **PASS** (`页面交互测试通过`, exit code `0`) — verified all v1.0.1 cases including `onGradeChange` and the `copyReference` URL guard
  - `node tests/table-audit.test.js`: **PASS** (`GDUT official table audit passed: 470 thresholds`, exit code `0`)
- **Configuration & privacy check (2026-12-23)**: Confirmed `project.config.json` keeps `"appid": "touristappid"` with no personal AppID, secrets, or local absolute paths committed.
- **Static & algorithm review (2026-12-23)**: Audited `utils/scoring.js` and `pages/index/index.js` against the 2014 National Student Physical Health Standard weights (BMI 15%, lung 15%, 50m 20%, sit-and-reach 10%, standing long jump 10%, strength 10%, endurance 20%) and integer-hundredths total calculation.
- **How to run locally or in CI**: Run the three `node tests/...` commands above in any environment with Node.js 18+, or push to GitHub to trigger `.github/workflows/test.yml` automatically.
- **Device verification**: Previous v1.0.0 build was compiled in WeChat DevTools and verified on-device for basic input/calculation/animation; final re-verification in WeChat DevTools is recommended after the v1.0.1 edits before publishing.
