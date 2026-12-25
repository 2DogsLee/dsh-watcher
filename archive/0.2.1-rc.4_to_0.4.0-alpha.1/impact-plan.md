# DSH 升级预告：dsh-v0.2.1-rc.4 → dsh-v0.4.0-alpha.1

生成时间：2026-12-25T05:28:16.729Z

- 报告：`archive/0.2.1-rc.4_to_0.4.0-alpha.1/report.json`
- registry: 2 个插件

## 一句话结论

**有 11 处必须处理**（相关命中 1641 条；另有 1630 条低优先/待复核）。

报告总计数：info=4441，breaking=2183，relevant=1043，warning=1315

## 必须处理（相关 breaking 与应对）

| 影响面 | 变更 | 具体改动 | 应对步骤 | 体检项 |
|---|---|---|---|---|
| example-my-client-plugin | `exports-map-changed` | `packages/client/modules/package.json` — package.json exports 字段变化，请人工确认入口路径 | 1. 入口路径变化：确认 import 路径仍有效（子路径可能被合并进根入口），改完重装。 | C3 |
| example-my-client-plugin | `package-removed` | `packages/client/ui-primitives` — 包被移除或不再是独立包 | 1. 在 To 版官方 checkout 里找替代：`git -C <checkout> grep -l "<关键词>" <to> -- packages` 或看 `packages/**/package.json` 的 name 集合。 2. 若你的声明/代码仍引用它：删除该行或换替代包；声明层同时看 audit-local 的 C3/C5/C6。 | C3 / C5 / C6 |
| example-my-preset | `exports-map-changed` | `packages/subagent/tool-subagent-control/package.json` — package.json exports 字段变化，请人工确认入口路径 | 1. 入口路径变化：确认 import 路径仍有效（子路径可能被合并进根入口），改完重装。 | C3 |
| example-my-preset | `doc-removed` | `docs/subsystems/office-to-pdf.md` — 契约文档被删除/改名 | 1. 契约文档被删/改名：在 To 版 docs/ 下找新路径，读迁移说明。 | - |
| example-my-preset | `doc-removed` | `docs/subsystems/office-to-pdf.zh.md` — 契约文档被删除/改名 | 1. 契约文档被删/改名：在 To 版 docs/ 下找新路径，读迁移说明。 | - |
| example-my-preset | `doc-removed` | `docs/subsystems/workflow.md` — 契约文档被删除/改名 | 1. 契约文档被删/改名：在 To 版 docs/ 下找新路径，读迁移说明。 | - |
| example-my-preset | `doc-removed` | `docs/subsystems/workflow.zh.md` — 契约文档被删除/改名 | 1. 契约文档被删/改名：在 To 版 docs/ 下找新路径，读迁移说明。 | - |
| example-my-preset | `config-field-type-changed` | `config:@deepseek-ai/dsh-system-prompt` — 配置字段类型变化: personaPrefix: ?string -> Volatile<string> | 1. 字段类型变化：按新类型改写 YAML 值；改完重装 bundle 并用花名册诊断确认不再是 loading 失败。 | C3 / drift 脚本 |
| example-my-preset | `config-field-type-changed` | `config:@deepseek-ai/dsh-system-prompt` — 配置字段类型变化: personaSuffix: ?string -> Volatile<string> | 1. 字段类型变化：按新类型改写 YAML 值；改完重装 bundle 并用花名册诊断确认不再是 loading 失败。 | C3 / drift 脚本 |
| example-my-preset | `config-field-removed` | `config:@deepseek-ai/dsh-tool-ralph` — 配置字段被删除: subagentProvider（cordis.yml 里写这些字段将失效） | 1. 配置字段已删除：改用新字段（先在 audit-local C3 之后跑 audit-preset-drift 校验字段名），改完重装 bundle。 | C3 / drift 脚本 |
| example-my-preset | `config-field-removed` | `config:@deepseek-ai/dsh-tool-subagent` — 配置字段被删除: modelSelectionSettings（cordis.yml 里写这些字段将失效） | 1. 配置字段已删除：改用新字段（先在 audit-local C3 之后跑 audit-preset-drift 校验字段名），改完重装 bundle。 | C3 / drift 脚本 |

## 符号级 / 待复核（用 scan-plugin.ps1 扫源码确认）

声明型插件（kind=declaration）不直接引用内部导出，ast-* 类变更多为噪声；源码型插件需要逐条看源码扫描结果。

- [info] `doc-added` docs/subsystems/account.md — 新增文档
- [info] `doc-added` docs/subsystems/account.zh.md — 新增文档
- [warning] `doc-major-rewrite` docs/subsystems/boot.md — 行数 335 -> 679（103%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/boot.zh.md — 行数 335 -> 679（103%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/computer-use.md — 行数 36 -> 236（556%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/computer-use.zh.md — 行数 36 -> 236（556%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/credentials.md — 行数 385 -> 260（32%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/credentials.zh.md — 行数 385 -> 260（32%），可能存在行为级变更，建议人工复核
- [info] `doc-added` docs/subsystems/exec-host.md — 新增文档
- [info] `doc-added` docs/subsystems/exec-host.zh.md — 新增文档
- [warning] `doc-major-rewrite` docs/subsystems/filesystem.md — 行数 445 -> 628（41%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/filesystem.zh.md — 行数 445 -> 628（41%），可能存在行为级变更，建议人工复核
- [info] `doc-added` docs/subsystems/forge.md — 新增文档
- [info] `doc-added` docs/subsystems/forge.zh.md — 新增文档
- [info] `doc-added` docs/subsystems/im.md — 新增文档
- [info] `doc-added` docs/subsystems/im.zh.md — 新增文档
- [info] `doc-added` docs/subsystems/liveshare.md — 新增文档
- [info] `doc-added` docs/subsystems/liveshare.zh.md — 新增文档
- [warning] `doc-major-rewrite` docs/subsystems/mcp.md — 行数 94 -> 251（167%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/mcp.zh.md — 行数 94 -> 251（167%），可能存在行为级变更，建议人工复核
- [info] `doc-added` docs/subsystems/office-kit.md — 新增文档
- [info] `doc-added` docs/subsystems/office-kit.zh.md — 新增文档
- [warning] `doc-major-rewrite` docs/subsystems/otel.md — 行数 30 -> 75（150%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/otel.zh.md — 行数 30 -> 75（150%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/ptc-runtime.md — 行数 216 -> 292（35%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/ptc-runtime.zh.md — 行数 216 -> 292（35%），可能存在行为级变更，建议人工复核
- [info] `doc-added` docs/subsystems/read-aloud.md — 新增文档
- [info] `doc-added` docs/subsystems/read-aloud.zh.md — 新增文档
- [warning] `doc-major-rewrite` docs/subsystems/sandbox.md — 行数 178 -> 237（33%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/sandbox.zh.md — 行数 178 -> 237（33%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/schedule.md — 行数 449 -> 242（46%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/schedule.zh.md — 行数 449 -> 242（46%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/session.md — 行数 1145 -> 1657（45%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/session.zh.md — 行数 1147 -> 1657（44%），可能存在行为级变更，建议人工复核
- [info] `doc-added` docs/subsystems/shared-texture.md — 新增文档
- [info] `doc-added` docs/subsystems/shared-texture.zh.md — 新增文档
- [warning] `doc-major-rewrite` docs/subsystems/slots.md — 行数 156 -> 231（48%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/slots.zh.md — 行数 158 -> 231（46%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/token-meter.md — 行数 86 -> 126（47%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/token-meter.zh.md — 行数 86 -> 126（47%），可能存在行为级变更，建议人工复核
- …（其余 1590 条见 report.md）

## 升级演练（静态报告覆盖不到的部分）

```powershell
# 1) 升级前存基线：runtime 包清单 + 当前挂载链路
node scripts/audit-local.mjs
# 2) 升级后立即重跑：C6 自动 diff 出内核删了哪些包
node scripts/audit-local.mjs --report <本报告 report.json> --registry registry.json
# 3) 花名册仍报加载失败时：悬停卡片拿诊断，对照 docs/runtime-audit.md 的故障表
```

体检项速查：C1 manifest 半持久化 / C2 补丁层遮蔽 / C3 插件名解析 / C4 workflowEngine provider / C5 已知废弃 / C6 内核删包 / C7 注册表交叉。

> 本文件由 `scripts/prepare-impact.mjs` 生成；应对步骤是启发式指引，替代 API 需以上游代码/文档为证据，不在此猜测。
