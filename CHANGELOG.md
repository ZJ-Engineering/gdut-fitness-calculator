# Changelog / 更新日志

All notable changes to this project will be documented in this file.

## [1.0.1] - 2026-12-23

### Changed / 变更
- Sanitized `project.config.json` by replacing the personal WeChat Mini Program AppID with `touristappid` for safe open-source distribution and out-of-the-box DevTools import.
- Added bilingual (Chinese / English) `README.md`, `LICENSE` (MIT), `CHANGELOG.md`, `TEST_RESULTS.md`, and GitHub Actions CI workflow (`.github/workflows/test.yml`).

### Fixed / 修复
- Added defensive null/empty URL check in `pages/index/index.js` (`copyReference`) to avoid calling `wx.setClipboardData` with an undefined URL.

### Tests / 测试
- Extended `tests/page.test.js` with edge-case tests for grade switching (`onGradeChange`) and safe clipboard URL handling (`copyReference`).

## [1.0.0] - 2026-11-10

### Added / 新增
- Initial WeChat native Mini Program implementation for Chinese undergraduate physical fitness score estimation based on the published *National Student Physical Health Standard (2014 Revision)*.
- Pure calculation engine (`utils/scoring.js`) covering male/female × freshman-sophomore/junior-senior tables, BMI, standard weighted score (0–100), strength/endurance bonus (up to +20), and grade classification.
- Automated Node.js test suites (`tests/scoring.test.js`, `tests/page.test.js`, `tests/table-audit.test.js` with 470 threshold checks in `tests/gdut-standard.fixture.json`).
