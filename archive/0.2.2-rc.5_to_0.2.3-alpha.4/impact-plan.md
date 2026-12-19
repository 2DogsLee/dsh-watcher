# DSH 升级预告：dsh-v0.2.2-rc.5 → dsh-v0.2.3-alpha.4

生成时间：2026-12-06T01:08:21.914Z

- 报告：`archive\0.2.2-rc.5_to_0.2.3-alpha.4\report.json`
- registry: 5 个插件

## 一句话结论

**有 3 处必须处理**（相关命中 1755 条；另有 1752 条低优先/待复核）。

报告总计数：info=2018，warning=666，relevant=937，breaking=1651

## 必须处理（相关 breaking 与应对）

| 影响面 | 变更 | 具体改动 | 应对步骤 | 体检项 |
|---|---|---|---|---|
| dsh-cron | `exports-map-changed` | `packages/api/session-controller/package.json` — package.json exports 字段变化，请人工确认入口路径 | 1. 入口路径变化：确认 import 路径仍有效（子路径可能被合并进根入口），改完重装。 | C3 |
| dsh-md-viewer-large | `exports-map-changed` | `packages/client/modules/package.json` — package.json exports 字段变化，请人工确认入口路径 | 1. 入口路径变化：确认 import 路径仍有效（子路径可能被合并进根入口），改完重装。 | C3 |
| dsh-md-viewer-large | `package-removed` | `packages/client/ui-primitives` — 包被移除或不再是独立包 | 1. 在 To 版官方 checkout 里找替代：`git -C <checkout> grep -l "<关键词>" <to> -- packages` 或看 `packages/**/package.json` 的 name 集合。 2. 若你的声明/代码仍引用它：删除该行或换替代包；声明层同时看 audit-local 的 C3/C5/C6。 | C3 / C5 / C6 |

## 符号级 / 待复核（用 scan-plugin.ps1 扫源码确认）

声明型插件（kind=declaration）不直接引用内部导出，ast-* 类变更多为噪声；源码型插件需要逐条看源码扫描结果。

- [info] `doc-added` docs/subsystems/account.md — 新增文档
- [info] `doc-added` docs/subsystems/account.zh.md — 新增文档
- [warning] `doc-major-rewrite` docs/subsystems/boot.md — 行数 480 -> 651（36%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/boot.zh.md — 行数 480 -> 651（36%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/computer-use.md — 行数 100 -> 147（47%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/computer-use.zh.md — 行数 100 -> 147（47%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/credentials.md — 行数 410 -> 260（37%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/credentials.zh.md — 行数 410 -> 260（37%），可能存在行为级变更，建议人工复核
- [info] `doc-added` docs/subsystems/environment.md — 新增文档
- [info] `doc-added` docs/subsystems/environment.zh.md — 新增文档
- [warning] `doc-major-rewrite` docs/subsystems/forge.md — 行数 1780 -> 2939（65%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/forge.zh.md — 行数 1781 -> 2941（65%），可能存在行为级变更，建议人工复核
- [info] `doc-added` docs/subsystems/im.md — 新增文档
- [info] `doc-added` docs/subsystems/im.zh.md — 新增文档
- [warning] `doc-major-rewrite` docs/subsystems/mcp.md — 行数 173 -> 251（45%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/mcp.zh.md — 行数 173 -> 251（45%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/ptc-runtime.md — 行数 222 -> 289（30%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/ptc-runtime.zh.md — 行数 222 -> 289（30%），可能存在行为级变更，建议人工复核
- [info] `doc-added` docs/subsystems/read-aloud.md — 新增文档
- [info] `doc-added` docs/subsystems/read-aloud.zh.md — 新增文档
- [info] `doc-added` docs/subsystems/shared-texture.md — 新增文档
- [info] `doc-added` docs/subsystems/shared-texture.zh.md — 新增文档
- [warning] `doc-major-rewrite` docs/subsystems/web-client.md — 行数 61 -> 97（59%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/web-client.zh.md — 行数 61 -> 97（59%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/web-server.md — 行数 281 -> 378（35%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/web-server.zh.md — 行数 281 -> 378（35%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/worktrees.md — 行数 148 -> 207（40%），可能存在行为级变更，建议人工复核
- [warning] `doc-major-rewrite` docs/subsystems/worktrees.zh.md — 行数 148 -> 207（40%），可能存在行为级变更，建议人工复核
- [warning] `ast-signature-changed` packages/workspace/workspace — 签名变化: Config
    旧: export interface Config { /** The `ctx.subagents` provider children run on (default `spawn`). */ provider?: string /** Concurrent `agent()` ceiling; `0` (the default) auto-resolves to `min(16, max(1, cores - 2))`. */ maxConcurrentAgents?: number /** Total `agent()` calls one run may start — the runaway-loop backstop (default 1000). */ maxTotalAgents?: number /** Items accepted by a single `parallel()`/`pipeline()` call (default 4096). */ maxItemsPerCall?: number /** VM timeout for the script's initial synchronous slice (default 5000 ms). */ syncTimeoutMs?: number }
    新: export interface Config { /** * Maximum Session cwd resolutions (`realpath` and `stat`) in flight while the * registry indexes Session headers. Defaults to 4. */ readonly indexConcurrency?: number }
- [breaking] `ast-export-removed` packages/api/session-controller — 导出（含 re-export）删除: resolveSessionResource（原声明于 packages/api/session-controller/src/index.ts）
- [breaking] `ast-export-removed` packages/api/session-controller — 导出（含 re-export）删除: sessionParameter（原声明于 packages/api/session-controller/src/index.ts）
- [breaking] `ast-export-removed` packages/api/session-controller — 导出（含 re-export）删除: SessionControllerInternals（原声明于 packages/api/session-controller/src/index.ts）
- [warning] `ast-signature-changed` packages/api/workspace-files — 签名变化: WorkspaceFileScope
    旧: export interface WorkspaceFileScope { /** Session identity received on the wire. */ readonly sessionId: SessionId /** Session workspace root, or the deployment fallback when its header has no cwd. */ readonly workspaceRoot: string }
    新: export interface WorkspaceFileScope { /** Session identity received on the wire. */ readonly sessionId: SessionId /** * Session workspace root: for a live Session the root the sandbox policy * bounds it by; for a stored one its directory in the projection cache, else * its header directory, else the deployment fallback. */ readonly workspaceRoot: string }
- [warning] `ast-signature-changed` packages/compaction/compaction-basic — 签名变化: header
    旧: var
    新: var:EpochHeader
- [warning] `ast-signature-changed` packages/bundle/headless — 签名变化: RunOutcome
    旧: interface RunOutcome { text: string reason: SessionEvent<'turn/end'>['data']['reason'] | undefined }
    新: interface RunOutcome { /** Whether the interval has opened a turn; earlier events are not part of the run. */ started: boolean text: string reason: SessionEvent<'turn/end'>['data']['reason'] | undefined }
- [warning] `ast-signature-changed` packages/bundle/headless — 签名变化: summarize
    旧: function(session:Session,firstSeq:SessionLogOffset)
    新: function(outcome:RunOutcome,firstSeq:SessionLogOffset,event:SessionEvent)
- [warning] `ast-signature-changed` packages/bundle/headless — 签名变化: AdoptableHeader
    旧: interface AdoptableHeader { cwd?: string | undefined origin?: 'subagent' | undefined agentPreset?: string | undefined }
    新: interface AdoptableHeader { cwd?: string | undefined origin?: SessionOrigin | undefined }
- [breaking] `ast-export-removed` packages/bundle/headless — 导出（含 re-export）删除: currentPreset（原声明于 packages/bundle/headless/src/index.ts）
- [warning] `ast-signature-changed` packages/bundle/headless — 签名变化: assertAdoptable
    旧: function(header:AdoptableHeader,events:Iterable<SessionEvent>,sessionId:SessionId,cwd:string)
    新: function(header:AdoptableHeader,preset:string | null,sessionId:SessionId,cwd:string)
- [warning] `ast-signature-changed` packages/client/connection/src/types.ts — 签名变化: ConnectionConfig
    旧: export interface ConnectionConfig { /** Browser recovery timing, injected into each served page. */ recovery?: ConnectionRecoveryConfig /** * Authorities this deployment serves beyond loopback: exact `host:port`, or * port-less `host` matching any port. The fence accepts loopback and the * listener's own bind IP independently; other remote authorities require * an entry here. A non-canonical or non-bare authority fails plugin load. */ trustedHosts?: string[] /** Absolute browser and API cookie lifetime in days. Default: 30. */ cookieMaxAgeDays?: number /** Maximum buffered JSON body for every `/api` request. Default: 300 MiB. */ maxRequestBodyBytes?: number }
    新: export interface ConnectionConfig { /** Browser recovery timing; the browser receives it through its synced Config and reads it once when the plugin activates. */ recovery?: Volatile<ConnectionRecoveryConfig> /** * Authorities this deployment serves beyond loopback: exact `host:port`, or * port-less `host` matching any port. The fence accepts loopback and the * listener's own bind IP independently; other remote authorities require * an entry here. A non-canonical or non-bare authority fails plugin load. */ trustedHosts?: string[] /** Maximum buffered JSON body for every `/api` request. Default: 300 MiB. */ maxRequestBodyBytes?: number }
- …（其余 1712 条见 report.md）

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
