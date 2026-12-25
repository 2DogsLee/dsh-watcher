# DSH 升级预告：dsh-v0.2.2-rc.5 → dsh-v0.4.0-alpha.1

生成时间：2026-12-24T01:12:42.553Z

- 报告：`archive\0.2.2-rc.5_to_0.4.0-alpha.1\report.json`
- registry: 5 个插件

## 一句话结论

**有 9 处必须处理**（相关命中 2154 条；另有 2145 条低优先/待复核）。

报告总计数：warning=942，relevant=994，info=2793，breaking=1920

## 必须处理（相关 breaking 与应对）

| 影响面 | 变更 | 具体改动 | 应对步骤 | 体检项 |
|---|---|---|---|---|
| dsh-md-viewer-large | `exports-map-changed` | `packages/client/modules/package.json` — package.json exports 字段变化，请人工确认入口路径 | 1. 入口路径变化：确认 import 路径仍有效（子路径可能被合并进根入口），改完重装。 | C3 |
| dsh-md-viewer-large | `package-removed` | `packages/client/ui-primitives` — 包被移除或不再是独立包 | 1. 在 To 版官方 checkout 里找替代：`git -C <checkout> grep -l "<关键词>" <to> -- packages` 或看 `packages/**/package.json` 的 name 集合。 2. 若你的声明/代码仍引用它：删除该行或换替代包；声明层同时看 audit-local 的 C3/C5/C6。 | C3 / C5 / C6 |
| my-agent-presets | `package-removed` | `packages/experimental/tool-ralph` — 包被移除或不再是独立包 | 1. 在 To 版官方 checkout 里找替代：`git -C <checkout> grep -l "<关键词>" <to> -- packages` 或看 `packages/**/package.json` 的 name 集合。 2. 若你的声明/代码仍引用它：删除该行或换替代包；声明层同时看 audit-local 的 C3/C5/C6。 | C3 / C5 / C6 |
| dsh-cron | `exports-map-changed` | `packages/host/webserver/package.json` — package.json exports 字段变化，请人工确认入口路径 | 1. 入口路径变化：确认 import 路径仍有效（子路径可能被合并进根入口），改完重装。 | C3 |
| my-agent-presets | `package-removed` | `packages/workflow/tool-workflow` — 包被移除或不再是独立包 | 1. 在 To 版官方 checkout 里找替代：`git -C <checkout> grep -l "<关键词>" <to> -- packages` 或看 `packages/**/package.json` 的 name 集合。 2. 若你的声明/代码仍引用它：删除该行或换替代包；声明层同时看 audit-local 的 C3/C5/C6。 | C3 / C5 / C6 |
| my-agent-presets | `package-removed` | `packages/workflow/workflow-ptc` — 包被移除或不再是独立包 | 1. 在 To 版官方 checkout 里找替代：`git -C <checkout> grep -l "<关键词>" <to> -- packages` 或看 `packages/**/package.json` 的 name 集合。 2. 若你的声明/代码仍引用它：删除该行或换替代包；声明层同时看 audit-local 的 C3/C5/C6。 | C3 / C5 / C6 |
| my-agent-presets | `doc-removed` | `docs/subsystems/workflow.md` — 契约文档被删除/改名 | 1. 契约文档被删/改名：在 To 版 docs/ 下找新路径，读迁移说明。 | - |
| my-agent-presets | `doc-removed` | `docs/subsystems/workflow.zh.md` — 契约文档被删除/改名 | 1. 契约文档被删/改名：在 To 版 docs/ 下找新路径，读迁移说明。 | - |
| my-agent-presets | `config-scope-removed` | `config:@deepseek-ai/dsh-tool-ralph` — 该包从配置目录移除，其 cordis.yml config 块不再可用 | 1. 整块 config 作用域不可用：从你的组合文件里删除该块；若其中字段仍需要，在 To 版找承载它的包。 | C2 / C3 |

## 符号级 / 待复核（用 scan-plugin.ps1 扫源码确认）

声明型插件（kind=declaration）不直接引用内部导出，ast-* 类变更多为噪声；源码型插件需要逐条看源码扫描结果。

- [info] `doc-added` docs/subsystems/account.md — 新增文档
- [info] `doc-added` docs/subsystems/account.zh.md — 新增文档
- [warning] `doc-major-rewrite` docs/subsystems/boot.md — 行数 480 -> 679（41%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/boot.zh.md — 行数 480 -> 679（41%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/computer-use.md — 行数 100 -> 236（136%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/computer-use.zh.md — 行数 100 -> 236（136%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/credentials.md — 行数 410 -> 260（37%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/credentials.zh.md — 行数 410 -> 260（37%），可能存在行为级变更，建议人工复核
- [info] `doc-added` docs/subsystems/exec-host.md — 新增文档
- [info] `doc-added` docs/subsystems/exec-host.zh.md — 新增文档
- [warning] `doc-major-rewrite` docs/subsystems/forge.md — 行数 1780 -> 2763（55%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/forge.zh.md — 行数 1781 -> 2765（55%），可能存在行为级变更，建议人工复核
- [info] `doc-added` docs/subsystems/im.md — 新增文档
- [info] `doc-added` docs/subsystems/im.zh.md — 新增文档
- [warning] `doc-major-rewrite` docs/subsystems/mcp.md — 行数 173 -> 251（45%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/mcp.zh.md — 行数 173 -> 251（45%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/otel.md — 行数 30 -> 75（150%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/otel.zh.md — 行数 30 -> 75（150%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/ptc-runtime.md — 行数 222 -> 292（32%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/ptc-runtime.zh.md — 行数 222 -> 292（32%），可能存在行为级变更，建议人工复核
- [info] `doc-added` docs/subsystems/read-aloud.md — 新增文档
- [info] `doc-added` docs/subsystems/read-aloud.zh.md — 新增文档
- [warning] `doc-major-rewrite` docs/subsystems/session.md — 行数 1243 -> 1657（33%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/session.zh.md — 行数 1245 -> 1657（33%），可能存在行为级变更，建议人工复核
- [info] `doc-added` docs/subsystems/shared-texture.md — 新增文档
- [info] `doc-added` docs/subsystems/shared-texture.zh.md — 新增文档
- [warning] `doc-major-rewrite` docs/subsystems/slots.md — 行数 175 -> 231（32%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/slots.zh.md — 行数 177 -> 231（31%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/tools.md — 行数 767 -> 1045（36%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/tools.zh.md — 行数 767 -> 1046（36%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/web-client.md — 行数 61 -> 97（59%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/web-client.zh.md — 行数 61 -> 97（59%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/web-server.md — 行数 281 -> 512（82%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/web-server.zh.md — 行数 281 -> 512（82%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/working-directory.md — 行数 68 -> 112（65%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/working-directory.zh.md — 行数 68 -> 112（65%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/workspace.md — 行数 608 -> 855（41%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/workspace.zh.md — 行数 608 -> 855（41%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/worktrees.md — 行数 148 -> 699（372%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/worktrees.zh.md — 行数 148 -> 699（372%），可能存在行为级变更，建议人工复核
- …（其余 2105 条见 report.md）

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
