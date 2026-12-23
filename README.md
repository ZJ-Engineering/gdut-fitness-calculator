# 广工体测通 | GDUT Fitness Calculator (WeChat Mini Program)

[中文](#中文说明) | [English](#english-documentation)

---

## 中文说明

### 项目简介

**广工体测通**是一款零第三方依赖的微信原生小程序，依据公开的《国家学生体质健康标准（2014 年修订）》大学评分表，帮助本科生快速估算体测单项得分、BMI、附加分、总分与成绩等级。

> **免责声明**：本项目为独立开源学习工具，非广东工业大学官方应用；正式体测成绩、免测/缓测资格及评优评奖规则请以学校当年官方通知与教务系统为准。

### 核心功能

- **全维度评分**：支持男生 / 女生 × 大一大二 / 大三大四 4 套标准评分表。
- **实时本地估算**：覆盖 BMI（15%）、肺活量（15%）、50 米跑（20%）、坐位体前屈（10%，支持负数）、立定跳远（10%）、引体向上 / 一分钟仰卧起坐（10% + 最高 10 分附加分）、1000 米 / 800 米跑（20% + 最高 10 分附加分），总分上限 120 分。
- **防浮点误差设计**：内部以整数百分位累计标准分与附加分，避免 60 / 80 / 90 等级边界出现二进制浮点漂移。
- **纯本地运行**：所有体测数据仅在当前页面会话内本地计算，不上传服务器、不持久化存储。
- **内置自动化测试**：提供核心算法测试、页面交互模拟测试以及 470 项评分阈值核对测试。

### 目录结构

```text
.
├── app.js / app.json / app.wxss     # 小程序全局入口与样式
├── project.config.json              # 微信开发者工具配置（默认 touristappid）
├── pages/index/                     # 主页面（输入表单、实时结果展示、参考资料复制）
├── utils/scoring.js                 # 纯 JS 评分计算引擎（可独立于微信环境运行）
├── tests/
│   ├── gdut-standard.fixture.json   # 470 项公开评分阈值基准文件
│   ├── scoring.test.js              # 评分算法、附加分与边界测试
│   ├── page.test.js                 # 页面交互与输入校验测试
│   └── table-audit.test.js          # 评分表阈值一致性核对
├── .github/workflows/test.yml       # GitHub Actions 自动化测试
├── 资料核对记录.md                   # 公开评分标准来源核对记录
├── TEST_RESULTS.md                  # 测试覆盖范围与验证记录
├── CHANGELOG.md                     # 版本变更日志
└── LICENSE                          # MIT 开源许可证
```

### 安装与运行

#### 1. 在微信开发者工具中运行

1. 安装 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)。
2. 选择「导入项目」，目录指向本仓库根目录（包含 `app.json` 与 `project.config.json`）。
3. 仓库默认配置了 `touristappid`（游客模式），可直接导入编译预览；如需上传至微信公众平台，请替换为你自己的小程序 AppID（**切勿在仓库中提交 AppSecret**）。

#### 2. 运行本地自动化测试（需 Node.js 18+）

```bash
node tests/scoring.test.js
node tests/page.test.js
node tests/table-audit.test.js
```

### 已知问题与未来计划

- **已知限制**：
  - 公开评分表未明确连续值介于两档之间的取整细节，当前按「达到对应档位得分、低于最低档计 0 分」处理，BMI 四舍五入至一位小数后判档；临界值请以学校系统为准。
  - 未内置各高校特殊免测、缓测或个性化加分政策。
- **未来计划**：
  - 增加「目标分数反推」功能（输入目标总分，提示各单项还需提升多少）。
  - 提供独立 H5 网页版，方便非微信环境直接打开使用。
  - 补充真机界面截图与更多高校评分标准配置支持。

### 开源协议

本项目基于 [MIT License](LICENSE) 开源（Copyright © 2026 zj）。

---

## English Documentation

### Overview

**GDUT Fitness Calculator** is a zero-dependency native WeChat Mini Program that estimates Chinese undergraduate physical fitness test scores (BMI, individual item scores, bonus points, weighted total up to 120, and grade level) based on the published *National Student Physical Health Standard (2014 Revision)*.

> **Disclaimer**: This is an independent open-source utility and is not affiliated with Guangdong University of Technology (GDUT). Official scores and eligibility rules are governed by your university's official system.

### Features

- Supports Male / Female × Year 1–2 / Year 3–4 scoring tables.
- Covers BMI (15%), Vital Capacity (15%), 50m Sprint (20%), Sit-and-Reach (10%, negative values supported), Standing Long Jump (10%), Pull-ups / Sit-ups (10% + up to 10 bonus), and 1000m / 800m Run (20% + up to 10 bonus).
- Uses integer-hundredths accumulation internally to prevent floating-point drift at the 60 / 80 / 90 grade thresholds.
- Runs 100% locally with no backend or data upload.
- Includes standalone Node.js unit tests and a 470-threshold table audit fixture.

### Quick Start

1. **WeChat DevTools**: Import the repository root directory directly. `project.config.json` uses `touristappid` by default for safe previewing; replace it with your own AppID only if publishing to WeChat.
2. **Run Unit Tests (Node.js 18+)**:
   ```bash
   node tests/scoring.test.js
   node tests/page.test.js
   node tests/table-audit.test.js
   ```

### Known Limitations & Roadmap

- **Limitations**: Boundary rounding rules between adjacent table tiers are not explicitly specified in public tables; this calculator awards the highest achieved tier and rounds BMI to 1 decimal place.
- **Roadmap**: Reverse target-score planner, standalone web (H5) build, and multi-university configuration presets.

### License

Licensed under the [MIT License](LICENSE) (Copyright © 2026 zj).
