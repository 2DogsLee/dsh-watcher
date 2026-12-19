# DSH 插件 API 面比对：`dsh-v0.2.2-rc.5` → `dsh-v0.2.3-alpha.3`

> 生成于 2026-11-29T01:10:51.1856112Z · 工具 dsh-api-watch v1（启发式， breaking 结论建议复核 diff）

| 级别 | 数量 |
|---|---|
| breaking | 1623 |
| warning | 531 |
| info | 1527 |
| ★ 与我相关 | 920 |

## ★ 优先关注：与你插件相关的 breaking / warning

- **[exports-map-changed]** `packages/client/modules/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[package-removed]** `packages/client/ui-primitives` — 包被移除或不再是独立包
- **[doc-major-rewrite]** `docs/subsystems/boot.md` — 行数 480 -> 632（32%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/boot.zh.md` — 行数 480 -> 632（32%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/computer-use.md` — 行数 100 -> 138（38%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/computer-use.zh.md` — 行数 100 -> 138（38%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/credentials.md` — 行数 410 -> 260（37%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/credentials.zh.md` — 行数 410 -> 260（37%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/forge.md` — 行数 1780 -> 2918（64%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/forge.zh.md` — 行数 1781 -> 2920（64%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/mcp.md` — 行数 173 -> 251（45%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/mcp.zh.md` — 行数 173 -> 251（45%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/web-client.md` — 行数 61 -> 97（59%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/web-client.zh.md` — 行数 61 -> 97（59%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/web-server.md` — 行数 281 -> 378（35%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/web-server.zh.md` — 行数 281 -> 378（35%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/worktrees.md` — 行数 148 -> 207（40%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/worktrees.zh.md` — 行数 148 -> 207（40%），可能存在行为级变更，建议人工复核
- **[ast-signature-changed]** `packages/client/modules` — 签名变化: ClientPackageSource
    旧: interface ClientPackageSource extends ResolvedPkgMeta { /** Loader specifier from the active row. */ loaderName: string /** Resolution base of the config tree that owns the row. */ baseUrl: string /** Stable source identity and contribution key. */ sourceKey: string }
    新: interface ClientPackageSource extends ResolvedPkgMeta { /** Loader specifier from the active row. */ loaderName: string /** Validated Loader spelling published in the boot graph. */ isolationMode: ClientIsolation | undefined isolation: ClientIsolationFlags /** Resolution base of the config tree that owns the row. */ baseUrl: string /** Stable source identity and contribution key. */ sourceKey: string }
- **[ast-signature-changed]** `packages/client/modules` — 签名变化: WebPluginRecord
    旧: interface WebPluginRecord { entry: WebBootEntry /** Loader specifier whose active row contributes this browser module. */ loaderName: string /** Loader resolution input that selected this package instance. */ sourceKey: string meta: PkgMeta /** Exact build artifact included in the startup batches. */ bundle: Buffer /** Pre-read filesystem baseline handed to the HMR watcher. */ baseline: ClientArtifactBaseline }
    新: interface WebPluginRecord { entry: WebBootEntry isolation: ClientIsolationFlags /** Loader specifier whose active row contributes this browser module. */ loaderName: string /** Loader resolution input that selected this package instance. */ sourceKey: string meta: PkgMeta /** Exact build artifact included in the startup batches. */ bundle: Buffer /** Pre-read filesystem baseline handed to the HMR watcher. */ baseline: ClientArtifactBaseline }
- **[ast-export-removed]** `packages/client/modules` — 导出（含 re-export）删除: CLIENT_CHUNK（原声明于 packages/client/modules/src/index.ts）
- **[ast-signature-changed]** `packages/client/modules` — 签名变化: graphRow
    旧: function(id:string,rev:string,fields:WebBootRowFields)
    新: function(id:string,rev:string,fields:WebBootRowFields,isolation:ClientIsolation | undefined)
- **[ast-export-removed]** `packages/subagent/tool-subagent-control` — 导出（含 re-export）删除: listAgents（原声明于 packages/subagent/tool-subagent-control/src/index.ts）
- **[ast-export-removed]** `packages/subagent/tool-subagent` — 导出（含 re-export）删除: delegationTools（原声明于 packages/subagent/tool-subagent/src/index.ts）
- **[ast-export-removed]** `packages/subagent/tool-subagent` — 导出（含 re-export）删除: subagentModelSelectionProjectionHandle（原声明于 packages/subagent/tool-subagent/src/index.ts）
- **[ast-export-removed]** `packages/subagent/tool-subagent` — 导出（含 re-export）删除: selectionDescription（原声明于 packages/subagent/tool-subagent/src/index.ts）
- **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: WebBootEntry
    旧: export interface WebBootEntry { /** Entry name == package name. */ id: string /** * Revisioned single-resource combo reference used by HMR. It is relative to * the document, so the browser resolves it under whatever mount served the page. */ url: string /** Opaque plugin-artifact revision used for HMR cache busting. */ rev: string /** Package-name dependency edges used for factory arrival and plugin composition. */ inject?: string[] /** Stage-one prefetch mark: load the script for factory registration during module-face boot. */ immediately?: boolean /** Non-baseline module specifiers this row requests; omitted when it requests none. */ external?: string[] }
    新: export interface WebBootEntry { /** Entry name == package name. */ id: string /** * Revisioned single-resource combo reference used by HMR. It is relative to * the document, so the browser resolves it under whatever mount served the page. */ url: string /** Opaque plugin-artifact revision used for HMR cache busting. */ rev: string /** Package-name dependency edges used for factory arrival and plugin composition. */ inject?: string[] /** Stage-one prefetch mark: load the script for factory registration during module-face boot. */ immediately?: boolean /** Non-baseline module specifiers this row requests; omitted when it requests none. */ external?: string[] /** Browser-synced values of the plugin's top-level volatile Config fields, secrets removed; omitted when it has none. */ config?: SyncedConfigValues /** Unstable isolation switch copied from the row's Loader entry; omitted when the package is not isolated. */ isolation?: ClientIsolation }
- **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: WebBootGraph
    旧: export interface WebBootGraph { /** Consistency anchor over the current entry and batch descriptors. */ rev: string /** Host release identity; absent from a Host that publishes none. */ release?: WebBootRelease /** * Composed entries in module-graph order — a dynamic package row precedes * rows whose `external` requests that package. Cordis activation order is * unrelated and remains owned by fiber service waiting. */ entries: WebBootEntry[] /** Initial combo descriptors; every entry belongs to exactly one descriptor. */ batches: WebBootBatch[] }
    新: export interface WebBootGraph { /** Consistency anchor over the current entry and batch descriptors. */ rev: string /** Host release identity; absent from a Host that publishes none. */ release?: WebBootRelease /** * Composed entries in module-graph order — a dynamic package row precedes * rows whose `external` requests that package. Cordis activation order is * unrelated and remains owned by fiber service waiting. */ entries: WebBootEntry[] /** * Initial combo descriptors. Every entry whose isolation excludes `script` belongs to exactly one * descriptor; a script-isolated entry belongs to none and loads from its own {@link WebBootEntry.url}. */ batches: WebBootBatch[] }
- **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: BootModuleRow
    旧: export interface BootModuleRow { /** Entry name == package name (module-table key). */ id: string /** Revisioned single-resource combo reference: the fallback when the row's batch fails and the reload target after HMR invalidation. */ url: string /** Content-addressed combo reference used before the first HMR invalidation. */ initialUrl: string /** Opaque plugin-artifact revision used after HMR invalidation. */ rev: string /** Injected package rows whose factories arrive before this row materializes. */ inject: string[] /** Module specifiers this row requests from the module table ([] when the wire omits them). */ external: string[] }
    新: export interface BootModuleRow { /** Entry name == package name (module-table key). */ id: string /** Revisioned single-resource combo reference: the fallback when the row's batch fails and the reload target after HMR invalidation. */ url: string /** Content-addressed combo reference used before the first HMR invalidation. */ initialUrl: string /** Opaque plugin-artifact revision used after HMR invalidation. */ rev: string /** Injected package rows whose factories arrive before this row materializes. */ inject: string[] /** Module specifiers this row requests from the module table ([] when the wire omits them). */ external: string[] /** Script and style isolation requested for this package; both false when the wire omits the mode. */ isolation: ClientIsolationFlags }
- **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: BootPluginRow
    旧: export interface BootPluginRow { /** Entry name == package name. */ id: string /** Package-name dependency edges ([] when the wire omits them). */ inject: string[] /** Stage-one prefetch tier (false when the wire omits it). */ immediately: boolean }
    新: export interface BootPluginRow { /** Entry name == package name. */ id: string /** Package-name dependency edges ([] when the wire omits them). */ inject: string[] /** Stage-one prefetch tier (false when the wire omits it). */ immediately: boolean /** Synced Config values; undefined when the row has none. */ config?: SyncedConfigValues }
- **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: ClientBundleRegistration
    旧: export interface ClientBundleRegistration { /** Plugin id (package name) — the registration key; must match the graph row being executed. */ id: string /** Package-local chunk filename; absent for the package's `client.js` entry. */ chunk?: string /** * Closure factory holding the whole bundle body: receives the module-table * require whose `async` operation loads generated chunks, and returns the * bundle's exports. The factory runs once, at materialization. */ factory: (require: ClientBundleRequire) => Record<string, unknown> }
    新: export type ClientBundleRegistration = DshClientModuleManifest
- **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: ClientModuleCreateOptions
    旧: export interface ClientModuleCreateOptions { /** Raw Host-injected boot graph; the modules bundle owns validation and projection. */ boot: unknown /** Module-table seed: platform-singleton specifier → shell instance. */ staticModules: Record<string, unknown> /** Bundle-load hook. Defaults to a same-origin classic `<script src>` element. */ loadBundle?: (url: string) => Promise<void> /** Package-asset reference hook behind {@link ClientBundleRequire.asset}. Defaults to returning the reference. */ resolveAsset?: (reference: string) => string }
    新: export interface ClientModuleCreateOptions { /** Raw Host-injected boot graph; the modules bundle owns validation and projection. */ boot: unknown /** Initially delivered manifests; registration does not evaluate their JavaScript or metadata. */ staticModules: readonly DshClientModuleManifest[] /** Execution hook for the module system’s Main Realm; defaults to the page script transport. */ loadBundle?: (url: string) => Promise<void> /** Package-asset reference hook behind {@link ClientBundleRequire.asset}. Defaults to returning the reference. */ resolveAsset?: (reference: string) => string }
- **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: ClientModuleRecord
    旧: export interface ClientModuleRecord { /** Module id (entry name / package name). */ id: string /** Materialized exports (`module.exports` from a factory or bootstrap registration). */ exports: unknown /** Owned `<style data-plugin>` tag ids (`data-plugin-css` values) injected during materialization. */ styles: string[] /** Observed `require()` edges (module-graph boundary; only table words can appear). */ edges: Set<string> }
    新: export interface ClientModuleRecord { /** Module id (entry name / package name). */ id: string /** Package identity shared by its entry and package-local chunks. */ readonly ownerId: string /** Isolation of the owning package when its factory was loaded. */ readonly isolation: ClientIsolationFlags /** Materialized exports (`module.exports` from a factory or bootstrap registration). */ exports: unknown /** Deferred metadata producer; JavaScript materialization does not evaluate it. */ meta?: ClientModuleMetaFactory /** Observed `require()` edges (module-graph boundary; only table words can appear). */ edges: Set<string> }
- **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: ClientModuleLoader
    旧: export interface ClientModuleLoader { /** Discriminant against Node's internal loader shapes ('v1'/'v2'). */ version: 'client' /** Latest parsed Host graph, updated by live entry reconciliation. */ manifest: BootManifest /** Page-owned entry reconciliation, shared by boot, graph updates and HMR. */ entries: ClientEntries /** Materialized-module registry: entry or package-local chunk id → record. */ loadCache: Map<string, ClientModuleRecord> /** * Internal contract consumed by the vendored Loader's `tree.import`. Resolves * `specifier` through the branch order documented on the module, fetching * and executing a bundle when needed. * @param specifier - module specifier (entry name or table word). * @param parentURL - importer URL (unused — the client module graph is flat). * @param attrs - Import attributes (unused; interface parity with Node's loader contract). * @returns the module's exports. */ import(specifier: string, parentURL: string, attrs: Record<string, unknown>): Promise<unknown> /** * Stage-one arrival: load the entry's declared dynamic requests, then its * own script, to register their factories (no materialization — module side * effects wait for import). * No-op for materialized bootstrap ids. A registered graph row still * registers any unresolved declared requests before skipping its own script; * concurrent arrivals share one in-flight task. To force a fresh load (HMR), * {@link invalidate} first. * @param id - graph entry name. */ prefetch(id: string): Promise<void> /** * The last failure of {@link import} or {@link prefetch} for one graph row: * transport, registration, dependency cascade, or factory execution. Cleared * by a later success and by {@link invalidate}. The boot audit reads it to * report why a Loader entry has no fiber. * @param id - graph entry name. * @returns the recorded failure, or `undefined` when the row never failed or succeeded since. */ importError(id: string): Error | undefined /** * Full reset of one non-bootstrap package: drop its entry and chunk factories * and materialized records so the next prefetch/import loads its one-resource * combo script rather than the initial multi-resource request. The bootstrap * module remains materialized. * @param id - entry name to invalidate. * @param rev - New content revision from the HMR frame; omitted to reuse * the graph revision or for page-local modules that register directly. */ invalidate(id: string, rev?: string): void }
    新: export interface ClientModuleLoader extends ScriptRealmRegistryHost { /** * Observe changes to {@link activeRecords} and to their cross-package dependency edges. * @param listener - Called after a record materializes, records are released, or a record requests another package. * @returns The subscription disposer. */ subscribeModules(listener: () => void): () => void /** * Records whose code can still be running: every {@link loadCache} record, plus the previous records of a * package under live replacement until its old runtime has been torn down. * @returns Previous records of replaced packages, then materialized records in registry order. */ activeRecords(): Iterable<ClientModuleRecord> /** * Resolve an asset reference through the startup carrier. * @param reference - Compiled package-asset reference. * @returns The carrier's resolved URL. */ resolveAsset(this: void, reference: string): string /** Discriminant against Node's internal loader shapes ('v1'/'v2'). */ version: 'client' /** Latest parsed Host graph, updated by live entry reconciliation. */ manifest: BootManifest /** Page-owned entry reconciliation, shared by boot, graph updates and HMR. */ entries: ClientEntries /** Materialized-module registry: entry or package-local chunk id → record. */ loadCache: Map<string, ClientModuleRecord> /** Initial execution environment, fixed when the module system is constructed. */ readonly mainRealm: Pick<ScriptRealm, 'id' | 'execute' | 'dispose'> /** Stop accepting scripts, dispose isolated Realms, and await pending carrier operations. */ dispose(): Promise<void> /** * Internal contract consumed by the vendored Loader's `tree.import`. Resolves * `specifier` through the branch order documented on the module, fetching * and executing a bundle when needed. * @param specifier - module specifier (entry name or table word). * @param parentURL - importer URL (unused — the client module graph is flat). * @param attrs - Import attributes (unused; interface parity with Node's loader contract). * @returns the module's exports. */ import(specifier: string, parentURL: string, attrs: Record<string, unknown>): Promise<unknown> /** * Stage-one arrival: load the entry's declared dynamic requests, then its * own script, to register their factories (no materialization — module side * effects wait for import). * No-op for materialized bootstrap ids. A registered graph row still * registers any unresolved declared requests before skipping its own script; * concurrent arrivals share one in-flight task. To force a fresh load (HMR), * {@link invalidate} first. * @param id - graph entry name. */ prefetch(id: string): Promise<void> /** * The last failure of {@link import} or {@link prefetch} for one graph row: * transport, registration, dependency cascade, or factory execution. Cleared * by a later success and by {@link invalidate}. The boot audit reads it to * report why a Loader entry has no fiber. * @param id - graph entry name. * @returns the recorded failure, or `undefined` when the row never failed or succeeded since. */ importError(id: string): Error | undefined /** * Full reset of one non-bootstrap package: drop its entry and chunk factories * and materialized records so the next prefetch/import loads its one-resource * combo script rather than the initial multi-resource request. The bootstrap * module remains materialized. * @param id - entry name to invalidate. * @param rev - New content revision from the HMR frame; omitted to reuse * the graph revision or for page-local modules that register directly. */ invalidate(id: string, rev?: string): void }
- **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: ClientModuleSystemOptions
    旧: export interface ClientModuleSystemOptions { /** Boot graph validated by {@link parseBootManifest}, owned by the resulting module system. */ manifest: BootManifest /** Module-table seed: platform-singleton specifier → shell instance. */ staticModules: Record<string, unknown> /** Stable HTML-installed registration facade to switch from queue to live mode. */ registrationTarget: ClientModuleLoaderTarget /** Already-materialized modules bundle consumed while creating the system. */ bootstrapModule: ClientBootstrapModule /** Bundle-load hook. Defaults to a same-origin classic `<script src>` element. */ loadBundle?: (url: string) => Promise<void> /** Package-asset reference hook behind {@link ClientBundleRequire.asset}. Defaults to returning the reference. */ resolveAsset?: (reference: string) => string }
    新: export interface ClientModuleSystemOptions { /** Boot graph validated by {@link parseBootManifest}, owned by the resulting module system. */ manifest: BootManifest /** Initially delivered manifests; registration does not evaluate their JavaScript or metadata. */ staticModules: readonly DshClientModuleManifest[] /** Stable HTML-installed registration facade to switch from queue to live mode. */ registrationTarget: ClientModuleLoaderTarget /** Already-materialized modules bundle consumed while creating the system. */ bootstrapModule: ClientBootstrapModule /** Execution hook for the module system’s Main Realm; defaults to the page script transport. */ loadBundle?: (url: string) => Promise<void> /** Package-asset reference hook behind {@link ClientBundleRequire.asset}. Defaults to returning the reference. */ resolveAsset?: (reference: string) => string }
- **[ast-export-removed]** `packages/client/ui-primitives/src/CodeToolbar.tsx` — 导出（含 re-export）删除: CodeToolbarLabels（原声明于 packages/client/ui-primitives/src/CodeToolbar.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/CodeToolbar.tsx` — 导出（含 re-export）删除: CodeToolbarProps（原声明于 packages/client/ui-primitives/src/CodeToolbar.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/CodeToolbar.tsx` — 导出（含 re-export）删除: CodeToolbar（原声明于 packages/client/ui-primitives/src/CodeToolbar.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/CodeToolbar.tsx` — 导出（含 re-export）删除: wrapLabel（原声明于 packages/client/ui-primitives/src/CodeToolbar.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/CodeToolbar.tsx` — 导出（含 re-export）删除: clipboardLabel（原声明于 packages/client/ui-primitives/src/CodeToolbar.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/UserMessageBubble.tsx` — 导出（含 re-export）删除: UserMessageBubbleProps（原声明于 packages/client/ui-primitives/src/UserMessageBubble.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/UserMessageBubble.tsx` — 导出（含 re-export）删除: UserMessageBubble（原声明于 packages/client/ui-primitives/src/UserMessageBubble.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/StateDot.tsx` — 导出（含 re-export）删除: StateDotState（原声明于 packages/client/ui-primitives/src/StateDot.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/StateDot.tsx` — 导出（含 re-export）删除: syncSpinner（原声明于 packages/client/ui-primitives/src/StateDot.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/StateDot.tsx` — 导出（含 re-export）删除: pinSpinner（原声明于 packages/client/ui-primitives/src/StateDot.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/StateDot.tsx` — 导出（含 re-export）删除: spinner（原声明于 packages/client/ui-primitives/src/StateDot.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/StateDot.tsx` — 导出（含 re-export）删除: StateDot（原声明于 packages/client/ui-primitives/src/StateDot.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/StateDot.tsx` — 导出（含 re-export）删除: edge（原声明于 packages/client/ui-primitives/src/StateDot.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DisclosureRow.tsx` — 导出（含 re-export）删除: DisclosureRowProps（原声明于 packages/client/ui-primitives/src/DisclosureRow.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DisclosureRow.tsx` — 导出（含 re-export）删除: DisclosureRow（原声明于 packages/client/ui-primitives/src/DisclosureRow.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DisclosureRow.tsx` — 导出（含 re-export）删除: rowExpands（原声明于 packages/client/ui-primitives/src/DisclosureRow.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DisclosureRow.tsx` — 导出（含 re-export）删除: toggleFromLeading（原声明于 packages/client/ui-primitives/src/DisclosureRow.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DisclosureRow.tsx` — 导出（含 re-export）删除: toggleFromKeyboard（原声明于 packages/client/ui-primitives/src/DisclosureRow.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DisclosureRow.tsx` — 导出（含 re-export）删除: collapsedLeading（原声明于 packages/client/ui-primitives/src/DisclosureRow.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: ROW_FADE_MS（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: ROW_GLIDE_MS（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: AnimatedRowsProps（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: RowPosition（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: Viewport（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: RowSnapshot（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: sameRows（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: visibleViewport（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: intersects（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: AnimatedRows（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: nextKeys（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: previousRow（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: animation（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useRowDragPreview.ts` — 导出（含 re-export）删除: useRowDragPreview（原声明于 packages/client/ui-primitives/src/useRowDragPreview.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useRowDragPreview.ts` — 导出（含 re-export）删除: clear（原声明于 packages/client/ui-primitives/src/useRowDragPreview.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useRowDragPreview.ts` — 导出（含 re-export）删除: wasDragging（原声明于 packages/client/ui-primitives/src/useRowDragPreview.ts）
- **[ast-signature-changed]** `packages/context/agent-instructions/src/render.ts` — 签名变化: style
    旧: var
    新: var:RenderStyle
- **[ast-export-removed]** `packages/client/ui-primitives/src/TextShimmer.tsx` — 导出（含 re-export）删除: DecorativeCopy（原声明于 packages/client/ui-primitives/src/TextShimmer.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TextShimmer.tsx` — 导出（含 re-export）删除: TextShimmerProps（原声明于 packages/client/ui-primitives/src/TextShimmer.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TextShimmer.tsx` — 导出（含 re-export）删除: TextContent（原声明于 packages/client/ui-primitives/src/TextShimmer.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TextShimmer.tsx` — 导出（含 re-export）删除: decorative（原声明于 packages/client/ui-primitives/src/TextShimmer.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TextShimmer.tsx` — 导出（含 re-export）删除: generated（原声明于 packages/client/ui-primitives/src/TextShimmer.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TextShimmer.tsx` — 导出（含 re-export）删除: TextShimmer（原声明于 packages/client/ui-primitives/src/TextShimmer.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Button.tsx` — 导出（含 re-export）删除: ButtonVariant（原声明于 packages/client/ui-primitives/src/Button.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Button.tsx` — 导出（含 re-export）删除: Button（原声明于 packages/client/ui-primitives/src/Button.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ZoomControls.tsx` — 导出（含 re-export）删除: steppedZoom（原声明于 packages/client/ui-primitives/src/ZoomControls.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ZoomControls.tsx` — 导出（含 re-export）删除: ZoomControlsHandle（原声明于 packages/client/ui-primitives/src/ZoomControls.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ZoomControls.tsx` — 导出（含 re-export）删除: ZoomControls（原声明于 packages/client/ui-primitives/src/ZoomControls.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ZoomControls.tsx` — 导出（含 re-export）删除: displayZoom（原声明于 packages/client/ui-primitives/src/ZoomControls.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ZoomControls.tsx` — 导出（含 re-export）删除: selectedId（原声明于 packages/client/ui-primitives/src/ZoomControls.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/document-zoom.ts` — 导出（含 re-export）删除: DOCUMENT_ZOOM（原声明于 packages/client/ui-primitives/src/document-zoom.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/document-zoom.ts` — 导出（含 re-export）删除: DocumentZoomLabels（原声明于 packages/client/ui-primitives/src/document-zoom.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Pill.tsx` — 导出（含 re-export）删除: Pill（原声明于 packages/client/ui-primitives/src/Pill.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedTabs.tsx` — 导出（含 re-export）删除: SegmentedTab（原声明于 packages/client/ui-primitives/src/SegmentedTabs.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedTabs.tsx` — 导出（含 re-export）删除: SegmentedTabs（原声明于 packages/client/ui-primitives/src/SegmentedTabs.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedTabs.tsx` — 导出（含 re-export）删除: selectedIndex（原声明于 packages/client/ui-primitives/src/SegmentedTabs.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedTabs.tsx` — 导出（含 re-export）删除: onKeyDown（原声明于 packages/client/ui-primitives/src/SegmentedTabs.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedTabs.tsx` — 导出（含 re-export）删除: tablist（原声明于 packages/client/ui-primitives/src/SegmentedTabs.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedTabs.tsx` — 导出（含 re-export）删除: nextItem（原声明于 packages/client/ui-primitives/src/SegmentedTabs.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tag.tsx` — 导出（含 re-export）删除: TagTone（原声明于 packages/client/ui-primitives/src/Tag.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tag.tsx` — 导出（含 re-export）删除: Tag（原声明于 packages/client/ui-primitives/src/Tag.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PathLabel.tsx` — 导出（含 re-export）删除: PathLabel（原声明于 packages/client/ui-primitives/src/PathLabel.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PathLabel.tsx` — 导出（含 re-export）删除: boxRef（原声明于 packages/client/ui-primitives/src/PathLabel.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PathLabel.tsx` — 导出（含 re-export）删除: textRef（原声明于 packages/client/ui-primitives/src/PathLabel.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PathLabel.tsx` — 导出（含 re-export）删除: outer（原声明于 packages/client/ui-primitives/src/PathLabel.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Switch.tsx` — 导出（含 re-export）删除: Switch（原声明于 packages/client/ui-primitives/src/Switch.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedControl.tsx` — 导出（含 re-export）删除: SegmentedControlOption（原声明于 packages/client/ui-primitives/src/SegmentedControl.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedControl.tsx` — 导出（含 re-export）删除: WalkKey（原声明于 packages/client/ui-primitives/src/SegmentedControl.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedControl.tsx` — 导出（含 re-export）删除: isWalkKey（原声明于 packages/client/ui-primitives/src/SegmentedControl.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedControl.tsx` — 导出（含 re-export）删除: SegmentedControl（原声明于 packages/client/ui-primitives/src/SegmentedControl.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedControl.tsx` — 导出（含 re-export）删除: indicator（原声明于 packages/client/ui-primitives/src/SegmentedControl.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Checkbox.tsx` — 导出（含 re-export）删除: Checkbox（原声明于 packages/client/ui-primitives/src/Checkbox.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Input.tsx` — 导出（含 re-export）删除: Input（原声明于 packages/client/ui-primitives/src/Input.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/InlineEditor.tsx` — 导出（含 re-export）删除: InlineEditor（原声明于 packages/client/ui-primitives/src/InlineEditor.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/InlineEditor.tsx` — 导出（含 re-export）删除: composing（原声明于 packages/client/ui-primitives/src/InlineEditor.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: MenuItem（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: MenuSeparator（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: MenuLabel（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: MenuEntry（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: MenuItemButtonProps（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: MenuItemButton（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: Menu（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: rootRef（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: listRef（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: menuId（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: pointX（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: pointY（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: point（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: visualOrigin（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: walkIndex（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: triggerRef（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: selectingWithTab（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: refocusAnchor（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: remembered（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: refocusAfterSelection（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: navigation（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: exitingRef（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: openRef（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: submenu（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: submenuEvents（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: anchorName（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: positioned（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: currentAnchor（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: onPointerDown（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: insideList（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: anchored（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: buttons（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: onWindowBlur（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: onEscape（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: onOtherKey（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: itemColumns（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: footerColumns（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: hasSub（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/MenuSurface.tsx` — 导出（含 re-export）删除: MENU_TRANSITION_MS（原声明于 packages/client/ui-primitives/src/MenuSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/MenuSurface.tsx` — 导出（含 re-export）删除: MenuSurfaceProps（原声明于 packages/client/ui-primitives/src/MenuSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/MenuSurface.tsx` — 导出（含 re-export）删除: MenuSurface（原声明于 packages/client/ui-primitives/src/MenuSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/MenuSurface.tsx` — 导出（含 re-export）删除: backingRef（原声明于 packages/client/ui-primitives/src/MenuSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/MenuSurface.tsx` — 导出（含 re-export）删除: anchorStyle（原声明于 packages/client/ui-primitives/src/MenuSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: MenuGroup（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: headingId（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: observeStickyMenuGroups（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: stripObserver（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: viewportHeight（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: stuck（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: startObserver（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: sizeObserver（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: top（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useAnchoredMaxHeight.ts` — 导出（含 re-export）删除: MARGIN（原声明于 packages/client/ui-primitives/src/useAnchoredMaxHeight.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useAnchoredMaxHeight.ts` — 导出（含 re-export）删除: useAnchoredMaxHeight（原声明于 packages/client/ui-primitives/src/useAnchoredMaxHeight.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useDismissOnOutsidePointer.ts` — 导出（含 re-export）删除: useDismissOnOutsidePointer（原声明于 packages/client/ui-primitives/src/useDismissOnOutsidePointer.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useDismissOnOutsidePointer.ts` — 导出（含 re-export）删除: closeOutside（原声明于 packages/client/ui-primitives/src/useDismissOnOutsidePointer.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: PREVIEW_FADE_MS（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: PREVIEW_MAX_HEIGHT（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: PREVIEW_INSET（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: INLINE_PREVIEW_WIDTH（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: ANCHOR_GAP（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: VIEWPORT_MARGIN（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: CardPosition（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: HoverCard（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: cardRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: portalRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: timerRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: copyTimerRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: copyHeightRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: copyEpochRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: copyingRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: mountedRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: parentGroup（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: clearCopied（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: clearTimer（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: dismissImmediately（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: groupVisible（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: dismiss（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: place（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: h（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: bounds（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: topMargin（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: belowTop（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: above（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: onTop（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: maxHeight（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: maxWidth（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: bridgeTop（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: bridgeLeft（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: copyEpoch（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: copyable（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: dismissFromAnchor（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCardGroup.tsx` — 导出（含 re-export）删除: GroupState（原声明于 packages/client/ui-primitives/src/HoverCardGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCardGroup.tsx` — 导出（含 re-export）删除: HoverCardGroupContext（原声明于 packages/client/ui-primitives/src/HoverCardGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCardGroup.tsx` — 导出（含 re-export）删除: HoverCardGroup（原声明于 packages/client/ui-primitives/src/HoverCardGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCardGroup.tsx` — 导出（含 re-export）删除: warm（原声明于 packages/client/ui-primitives/src/HoverCardGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCardGroup.tsx` — 导出（含 re-export）删除: overCard（原声明于 packages/client/ui-primitives/src/HoverCardGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCardGroup.tsx` — 导出（含 re-export）删除: fromGroup（原声明于 packages/client/ui-primitives/src/HoverCardGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCardGroup.tsx` — 导出（含 re-export）删除: intoGroup（原声明于 packages/client/ui-primitives/src/HoverCardGroup.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/pointer-grace.ts` — 导出（含 re-export）删除: POINTER_GRACE_MS（原声明于 packages/client/ui-primitives/src/pointer-grace.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/pointer-grace.ts` — 导出（含 re-export）删除: PointerGrace（原声明于 packages/client/ui-primitives/src/pointer-grace.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/pointer-grace.ts` — 导出（含 re-export）删除: usePointerGrace（原声明于 packages/client/ui-primitives/src/pointer-grace.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/pointer-grace.ts` — 导出（含 re-export）删除: closeRef（原声明于 packages/client/ui-primitives/src/pointer-grace.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ShortcutKeys.tsx` — 导出（含 re-export）删除: ShortcutKeys（原声明于 packages/client/ui-primitives/src/ShortcutKeys.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/keyboard-composition.ts` — 导出（含 re-export）删除: observeComposition（原声明于 packages/client/ui-primitives/src/keyboard-composition.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/keyboard-composition.ts` — 导出（含 re-export）删除: blur（原声明于 packages/client/ui-primitives/src/keyboard-composition.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/keyboard-composition.ts` — 导出（含 re-export）删除: guarded（原声明于 packages/client/ui-primitives/src/keyboard-composition.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/focus.ts` — 导出（含 re-export）删除: navigationKeys（原声明于 packages/client/ui-primitives/src/focus.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/focus.ts` — 导出（含 re-export）删除: mobileDevice（原声明于 packages/client/ui-primitives/src/focus.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/focus.ts` — 导出（含 re-export）删除: isMobileDevice（原声明于 packages/client/ui-primitives/src/focus.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/focus.ts` — 导出（含 re-export）删除: focusWithoutRing（原声明于 packages/client/ui-primitives/src/focus.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/focus.ts` — 导出（含 re-export）删除: navigate（原声明于 packages/client/ui-primitives/src/focus.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: modalSelector（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: closeTopModal（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: foreground（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: isBehindModal（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: focusable（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: useModalLayer（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: pendingRestore（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: keydown（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: atEdge（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: wasTop（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Modal.tsx` — 导出（含 re-export）删除: ModalBaseProps（原声明于 packages/client/ui-primitives/src/Modal.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Modal.tsx` — 导出（含 re-export）删除: ModalProps（原声明于 packages/client/ui-primitives/src/Modal.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Modal.tsx` — 导出（含 re-export）删除: Modal（原声明于 packages/client/ui-primitives/src/Modal.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Modal.tsx` — 导出（含 re-export）删除: dialog（原声明于 packages/client/ui-primitives/src/Modal.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/RiskConfirmation.tsx` — 导出（含 re-export）删除: RiskConfirmationProps（原声明于 packages/client/ui-primitives/src/RiskConfirmation.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/RiskConfirmation.tsx` — 导出（含 re-export）删除: RiskConfirmation（原声明于 packages/client/ui-primitives/src/RiskConfirmation.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ConnectionIndicator.tsx` — 导出（含 re-export）删除: ConnectionIndicatorState（原声明于 packages/client/ui-primitives/src/ConnectionIndicator.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ConnectionIndicator.tsx` — 导出（含 re-export）删除: EXIT_MS（原声明于 packages/client/ui-primitives/src/ConnectionIndicator.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ConnectionIndicator.tsx` — 导出（含 re-export）删除: ConnectionIndicator（原声明于 packages/client/ui-primitives/src/ConnectionIndicator.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ConnectionIndicator.tsx` — 导出（含 re-export）删除: leaving（原声明于 packages/client/ui-primitives/src/ConnectionIndicator.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ConnectionIndicator.tsx` — 导出（含 re-export）删除: leavingClass（原声明于 packages/client/ui-primitives/src/ConnectionIndicator.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ConnectionIndicator.tsx` — 导出（含 re-export）删除: connecting（原声明于 packages/client/ui-primitives/src/ConnectionIndicator.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FishLogo.tsx` — 导出（含 re-export）删除: FISH_LOGO_VIEWBOX（原声明于 packages/client/ui-primitives/src/FishLogo.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FishLogo.tsx` — 导出（含 re-export）删除: FISH_LOGO_PATH（原声明于 packages/client/ui-primitives/src/FishLogo.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FishLogo.tsx` — 导出（含 re-export）删除: FishLogo（原声明于 packages/client/ui-primitives/src/FishLogo.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/BrandWordmark.tsx` — 导出（含 re-export）删除: BrandWordmarkProps（原声明于 packages/client/ui-primitives/src/BrandWordmark.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/BrandWordmark.tsx` — 导出（含 re-export）删除: BrandWordmark（原声明于 packages/client/ui-primitives/src/BrandWordmark.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconArtworkProps（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: ReadOnlyArtwork（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: WorkspaceWriteArtwork（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: FullAccessArtwork（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: AutoReviewArtwork（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconReadOnlyRegular（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconReadOnlyMedium（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconWorkspaceWriteRegular（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconWorkspaceWriteMedium（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconFullAccessRegular（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconFullAccessMedium（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconAutoReviewRegular（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconAutoReviewMedium（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReferenceIcon.tsx` — 导出（含 re-export）删除: ReferenceIconKind（原声明于 packages/client/ui-primitives/src/ReferenceIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReferenceIcon.tsx` — 导出（含 re-export）删除: ReferenceIconProps（原声明于 packages/client/ui-primitives/src/ReferenceIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReferenceIcon.tsx` — 导出（含 re-export）删除: WeightedReferenceIconProps（原声明于 packages/client/ui-primitives/src/ReferenceIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReferenceIcon.tsx` — 导出（含 re-export）删除: ReferenceIconArtwork（原声明于 packages/client/ui-primitives/src/ReferenceIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReferenceIcon.tsx` — 导出（含 re-export）删除: ReferenceIconRegular（原声明于 packages/client/ui-primitives/src/ReferenceIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReferenceIcon.tsx` — 导出（含 re-export）删除: ReferenceIconMedium（原声明于 packages/client/ui-primitives/src/ReferenceIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: LinkIconKind（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: LinkIconProps（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: WeightedLinkIconProps（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: classifyLinkPath（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: PhotoGlyph（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: PaperDocGlyph（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: PaperGlyph（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: LinkIconArtwork（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: LinkIconRegular（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: LinkIconMedium（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FileType（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FileTypeKind（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: ClassifiedFileType（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: TraditionalFileType（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FileTypeIconProps（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: EXTENSION_TYPES（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: NAME_TYPES（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: fileExtension（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: classifyFileType（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FILE_BODY（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FILE_FOLD（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FILE_MARK_TRANSFORM（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: LARGE_FILE_MARK_TRANSFORM（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FOLDER_MARK_TRANSFORM（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FileGlyph（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FolderGlyph（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: SpreadsheetGlyph（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: glyph（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FileTypeIcon（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/user-text.tsx` — 导出（含 re-export）删除: UserTextRunProps（原声明于 packages/client/ui-primitives/src/user-text.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/user-text.tsx` — 导出（含 re-export）删除: UserTextRun（原声明于 packages/client/ui-primitives/src/user-text.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/user-text.tsx` — 导出（含 re-export）删除: ReferenceChipProps（原声明于 packages/client/ui-primitives/src/user-text.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/user-text.tsx` — 导出（含 re-export）删除: ReferenceChip（原声明于 packages/client/ui-primitives/src/user-text.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/user-text.tsx` — 导出（含 re-export）删除: className（原声明于 packages/client/ui-primitives/src/user-text.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: TooltipSuppression（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: AnchorProps（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: TooltipLabel（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: Tooltip（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: childRef（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: mergedRef（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: bubble（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: resolvedLabel（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: showTimer（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: triggers（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: suppressAncestors（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: anchorRect（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: horizontal（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: offsetX（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: offsetY（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: onResize（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: cancelShow（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: show（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: showAfterDelay（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: hide（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/input-modality.ts` — 导出（含 re-export）删除: INPUT_MODALITY（原声明于 packages/client/ui-primitives/src/input-modality.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/input-modality.ts` — 导出（含 re-export）删除: INPUT_MODALITY_ATTRIBUTE（原声明于 packages/client/ui-primitives/src/input-modality.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/input-modality.ts` — 导出（含 re-export）删除: FOCUS_NAVIGATION（原声明于 packages/client/ui-primitives/src/input-modality.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/input-modality.ts` — 导出（含 re-export）删除: pointerOwnsFocus（原声明于 packages/client/ui-primitives/src/input-modality.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/input-modality.ts` — 导出（含 re-export）删除: keyFocusOrigin（原声明于 packages/client/ui-primitives/src/input-modality.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/input-modality.ts` — 导出（含 re-export）删除: pointerModality（原声明于 packages/client/ui-primitives/src/input-modality.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Toast.tsx` — 导出（含 re-export）删除: HOLD_MS（原声明于 packages/client/ui-primitives/src/Toast.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Toast.tsx` — 导出（含 re-export）删除: FADE_MS（原声明于 packages/client/ui-primitives/src/Toast.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Toast.tsx` — 导出（含 re-export）删除: Toast（原声明于 packages/client/ui-primitives/src/Toast.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Toast.tsx` — 导出（含 re-export）删除: latestOnDone（原声明于 packages/client/ui-primitives/src/Toast.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/Toast.tsx` — 导出（含 re-export）删除: measure（原声明于 packages/client/ui-primitives/src/Toast.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/file-size.ts` — 导出（含 re-export）删除: fileSizeText（原声明于 packages/client/ui-primitives/src/file-size.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/file-size.ts` — 导出（含 re-export）删除: kb（原声明于 packages/client/ui-primitives/src/file-size.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/file-size.ts` — 导出（含 re-export）删除: mb（原声明于 packages/client/ui-primitives/src/file-size.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/file-size.ts` — 导出（含 re-export）删除: gb（原声明于 packages/client/ui-primitives/src/file-size.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/clipboard.ts` — 导出（含 re-export）删除: writeClipboard（原声明于 packages/client/ui-primitives/src/clipboard.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/clipboard.ts` — 导出（含 re-export）删除: exec（原声明于 packages/client/ui-primitives/src/clipboard.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/file-drag-actions.ts` — 导出（含 re-export）删除: FileDragSource（原声明于 packages/client/ui-primitives/src/file-drag-actions.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/file-drag-actions.ts` — 导出（含 re-export）删除: PreparedFileDrag（原声明于 packages/client/ui-primitives/src/file-drag-actions.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/file-drag-actions.ts` — 导出（含 re-export）删除: FileDragActions（原声明于 packages/client/ui-primitives/src/file-drag-actions.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DraggableImage.tsx` — 导出（含 re-export）删除: DraggableImageProps（原声明于 packages/client/ui-primitives/src/DraggableImage.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DraggableImage.tsx` — 导出（含 re-export）删除: DraggableImage（原声明于 packages/client/ui-primitives/src/DraggableImage.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/use-clipboard-copy.ts` — 导出（含 re-export）删除: ClipboardCopyState（原声明于 packages/client/ui-primitives/src/use-clipboard-copy.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/use-clipboard-copy.ts` — 导出（含 re-export）删除: useClipboardCopy（原声明于 packages/client/ui-primitives/src/use-clipboard-copy.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/use-clipboard-copy.ts` — 导出（含 re-export）删除: copyPending（原声明于 packages/client/ui-primitives/src/use-clipboard-copy.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/use-clipboard-copy.ts` — 导出（含 re-export）删除: copyTimer（原声明于 packages/client/ui-primitives/src/use-clipboard-copy.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/use-clipboard-copy.ts` — 导出（含 re-export）删除: onCopy（原声明于 packages/client/ui-primitives/src/use-clipboard-copy.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/SettingsForm.tsx` — 导出（含 re-export）删除: SettingsFormLabels（原声明于 packages/client/ui-primitives/src/settings-form/SettingsForm.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/SettingsForm.tsx` — 导出（含 re-export）删除: SettingsFormProps（原声明于 packages/client/ui-primitives/src/settings-form/SettingsForm.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/SettingsForm.tsx` — 导出（含 re-export）删除: SettingsForm（原声明于 packages/client/ui-primitives/src/settings-form/SettingsForm.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/SettingsForm.tsx` — 导出（含 re-export）删除: discard（原声明于 packages/client/ui-primitives/src/settings-form/SettingsForm.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/fields.tsx` — 导出（含 re-export）删除: SettingsFieldProps（原声明于 packages/client/ui-primitives/src/settings-form/fields.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/fields.tsx` — 导出（含 re-export）删除: SettingsValueField（原声明于 packages/client/ui-primitives/src/settings-form/fields.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/fields.tsx` — 导出（含 re-export）删除: helpId（原声明于 packages/client/ui-primitives/src/settings-form/fields.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/fields.tsx` — 导出（含 re-export）删除: hasMessage（原声明于 packages/client/ui-primitives/src/settings-form/fields.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/fields.tsx` — 导出（含 re-export）删除: SettingsSecretField（原声明于 packages/client/ui-primitives/src/settings-form/fields.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFormScopeSnapshot（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFormPathOp（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFormScope（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFieldWrite（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFieldSpec（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsSecretSpec（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFieldState（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFormShell（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFormActions（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: StagedEdit（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: PlannedWrite（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: settingsNumberField（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: settingsTextField（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFormModel（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: landed（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: secret（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/code-highlighting.ts` — 导出（含 re-export）删除: CodeHighlighter（原声明于 packages/client/ui-primitives/src/code-highlighting.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/code-highlighting.ts` — 导出（含 re-export）删除: useCodeHighlighter（原声明于 packages/client/ui-primitives/src/code-highlighting.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/relative-time.ts` — 导出（含 re-export）删除: RelativeTimeUnit（原声明于 packages/client/ui-primitives/src/relative-time.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/relative-time.ts` — 导出（含 re-export）删除: RelativeTime（原声明于 packages/client/ui-primitives/src/relative-time.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/relative-time.ts` — 导出（含 re-export）删除: relativeTime（原声明于 packages/client/ui-primitives/src/relative-time.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/relative-time.ts` — 导出（含 re-export）删除: MIN（原声明于 packages/client/ui-primitives/src/relative-time.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/relative-time.ts` — 导出（含 re-export）删除: HOUR（原声明于 packages/client/ui-primitives/src/relative-time.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/relative-time.ts` — 导出（含 re-export）删除: DAY（原声明于 packages/client/ui-primitives/src/relative-time.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: Ranked（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: boundaryBonus（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: alignmentScore（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: noMatch（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: leftLeft（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: bestGapped（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: bonus（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: rankByName（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: keyScore（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/darwin-desktop.ts` — 导出（含 re-export）删除: isDarwinDesktop（原声明于 packages/client/ui-primitives/src/darwin-desktop.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: OBJECT_PREVIEW_LIMIT（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: ARRAY_PREVIEW_LIMIT（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: PREVIEW_DEPTH_LIMIT（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonTreeLabels（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: valueCopyMenuItems（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: objectCopyMenuItems（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonPath（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: RowTarget（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: CopyMode（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: CopySnapshot（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: createCopyStore（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonCopyAction（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: getSnapshot（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: buttonRef（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: copyTitle（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: isExpandableValue（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: bracketOf（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: previewPrimitive（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: previewValue（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: array（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: primitiveValue（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: fieldText（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: pathId（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: claimFocus（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: moveFocus（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: expanders（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: nextExpander（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: NodeField（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonTreeNodeProps（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonString（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: contentsId（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: contentRef（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: rawRef（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: lineHeight（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: clips（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: bottom（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: fieldId（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonTreeNode（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: expanderRef（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: nodeId（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: expandable（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: toggle（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: onExpanderKeyDown（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: formattedPath（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: copyText（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonTreeProps（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonTree（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: rootEntries（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: firstExpandableIndex（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: firstExpandableEntry（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: initialTabStopId（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: activeRowRef（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: resetTimer（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: copySequence（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: setActiveRow（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: clearCopyTarget（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: handleRowHover（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: handleRootMouseOver（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: sequence（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: renderCopy（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: DEFAULT_TERMINAL_MAX_LINES（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: TerminalBlockLabels（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: TerminalBlockProps（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: promptLabel（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: statusText（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: runState（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: renderLine（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: TerminalBlock（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: terminated（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: onToggle（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: showState（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: commandLines（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/CommandText.tsx` — 导出（含 re-export）删除: CommandTextProps（原声明于 packages/client/ui-primitives/src/CommandText.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/CommandText.tsx` — 导出（含 re-export）删除: CommandText（原声明于 packages/client/ui-primitives/src/CommandText.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/CommandText.tsx` — 导出（含 re-export）删除: fonts（原声明于 packages/client/ui-primitives/src/CommandText.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: DEFAULT_READ_MAX_LINES（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: ReadBlockLine（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: ReadBlockProps（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: ReadBlockLabels（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: renderSpans（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: ReadBlock（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: highlighting（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: highlighted（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: headLines（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: tailLines（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: windowed（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: gutterDigits（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: gutterStyle（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: paired（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: DEFAULT_DIFF_MAX_LINES（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: DiffHunk（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: DiffBlockProps（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: DiffBlockLabels（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: DiffRow（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: ROW_CLASS（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: MAX_DIFF_EDIT_LENGTH（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: localHunks（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: oldLines（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: diffTotals（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: buildRows（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: prevPath（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: contentLines（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: DiffBlock（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: firstLanguage（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: DEFAULT_SEARCH_MAX_LINES（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchBlockLineMatch（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchFileGroup（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchBlockCommon（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchBlockLabels（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchMatchesBlockProps（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchPathsBlockProps（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchBlockProps（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: shownCount（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: summaryText（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: toRows（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: isCollapsed（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: rowKey（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchBlock（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: toggleFile（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: naturalTail（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: tailLead（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: tailHeader（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebSourceView（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebSearchBlockProps（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebFetchBlockProps（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebBlockProps（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebBlockLabels（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: safeHref（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: linkLabel（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: SafeLink（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: SourceItem（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebSearchBlock（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebFetchBlock（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebBlock（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: CodeBlockProps（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: SHIKI_PRE_PROPS（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: STREAMING_LINE_GROUP_SIZE（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: DIFF_ROW_CLASS（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: renderDiffRow（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: kindClass（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: CodeBlock（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: diffRows（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: sourceLines（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: diffTokens（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: sessionRef（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: lineCacheRef（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: settledRef（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: streamedBody（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: sameGeneration（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: nextLine（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: tailGroup（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/FenceBlocks.tsx` — 导出（含 re-export）删除: FenceCodeBlockProps（原声明于 packages/client/ui-primitives/src/markdown/FenceBlocks.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/FenceBlocks.tsx` — 导出（含 re-export）删除: FenceCodeBlock（原声明于 packages/client/ui-primitives/src/markdown/FenceBlocks.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/FenceBlocks.tsx` — 导出（含 re-export）删除: FenceMathBlock（原声明于 packages/client/ui-primitives/src/markdown/FenceBlocks.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/JsonBlock.tsx` — 导出（含 re-export）删除: MAX_CHARS（原声明于 packages/client/ui-primitives/src/markdown/JsonBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/JsonBlock.tsx` — 导出（含 re-export）删除: JsonBlock（原声明于 packages/client/ui-primitives/src/markdown/JsonBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/JsonBlock.tsx` — 导出（含 re-export）删除: s（原声明于 packages/client/ui-primitives/src/markdown/JsonBlock.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: MarkdownExternalLinkHandler（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: MarkdownMenuTarget（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: MarkdownDelegateFenceInfo（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: MarkdownDelegate（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: MarkdownDelegateContext（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: MarkdownDelegateProviderProps（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: MarkdownDelegateProvider（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: delegate（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: useMarkdownDelegate（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: DetailDocumentState（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: DetailDocumentRead（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: detailDocumentState（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: DetailDocumentCopy（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: useDetailDocumentLabels（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: markdown（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: DetailDocumentLabels（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: DetailDocument（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: renderSettled（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: StreamingRenderer（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: newlyFrozen（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: frameTargets（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: frozenContext（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: tailContext（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: MarkdownText（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: streamRef（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: streamLabelsRef（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/plain-text.ts` — 导出（含 re-export）删除: MarkdownPlainTextMode（原声明于 packages/client/ui-primitives/src/markdown/plain-text.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/plain-text.ts` — 导出（含 re-export）删除: MarkdownPlainTextOptions（原声明于 packages/client/ui-primitives/src/markdown/plain-text.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/plain-text.ts` — 导出（含 re-export）删除: MarkdownNode（原声明于 packages/client/ui-primitives/src/markdown/plain-text.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/plain-text.ts` — 导出（含 re-export）删除: inlineText（原声明于 packages/client/ui-primitives/src/markdown/plain-text.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/plain-text.ts` — 导出（含 re-export）删除: compactInline（原声明于 packages/client/ui-primitives/src/markdown/plain-text.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/plain-text.ts` — 导出（含 re-export）删除: findFirstParagraph（原声明于 packages/client/ui-primitives/src/markdown/plain-text.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/plain-text.ts` — 导出（含 re-export）删除: extractMarkdownPlainText（原声明于 packages/client/ui-primitives/src/markdown/plain-text.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: SHIELD_OUTLINE_PATH（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: productIcon（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLayersOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLayersOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconNewChatOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconNewChatOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSearchOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSearchOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEyeOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEyeOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEyeOffOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEyeOffOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconGlobeOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconGlobeOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSettingsOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSettingsOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPanelLeftOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPanelLeftOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEllipsisOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEllipsisOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPlusOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPlusOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCheckOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCheckOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconBranchOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconBranchOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronDownOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronDownOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronLeftOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronLeftOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronRightOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronRightOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconTriangleRightFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconTriangleRightFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronUpOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronUpOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCloseOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCloseOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCloseFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCloseFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCloseCircleFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCloseCircleFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCopyOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCopyOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconRefreshOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconRefreshOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLikeOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLikeOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLikeFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLikeFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDislikeOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDislikeOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDislikeFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDislikeFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconShareOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconShareOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDeliverDocRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDeliverDocMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEditOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEditOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconThinkOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconThinkOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconAgentPresetOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconAgentPresetOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconBrowseOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconBrowseOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconContextInjectionOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconContextInjectionOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLinkOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLinkOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconRightUpOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconRightUpOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEnhanceOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEnhanceOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconTrashOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconTrashOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWarningOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWarningOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCheckCircleFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCheckCircleFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWarningTriangleOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWarningTriangleOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUserOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUserOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUsersOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUsersOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPaperPlaneOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPaperPlaneOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconStopFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconStopFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPaperclipOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPaperclipOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLoadingOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLoadingOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDownloadOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDownloadOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUploadOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUploadOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPlayOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPlayOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPauseOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPauseOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFullscreenOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFullscreenOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCodeOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCodeOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCordisPluginOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCordisPluginOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconApiOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconApiOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPersonalizationOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPersonalizationOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconProjectAddOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconProjectAddOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFolderOpenOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFolderOpenOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFolderOpenRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFolderOpenMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFolderCloseRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFolderCloseMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconTreeCornerRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconTreeCornerMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLightOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLightOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDarkOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDarkOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFollowsystemOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFollowsystemOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDataOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDataOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDatabaseOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDatabaseOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconClockOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconClockOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconGaugeOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconGaugeOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSendOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSendOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconQueueOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconQueueOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChecklistOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChecklistOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconListPenOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconListPenOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconGoalOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconGoalOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSparkleRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSparkleMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconInspectOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconInspectOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSkillOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSkillOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconQuestionOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconQuestionOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconInfoOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconInfoOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPluginPinwheelOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPluginPinwheelOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconAlarmClockOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconAlarmClockOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconArchiveOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconArchiveOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWrapLinesOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWrapLinesOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconNowrapFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconNowrapFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWrapFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWrapFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCompareSplitOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCompareSplitOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPlanOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPlanOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCompactOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCompactOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconShieldOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconShieldOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCheckCircleOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCheckCircleOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUnarchiveOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUnarchiveOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPinOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPinOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPinFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPinFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFlatListOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFlatListOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWorkspaceTreeOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWorkspaceTreeOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronsUpDownOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronsUpDownOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDragHandleOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDragHandleOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconArchiveOffOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconArchiveOffOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconArchiveCheckOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconArchiveCheckOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSlidersTwoOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSlidersTwoOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconMicrophoneOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconMicrophoneOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: AppsAddIconProps（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: appsAddIcon（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: Wide（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: Compact（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconAppsAddOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconAppsAddOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSaveOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSaveOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/plugin-artwork.tsx` — 导出（含 re-export）删除: useArtworkId（原声明于 packages/client/ui-primitives/src/plugin-artwork.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/plugin-artwork.tsx` — 导出（含 re-export）删除: PluginArtworkTerminal（原声明于 packages/client/ui-primitives/src/plugin-artwork.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/plugin-artwork.tsx` — 导出（含 re-export）删除: PluginArtworkLoop（原声明于 packages/client/ui-primitives/src/plugin-artwork.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/plugin-artwork.tsx` — 导出（含 re-export）删除: PluginArtworkSubagent（原声明于 packages/client/ui-primitives/src/plugin-artwork.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/plugin-artwork.tsx` — 导出（含 re-export）删除: PluginArtworkSearch（原声明于 packages/client/ui-primitives/src/plugin-artwork.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/plugin-artwork.tsx` — 导出（含 re-export）删除: PluginArtworkDefault（原声明于 packages/client/ui-primitives/src/plugin-artwork.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/guide-artwork.tsx` — 导出（含 re-export）删除: GuideArtworkBrowser（原声明于 packages/client/ui-primitives/src/guide-artwork.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/guide-artwork.tsx` — 导出（含 re-export）删除: GuideArtworkFiles（原声明于 packages/client/ui-primitives/src/guide-artwork.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ImageLightbox.tsx` — 导出（含 re-export）删除: ImageLightboxLabels（原声明于 packages/client/ui-primitives/src/ImageLightbox.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ImageLightbox.tsx` — 导出（含 re-export）删除: ImageLightbox（原声明于 packages/client/ui-primitives/src/ImageLightbox.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/ImageLightbox.tsx` — 导出（含 re-export）删除: restoreRef（原声明于 packages/client/ui-primitives/src/ImageLightbox.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/QuotePreview.tsx` — 导出（含 re-export）删除: QuoteMarkIcon（原声明于 packages/client/ui-primitives/src/QuotePreview.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/QuotePreview.tsx` — 导出（含 re-export）删除: QuotePreviewRemoval（原声明于 packages/client/ui-primitives/src/QuotePreview.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/QuotePreview.tsx` — 导出（含 re-export）删除: QuoteSummary（原声明于 packages/client/ui-primitives/src/QuotePreview.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/QuotePreview.tsx` — 导出（含 re-export）删除: QuotePreviewProps（原声明于 packages/client/ui-primitives/src/QuotePreview.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/QuotePreview.tsx` — 导出（含 re-export）删除: QuotePreview（原声明于 packages/client/ui-primitives/src/QuotePreview.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/QuotePreview.tsx` — 导出（含 re-export）删除: sourceRef（原声明于 packages/client/ui-primitives/src/QuotePreview.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/quote-text.ts` — 导出（含 re-export）删除: formatQuoteText（原声明于 packages/client/ui-primitives/src/markdown/quote-text.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: CODE_FILE_TYPES（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: CodeFileType（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: FileTypeProjectContext（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: CODE_FILE_TYPE_SET（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: FILE_NAME_TYPES（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: FILE_NAME_PREFIX_TYPES（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: FILE_NAME_SUFFIX_TYPES（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: LINK_CODE_EXTENSIONS（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: isCodeFileType（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: isLinkCodeExtension（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: classifyCodeFileType（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: pubspec（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/tooltip-placement.ts` — 导出（含 re-export）删除: TooltipSide（原声明于 packages/client/ui-primitives/src/tooltip-placement.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/tooltip-placement.ts` — 导出（含 re-export）删除: PlacementInput（原声明于 packages/client/ui-primitives/src/tooltip-placement.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/tooltip-placement.ts` — 导出（含 re-export）删除: TooltipPlacement（原声明于 packages/client/ui-primitives/src/tooltip-placement.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/tooltip-placement.ts` — 导出（含 re-export）删除: placeTooltip（原声明于 packages/client/ui-primitives/src/tooltip-placement.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/tooltip-placement.ts` — 导出（含 re-export）删除: margin（原声明于 packages/client/ui-primitives/src/tooltip-placement.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/tooltip-placement.ts` — 导出（含 re-export）删除: clampX（原声明于 packages/client/ui-primitives/src/tooltip-placement.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/tooltip-placement.ts` — 导出（含 re-export）删除: clampY（原声明于 packages/client/ui-primitives/src/tooltip-placement.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownCodeLabels（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownLabels（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: sanitizeUrl（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: remoteImageUrl（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: DESKTOP_MEDIA_ROUTES（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: vocabularyImageUrl（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: imageSource（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: imageLoads（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: nextImageLoad（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: freshImageUrl（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: ReferenceTargets（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: createReferenceTargets（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: collectReferenceTargets（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownPathImages（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownFileMentions（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownRenderContext（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderBlocks（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: wrapBlockChildren（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: BlockEntry（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderBlockEntries（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderChildren（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderNode（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: mention（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderCode（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: lang（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownFenceSeat（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: listLoose（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: listItemLoose（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderList（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: loose（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderListItem（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: checkbox（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: isParagraph（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderTable（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: align（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: columns（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: wide（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderTableRow（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: alignValue（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: anchorWrapsOnlyImages（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderSafeLink（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownAnchor（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderAnchor（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownFileLink（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: inlineCodeHttpUrl（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderImage（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownImage（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: LoadedMarkdownImage（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: contextMenuProps（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: imageProps（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: localFileName（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: urlFileName（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: img（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: referenceSuffix（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderLinkReference（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderImageReference（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderFootnoteReference（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderFootnoteSection（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: backrefs（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/props.ts` — 导出（含 re-export）删除: IconProps（原声明于 packages/client/ui-primitives/src/icons/props.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: ICON_REGULAR_STROKE（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: ICON_MEDIUM_STROKE（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: IconArtwork（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: ICON_ARTWORK（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: IconGlyph（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: IconWeight（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: STROKES（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: iconSymbolId（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: IconSymbolId（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: ICON_SYMBOLS（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）

## breaking

- **[package-removed]** `packages/client/ui-dockkit` — 包被移除或不再是独立包
- ★ **[package-removed]** `packages/client/ui-primitives` — 包被移除或不再是独立包
- **[package-removed]** `packages/client/ui-settings-plugin-inventory` — 包被移除或不再是独立包
- **[package-removed]** `packages/client/ui-settings-plugins` — 包被移除或不再是独立包
- **[package-removed]** `packages/client/ui-slots` — 包被移除或不再是独立包
- **[package-removed]** `packages/core/tool-executor-native` — 包被移除或不再是独立包
- **[package-removed]** `packages/core/tool-executor-ptc` — 包被移除或不再是独立包
- **[package-removed]** `packages/credentials/deepseek-account` — 包被移除或不再是独立包
- **[package-removed]** `packages/document/tool-office` — 包被移除或不再是独立包
- **[package-removed]** `packages/experimental/action-cards` — 包被移除或不再是独立包
- **[package-removed]** `packages/experimental/client-ui-action-cards` — 包被移除或不再是独立包
- **[package-removed]** `packages/experimental/client-ui-creation-recommendations` — 包被移除或不再是独立包
- **[package-removed]** `packages/experimental/client-ui-plugin-recommendations` — 包被移除或不再是独立包
- **[package-removed]** `packages/experimental/creation-recommendations` — 包被移除或不再是独立包
- **[package-removed]** `packages/experimental/personalized-recommendations` — 包被移除或不再是独立包
- **[package-removed]** `packages/experimental/plugin-recommendations` — 包被移除或不再是独立包
- **[package-removed]** `packages/experimental/ptc-runtime-python` — 包被移除或不再是独立包
- **[package-removed]** `packages/session/tool-working-directory` — 包被移除或不再是独立包
- **[config-scope-removed]** `config:@deepseek-ai/dsh-experimental-cua-macos` — 该包从配置目录移除，其 cordis.yml config 块不再可用
- **[config-scope-removed]** `config:@deepseek-ai/dsh-experimental-ptc-runtime-python` — 该包从配置目录移除，其 cordis.yml config 块不再可用
- **[config-scope-removed]** `config:@deepseek-ai/dsh-tool-executor-ptc` — 该包从配置目录移除，其 cordis.yml config 块不再可用
- **[config-scope-removed]** `config:@deepseek-ai/dsh-tool-office` — 该包从配置目录移除，其 cordis.yml config 块不再可用
- **[ast-export-removed]** `packages/api/session-controller` — 导出（含 re-export）删除: resolveSessionResource（原声明于 packages/api/session-controller/src/index.ts）
- **[ast-export-removed]** `packages/api/session-controller` — 导出（含 re-export）删除: sessionParameter（原声明于 packages/api/session-controller/src/index.ts）
- **[ast-export-removed]** `packages/boot/app-boot` — 导出（含 re-export）删除: userPatchesSchema（原声明于 packages/boot/app-boot/src/index.ts）
- **[ast-export-removed]** `packages/boot/app-boot` — 导出（含 re-export）删除: flattened（原声明于 packages/boot/app-boot/src/index.ts）
- **[ast-export-removed]** `packages/bundle/headless` — 导出（含 re-export）删除: liveEvents（原声明于 packages/bundle/headless/src/index.ts）
- **[ast-export-removed]** `packages/bundle/headless` — 导出（含 re-export）删除: currentPreset（原声明于 packages/bundle/headless/src/index.ts）
- **[ast-export-removed]** `packages/bundle/web-app` — 导出（含 re-export）删除: webUrl（原声明于 packages/bundle/web-app/src/index.ts）
- **[ast-export-removed]** `packages/bundle/web-app` — 导出（含 re-export）删除: authenticatedUrl（原声明于 packages/bundle/web-app/src/index.ts）
- **[ast-export-removed]** `packages/client/connection` — 导出（含 re-export）删除: cookieMaxAgeDays（原声明于 packages/client/connection/src/index.ts）
- **[ast-export-removed]** `packages/client/hmr` — 导出（含 re-export）删除: sseData（原声明于 packages/client/hmr/src/index.ts）
- **[ast-export-removed]** `packages/client/hmr` — 导出（含 re-export）删除: connections（原声明于 packages/client/hmr/src/index.ts）
- **[ast-export-removed]** `packages/client/hmr` — 导出（含 re-export）删除: publishGraph（原声明于 packages/client/hmr/src/index.ts）
- **[ast-export-removed]** `packages/client/hmr` — 导出（含 re-export）删除: disposeRoute（原声明于 packages/client/hmr/src/index.ts）
- **[ast-export-removed]** `packages/client/hmr` — 导出（含 re-export）删除: unsubscribeGraph（原声明于 packages/client/hmr/src/index.ts）
- ★ **[ast-export-removed]** `packages/client/modules` — 导出（含 re-export）删除: CLIENT_CHUNK（原声明于 packages/client/modules/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SlotMap（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SlotFactoryMap（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: LocaleNamespaceMap（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: ResourceProtocolMap（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: Translate（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: CommonKeyOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: LocaleKeysOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: TranslateNS（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: LocaleDictOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: PropsLocale（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SlotKind（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SlotScope（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SlotScopeTargetMap（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SlotEntryDef（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryLocalSlotDef（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SlotFactoryDef（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SlotSpec（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: ChildrenDecl（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: OwnerOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: EntryKeyOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: KeyPropsOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: HookContextOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SlotInjectOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: ScopeOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SessionStandardProps（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SessionMaybeStandardProps（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: GlobalStandardProps（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SessionIdOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: ScopeStandardProps（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: PropsRuntime（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: RenderOpts（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: ChainRenderOpts（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: HocRenderOpts（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: ChainSelect（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: ChainKeysOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: HocKeysOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: ContextualKeysOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: OrdinaryKeysOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: RenderSlotFn（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: MatchedShare（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: HocShare（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SessionAreaProps（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SessionProviderComponent（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: PropsRenderSlots（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SlotComponent（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryDefOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryInputPropsOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryChildrenOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryStoreOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryInjectOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryLocaleOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryLocalSlotsOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryLocalNameOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryLocalDefOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryLocalInputPropsOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryRenderPropsOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryRegistrationPropsOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryComponentPropsOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryLocalComponentPropsOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryLocalComponent（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: UseFactorySlot（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: RenderFactorySlot（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: PropsRenderFactories（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: HooksSources（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: KeyedHooksSources（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: KeyedSnapshotSelectorHook（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: StandardPropsOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SlotHookFactory（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: BoundHookOf（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: PropsSlotHooks（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SlotInjectFace（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: PropsHooks（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: PropsKeyedHooks（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: InjectFace（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: ComposedProps（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: InjectParams（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryInjectParams（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryField（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: RuntimeFactorySlots（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryInjectCollisionKeys（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryInputCollisionKeys（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryLocalCollisionKeys（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryRegistrationLocalScopeCollisionKeys（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryCollisionCheck（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryChildMismatchKeys（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryChildrenCheck（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: RegisterFactoryOptions（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: RegisterFactory（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: StoredFactory（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SlotLabel（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: KindOptions（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: RendersCheck（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: BaseOptions（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: StoredEntry（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: resolveSlotLabel（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: ErasedOptions（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SlotRecord（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: FactoryRecord（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: NO_ENTRIES（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: LiveSlotOccupant（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: LiveSlotNode（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: LiveFactoryNode（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: LiveCompositionNode（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: hocCell（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: SlotCore（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: childRecord（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: priority（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: occupantHint（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: occupant（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: childRec（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: heads（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: seenCells（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: buildSlot（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: buildFactory（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: nodeName（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: slots（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: factories（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/client/ui-slots` — 导出（含 re-export）删除: doomed（原声明于 packages/client/ui-slots/src/index.ts）
- **[ast-export-removed]** `packages/context/time-context` — 导出（含 re-export）删除: requestMessages（原声明于 packages/context/time-context/src/index.ts）
- **[ast-export-removed]** `packages/core/session` — 导出（含 re-export）删除: seedMarker（原声明于 packages/core/session/src/index.ts）
- **[ast-export-removed]** `packages/core/system-prompt` — 导出（含 re-export）删除: requiredContexts（原声明于 packages/core/system-prompt/src/index.ts）
- **[ast-export-removed]** `packages/core/tool-executor-native` — 导出（含 re-export）删除: NativeToolExecutor（原声明于 packages/core/tool-executor-native/src/index.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc` — 导出（含 re-export）删除: SDK_RENDERERS（原声明于 packages/core/tool-executor-ptc/src/index.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc` — 导出（含 re-export）删除: PtcExecutor（原声明于 packages/core/tool-executor-ptc/src/index.ts）
- **[ast-export-removed]** `packages/core/tools` — 导出（含 re-export）删除: ToolRegistration（原声明于 packages/core/tools/src/index.ts）
- **[ast-export-removed]** `packages/core/tools` — 导出（含 re-export）删除: ToolView（原声明于 packages/core/tools/src/index.ts）
- **[ast-export-removed]** `packages/core/tools` — 导出（含 re-export）删除: executor（原声明于 packages/core/tools/src/index.ts）
- **[ast-export-removed]** `packages/core/tools` — 导出（含 re-export）删除: restrictableNames（原声明于 packages/core/tools/src/index.ts）
- **[ast-export-removed]** `packages/document/office-kit` — 导出（含 re-export）删除: createConverter（原声明于 packages/document/office-kit/src/index.ts）
- **[ast-export-removed]** `packages/document/tool-office` — 导出（含 re-export）删除: OFFICE_TOOL_NAMES（原声明于 packages/document/tool-office/src/index.ts）
- **[ast-export-removed]** `packages/document/tool-office` — 导出（含 re-export）删除: when（原声明于 packages/document/tool-office/src/index.ts）
- **[ast-export-removed]** `packages/experimental/action-cards` — 导出（含 re-export）删除: DERIVED_PHASES（原声明于 packages/experimental/action-cards/src/index.ts）
- **[ast-export-removed]** `packages/experimental/action-cards` — 导出（含 re-export）删除: FINAL_PHASES（原声明于 packages/experimental/action-cards/src/index.ts）
- **[ast-export-removed]** `packages/experimental/action-cards` — 导出（含 re-export）删除: SKILL_TOOL（原声明于 packages/experimental/action-cards/src/index.ts）
- **[ast-export-removed]** `packages/experimental/action-cards` — 导出（含 re-export）删除: skillArguments（原声明于 packages/experimental/action-cards/src/index.ts）
- **[ast-export-removed]** `packages/experimental/action-cards` — 导出（含 re-export）删除: ActionCardError（原声明于 packages/experimental/action-cards/src/index.ts）
- **[ast-export-removed]** `packages/experimental/action-cards` — 导出（含 re-export）删除: issuesOf（原声明于 packages/experimental/action-cards/src/index.ts）
- **[ast-export-removed]** `packages/experimental/action-cards` — 导出（含 re-export）删除: loads（原声明于 packages/experimental/action-cards/src/index.ts）
- **[ast-signature-changed]** `packages/experimental/environment` — 签名变化: Entry
    旧: interface Entry<T> { controller: AbortController ready: Promise<OwnedSessionResource<T>> tail: Promise<void> closing?: Promise<void> }
    新: interface Entry { /** Settles once the channel is open and authenticated. */ readonly connection: Promise<Connection> /** Aborts the open: on unregistration, disposal, timeout, or when every waiting run has left. */ readonly controller: AbortController readonly waiters: Set<Waiter> /** Whether the open has settled; only an unsettled open is aborted when its last waiter leaves. */ settled: boolean /** Remove this entry from the service if it is still the environment's current one. */ readonly release: () => void }
- **[ast-export-removed]** `packages/experimental/client-ui-forge` — 导出（含 re-export）删除: branchPrefix（原声明于 packages/experimental/client-ui-forge/src/index.ts）
- **[ast-export-removed]** `packages/experimental/cua` — 导出（含 re-export）删除: systemPointer（原声明于 packages/experimental/cua/src/index.ts）
- **[ast-export-removed]** `packages/experimental/cua` — 导出（含 re-export）删除: mouseControl（原声明于 packages/experimental/cua/src/index.ts）
- **[ast-export-removed]** `packages/experimental/forge` — 导出（含 re-export）删除: FetchResults（原声明于 packages/experimental/forge/src/index.ts）
- **[ast-export-removed]** `packages/experimental/hooks-codex` — 导出（含 re-export）删除: blocksToText（原声明于 packages/experimental/hooks-codex/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: RESERVED_NAMES（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: RUNTIME_OWNED_GLOBALS（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: EXCEPTION_RESERVED_MEMBERS（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: DUNDER（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: FRAME_PARSE_CAP_BYTES（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: MAX_PENDING_CHUNKS（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: MAX_PENDING_REPLIES（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: FRAME_ENVELOPE_BYTES（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: MIN_LOG_BYTES（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: CLOSE_REAP_MARGIN_MS（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: OUTPUT_BUDGET_WORST_CASE_ADDRESS_SPACE_MULTIPLE（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: INTERPRETER_BASELINE_BYTES（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: HOST_PARSE_WORST_CASE_MULTIPLE（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: HOST_PARSE_BASELINE_BYTES（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: hostFrameParseCeiling（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: GROUP_REAP_POLL_MS（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: readProcessStart（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: resolvePythonBin（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: executableFile（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: MIN_CPYTHON（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: PYTHON_PROBE_TIMEOUT_MS（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: pythonEnvironment（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: validatePythonBin（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: major（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: minor（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: TRUNCATION_MARKER（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: TRUNCATION_MARKER_BYTES（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: UTF8_FATAL（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: serializedCharCost（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: jsonStringCostUpTo（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: Utf8CostState（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: accrueStrayCost（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: byte（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: capMessage（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: detachResidual（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: ValidatedNamespace（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: PythonPtcRuntime（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: heapNote（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: addressSpaceBytes（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: budgetableBytes（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: admissibleBudget（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: pythonBin（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: runs（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: wallTimer（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: injectedGlobals（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: claimGlobal（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: global（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: errorClass（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: validatedErrorClass（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: memberNameProperty（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: functions（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: fn（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: openParts（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: openSealed（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: truncateLogs（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: logBudget（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: logsTruncated（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: clearStray（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: StrayBuffer（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: strayOut（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: strayErr（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: captureStray（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: flushStray（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: drop（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: runnerStderr（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: pendingChunks（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: sealedBlocks（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: pendingBytes（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: firstFrameLen（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: sawNewline（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: nextCallId（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: bootAckGate（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: handleFrame（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: bill（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: replyQueue（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: pendingReplies（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: pendingCalls（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: postBatchCheckPending（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: waitForDrain（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: drainReplies（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: sendReply（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: killing（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: graceTimer（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: closeDeadline（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: leaderStarted（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: killGroup（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: nowStarted（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: kill（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: groupEmpty（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: finalize（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: hardDeadline（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: pollGroup（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: bootstrapWriteFailed（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: silenceStreamError（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: failBootstrapWrite（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python` — 导出（含 re-export）删除: runSent（原声明于 packages/experimental/ptc-runtime-python/src/index.ts）
- **[ast-export-removed]** `packages/host/frontend-static` — 导出（含 re-export）删除: authorizeIndex（原声明于 packages/host/frontend-static/src/index.ts）
- **[ast-export-removed]** `packages/host/open-in-app` — 导出（含 re-export）删除: OpenInAppConnection（原声明于 packages/host/open-in-app/src/index.ts）
- **[ast-export-removed]** `packages/host/open-in-app` — 导出（含 re-export）删除: rejection（原声明于 packages/host/open-in-app/src/index.ts）
- **[ast-export-removed]** `packages/llm/llm-deepseek-account` — 导出（含 re-export）删除: TOKEN_HEADER（原声明于 packages/llm/llm-deepseek-account/src/index.ts）
- **[ast-export-removed]** `packages/llm/llm-deepseek-api-key` — 导出（含 re-export）删除: presentApiKey（原声明于 packages/llm/llm-deepseek-api-key/src/index.ts）
- **[ast-export-removed]** `packages/llm/llm` — 导出（含 re-export）删除: assertUsableApiKey（原声明于 packages/llm/llm/src/index.ts）
- **[ast-export-removed]** `packages/mcp/mcp-client` — 导出（含 re-export）删除: connectionStatusOf（原声明于 packages/mcp/mcp-client/src/index.ts）
- **[ast-export-removed]** `packages/mcp/mcp-manager` — 导出（含 re-export）删除: templatedStrings（原声明于 packages/mcp/mcp-manager/src/index.ts）
- **[ast-export-removed]** `packages/mcp/mcp-manager` — 导出（含 re-export）删除: validateEntries（原声明于 packages/mcp/mcp-manager/src/index.ts）
- **[ast-export-removed]** `packages/plan/plan-mode` — 导出（含 re-export）删除: told（原声明于 packages/plan/plan-mode/src/index.ts）
- **[ast-export-removed]** `packages/ptc-runtime/ptc-runtime` — 导出（含 re-export）删除: DUNDER_MEMBER（原声明于 packages/ptc-runtime/ptc-runtime/src/index.ts）
- **[ast-export-removed]** `packages/ptc-runtime/ptc-runtime` — 导出（含 re-export）删除: PORTABLE_RESERVED_WORDS（原声明于 packages/ptc-runtime/ptc-runtime/src/index.ts）
- **[ast-export-removed]** `packages/session/session-persistence-jsonl` — 导出（含 re-export）删除: statted（原声明于 packages/session/session-persistence-jsonl/src/index.ts）
- **[ast-export-removed]** `packages/skill/skill-office` — 导出（含 re-export）删除: PYTHON_SKILLS（原声明于 packages/skill/skill-office/src/index.ts）
- **[ast-export-removed]** `packages/skill/tool-skill` — 导出（含 re-export）删除: toolVisible（原声明于 packages/skill/tool-skill/src/index.ts）
- ★ **[ast-export-removed]** `packages/subagent/tool-subagent-control` — 导出（含 re-export）删除: listAgents（原声明于 packages/subagent/tool-subagent-control/src/index.ts）
- ★ **[ast-export-removed]** `packages/subagent/tool-subagent` — 导出（含 re-export）删除: delegationTools（原声明于 packages/subagent/tool-subagent/src/index.ts）
- ★ **[ast-export-removed]** `packages/subagent/tool-subagent` — 导出（含 re-export）删除: subagentModelSelectionProjectionHandle（原声明于 packages/subagent/tool-subagent/src/index.ts）
- ★ **[ast-export-removed]** `packages/subagent/tool-subagent` — 导出（含 re-export）删除: selectionDescription（原声明于 packages/subagent/tool-subagent/src/index.ts）
- **[ast-export-removed]** `packages/web/web-deepseek-api` — 导出（含 re-export）删除: RouteName（原声明于 packages/web/web-deepseek-api/src/index.ts）
- **[ast-export-removed]** `packages/web/web-deepseek-api` — 导出（含 re-export）删除: ACCOUNT_PROVIDER（原声明于 packages/web/web-deepseek-api/src/index.ts）
- **[ast-export-removed]** `packages/web/web-deepseek-api` — 导出（含 re-export）删除: OFFICIAL_PROVIDER（原声明于 packages/web/web-deepseek-api/src/index.ts）
- **[ast-export-removed]** `packages/web/web-deepseek-api` — 导出（含 re-export）删除: ROUTE_PACKAGES（原声明于 packages/web/web-deepseek-api/src/index.ts）
- **[ast-export-removed]** `packages/web/web-deepseek-api` — 导出（含 re-export）删除: ruleSources（原声明于 packages/web/web-deepseek-api/src/index.ts）
- **[ast-export-removed]** `packages/web/web-deepseek-api` — 导出（含 re-export）删除: accountConfig（原声明于 packages/web/web-deepseek-api/src/index.ts）
- **[ast-export-removed]** `packages/web/web-deepseek-api` — 导出（含 re-export）删除: officialSource（原声明于 packages/web/web-deepseek-api/src/index.ts）
- **[ast-export-removed]** `packages/web/web-deepseek-api` — 导出（含 re-export）删除: accountSource（原声明于 packages/web/web-deepseek-api/src/index.ts）
- **[ast-export-removed]** `packages/web/web-deepseek-api` — 导出（含 re-export）删除: apiKeySource（原声明于 packages/web/web-deepseek-api/src/index.ts）
- **[ast-export-removed]** `packages/web/web-deepseek-api` — 导出（含 re-export）删除: routeConfig（原声明于 packages/web/web-deepseek-api/src/index.ts）
- **[ast-export-removed]** `packages/web/web-deepseek-api` — 导出（含 re-export）删除: toolsBase（原声明于 packages/web/web-deepseek-api/src/index.ts）
- **[ast-export-removed]** `packages/web/web-search-deepseek` — 导出（含 re-export）删除: apiKeyEnv（原声明于 packages/web/web-search-deepseek/src/index.ts）
- **[ast-export-removed]** `packages/attachment/attachment-local/src/request-image.ts` — 导出（含 re-export）删除: encodedVersion（原声明于 packages/attachment/attachment-local/src/request-image.ts）
- **[ast-export-removed]** `packages/client/connection/src/rpc.ts` — 导出（含 re-export）删除: ConnectionRequestRejection（原声明于 packages/client/connection/src/rpc.ts）
- **[ast-export-removed]** `packages/client/connection/src/rpc.ts` — 导出（含 re-export）删除: ConnectionIndexRequest（原声明于 packages/client/connection/src/rpc.ts）
- **[ast-export-removed]** `packages/client/connection/src/rpc.ts` — 导出（含 re-export）删除: ConnectionIndexResponse（原声明于 packages/client/connection/src/rpc.ts）
- **[ast-export-removed]** `packages/client/connection/src/rpc.ts` — 导出（含 re-export）删除: ConnectionAdmission（原声明于 packages/client/connection/src/rpc.ts）
- **[ast-export-removed]** `packages/client/connection/src/rpc-host.ts` — 导出（含 re-export）删除: PeerRecord（原声明于 packages/client/connection/src/rpc-host.ts）
- **[ast-export-removed]** `packages/client/hmr/src/events.ts` — 导出（含 re-export）删除: PluginsEventParseResult（原声明于 packages/client/hmr/src/events.ts）
- **[ast-export-removed]** `packages/client/hmr/src/events.ts` — 导出（含 re-export）删除: parsePluginsEventFrame（原声明于 packages/client/hmr/src/events.ts）
- **[ast-export-removed]** `packages/client/hmr/src/events.ts` — 导出（含 re-export）删除: EVENTS_ROUTE（原声明于 packages/client/hmr/src/events.ts）
- ★ **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: ClientBundleRegistration
    旧: export interface ClientBundleRegistration { /** Plugin id (package name) — the registration key; must match the graph row being executed. */ id: string /** Package-local chunk filename; absent for the package's `client.js` entry. */ chunk?: string /** * Closure factory holding the whole bundle body: receives the module-table * require whose `async` operation loads generated chunks, and returns the * bundle's exports. The factory runs once, at materialization. */ factory: (require: ClientBundleRequire) => Record<string, unknown> }
    新: export type ClientBundleRegistration = DshClientModuleManifest
- **[ast-export-removed]** `packages/client/ui-account-notifications/src/config.ts` — 导出（含 re-export）删除: NOTIFICATIONS_CONFIG_GLOBAL（原声明于 packages/client/ui-account-notifications/src/config.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: PaneId（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: SplitId（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: NodeId（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: TabId（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: SplitAxis（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: SplitDirection（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: DockZone（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: DockMode（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: FloatRect（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: SplitNode（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: PaneHost（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: PaneNode（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: LayoutNode（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: TabRecord（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: LayoutState（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: PaneAttachment（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: LayoutOp（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: FocusOpType（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/types.ts` — 导出（含 re-export）删除: ApplyResult（原声明于 packages/client/ui-dockkit/src/contract/types.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: focusSnapshot（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: paneActiveTabs（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: raise（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: reseatFocus（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: emptyDockPane（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: assertFreeNode（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: assertFreeTab（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applySplit（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: pane（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: newPane（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: sizes（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: rehomed（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyMerge（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: focus（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: siblingId（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyOpenTab（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: seated（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyInsertTab（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: tabs（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyCloseTab（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: activeTabId（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyInsertPane（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: tabUpdates（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: restoredTab（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: inverse（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: attach（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: floats（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyMoveTab（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyReorderTab（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyFocusTab（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: focused（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyFocusPane（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyResize（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: split（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyFloat（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: floated（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyUnfloat（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: rect（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: tabId（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: docked（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: reshapeFloat（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: reshaped（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyMoveFloat（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyResizeFloat（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyRestoreFocus（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/operations.ts` — 导出（含 re-export）删除: applyOp（原声明于 packages/client/ui-dockkit/src/engine/operations.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/sequence.ts` — 导出（含 re-export）删除: HistoryEntry（原声明于 packages/client/ui-dockkit/src/engine/sequence.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/sequence.ts` — 导出（含 re-export）删除: History（原声明于 packages/client/ui-dockkit/src/engine/sequence.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/sequence.ts` — 导出（含 re-export）删除: EMPTY_HISTORY（原声明于 packages/client/ui-dockkit/src/engine/sequence.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/sequence.ts` — 导出（含 re-export）删除: HistoryStep（原声明于 packages/client/ui-dockkit/src/engine/sequence.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/sequence.ts` — 导出（含 re-export）删除: FOCUS_OP_TYPES（原声明于 packages/client/ui-dockkit/src/engine/sequence.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/sequence.ts` — 导出（含 re-export）删除: isFocusOp（原声明于 packages/client/ui-dockkit/src/engine/sequence.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/sequence.ts` — 导出（含 re-export）删除: isFocusEntry（原声明于 packages/client/ui-dockkit/src/engine/sequence.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/sequence.ts` — 导出（含 re-export）删除: canStepBack（原声明于 packages/client/ui-dockkit/src/engine/sequence.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/sequence.ts` — 导出（含 re-export）删除: canStepForward（原声明于 packages/client/ui-dockkit/src/engine/sequence.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/sequence.ts` — 导出（含 re-export）删除: recordedOps（原声明于 packages/client/ui-dockkit/src/engine/sequence.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/sequence.ts` — 导出（含 re-export）删除: stepBack（原声明于 packages/client/ui-dockkit/src/engine/sequence.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/sequence.ts` — 导出（含 re-export）删除: stepForward（原声明于 packages/client/ui-dockkit/src/engine/sequence.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/sequence.ts` — 导出（含 re-export）删除: Sequencer（原声明于 packages/client/ui-dockkit/src/engine/sequence.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: getNode（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: getPane（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: getSplit（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: getTab（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: floatRect（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: floatIndex（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: onlyTabId（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: findParent（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: findTabPane（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: dockPaneIds（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: normalizeSizes（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: entriesOf（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: keysOf（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: withNodes（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: withTabs（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: insertAt（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: removeAt（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: neighbourTabId（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: paneWithTabs（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: replaceInParent（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: descend（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: firstDockPaneId（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/tree.ts` — 导出（含 re-export）删除: topRightPaneId（原声明于 packages/client/ui-dockkit/src/engine/tree.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/constraints.ts` — 导出（含 re-export）删除: MAX_DOCK_PANES（原声明于 packages/client/ui-dockkit/src/engine/constraints.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/constraints.ts` — 导出（含 re-export）删除: MIN_PANE_FRACTION（原声明于 packages/client/ui-dockkit/src/engine/constraints.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/constraints.ts` — 导出（含 re-export）删除: FLOAT_DEFAULT_SIZE（原声明于 packages/client/ui-dockkit/src/engine/constraints.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/constraints.ts` — 导出（含 re-export）删除: FLOAT_MIN_SIZE（原声明于 packages/client/ui-dockkit/src/engine/constraints.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/constraints.ts` — 导出（含 re-export）删除: DOCK_EDGE_FRACTION（原声明于 packages/client/ui-dockkit/src/engine/constraints.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/constraints.ts` — 导出（含 re-export）删除: dockPaneCount（原声明于 packages/client/ui-dockkit/src/engine/constraints.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/constraints.ts` — 导出（含 re-export）删除: canSplit（原声明于 packages/client/ui-dockkit/src/engine/constraints.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/constraints.ts` — 导出（含 re-export）删除: DOCK_ZONES（原声明于 packages/client/ui-dockkit/src/engine/constraints.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/constraints.ts` — 导出（含 re-export）删除: distance（原声明于 packages/client/ui-dockkit/src/engine/constraints.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/constraints.ts` — 导出（含 re-export）删除: zoneSplit（原声明于 packages/client/ui-dockkit/src/engine/constraints.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/constraints.ts` — 导出（含 re-export）删除: clampSizes（原声明于 packages/client/ui-dockkit/src/engine/constraints.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/constraints.ts` — 导出（含 re-export）删除: under（原声明于 packages/client/ui-dockkit/src/engine/constraints.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/constraints.ts` — 导出（含 re-export）删除: remainder（原声明于 packages/client/ui-dockkit/src/engine/constraints.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/constraints.ts` — 导出（含 re-export）删除: freeTotal（原声明于 packages/client/ui-dockkit/src/engine/constraints.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: DropTarget（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: containsPoint（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: zoneInRect（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: insertionIndex（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: PaneMeasure（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: SplitMinimums（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: SPLIT_MINIMUMS（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: HalvesFit（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: halvesFit（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: borders（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: halfWidth（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: halfHeight（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: DRAG_THRESHOLD（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: passedThreshold（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: dividerSizes（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: Size（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: movedRect（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: resizedRect（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: FloatBounds（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: FLOAT_RESISTANCE（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: clampAxis（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: legalFloatRect（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: resist（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: resistedRect（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: legal（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: MAX_INVERTIBLE（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: unresist（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: unresistedRect（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: boundedResize（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: floatRectAt（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/geometry.ts` — 导出（含 re-export）删除: GRAB_OFFSET（原声明于 packages/client/ui-dockkit/src/engine/geometry.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: Mint（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: FLOAT_CASCADE_STEP（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: FLOAT_ORIGIN（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: NOTHING（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: OpenContentInput（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: PlannedTab（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: findPaneContentTab（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: findContentTab（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: activeDockPaneId（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: tabInto（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: planSetExpanded（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: planSetMode（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: planSplitPane（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: newPaneId（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: planAddTab（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: planOpenContent（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: paneId（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: planDuplicateTab（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: planPlaceTab（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: planDropTab（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: vacates（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: planFloatTab（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: planUnfloatPane（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: planResizeSplit（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: planSettle（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: emptied（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/planner.ts` — 导出（含 re-export）删除: merge（原声明于 packages/client/ui-dockkit/src/engine/planner.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/controller.ts` — 导出（含 re-export）删除: DockSnapshot（原声明于 packages/client/ui-dockkit/src/engine/controller.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/controller.ts` — 导出（含 re-export）删除: DockControllerOptions（原声明于 packages/client/ui-dockkit/src/engine/controller.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/controller.ts` — 导出（含 re-export）删除: DockController（原声明于 packages/client/ui-dockkit/src/engine/controller.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/initial.ts` — 导出（含 re-export）删除: IdMinter（原声明于 packages/client/ui-dockkit/src/engine/initial.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/initial.ts` — 导出（含 re-export）删除: createIdMinter（原声明于 packages/client/ui-dockkit/src/engine/initial.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/initial.ts` — 导出（含 re-export）删除: counter（原声明于 packages/client/ui-dockkit/src/engine/initial.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/initial.ts` — 导出（含 re-export）删除: TabFactory（原声明于 packages/client/ui-dockkit/src/engine/initial.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/engine/initial.ts` — 导出（含 re-export）删除: createInitialState（原声明于 packages/client/ui-dockkit/src/engine/initial.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/adapter.ts` — 导出（含 re-export）删除: DockLabels（原声明于 packages/client/ui-dockkit/src/contract/adapter.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/adapter.ts` — 导出（含 re-export）删除: TabRenderer（原声明于 packages/client/ui-dockkit/src/contract/adapter.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/adapter.ts` — 导出（含 re-export）删除: TabMenuExtras（原声明于 packages/client/ui-dockkit/src/contract/adapter.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/contract/adapter.ts` — 导出（含 re-export）删除: DockIntents（原声明于 packages/client/ui-dockkit/src/contract/adapter.ts）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: DockSurfaceProps（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: DividerDrag（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: Preview（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: NO_PREVIEW（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: NO_FITS（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: ALWAYS（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: hitTest（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: sourceIndex（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: fit（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: draggedSizes（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: SIZE_TOLERANCE（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: sameSizes（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: Surface（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: withSurface（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: remeasure（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: splitBlock（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: startX（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: startY（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: dragging（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: box（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: drag（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: DockSurface（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: DockLayoutProps（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/DockSurface.tsx` — 导出（含 re-export）删除: DockLayout（原声明于 packages/client/ui-dockkit/src/components/DockSurface.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: FloatLayerProps（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: FloatDrag（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: draggedRect（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: dx（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: dy（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: sameRect（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: raised（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: floatBounds（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: caption（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: reducedMotion（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: VELOCITY_WINDOW_MS（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: DrawnSample（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: sampleDrawn（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: releaseVelocity（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: rate（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: Settling（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: floatStyle（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: useFloatGestures（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: cancelSettling（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: dt（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: axis（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: rectOf（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: drawn（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: reduce（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: pressed（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: samples（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: FloatHeader（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- **[ast-export-removed]** `packages/client/ui-dockkit/src/components/FloatLayer.tsx` — 导出（含 re-export）删除: FloatLayer（原声明于 packages/client/ui-dockkit/src/components/FloatLayer.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/CodeToolbar.tsx` — 导出（含 re-export）删除: CodeToolbarLabels（原声明于 packages/client/ui-primitives/src/CodeToolbar.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/CodeToolbar.tsx` — 导出（含 re-export）删除: CodeToolbarProps（原声明于 packages/client/ui-primitives/src/CodeToolbar.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/CodeToolbar.tsx` — 导出（含 re-export）删除: CodeToolbar（原声明于 packages/client/ui-primitives/src/CodeToolbar.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/CodeToolbar.tsx` — 导出（含 re-export）删除: wrapLabel（原声明于 packages/client/ui-primitives/src/CodeToolbar.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/CodeToolbar.tsx` — 导出（含 re-export）删除: clipboardLabel（原声明于 packages/client/ui-primitives/src/CodeToolbar.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/UserMessageBubble.tsx` — 导出（含 re-export）删除: UserMessageBubbleProps（原声明于 packages/client/ui-primitives/src/UserMessageBubble.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/UserMessageBubble.tsx` — 导出（含 re-export）删除: UserMessageBubble（原声明于 packages/client/ui-primitives/src/UserMessageBubble.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/StateDot.tsx` — 导出（含 re-export）删除: StateDotState（原声明于 packages/client/ui-primitives/src/StateDot.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/StateDot.tsx` — 导出（含 re-export）删除: syncSpinner（原声明于 packages/client/ui-primitives/src/StateDot.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/StateDot.tsx` — 导出（含 re-export）删除: pinSpinner（原声明于 packages/client/ui-primitives/src/StateDot.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/StateDot.tsx` — 导出（含 re-export）删除: spinner（原声明于 packages/client/ui-primitives/src/StateDot.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/StateDot.tsx` — 导出（含 re-export）删除: StateDot（原声明于 packages/client/ui-primitives/src/StateDot.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/StateDot.tsx` — 导出（含 re-export）删除: edge（原声明于 packages/client/ui-primitives/src/StateDot.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DisclosureRow.tsx` — 导出（含 re-export）删除: DisclosureRowProps（原声明于 packages/client/ui-primitives/src/DisclosureRow.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DisclosureRow.tsx` — 导出（含 re-export）删除: DisclosureRow（原声明于 packages/client/ui-primitives/src/DisclosureRow.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DisclosureRow.tsx` — 导出（含 re-export）删除: rowExpands（原声明于 packages/client/ui-primitives/src/DisclosureRow.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DisclosureRow.tsx` — 导出（含 re-export）删除: toggleFromLeading（原声明于 packages/client/ui-primitives/src/DisclosureRow.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DisclosureRow.tsx` — 导出（含 re-export）删除: toggleFromKeyboard（原声明于 packages/client/ui-primitives/src/DisclosureRow.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DisclosureRow.tsx` — 导出（含 re-export）删除: collapsedLeading（原声明于 packages/client/ui-primitives/src/DisclosureRow.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: ROW_FADE_MS（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: ROW_GLIDE_MS（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: AnimatedRowsProps（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: RowPosition（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: Viewport（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: RowSnapshot（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: sameRows（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: visibleViewport（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: intersects（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: AnimatedRows（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: nextKeys（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: previousRow（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/AnimatedRows.tsx` — 导出（含 re-export）删除: animation（原声明于 packages/client/ui-primitives/src/AnimatedRows.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useRowDragPreview.ts` — 导出（含 re-export）删除: useRowDragPreview（原声明于 packages/client/ui-primitives/src/useRowDragPreview.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useRowDragPreview.ts` — 导出（含 re-export）删除: clear（原声明于 packages/client/ui-primitives/src/useRowDragPreview.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useRowDragPreview.ts` — 导出（含 re-export）删除: wasDragging（原声明于 packages/client/ui-primitives/src/useRowDragPreview.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TextShimmer.tsx` — 导出（含 re-export）删除: DecorativeCopy（原声明于 packages/client/ui-primitives/src/TextShimmer.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TextShimmer.tsx` — 导出（含 re-export）删除: TextShimmerProps（原声明于 packages/client/ui-primitives/src/TextShimmer.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TextShimmer.tsx` — 导出（含 re-export）删除: TextContent（原声明于 packages/client/ui-primitives/src/TextShimmer.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TextShimmer.tsx` — 导出（含 re-export）删除: decorative（原声明于 packages/client/ui-primitives/src/TextShimmer.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TextShimmer.tsx` — 导出（含 re-export）删除: generated（原声明于 packages/client/ui-primitives/src/TextShimmer.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TextShimmer.tsx` — 导出（含 re-export）删除: TextShimmer（原声明于 packages/client/ui-primitives/src/TextShimmer.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Button.tsx` — 导出（含 re-export）删除: ButtonVariant（原声明于 packages/client/ui-primitives/src/Button.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Button.tsx` — 导出（含 re-export）删除: Button（原声明于 packages/client/ui-primitives/src/Button.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ZoomControls.tsx` — 导出（含 re-export）删除: steppedZoom（原声明于 packages/client/ui-primitives/src/ZoomControls.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ZoomControls.tsx` — 导出（含 re-export）删除: ZoomControlsHandle（原声明于 packages/client/ui-primitives/src/ZoomControls.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ZoomControls.tsx` — 导出（含 re-export）删除: ZoomControls（原声明于 packages/client/ui-primitives/src/ZoomControls.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ZoomControls.tsx` — 导出（含 re-export）删除: displayZoom（原声明于 packages/client/ui-primitives/src/ZoomControls.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ZoomControls.tsx` — 导出（含 re-export）删除: selectedId（原声明于 packages/client/ui-primitives/src/ZoomControls.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/document-zoom.ts` — 导出（含 re-export）删除: DOCUMENT_ZOOM（原声明于 packages/client/ui-primitives/src/document-zoom.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/document-zoom.ts` — 导出（含 re-export）删除: DocumentZoomLabels（原声明于 packages/client/ui-primitives/src/document-zoom.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Pill.tsx` — 导出（含 re-export）删除: Pill（原声明于 packages/client/ui-primitives/src/Pill.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedTabs.tsx` — 导出（含 re-export）删除: SegmentedTab（原声明于 packages/client/ui-primitives/src/SegmentedTabs.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedTabs.tsx` — 导出（含 re-export）删除: SegmentedTabs（原声明于 packages/client/ui-primitives/src/SegmentedTabs.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedTabs.tsx` — 导出（含 re-export）删除: selectedIndex（原声明于 packages/client/ui-primitives/src/SegmentedTabs.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedTabs.tsx` — 导出（含 re-export）删除: onKeyDown（原声明于 packages/client/ui-primitives/src/SegmentedTabs.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedTabs.tsx` — 导出（含 re-export）删除: tablist（原声明于 packages/client/ui-primitives/src/SegmentedTabs.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedTabs.tsx` — 导出（含 re-export）删除: nextItem（原声明于 packages/client/ui-primitives/src/SegmentedTabs.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tag.tsx` — 导出（含 re-export）删除: TagTone（原声明于 packages/client/ui-primitives/src/Tag.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tag.tsx` — 导出（含 re-export）删除: Tag（原声明于 packages/client/ui-primitives/src/Tag.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PathLabel.tsx` — 导出（含 re-export）删除: PathLabel（原声明于 packages/client/ui-primitives/src/PathLabel.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PathLabel.tsx` — 导出（含 re-export）删除: boxRef（原声明于 packages/client/ui-primitives/src/PathLabel.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PathLabel.tsx` — 导出（含 re-export）删除: textRef（原声明于 packages/client/ui-primitives/src/PathLabel.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PathLabel.tsx` — 导出（含 re-export）删除: outer（原声明于 packages/client/ui-primitives/src/PathLabel.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Switch.tsx` — 导出（含 re-export）删除: Switch（原声明于 packages/client/ui-primitives/src/Switch.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedControl.tsx` — 导出（含 re-export）删除: SegmentedControlOption（原声明于 packages/client/ui-primitives/src/SegmentedControl.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedControl.tsx` — 导出（含 re-export）删除: WalkKey（原声明于 packages/client/ui-primitives/src/SegmentedControl.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedControl.tsx` — 导出（含 re-export）删除: isWalkKey（原声明于 packages/client/ui-primitives/src/SegmentedControl.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedControl.tsx` — 导出（含 re-export）删除: SegmentedControl（原声明于 packages/client/ui-primitives/src/SegmentedControl.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SegmentedControl.tsx` — 导出（含 re-export）删除: indicator（原声明于 packages/client/ui-primitives/src/SegmentedControl.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Checkbox.tsx` — 导出（含 re-export）删除: Checkbox（原声明于 packages/client/ui-primitives/src/Checkbox.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Input.tsx` — 导出（含 re-export）删除: Input（原声明于 packages/client/ui-primitives/src/Input.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/InlineEditor.tsx` — 导出（含 re-export）删除: InlineEditor（原声明于 packages/client/ui-primitives/src/InlineEditor.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/InlineEditor.tsx` — 导出（含 re-export）删除: composing（原声明于 packages/client/ui-primitives/src/InlineEditor.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: MenuItem（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: MenuSeparator（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: MenuLabel（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: MenuEntry（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: MenuItemButtonProps（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: MenuItemButton（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: Menu（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: rootRef（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: listRef（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: menuId（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: pointX（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: pointY（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: point（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: visualOrigin（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: walkIndex（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: triggerRef（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: selectingWithTab（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: refocusAnchor（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: remembered（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: refocusAfterSelection（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: navigation（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: exitingRef（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: openRef（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: submenu（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: submenuEvents（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: anchorName（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: positioned（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: currentAnchor（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: onPointerDown（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: insideList（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: anchored（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: buttons（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: onWindowBlur（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: onEscape（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: onOtherKey（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: itemColumns（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: footerColumns（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Menu.tsx` — 导出（含 re-export）删除: hasSub（原声明于 packages/client/ui-primitives/src/Menu.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/MenuSurface.tsx` — 导出（含 re-export）删除: MENU_TRANSITION_MS（原声明于 packages/client/ui-primitives/src/MenuSurface.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/MenuSurface.tsx` — 导出（含 re-export）删除: MenuSurfaceProps（原声明于 packages/client/ui-primitives/src/MenuSurface.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/MenuSurface.tsx` — 导出（含 re-export）删除: MenuSurface（原声明于 packages/client/ui-primitives/src/MenuSurface.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/MenuSurface.tsx` — 导出（含 re-export）删除: backingRef（原声明于 packages/client/ui-primitives/src/MenuSurface.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/MenuSurface.tsx` — 导出（含 re-export）删除: anchorStyle（原声明于 packages/client/ui-primitives/src/MenuSurface.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: MenuGroup（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: headingId（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: observeStickyMenuGroups（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: stripObserver（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: viewportHeight（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: stuck（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: startObserver（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: sizeObserver（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/MenuGroup.tsx` — 导出（含 re-export）删除: top（原声明于 packages/client/ui-primitives/src/MenuGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useAnchoredMaxHeight.ts` — 导出（含 re-export）删除: MARGIN（原声明于 packages/client/ui-primitives/src/useAnchoredMaxHeight.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useAnchoredMaxHeight.ts` — 导出（含 re-export）删除: useAnchoredMaxHeight（原声明于 packages/client/ui-primitives/src/useAnchoredMaxHeight.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useDismissOnOutsidePointer.ts` — 导出（含 re-export）删除: useDismissOnOutsidePointer（原声明于 packages/client/ui-primitives/src/useDismissOnOutsidePointer.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useDismissOnOutsidePointer.ts` — 导出（含 re-export）删除: closeOutside（原声明于 packages/client/ui-primitives/src/useDismissOnOutsidePointer.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: PREVIEW_FADE_MS（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: PREVIEW_MAX_HEIGHT（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: PREVIEW_INSET（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: INLINE_PREVIEW_WIDTH（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: ANCHOR_GAP（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: VIEWPORT_MARGIN（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: CardPosition（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: HoverCard（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: cardRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: portalRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: timerRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: copyTimerRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: copyHeightRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: copyEpochRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: copyingRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: mountedRef（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: parentGroup（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: clearCopied（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: clearTimer（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: dismissImmediately（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: groupVisible（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: dismiss（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: place（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: h（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: bounds（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: topMargin（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: belowTop（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: above（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: onTop（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: maxHeight（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: maxWidth（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: bridgeTop（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: bridgeLeft（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: copyEpoch（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: copyable（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCard.tsx` — 导出（含 re-export）删除: dismissFromAnchor（原声明于 packages/client/ui-primitives/src/HoverCard.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCardGroup.tsx` — 导出（含 re-export）删除: GroupState（原声明于 packages/client/ui-primitives/src/HoverCardGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCardGroup.tsx` — 导出（含 re-export）删除: HoverCardGroupContext（原声明于 packages/client/ui-primitives/src/HoverCardGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCardGroup.tsx` — 导出（含 re-export）删除: HoverCardGroup（原声明于 packages/client/ui-primitives/src/HoverCardGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCardGroup.tsx` — 导出（含 re-export）删除: warm（原声明于 packages/client/ui-primitives/src/HoverCardGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCardGroup.tsx` — 导出（含 re-export）删除: overCard（原声明于 packages/client/ui-primitives/src/HoverCardGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCardGroup.tsx` — 导出（含 re-export）删除: fromGroup（原声明于 packages/client/ui-primitives/src/HoverCardGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/HoverCardGroup.tsx` — 导出（含 re-export）删除: intoGroup（原声明于 packages/client/ui-primitives/src/HoverCardGroup.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/pointer-grace.ts` — 导出（含 re-export）删除: POINTER_GRACE_MS（原声明于 packages/client/ui-primitives/src/pointer-grace.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/pointer-grace.ts` — 导出（含 re-export）删除: PointerGrace（原声明于 packages/client/ui-primitives/src/pointer-grace.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/pointer-grace.ts` — 导出（含 re-export）删除: usePointerGrace（原声明于 packages/client/ui-primitives/src/pointer-grace.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/pointer-grace.ts` — 导出（含 re-export）删除: closeRef（原声明于 packages/client/ui-primitives/src/pointer-grace.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ShortcutKeys.tsx` — 导出（含 re-export）删除: ShortcutKeys（原声明于 packages/client/ui-primitives/src/ShortcutKeys.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/keyboard-composition.ts` — 导出（含 re-export）删除: observeComposition（原声明于 packages/client/ui-primitives/src/keyboard-composition.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/keyboard-composition.ts` — 导出（含 re-export）删除: blur（原声明于 packages/client/ui-primitives/src/keyboard-composition.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/keyboard-composition.ts` — 导出（含 re-export）删除: guarded（原声明于 packages/client/ui-primitives/src/keyboard-composition.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/focus.ts` — 导出（含 re-export）删除: navigationKeys（原声明于 packages/client/ui-primitives/src/focus.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/focus.ts` — 导出（含 re-export）删除: mobileDevice（原声明于 packages/client/ui-primitives/src/focus.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/focus.ts` — 导出（含 re-export）删除: isMobileDevice（原声明于 packages/client/ui-primitives/src/focus.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/focus.ts` — 导出（含 re-export）删除: focusWithoutRing（原声明于 packages/client/ui-primitives/src/focus.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/focus.ts` — 导出（含 re-export）删除: navigate（原声明于 packages/client/ui-primitives/src/focus.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: modalSelector（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: closeTopModal（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: foreground（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: isBehindModal（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: focusable（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: useModalLayer（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: pendingRestore（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: keydown（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: atEdge（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/useModalLayer.ts` — 导出（含 re-export）删除: wasTop（原声明于 packages/client/ui-primitives/src/useModalLayer.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Modal.tsx` — 导出（含 re-export）删除: ModalBaseProps（原声明于 packages/client/ui-primitives/src/Modal.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Modal.tsx` — 导出（含 re-export）删除: ModalProps（原声明于 packages/client/ui-primitives/src/Modal.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Modal.tsx` — 导出（含 re-export）删除: Modal（原声明于 packages/client/ui-primitives/src/Modal.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Modal.tsx` — 导出（含 re-export）删除: dialog（原声明于 packages/client/ui-primitives/src/Modal.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/RiskConfirmation.tsx` — 导出（含 re-export）删除: RiskConfirmationProps（原声明于 packages/client/ui-primitives/src/RiskConfirmation.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/RiskConfirmation.tsx` — 导出（含 re-export）删除: RiskConfirmation（原声明于 packages/client/ui-primitives/src/RiskConfirmation.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ConnectionIndicator.tsx` — 导出（含 re-export）删除: ConnectionIndicatorState（原声明于 packages/client/ui-primitives/src/ConnectionIndicator.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ConnectionIndicator.tsx` — 导出（含 re-export）删除: EXIT_MS（原声明于 packages/client/ui-primitives/src/ConnectionIndicator.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ConnectionIndicator.tsx` — 导出（含 re-export）删除: ConnectionIndicator（原声明于 packages/client/ui-primitives/src/ConnectionIndicator.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ConnectionIndicator.tsx` — 导出（含 re-export）删除: leaving（原声明于 packages/client/ui-primitives/src/ConnectionIndicator.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ConnectionIndicator.tsx` — 导出（含 re-export）删除: leavingClass（原声明于 packages/client/ui-primitives/src/ConnectionIndicator.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ConnectionIndicator.tsx` — 导出（含 re-export）删除: connecting（原声明于 packages/client/ui-primitives/src/ConnectionIndicator.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FishLogo.tsx` — 导出（含 re-export）删除: FISH_LOGO_VIEWBOX（原声明于 packages/client/ui-primitives/src/FishLogo.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FishLogo.tsx` — 导出（含 re-export）删除: FISH_LOGO_PATH（原声明于 packages/client/ui-primitives/src/FishLogo.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FishLogo.tsx` — 导出（含 re-export）删除: FishLogo（原声明于 packages/client/ui-primitives/src/FishLogo.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/BrandWordmark.tsx` — 导出（含 re-export）删除: BrandWordmarkProps（原声明于 packages/client/ui-primitives/src/BrandWordmark.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/BrandWordmark.tsx` — 导出（含 re-export）删除: BrandWordmark（原声明于 packages/client/ui-primitives/src/BrandWordmark.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconArtworkProps（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: ReadOnlyArtwork（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: WorkspaceWriteArtwork（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: FullAccessArtwork（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: AutoReviewArtwork（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconReadOnlyRegular（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconReadOnlyMedium（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconWorkspaceWriteRegular（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconWorkspaceWriteMedium（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconFullAccessRegular（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconFullAccessMedium（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconAutoReviewRegular（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/PermissionIcon.tsx` — 导出（含 re-export）删除: PermissionIconAutoReviewMedium（原声明于 packages/client/ui-primitives/src/PermissionIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReferenceIcon.tsx` — 导出（含 re-export）删除: ReferenceIconKind（原声明于 packages/client/ui-primitives/src/ReferenceIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReferenceIcon.tsx` — 导出（含 re-export）删除: ReferenceIconProps（原声明于 packages/client/ui-primitives/src/ReferenceIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReferenceIcon.tsx` — 导出（含 re-export）删除: WeightedReferenceIconProps（原声明于 packages/client/ui-primitives/src/ReferenceIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReferenceIcon.tsx` — 导出（含 re-export）删除: ReferenceIconArtwork（原声明于 packages/client/ui-primitives/src/ReferenceIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReferenceIcon.tsx` — 导出（含 re-export）删除: ReferenceIconRegular（原声明于 packages/client/ui-primitives/src/ReferenceIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReferenceIcon.tsx` — 导出（含 re-export）删除: ReferenceIconMedium（原声明于 packages/client/ui-primitives/src/ReferenceIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: LinkIconKind（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: LinkIconProps（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: WeightedLinkIconProps（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: classifyLinkPath（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: PhotoGlyph（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: PaperDocGlyph（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: PaperGlyph（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: LinkIconArtwork（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: LinkIconRegular（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/LinkIcon.tsx` — 导出（含 re-export）删除: LinkIconMedium（原声明于 packages/client/ui-primitives/src/LinkIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FileType（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FileTypeKind（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: ClassifiedFileType（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: TraditionalFileType（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FileTypeIconProps（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: EXTENSION_TYPES（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: NAME_TYPES（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: fileExtension（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: classifyFileType（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FILE_BODY（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FILE_FOLD（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FILE_MARK_TRANSFORM（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: LARGE_FILE_MARK_TRANSFORM（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FOLDER_MARK_TRANSFORM（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FileGlyph（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FolderGlyph（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: SpreadsheetGlyph（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: glyph（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/FileTypeIcon.tsx` — 导出（含 re-export）删除: FileTypeIcon（原声明于 packages/client/ui-primitives/src/FileTypeIcon.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/user-text.tsx` — 导出（含 re-export）删除: UserTextRunProps（原声明于 packages/client/ui-primitives/src/user-text.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/user-text.tsx` — 导出（含 re-export）删除: UserTextRun（原声明于 packages/client/ui-primitives/src/user-text.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/user-text.tsx` — 导出（含 re-export）删除: ReferenceChipProps（原声明于 packages/client/ui-primitives/src/user-text.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/user-text.tsx` — 导出（含 re-export）删除: ReferenceChip（原声明于 packages/client/ui-primitives/src/user-text.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/user-text.tsx` — 导出（含 re-export）删除: className（原声明于 packages/client/ui-primitives/src/user-text.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: TooltipSuppression（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: AnchorProps（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: TooltipLabel（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: Tooltip（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: childRef（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: mergedRef（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: bubble（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: resolvedLabel（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: showTimer（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: triggers（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: suppressAncestors（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: anchorRect（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: horizontal（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: offsetX（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: offsetY（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: onResize（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: cancelShow（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: show（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: showAfterDelay（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Tooltip.tsx` — 导出（含 re-export）删除: hide（原声明于 packages/client/ui-primitives/src/Tooltip.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/input-modality.ts` — 导出（含 re-export）删除: INPUT_MODALITY（原声明于 packages/client/ui-primitives/src/input-modality.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/input-modality.ts` — 导出（含 re-export）删除: INPUT_MODALITY_ATTRIBUTE（原声明于 packages/client/ui-primitives/src/input-modality.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/input-modality.ts` — 导出（含 re-export）删除: FOCUS_NAVIGATION（原声明于 packages/client/ui-primitives/src/input-modality.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/input-modality.ts` — 导出（含 re-export）删除: pointerOwnsFocus（原声明于 packages/client/ui-primitives/src/input-modality.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/input-modality.ts` — 导出（含 re-export）删除: keyFocusOrigin（原声明于 packages/client/ui-primitives/src/input-modality.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/input-modality.ts` — 导出（含 re-export）删除: pointerModality（原声明于 packages/client/ui-primitives/src/input-modality.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Toast.tsx` — 导出（含 re-export）删除: HOLD_MS（原声明于 packages/client/ui-primitives/src/Toast.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Toast.tsx` — 导出（含 re-export）删除: FADE_MS（原声明于 packages/client/ui-primitives/src/Toast.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Toast.tsx` — 导出（含 re-export）删除: Toast（原声明于 packages/client/ui-primitives/src/Toast.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Toast.tsx` — 导出（含 re-export）删除: latestOnDone（原声明于 packages/client/ui-primitives/src/Toast.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/Toast.tsx` — 导出（含 re-export）删除: measure（原声明于 packages/client/ui-primitives/src/Toast.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/file-size.ts` — 导出（含 re-export）删除: fileSizeText（原声明于 packages/client/ui-primitives/src/file-size.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/file-size.ts` — 导出（含 re-export）删除: kb（原声明于 packages/client/ui-primitives/src/file-size.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/file-size.ts` — 导出（含 re-export）删除: mb（原声明于 packages/client/ui-primitives/src/file-size.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/file-size.ts` — 导出（含 re-export）删除: gb（原声明于 packages/client/ui-primitives/src/file-size.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/clipboard.ts` — 导出（含 re-export）删除: writeClipboard（原声明于 packages/client/ui-primitives/src/clipboard.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/clipboard.ts` — 导出（含 re-export）删除: exec（原声明于 packages/client/ui-primitives/src/clipboard.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/file-drag-actions.ts` — 导出（含 re-export）删除: FileDragSource（原声明于 packages/client/ui-primitives/src/file-drag-actions.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/file-drag-actions.ts` — 导出（含 re-export）删除: PreparedFileDrag（原声明于 packages/client/ui-primitives/src/file-drag-actions.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/file-drag-actions.ts` — 导出（含 re-export）删除: FileDragActions（原声明于 packages/client/ui-primitives/src/file-drag-actions.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DraggableImage.tsx` — 导出（含 re-export）删除: DraggableImageProps（原声明于 packages/client/ui-primitives/src/DraggableImage.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DraggableImage.tsx` — 导出（含 re-export）删除: DraggableImage（原声明于 packages/client/ui-primitives/src/DraggableImage.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/use-clipboard-copy.ts` — 导出（含 re-export）删除: ClipboardCopyState（原声明于 packages/client/ui-primitives/src/use-clipboard-copy.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/use-clipboard-copy.ts` — 导出（含 re-export）删除: useClipboardCopy（原声明于 packages/client/ui-primitives/src/use-clipboard-copy.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/use-clipboard-copy.ts` — 导出（含 re-export）删除: copyPending（原声明于 packages/client/ui-primitives/src/use-clipboard-copy.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/use-clipboard-copy.ts` — 导出（含 re-export）删除: copyTimer（原声明于 packages/client/ui-primitives/src/use-clipboard-copy.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/use-clipboard-copy.ts` — 导出（含 re-export）删除: onCopy（原声明于 packages/client/ui-primitives/src/use-clipboard-copy.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/SettingsForm.tsx` — 导出（含 re-export）删除: SettingsFormLabels（原声明于 packages/client/ui-primitives/src/settings-form/SettingsForm.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/SettingsForm.tsx` — 导出（含 re-export）删除: SettingsFormProps（原声明于 packages/client/ui-primitives/src/settings-form/SettingsForm.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/SettingsForm.tsx` — 导出（含 re-export）删除: SettingsForm（原声明于 packages/client/ui-primitives/src/settings-form/SettingsForm.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/SettingsForm.tsx` — 导出（含 re-export）删除: discard（原声明于 packages/client/ui-primitives/src/settings-form/SettingsForm.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/fields.tsx` — 导出（含 re-export）删除: SettingsFieldProps（原声明于 packages/client/ui-primitives/src/settings-form/fields.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/fields.tsx` — 导出（含 re-export）删除: SettingsValueField（原声明于 packages/client/ui-primitives/src/settings-form/fields.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/fields.tsx` — 导出（含 re-export）删除: helpId（原声明于 packages/client/ui-primitives/src/settings-form/fields.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/fields.tsx` — 导出（含 re-export）删除: hasMessage（原声明于 packages/client/ui-primitives/src/settings-form/fields.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/fields.tsx` — 导出（含 re-export）删除: SettingsSecretField（原声明于 packages/client/ui-primitives/src/settings-form/fields.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFormScopeSnapshot（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFormPathOp（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFormScope（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFieldWrite（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFieldSpec（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsSecretSpec（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFieldState（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFormShell（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFormActions（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: StagedEdit（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: PlannedWrite（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: settingsNumberField（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: settingsTextField（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: SettingsFormModel（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: landed（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/settings-form/form-model.ts` — 导出（含 re-export）删除: secret（原声明于 packages/client/ui-primitives/src/settings-form/form-model.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/code-highlighting.ts` — 导出（含 re-export）删除: CodeHighlighter（原声明于 packages/client/ui-primitives/src/code-highlighting.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/code-highlighting.ts` — 导出（含 re-export）删除: useCodeHighlighter（原声明于 packages/client/ui-primitives/src/code-highlighting.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/relative-time.ts` — 导出（含 re-export）删除: RelativeTimeUnit（原声明于 packages/client/ui-primitives/src/relative-time.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/relative-time.ts` — 导出（含 re-export）删除: RelativeTime（原声明于 packages/client/ui-primitives/src/relative-time.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/relative-time.ts` — 导出（含 re-export）删除: relativeTime（原声明于 packages/client/ui-primitives/src/relative-time.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/relative-time.ts` — 导出（含 re-export）删除: MIN（原声明于 packages/client/ui-primitives/src/relative-time.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/relative-time.ts` — 导出（含 re-export）删除: HOUR（原声明于 packages/client/ui-primitives/src/relative-time.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/relative-time.ts` — 导出（含 re-export）删除: DAY（原声明于 packages/client/ui-primitives/src/relative-time.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: Ranked（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: boundaryBonus（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: alignmentScore（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: noMatch（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: leftLeft（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: bestGapped（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: bonus（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: rankByName（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/rank-by-name.ts` — 导出（含 re-export）删除: keyScore（原声明于 packages/client/ui-primitives/src/rank-by-name.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/darwin-desktop.ts` — 导出（含 re-export）删除: isDarwinDesktop（原声明于 packages/client/ui-primitives/src/darwin-desktop.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: OBJECT_PREVIEW_LIMIT（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: ARRAY_PREVIEW_LIMIT（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: PREVIEW_DEPTH_LIMIT（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonTreeLabels（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: valueCopyMenuItems（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: objectCopyMenuItems（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonPath（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: RowTarget（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: CopyMode（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: CopySnapshot（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: createCopyStore（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonCopyAction（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: getSnapshot（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: buttonRef（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: copyTitle（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: isExpandableValue（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: bracketOf（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: previewPrimitive（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: previewValue（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: array（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: primitiveValue（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: fieldText（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: pathId（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: claimFocus（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: moveFocus（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: expanders（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: nextExpander（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: NodeField（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonTreeNodeProps（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonString（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: contentsId（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: contentRef（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: rawRef（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: lineHeight（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: clips（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: bottom（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: fieldId（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonTreeNode（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: expanderRef（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: nodeId（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: expandable（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: toggle（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: onExpanderKeyDown（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: formattedPath（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: copyText（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonTreeProps（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: JsonTree（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: rootEntries（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: firstExpandableIndex（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: firstExpandableEntry（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: initialTabStopId（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: activeRowRef（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: resetTimer（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: copySequence（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: setActiveRow（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: clearCopyTarget（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: handleRowHover（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: handleRootMouseOver（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: sequence（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/JsonTree.tsx` — 导出（含 re-export）删除: renderCopy（原声明于 packages/client/ui-primitives/src/JsonTree.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: DEFAULT_TERMINAL_MAX_LINES（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: TerminalBlockLabels（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: TerminalBlockProps（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: promptLabel（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: statusText（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: runState（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: renderLine（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: TerminalBlock（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: terminated（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: onToggle（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: showState（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/TerminalBlock.tsx` — 导出（含 re-export）删除: commandLines（原声明于 packages/client/ui-primitives/src/TerminalBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/CommandText.tsx` — 导出（含 re-export）删除: CommandTextProps（原声明于 packages/client/ui-primitives/src/CommandText.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/CommandText.tsx` — 导出（含 re-export）删除: CommandText（原声明于 packages/client/ui-primitives/src/CommandText.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/CommandText.tsx` — 导出（含 re-export）删除: fonts（原声明于 packages/client/ui-primitives/src/CommandText.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: DEFAULT_READ_MAX_LINES（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: ReadBlockLine（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: ReadBlockProps（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: ReadBlockLabels（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: renderSpans（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: ReadBlock（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: highlighting（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: highlighted（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: headLines（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: tailLines（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: windowed（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: gutterDigits（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: gutterStyle（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ReadBlock.tsx` — 导出（含 re-export）删除: paired（原声明于 packages/client/ui-primitives/src/ReadBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: DEFAULT_DIFF_MAX_LINES（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: DiffHunk（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: DiffBlockProps（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: DiffBlockLabels（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: DiffRow（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: ROW_CLASS（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: MAX_DIFF_EDIT_LENGTH（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: localHunks（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: oldLines（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: diffTotals（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: buildRows（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: prevPath（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: contentLines（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: DiffBlock（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DiffBlock.tsx` — 导出（含 re-export）删除: firstLanguage（原声明于 packages/client/ui-primitives/src/DiffBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: DEFAULT_SEARCH_MAX_LINES（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchBlockLineMatch（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchFileGroup（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchBlockCommon（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchBlockLabels（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchMatchesBlockProps（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchPathsBlockProps（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchBlockProps（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: shownCount（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: summaryText（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: toRows（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: isCollapsed（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: rowKey（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: SearchBlock（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: toggleFile（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: naturalTail（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: tailLead（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/SearchBlock.tsx` — 导出（含 re-export）删除: tailHeader（原声明于 packages/client/ui-primitives/src/SearchBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebSourceView（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebSearchBlockProps（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebFetchBlockProps（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebBlockProps（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebBlockLabels（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: safeHref（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: linkLabel（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: SafeLink（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: SourceItem（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebSearchBlock（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebFetchBlock（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/WebBlock.tsx` — 导出（含 re-export）删除: WebBlock（原声明于 packages/client/ui-primitives/src/WebBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: CodeBlockProps（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: SHIKI_PRE_PROPS（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: STREAMING_LINE_GROUP_SIZE（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: DIFF_ROW_CLASS（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: renderDiffRow（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: kindClass（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: CodeBlock（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: diffRows（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: sourceLines（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: diffTokens（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: sessionRef（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: lineCacheRef（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: settledRef（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: streamedBody（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: sameGeneration（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: nextLine（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/CodeBlock.tsx` — 导出（含 re-export）删除: tailGroup（原声明于 packages/client/ui-primitives/src/markdown/CodeBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/FenceBlocks.tsx` — 导出（含 re-export）删除: FenceCodeBlockProps（原声明于 packages/client/ui-primitives/src/markdown/FenceBlocks.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/FenceBlocks.tsx` — 导出（含 re-export）删除: FenceCodeBlock（原声明于 packages/client/ui-primitives/src/markdown/FenceBlocks.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/FenceBlocks.tsx` — 导出（含 re-export）删除: FenceMathBlock（原声明于 packages/client/ui-primitives/src/markdown/FenceBlocks.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/JsonBlock.tsx` — 导出（含 re-export）删除: MAX_CHARS（原声明于 packages/client/ui-primitives/src/markdown/JsonBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/JsonBlock.tsx` — 导出（含 re-export）删除: JsonBlock（原声明于 packages/client/ui-primitives/src/markdown/JsonBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/JsonBlock.tsx` — 导出（含 re-export）删除: s（原声明于 packages/client/ui-primitives/src/markdown/JsonBlock.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: MarkdownExternalLinkHandler（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: MarkdownMenuTarget（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: MarkdownDelegateFenceInfo（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: MarkdownDelegate（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: MarkdownDelegateContext（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: MarkdownDelegateProviderProps（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: MarkdownDelegateProvider（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: delegate（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx` — 导出（含 re-export）删除: useMarkdownDelegate（原声明于 packages/client/ui-primitives/src/markdown/MarkdownDelegate.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: DetailDocumentState（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: DetailDocumentRead（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: detailDocumentState（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: DetailDocumentCopy（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: useDetailDocumentLabels（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: markdown（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: DetailDocumentLabels（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/DetailDocument.tsx` — 导出（含 re-export）删除: DetailDocument（原声明于 packages/client/ui-primitives/src/DetailDocument.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: renderSettled（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: StreamingRenderer（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: newlyFrozen（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: frameTargets（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: frozenContext（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: tailContext（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: MarkdownText（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: streamRef（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/MarkdownText.tsx` — 导出（含 re-export）删除: streamLabelsRef（原声明于 packages/client/ui-primitives/src/markdown/MarkdownText.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/plain-text.ts` — 导出（含 re-export）删除: MarkdownPlainTextMode（原声明于 packages/client/ui-primitives/src/markdown/plain-text.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/plain-text.ts` — 导出（含 re-export）删除: MarkdownPlainTextOptions（原声明于 packages/client/ui-primitives/src/markdown/plain-text.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/plain-text.ts` — 导出（含 re-export）删除: MarkdownNode（原声明于 packages/client/ui-primitives/src/markdown/plain-text.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/plain-text.ts` — 导出（含 re-export）删除: inlineText（原声明于 packages/client/ui-primitives/src/markdown/plain-text.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/plain-text.ts` — 导出（含 re-export）删除: compactInline（原声明于 packages/client/ui-primitives/src/markdown/plain-text.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/plain-text.ts` — 导出（含 re-export）删除: findFirstParagraph（原声明于 packages/client/ui-primitives/src/markdown/plain-text.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/plain-text.ts` — 导出（含 re-export）删除: extractMarkdownPlainText（原声明于 packages/client/ui-primitives/src/markdown/plain-text.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: SHIELD_OUTLINE_PATH（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: productIcon（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLayersOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLayersOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconNewChatOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconNewChatOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSearchOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSearchOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEyeOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEyeOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEyeOffOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEyeOffOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconGlobeOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconGlobeOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSettingsOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSettingsOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPanelLeftOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPanelLeftOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEllipsisOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEllipsisOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPlusOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPlusOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCheckOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCheckOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconBranchOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconBranchOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronDownOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronDownOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronLeftOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronLeftOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronRightOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronRightOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconTriangleRightFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconTriangleRightFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronUpOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronUpOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCloseOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCloseOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCloseFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCloseFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCloseCircleFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCloseCircleFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCopyOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCopyOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconRefreshOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconRefreshOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLikeOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLikeOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLikeFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLikeFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDislikeOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDislikeOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDislikeFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDislikeFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconShareOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconShareOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDeliverDocRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDeliverDocMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEditOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEditOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconThinkOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconThinkOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconAgentPresetOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconAgentPresetOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconBrowseOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconBrowseOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconContextInjectionOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconContextInjectionOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLinkOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLinkOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconRightUpOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconRightUpOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEnhanceOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconEnhanceOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconTrashOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconTrashOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWarningOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWarningOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCheckCircleFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCheckCircleFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWarningTriangleOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWarningTriangleOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUserOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUserOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUsersOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUsersOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPaperPlaneOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPaperPlaneOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconStopFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconStopFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPaperclipOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPaperclipOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLoadingOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLoadingOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDownloadOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDownloadOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUploadOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUploadOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPlayOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPlayOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPauseOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPauseOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFullscreenOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFullscreenOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCodeOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCodeOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCordisPluginOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCordisPluginOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconApiOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconApiOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPersonalizationOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPersonalizationOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconProjectAddOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconProjectAddOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFolderOpenOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFolderOpenOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFolderOpenRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFolderOpenMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFolderCloseRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFolderCloseMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconTreeCornerRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconTreeCornerMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLightOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconLightOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDarkOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDarkOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFollowsystemOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFollowsystemOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDataOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDataOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDatabaseOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDatabaseOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconClockOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconClockOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconGaugeOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconGaugeOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSendOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSendOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconQueueOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconQueueOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChecklistOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChecklistOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconListPenOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconListPenOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconGoalOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconGoalOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSparkleRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSparkleMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconInspectOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconInspectOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSkillOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSkillOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconQuestionOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconQuestionOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconInfoOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconInfoOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPluginPinwheelOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPluginPinwheelOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconAlarmClockOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconAlarmClockOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconArchiveOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconArchiveOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWrapLinesOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWrapLinesOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconNowrapFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconNowrapFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWrapFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWrapFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCompareSplitOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCompareSplitOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPlanOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPlanOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCompactOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCompactOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconShieldOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconShieldOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCheckCircleOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconCheckCircleOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUnarchiveOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconUnarchiveOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPinOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPinOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPinFillRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconPinFillMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFlatListOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconFlatListOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWorkspaceTreeOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconWorkspaceTreeOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronsUpDownOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconChevronsUpDownOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDragHandleOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconDragHandleOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconArchiveOffOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconArchiveOffOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconArchiveCheckOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconArchiveCheckOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSlidersTwoOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSlidersTwoOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconMicrophoneOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconMicrophoneOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: AppsAddIconProps（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: appsAddIcon（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: Wide（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: Compact（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconAppsAddOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconAppsAddOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSaveOutlineRegular（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/index.tsx` — 导出（含 re-export）删除: IconSaveOutlineMedium（原声明于 packages/client/ui-primitives/src/icons/index.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/plugin-artwork.tsx` — 导出（含 re-export）删除: useArtworkId（原声明于 packages/client/ui-primitives/src/plugin-artwork.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/plugin-artwork.tsx` — 导出（含 re-export）删除: PluginArtworkTerminal（原声明于 packages/client/ui-primitives/src/plugin-artwork.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/plugin-artwork.tsx` — 导出（含 re-export）删除: PluginArtworkLoop（原声明于 packages/client/ui-primitives/src/plugin-artwork.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/plugin-artwork.tsx` — 导出（含 re-export）删除: PluginArtworkSubagent（原声明于 packages/client/ui-primitives/src/plugin-artwork.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/plugin-artwork.tsx` — 导出（含 re-export）删除: PluginArtworkSearch（原声明于 packages/client/ui-primitives/src/plugin-artwork.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/plugin-artwork.tsx` — 导出（含 re-export）删除: PluginArtworkDefault（原声明于 packages/client/ui-primitives/src/plugin-artwork.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/guide-artwork.tsx` — 导出（含 re-export）删除: GuideArtworkBrowser（原声明于 packages/client/ui-primitives/src/guide-artwork.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/guide-artwork.tsx` — 导出（含 re-export）删除: GuideArtworkFiles（原声明于 packages/client/ui-primitives/src/guide-artwork.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ImageLightbox.tsx` — 导出（含 re-export）删除: ImageLightboxLabels（原声明于 packages/client/ui-primitives/src/ImageLightbox.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ImageLightbox.tsx` — 导出（含 re-export）删除: ImageLightbox（原声明于 packages/client/ui-primitives/src/ImageLightbox.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/ImageLightbox.tsx` — 导出（含 re-export）删除: restoreRef（原声明于 packages/client/ui-primitives/src/ImageLightbox.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/QuotePreview.tsx` — 导出（含 re-export）删除: QuoteMarkIcon（原声明于 packages/client/ui-primitives/src/QuotePreview.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/QuotePreview.tsx` — 导出（含 re-export）删除: QuotePreviewRemoval（原声明于 packages/client/ui-primitives/src/QuotePreview.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/QuotePreview.tsx` — 导出（含 re-export）删除: QuoteSummary（原声明于 packages/client/ui-primitives/src/QuotePreview.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/QuotePreview.tsx` — 导出（含 re-export）删除: QuotePreviewProps（原声明于 packages/client/ui-primitives/src/QuotePreview.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/QuotePreview.tsx` — 导出（含 re-export）删除: QuotePreview（原声明于 packages/client/ui-primitives/src/QuotePreview.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/QuotePreview.tsx` — 导出（含 re-export）删除: sourceRef（原声明于 packages/client/ui-primitives/src/QuotePreview.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/quote-text.ts` — 导出（含 re-export）删除: formatQuoteText（原声明于 packages/client/ui-primitives/src/markdown/quote-text.ts）
- **[ast-export-removed]** `packages/client/ui-settings-models/src/onboarding-config.ts` — 导出（含 re-export）删除: ONBOARDING_CONFIG_GLOBAL（原声明于 packages/client/ui-settings-models/src/onboarding-config.ts）
- **[ast-export-removed]** `packages/client/ui-slots/src/renderer.ts` — 导出（含 re-export）删除: LocaleFace（原声明于 packages/client/ui-slots/src/renderer.ts）
- **[ast-export-removed]** `packages/client/ui-slots/src/renderer.ts` — 导出（含 re-export）删除: HostObservable（原声明于 packages/client/ui-slots/src/renderer.ts）
- **[ast-export-removed]** `packages/client/ui-slots/src/renderer.ts` — 导出（含 re-export）删除: standardHookPropName（原声明于 packages/client/ui-slots/src/renderer.ts）
- **[ast-export-removed]** `packages/client/ui-slots/src/renderer.ts` — 导出（含 re-export）删除: StoreInstanceLike（原声明于 packages/client/ui-slots/src/renderer.ts）
- **[ast-export-removed]** `packages/client/ui-slots/src/renderer.ts` — 导出（含 re-export）删除: KeyedStandardSource（原声明于 packages/client/ui-slots/src/renderer.ts）
- **[ast-export-removed]** `packages/client/ui-slots/src/renderer.ts` — 导出（含 re-export）删除: StandardSourceBinding（原声明于 packages/client/ui-slots/src/renderer.ts）
- **[ast-export-removed]** `packages/client/ui-slots/src/renderer.ts` — 导出（含 re-export）删除: ScopedStandardSourceBinding（原声明于 packages/client/ui-slots/src/renderer.ts）
- **[ast-export-removed]** `packages/client/ui-slots/src/renderer.ts` — 导出（含 re-export）删除: SlotScopeAdapter（原声明于 packages/client/ui-slots/src/renderer.ts）
- **[ast-export-removed]** `packages/client/ui-slots/src/renderer.ts` — 导出（含 re-export）删除: RootStandardSourceContribution（原声明于 packages/client/ui-slots/src/renderer.ts）
- **[ast-export-removed]** `packages/client/ui-slots/src/renderer.ts` — 导出（含 re-export）删除: SlotRendererHost（原声明于 packages/client/ui-slots/src/renderer.ts）
- **[ast-export-removed]** `packages/client/ui-slots/src/renderer.ts` — 导出（含 re-export）删除: SlotRenderer（原声明于 packages/client/ui-slots/src/renderer.ts）
- **[ast-export-removed]** `packages/client/ui-slots/src/renderer.ts` — 导出（含 re-export）删除: StaleAuthorizationError（原声明于 packages/client/ui-slots/src/renderer.ts）
- **[ast-export-removed]** `packages/client/ui-slots/src/renderer.ts` — 导出（含 re-export）删除: SlotOwnershipError（原声明于 packages/client/ui-slots/src/renderer.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/ts-types.ts` — 导出（含 re-export）删除: outputInstruction（原声明于 packages/core/tool-executor-ptc/src/ts-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: isBareIdentifier（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: RESERVED（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: TYPING_ORDER（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: RenderState（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: UNPRINTABLE（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: LONE_SURROGATE（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: camelCase（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: MAX_CLASS_NAME_BASE（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: MAX_LIST_NESTING（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: capClassNameBase（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: allocateClassName（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: childClassName（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: pyScalar（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: renderType（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-signature-changed]** `packages/experimental/liveshare-protocol/src/tunnel-protocol.ts` — 签名变化: Frame
    旧: interface Frame { // A validated JSON-schema node past the root `assertSupportedJsonSchema` // (the root frame's schema is asserted before any frame is built), so the // walk reads its fields without casts — the same typed-frame shape as the // sibling ts-types renderer. schema: JsonSchemaNode className: string phase: 'start' | 'children' kind?: 'oneOf' | 'array' | 'typeddict' node?: JsonSchemaNode /** Open `list[` brackets enclosing this node in the annotation being built ({@link MAX_LIST_NESTING}). */ listDepth: number children: { schema: JsonSchemaNode; className: string; listDepth: number }[] childIndex: number childTypes: string[] entries: [string, JsonSchemaNode][] allocated?: string }
    新: export type Frame = ShareRpcFrame | ShareRpcResFrame | ShareRpcCancelFrame | ShareAccessStateFrame
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: newFrame（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: union（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: fieldType（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: jsonSchemaToPy（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: SDK_INSTRUCTIONS（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: renderToolsSdkPy（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: statements（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: argType（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: outputType（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: bodyLines（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: classBlock（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tool-executor-ptc/src/py-types.ts` — 导出（含 re-export）删除: errorDeclaration（原声明于 packages/core/tool-executor-ptc/src/py-types.ts）
- **[ast-export-removed]** `packages/core/tools/src/contracts.ts` — 导出（含 re-export）删除: ToolActivationContext（原声明于 packages/core/tools/src/contracts.ts）
- **[ast-export-removed]** `packages/core/tools/src/contracts.ts` — 导出（含 re-export）删除: ToolRegistrationOptions（原声明于 packages/core/tools/src/contracts.ts）
- **[ast-export-removed]** `packages/core/tools/src/contracts.ts` — 导出（含 re-export）删除: ResolvedToolSet（原声明于 packages/core/tools/src/contracts.ts）
- **[ast-export-removed]** `packages/core/tools/src/contracts.ts` — 导出（含 re-export）删除: ToolActivationError（原声明于 packages/core/tools/src/contracts.ts）
- **[ast-export-removed]** `packages/core/tools/src/executor.ts` — 导出（含 re-export）删除: ToolModelInput（原声明于 packages/core/tools/src/executor.ts）
- **[ast-export-removed]** `packages/core/tools/src/executor.ts` — 导出（含 re-export）删除: ToolPromptSection（原声明于 packages/core/tools/src/executor.ts）
- **[ast-export-removed]** `packages/core/tools/src/executor.ts` — 导出（含 re-export）删除: ToolExecutor（原声明于 packages/core/tools/src/executor.ts）
- **[ast-export-removed]** `packages/core/tools/src/executor.ts` — 导出（含 re-export）删除: ToolExecutorUnavailableError（原声明于 packages/core/tools/src/executor.ts）
- **[ast-export-removed]** `packages/experimental/client-ui-forge/src/types.ts` — 导出（含 re-export）删除: ForgeBranches（原声明于 packages/experimental/client-ui-forge/src/types.ts）
- **[ast-export-removed]** `packages/experimental/cua/src/types.ts` — 导出（含 re-export）删除: CuaScreenshot（原声明于 packages/experimental/cua/src/types.ts）
- **[ast-export-removed]** `packages/experimental/cua/src/types.ts` — 导出（含 re-export）删除: CuaObservationSink（原声明于 packages/experimental/cua/src/types.ts）
- **[ast-export-removed]** `packages/experimental/cua/src/types.ts` — 导出（含 re-export）删除: CuaObservationOptions（原声明于 packages/experimental/cua/src/types.ts）
- **[ast-export-removed]** `packages/experimental/cua/src/types.ts` — 导出（含 re-export）删除: CuaAxOptions（原声明于 packages/experimental/cua/src/types.ts）
- **[ast-export-removed]** `packages/experimental/cua/src/types.ts` — 导出（含 re-export）删除: CuaFoundAppInfo（原声明于 packages/experimental/cua/src/types.ts）
- **[ast-signature-changed]** `packages/experimental/cua/src/types.ts` — 签名变化: CuaApp
    旧: export interface CuaApp extends CuaSurface { readonly appHandle: CuaAppHandle /** * Activate this application explicitly, potentially changing the user's focused app and Space. * @returns Dispatch evidence; read fresh state before further interaction. */ activate(): Promise<CuaActionResult> /** * Enumerate current windows. * @param options - output options. * @returns current window records. */ getWindows(options?: CuaObservationOptions): Promise<CuaWindowInfo[]> /** * Select a specific window. * @param windowId - ID obtained from getWindows. * @returns A window object without a native request; selection leaves the accessibility snapshot unchanged. * Providers reject a closed or foreign window when operating on it. */ getWindow(windowId: number): Promise<CuaWindow> }
    新: export interface CuaApp extends CuaSurface { readonly appHandle: CuaAppHandle /** * Request launch of a new instance of this application; the current App object keeps its selected target. * @returns Dispatch evidence; discover applications and windows again to locate the resulting instance. */ launch(): Promise<CuaActionResult> /** * Activate this application explicitly, potentially changing the user's focused app and Space. * @returns Dispatch evidence; read fresh state before further interaction. */ activate(): Promise<CuaActionResult> /** * Enumerate current windows. * @returns current window records. */ getWindows(): Promise<CuaWindowInfo[]> /** * Select a specific window. * @param windowId - String ID obtained from getWindows, passed unchanged. * @returns A window object without a native request; selection leaves the accessibility snapshot unchanged. * Providers reject a closed or foreign window when operating on it. */ getWindow(windowId: string): Promise<CuaWindow> }
- **[ast-signature-changed]** `packages/experimental/cua/src/types.ts` — 签名变化: CuaApi
    旧: export interface CuaApi { /** * Inspect permissions without requesting them. * @param options - output options. * @returns reported native capabilities. */ getCapabilities(options?: CuaObservationOptions): Promise<CuaCapabilities> /** * Enumerate running applications. * @param options - output options. * @returns identifiers accepted by getApp. */ listApps(options?: CuaObservationOptions): Promise<CuaAppInfo[]> /** * Search the provider's installed application locations without launching an app. * @param query - Nonempty name, provider-specific application identifier or absolute application path. * @param options - Output options. * @returns Matching installed applications; overly broad queries reject instead of silently truncating. */ findApps(query: string, options?: CuaObservationOptions): Promise<CuaFoundAppInfo[]> /** * Discover apps. * @param options - output options. * @returns native apps and an empty browser list. */ getState(options?: CuaObservationOptions): Promise<{ apps: CuaAppInfo[]; browsers: [] }> /** * Select an app, obtain consent, and launch it in the background if necessary, without reading AX. * @param selector - Exact name, bundle ID, absolute application path or running PID string; ambiguous names reject. * @returns An application handle tied to this process lifetime; call getAccessibilityTree explicitly before element operations. */ getApp(selector: string): Promise<CuaApp> }
    新: export interface CuaApi { /** * Inspect permissions and the provider’s supported methods without requesting access. * @returns Reported native capabilities. */ getCapabilities(): Promise<CuaCapabilities> /** * List applications with their current running state. Providers may enumerate only running applications. * @returns identifiers accepted by getApp and each application's running state. */ listApps(): Promise<CuaAppInfo[]> /** * Search discoverable applications without launching an app. * @param query - Name, provider-specific application identifier or absolute application path; * an empty string or null lists all discoverable apps. * @returns Discovered applications; only nonempty queries enforce the configured match-count limit, rejecting rather than truncating. */ findApps(query: string | null): Promise<CuaAppInfo[]> /** * Summarize running applications exposed by the provider. * @returns running applications from listApps and an empty browser list. */ getState(): Promise<{ apps: CuaAppInfo[]; browsers: [] }> /** * Select an app, obtain consent, and launch it only where the provider supports launch, without reading the accessibility tree. * Selection never activates it. * @param selector - Provider-issued id or identity, or a supported exact name, bundle ID or absolute path; ambiguous selectors reject. * @returns An application handle tied to this process lifetime; call getAccessibilityTree explicitly before element operations. */ getApp(selector: string): Promise<CuaApp> }
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: PROTOCOL_FD（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: Namespace（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: ErrorClass（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: BootMessage（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: RunMessage（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: BootAckMessage（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: CallMessage（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-signature-changed]** `packages/experimental/webworker-runtime/src/worker-host.ts` — 签名变化: LogMessage
    旧: interface LogMessage { type: 'log' text: string /** * Set when this frame IS the child ledger's truncation marker rather than * program output. The two ledgers can exhaust at different points — one * child entry larger than `maxLogBytes` sends only the marker while the host * ledger is still nearly empty — so the host cannot infer the child's state * from its own budget, and comparing the text against the marker string * would also honour a program that printed that string itself. Carrying it * as a field lets the host stop capturing at the same point the child did * and keeps exactly one marker in `logs`. */ truncated?: boolean /** * Set on the frame an explicit `flush()` (or the settlement flush) pushes for * an UNTERMINATED line: the host holds it and appends the next log frame to * the same entry, so `print('a', end='', flush=True); print('b')` reads back * as one `'ab'` entry rather than a fake newline between two entries. */ open?: boolean }
    新: export interface LogMessage { readonly name: string readonly type: 'error' | 'info' | 'warn' | 'debug' readonly args: readonly unknown[] }
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: DoneErrorField（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: DoneMessage（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: ChildToHost（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: ReplyOk（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: ReplyErr（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: ReplyMessage（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: OptionalKeys（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: FrameFieldRoles（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: WireFrameShapes（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: MessageFrames（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: RosterMessageFrames（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: UnionSubsetOfRoster（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: RosterSubsetOfUnion（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: _unionSubsetOfRoster（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: _rosterSubsetOfUnion（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: WIRE_FRAME_FIELD_ROLES（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: WIRE_FRAME_FIELDS（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: logTruncationMarker（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: encodeJsonPlain（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: Task（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: scalarJson（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: jsonStringBytesUpTo（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: checkDoneValue（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: nonLossless（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: cursors（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: keyBytes（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: stringBytes（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: hasUnsafeIntegerToken（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: c（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: Cursor（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: ownEntries（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: ownValues（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: hasNonLosslessNumber（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: validateChildFrame（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-export-removed]** `packages/experimental/ptc-runtime-python/src/protocol.ts` — 导出（含 re-export）删除: m（原声明于 packages/experimental/ptc-runtime-python/src/protocol.ts）
- **[ast-signature-changed]** `packages/llm/deepseek-llm-api-extensions/src/types.ts` — 签名变化: DeepSeekLlmApiExtensionRequest
    旧: export interface DeepSeekLlmApiExtensionRequest { /** Base DeepSeek request body before extension fields are merged. */ readonly body: Readonly<Record<string, DeepSeekLlmApiJson>> /** Session identity carried by the model request, when present. */ readonly sessionId?: string /** Auxiliary request classification, when present. */ readonly purpose?: string /** Cancellation for request preparation; providers must stop promptly after abort. */ readonly signal: AbortSignal }
    新: export interface DeepSeekLlmApiExtensionRequest extends DeepSeekLlmApiHeaderRequest { /** Base DeepSeek request body before extension fields are merged. */ readonly body: Readonly<Record<string, DeepSeekLlmApiJson>> /** Cancellation for request preparation; providers must stop promptly after abort. */ readonly signal: AbortSignal }
- **[ast-export-removed]** `packages/llm/llm-deepseek/src/credential.ts` — 导出（含 re-export）删除: resolveDeepSeekApiKey（原声明于 packages/llm/llm-deepseek/src/credential.ts）
- **[ast-export-removed]** `packages/llm/llm-deepseek/src/credential.ts` — 导出（含 re-export）删除: deepSeekApiKeyConfigured（原声明于 packages/llm/llm-deepseek/src/credential.ts）
- **[ast-export-removed]** `packages/llm/llm-deepseek/src/credential.ts` — 导出（含 re-export）删除: resolveDeepSeekAccountToken（原声明于 packages/llm/llm-deepseek/src/credential.ts）
- **[ast-export-removed]** `packages/llm/llm-deepseek/src/credential.ts` — 导出（含 re-export）删除: rejectDeepSeekAccountToken（原声明于 packages/llm/llm-deepseek/src/credential.ts）
- **[ast-export-removed]** `packages/llm/llm-deepseek/src/request-pricing.ts` — 导出（含 re-export）删除: resolveRequestImageMaxBytes（原声明于 packages/llm/llm-deepseek/src/request-pricing.ts）
- **[ast-export-removed]** `packages/llm/llm-pi-ai/src/config.ts` — 导出（含 re-export）删除: requestImageMaxBytes（原声明于 packages/llm/llm-pi-ai/src/config.ts）
- **[ast-export-removed]** `packages/llm/llm-pi-ai/src/auth.ts` — 导出（含 re-export）删除: RECORD_SCOPE（原声明于 packages/llm/llm-pi-ai/src/auth.ts）
- **[ast-export-removed]** `packages/llm/llm-pi-ai/src/auth.ts` — 导出（含 re-export）删除: recordKeyFor（原声明于 packages/llm/llm-pi-ai/src/auth.ts）
- **[ast-export-removed]** `packages/llm/llm-pi-ai/src/auth.ts` — 导出（含 re-export）删除: jsonImage（原声明于 packages/llm/llm-pi-ai/src/auth.ts）
- **[ast-export-removed]** `packages/llm/llm-pi-ai/src/auth.ts` — 导出（含 re-export）删除: toPiCredential（原声明于 packages/llm/llm-pi-ai/src/auth.ts）
- **[ast-export-removed]** `packages/llm/llm-pi-ai/src/auth.ts` — 导出（含 re-export）删除: toRecord（原声明于 packages/llm/llm-pi-ai/src/auth.ts）
- **[ast-export-removed]** `packages/llm/llm-pi-ai/src/auth.ts` — 导出（含 re-export）删除: writableStore（原声明于 packages/llm/llm-pi-ai/src/auth.ts）
- **[ast-export-removed]** `packages/llm/llm-pi-ai/src/auth.ts` — 导出（含 re-export）删除: credentialStoreFrom（原声明于 packages/llm/llm-pi-ai/src/auth.ts）
- **[ast-export-removed]** `packages/llm/llm-pi-ai/src/auth.ts` — 导出（含 re-export）删除: mine（原声明于 packages/llm/llm-pi-ai/src/auth.ts）
- **[ast-export-removed]** `packages/llm/llm-pi-ai/src/auth.ts` — 导出（含 re-export）删除: authContextFrom（原声明于 packages/llm/llm-pi-ai/src/auth.ts）
- **[ast-export-removed]** `packages/llm/llm-pi-ai/src/auth.ts` — 导出（含 re-export）删除: expanded（原声明于 packages/llm/llm-pi-ai/src/auth.ts）
- **[ast-export-removed]** `packages/llm/llm/src/content.ts` — 导出（含 re-export）删除: visitImageBlocks（原声明于 packages/llm/llm/src/content.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/host.ts` — 导出（含 re-export）删除: HostWorkspace（原声明于 packages/lsp/lsp-stdio/src/host.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/host.ts` — 导出（含 re-export）删除: HostSource（原声明于 packages/lsp/lsp-stdio/src/host.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/host.ts` — 导出（含 re-export）删除: canonicalizeWorkspace（原声明于 packages/lsp/lsp-stdio/src/host.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/host.ts` — 导出（含 re-export）删除: readHostSource（原声明于 packages/lsp/lsp-stdio/src/host.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/host.ts` — 导出（含 re-export）删除: rethrowWithFsContext（原声明于 packages/lsp/lsp-stdio/src/host.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/framing.ts` — 导出（含 re-export）删除: HEADER_SEPARATOR（原声明于 packages/lsp/lsp-stdio/src/framing.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/framing.ts` — 导出（含 re-export）删除: MAX_HEADER_BYTES（原声明于 packages/lsp/lsp-stdio/src/framing.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/framing.ts` — 导出（含 re-export）删除: encodeMessage（原声明于 packages/lsp/lsp-stdio/src/framing.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/framing.ts` — 导出（含 re-export）删除: MessageDecoder（原声明于 packages/lsp/lsp-stdio/src/framing.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/framing.ts` — 导出（含 re-export）删除: headerText（原声明于 packages/lsp/lsp-stdio/src/framing.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/framing.ts` — 导出（含 re-export）删除: contentLength（原声明于 packages/lsp/lsp-stdio/src/framing.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/framing.ts` — 导出（含 re-export）删除: bodyStart（原声明于 packages/lsp/lsp-stdio/src/framing.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/framing.ts` — 导出（含 re-export）删除: bodyEnd（原声明于 packages/lsp/lsp-stdio/src/framing.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/framing.ts` — 导出（含 re-export）删除: parseContentLength（原声明于 packages/lsp/lsp-stdio/src/framing.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/framing.ts` — 导出（含 re-export）删除: colon（原声明于 packages/lsp/lsp-stdio/src/framing.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/framing.ts` — 导出（含 re-export）删除: protocolError（原声明于 packages/lsp/lsp-stdio/src/framing.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: requestMethod（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: capabilityValue（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: supportsCapability（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: supportsOperation（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: supportsTransientOpen（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: isOpenCloseKind（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: negotiatePositionEncoding（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: initializeCapabilities（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: toRange（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: isLocationLink（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: isLocation（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: isRange（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: isPosition（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: isProtocolCoordinate（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: normalizeLocations（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: renderMarkedString（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: normalizeHover（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: hover（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: renderHoverContents（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: isMarkedString（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/translate.ts` — 导出（含 re-export）删除: malformedResponse（原声明于 packages/lsp/lsp-stdio/src/translate.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/instance.ts` — 导出（含 re-export）删除: InstanceSpec（原声明于 packages/lsp/lsp-stdio/src/instance.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/instance.ts` — 导出（含 re-export）删除: LspInstance（原声明于 packages/lsp/lsp-stdio/src/instance.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/instance.ts` — 导出（含 re-export）删除: initializeResult（原声明于 packages/lsp/lsp-stdio/src/instance.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/instance.ts` — 导出（含 re-export）删除: grace（原声明于 packages/lsp/lsp-stdio/src/instance.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/instance.ts` — 导出（含 re-export）删除: shutdownDeadline（原声明于 packages/lsp/lsp-stdio/src/instance.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/instance.ts` — 导出（含 re-export）删除: LIFECYCLE_NOOP_METHODS（原声明于 packages/lsp/lsp-stdio/src/instance.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/instance.ts` — 导出（含 re-export）删除: CLIENT_CAPABILITIES（原声明于 packages/lsp/lsp-stdio/src/instance.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/connection.ts` — 导出（含 re-export）删除: ConnectionSpec（原声明于 packages/lsp/lsp-stdio/src/connection.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/connection.ts` — 导出（含 re-export）删除: Pending（原声明于 packages/lsp/lsp-stdio/src/connection.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/connection.ts` — 导出（含 re-export）删除: ConnectionWriter（原声明于 packages/lsp/lsp-stdio/src/connection.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/connection.ts` — 导出（含 re-export）删除: ConnectionSpawner（原声明于 packages/lsp/lsp-stdio/src/connection.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/connection.ts` — 导出（含 re-export）删除: writeConnectionMessage（原声明于 packages/lsp/lsp-stdio/src/connection.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/connection.ts` — 导出（含 re-export）删除: LspConnection（原声明于 packages/lsp/lsp-stdio/src/connection.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/connection.ts` — 导出（含 re-export）删除: spawnFailure（原声明于 packages/lsp/lsp-stdio/src/connection.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio/src/connection.ts` — 导出（含 re-export）删除: responseError（原声明于 packages/lsp/lsp-stdio/src/connection.ts）
- **[ast-export-removed]** `packages/mcp/mcp-client/src/templates.ts` — 导出（含 re-export）删除: MissingTemplateValue（原声明于 packages/mcp/mcp-client/src/templates.ts）
- **[ast-export-removed]** `packages/mcp/mcp-client/src/templates.ts` — 导出（含 re-export）删除: TOKEN（原声明于 packages/mcp/mcp-client/src/templates.ts）
- **[ast-export-removed]** `packages/mcp/mcp-client/src/templates.ts` — 导出（含 re-export）删除: TOKEN_EXACT（原声明于 packages/mcp/mcp-client/src/templates.ts）
- **[ast-export-removed]** `packages/mcp/mcp-client/src/templates.ts` — 导出（含 re-export）删除: SUSPECT（原声明于 packages/mcp/mcp-client/src/templates.ts）
- **[ast-export-removed]** `packages/mcp/mcp-client/src/templates.ts` — 导出（含 re-export）删除: credentialRefsIn（原声明于 packages/mcp/mcp-client/src/templates.ts）
- **[ast-export-removed]** `packages/mcp/mcp-client/src/templates.ts` — 导出（含 re-export）删除: assertTemplateSyntax（原声明于 packages/mcp/mcp-client/src/templates.ts）
- **[ast-export-removed]** `packages/mcp/mcp-client/src/templates.ts` — 导出（含 re-export）删除: resolveTemplateString（原声明于 packages/mcp/mcp-client/src/templates.ts）
- **[ast-export-removed]** `packages/subagent/subagent/src/child-agent.ts` — 导出（含 re-export）删除: requestConfig（原声明于 packages/subagent/subagent/src/child-agent.ts）
- **[ast-export-removed]** `packages/test-support/client-runtime/src/sessions.ts` — 导出（含 re-export）删除: freezeRetainedBy（原声明于 packages/test-support/client-runtime/src/sessions.ts）
- **[ast-export-removed]** `packages/test-support/client-runtime/src/sessions.ts` — 导出（含 re-export）删除: EMPTY_RETAIN_INFO（原声明于 packages/test-support/client-runtime/src/sessions.ts）
- **[ast-export-removed]** `packages/test-support/client-runtime/src/sessions.ts` — 导出（含 re-export）删除: retainedBy（原声明于 packages/test-support/client-runtime/src/sessions.ts）
- **[ast-export-removed]** `packages/test-support/session-snapshot/src/normalize.ts` — 导出（含 re-export）删除: systemPromptBlock（原声明于 packages/test-support/session-snapshot/src/normalize.ts）
- **[ast-signature-changed]** `packages/web/web-search-deepseek/src/provider.ts` — 签名变化: SearchAuth
    旧: interface SearchAuth { /** `account` for a DeepSeek account token, `api-key` for an API key. */ readonly kind: 'account' | 'api-key' /** Headers carrying the credential. */ readonly headers: Readonly<Record<string, string>> /** Request-bound invalidation, present only when an account token was sent. */ readonly reject?: () => Promise<void> }
    新: type SearchAuth = Pick<DeepSeekAuthorization, 'kind' | 'headers' | 'reject' | 'revoked'>
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: CODE_FILE_TYPES（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: CodeFileType（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: FileTypeProjectContext（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: CODE_FILE_TYPE_SET（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: FILE_NAME_TYPES（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: FILE_NAME_PREFIX_TYPES（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: FILE_NAME_SUFFIX_TYPES（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: LINK_CODE_EXTENSIONS（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: isCodeFileType（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: isLinkCodeExtension（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: classifyCodeFileType（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/code-file-types.ts` — 导出（含 re-export）删除: pubspec（原声明于 packages/client/ui-primitives/src/code-file-types.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/tooltip-placement.ts` — 导出（含 re-export）删除: TooltipSide（原声明于 packages/client/ui-primitives/src/tooltip-placement.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/tooltip-placement.ts` — 导出（含 re-export）删除: PlacementInput（原声明于 packages/client/ui-primitives/src/tooltip-placement.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/tooltip-placement.ts` — 导出（含 re-export）删除: TooltipPlacement（原声明于 packages/client/ui-primitives/src/tooltip-placement.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/tooltip-placement.ts` — 导出（含 re-export）删除: placeTooltip（原声明于 packages/client/ui-primitives/src/tooltip-placement.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/tooltip-placement.ts` — 导出（含 re-export）删除: margin（原声明于 packages/client/ui-primitives/src/tooltip-placement.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/tooltip-placement.ts` — 导出（含 re-export）删除: clampX（原声明于 packages/client/ui-primitives/src/tooltip-placement.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/tooltip-placement.ts` — 导出（含 re-export）删除: clampY（原声明于 packages/client/ui-primitives/src/tooltip-placement.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownCodeLabels（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownLabels（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: sanitizeUrl（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: remoteImageUrl（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: DESKTOP_MEDIA_ROUTES（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: vocabularyImageUrl（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: imageSource（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: imageLoads（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: nextImageLoad（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: freshImageUrl（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: ReferenceTargets（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: createReferenceTargets（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: collectReferenceTargets（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownPathImages（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownFileMentions（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownRenderContext（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderBlocks（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: wrapBlockChildren（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: BlockEntry（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderBlockEntries（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderChildren（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderNode（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: mention（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderCode（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: lang（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownFenceSeat（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: listLoose（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: listItemLoose（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderList（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: loose（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderListItem（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: checkbox（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: isParagraph（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderTable（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: align（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: columns（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: wide（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderTableRow（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: alignValue（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: anchorWrapsOnlyImages（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderSafeLink（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownAnchor（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderAnchor（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownFileLink（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: inlineCodeHttpUrl（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderImage（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: MarkdownImage（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: LoadedMarkdownImage（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: contextMenuProps（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: imageProps（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: localFileName（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: urlFileName（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: img（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: referenceSuffix（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderLinkReference（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderImageReference（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderFootnoteReference（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: renderFootnoteSection（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/markdown/render.tsx` — 导出（含 re-export）删除: backrefs（原声明于 packages/client/ui-primitives/src/markdown/render.tsx）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/props.ts` — 导出（含 re-export）删除: IconProps（原声明于 packages/client/ui-primitives/src/icons/props.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: ICON_REGULAR_STROKE（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: ICON_MEDIUM_STROKE（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: IconArtwork（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: ICON_ARTWORK（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: IconGlyph（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: IconWeight（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: STROKES（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: iconSymbolId（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: IconSymbolId（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- ★ **[ast-export-removed]** `packages/client/ui-primitives/src/icons/artwork.ts` — 导出（含 re-export）删除: ICON_SYMBOLS（原声明于 packages/client/ui-primitives/src/icons/artwork.ts）
- **[ast-signature-changed]** `packages/experimental/liveshare/src/host/relay-authority.ts` — 签名变化: RelayAuthorityRead
    旧: export interface RelayAuthorityRead { readonly ok: boolean readonly accessState?: ShareAccessStateFrame }
    新: export type RelayAuthorityRead = | { readonly ok: true; readonly accessState: ShareAccessStateFrame } | { readonly ok: false /** * What ended admission: the Relay has no such share, it refuses this host's credential or the * share, this host no longer holds the share the read started on, or the read reached no answer. */ readonly failure: 'missing' | 'refused' | 'superseded' | 'unavailable' }
- **[ast-export-removed]** `packages/experimental/liveshare/src/host/tunnel-supervision.ts` — 导出（含 re-export）删除: probeRegistration（原声明于 packages/experimental/liveshare/src/host/tunnel-supervision.ts）
- **[ast-export-removed]** `packages/experimental/liveshare/src/host/tunnel-supervision.ts` — 导出（含 re-export）删除: shareId（原声明于 packages/experimental/liveshare/src/host/tunnel-supervision.ts）
- **[config-field-removed]** `config:@deepseek-ai/dsh-client-connection` — 配置字段被删除: cookieMaxAgeDays（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-experimental-cua-macos` — 配置字段被删除: permissionPollIntervalMs（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-experimental-cua-macos` — 配置字段被删除: sourceSigning（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-experimental-cua-macos` — 配置字段被删除: identity（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-experimental-cua-macos` — 配置字段被删除: keychain（cordis.yml 里写这些字段将失效）
- **[config-field-type-changed]** `config:@deepseek-ai/dsh-experimental-forge-github` — 配置字段类型变化: hosts: ?string[] -> Volatile<string[]>
- **[config-field-removed]** `config:@deepseek-ai/dsh-experimental-ptc-runtime-python` — 配置字段被删除: cpuSeconds（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-experimental-ptc-runtime-python` — 配置字段被删除: maxWallMs（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-experimental-ptc-runtime-python` — 配置字段被删除: addressSpaceMb（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-experimental-ptc-runtime-python` — 配置字段被删除: maxLogBytes（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-experimental-ptc-runtime-python` — 配置字段被删除: maxValueBytes（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-experimental-ptc-runtime-python` — 配置字段被删除: graceMs（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-experimental-ptc-runtime-python` — 配置字段被删除: pythonBin（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-tool-executor-ptc` — 配置字段被删除: maxSubCallsPerMinute（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-tool-executor-ptc` — 配置字段被删除: maxParallelSubCalls（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-tool-office` — 配置字段被删除: activationSkills（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-tool-office` — 配置字段被删除: maxImages（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-tool-office` — 配置字段被删除: maxImagePixels（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-tool-office` — 配置字段被删除: maxImageDimension（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-tool-office` — 配置字段被删除: maxImageBytes（cordis.yml 里写这些字段将失效）

## warning

- **[exports-map-changed]** `packages/api/session-controller/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[exports-map-changed]** `packages/boot/plugin-manager/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[exports-map-changed]** `packages/browser-use/browser-use/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[exports-map-changed]** `packages/client/hmr/package.json` — package.json exports 字段变化，请人工确认入口路径
- ★ **[exports-map-changed]** `packages/client/modules/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[exports-map-changed]** `packages/computer-use/computer-use/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[exports-map-changed]** `packages/context/file-reference-local/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[exports-map-changed]** `packages/core/tools/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[exports-map-changed]** `packages/extensions/tool-cordis/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[exports-map-changed]** `packages/interaction/commands/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[exports-map-changed]** `packages/jobs/jobs/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[exports-map-changed]** `packages/llm/llm/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[exports-map-changed]** `packages/llm/llm-pi-ai/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[exports-map-changed]** `packages/mcp/mcp-manager/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[exports-map-changed]** `packages/session-query/session-query/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[exports-map-changed]** `packages/session/working-directory/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[exports-map-changed]** `packages/util/plugin-market-index/package.json` — package.json exports 字段变化，请人工确认入口路径
- **[doc-major-rewrite]** `docs/cookbook/extension-cookbook.md` — 行数 103 -> 138（34%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/cookbook/extension-cookbook.zh.md` — 行数 105 -> 140（33%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/experimental-persistence-catalog.md` — 行数 15 -> 27（80%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/experimental-persistence-catalog.zh.md` — 行数 15 -> 27（80%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/boot.md` — 行数 480 -> 632（32%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/boot.zh.md` — 行数 480 -> 632（32%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/computer-use.md` — 行数 100 -> 138（38%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/computer-use.zh.md` — 行数 100 -> 138（38%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/credentials.md` — 行数 410 -> 260（37%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/credentials.zh.md` — 行数 410 -> 260（37%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/forge.md` — 行数 1780 -> 2918（64%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/forge.zh.md` — 行数 1781 -> 2920（64%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/mcp.md` — 行数 173 -> 251（45%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/mcp.zh.md` — 行数 173 -> 251（45%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/web-client.md` — 行数 61 -> 97（59%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/web-client.zh.md` — 行数 61 -> 97（59%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/web-server.md` — 行数 281 -> 378（35%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/web-server.zh.md` — 行数 281 -> 378（35%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/worktrees.md` — 行数 148 -> 207（40%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/worktrees.zh.md` — 行数 148 -> 207（40%），可能存在行为级变更，建议人工复核
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.1/package-export-cleanup/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.1/package-export-cleanup/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.1/ptc-bootstrap-protocol/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.1/ptc-bootstrap-protocol/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.1/ptc-inspect-output/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.1/ptc-inspect-output/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.1/ptc-scoped-repl-default/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.1/ptc-scoped-repl-default/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.1/web-fetch-transport-error-codes/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.1/web-fetch-transport-error-codes/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/client-module-metadata/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/client-module-metadata/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/connection-page-peer/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/connection-page-peer/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/cordis-root-and-intercept-metadata/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/cordis-root-and-intercept-metadata/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/cua-agents-without-preset/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/cua-agents-without-preset/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/cua-macos-provider/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/cua-macos-provider/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/cua-partial-observations/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/cua-partial-observations/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/deepseek-files-timeout/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/deepseek-files-timeout/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/experimental-tool-error-codes/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/experimental-tool-error-codes/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/package-export-cleanup/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/package-export-cleanup/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/python-ptc-removal/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/python-ptc-removal/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/session-status-package/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/session-status-package/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/shared-search-filter/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/shared-search-filter/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/shell-fs-tool-error-codes/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.2/shell-fs-tool-error-codes/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/action-card-blocks/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/action-card-blocks/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/client-hmr-plugin-events-stream/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/client-hmr-plugin-events-stream/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/cordis-inspect-tool/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/cordis-inspect-tool/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/cordis-loader-entry-validation/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/cordis-loader-entry-validation/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/create-worktree-tool-merged/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/create-worktree-tool-merged/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/deepseek-file-policy/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/deepseek-file-policy/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/deepseek-request-auth/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/deepseek-request-auth/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/forge-command-rules/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/forge-command-rules/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/forge-provider-hosts/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/forge-provider-hosts/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/profile-context-overlay-paths/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/profile-context-overlay-paths/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/ptc-mcp-image-values/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/ptc-mcp-image-values/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/ptc-output-limit/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/ptc-output-limit/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/ptc-tool-result-inspection/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/ptc-tool-result-inspection/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/session-fork-source/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/session-fork-source/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/session-panel-entries/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/session-panel-entries/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/session-retain-conversation-facet/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/session-retain-conversation-facet/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/settings-section-plugins-page/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/settings-section-plugins-page/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/subagent-initial-task-source/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/subagent-initial-task-source/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/subagent-model-selection-live-setting/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/subagent-model-selection-live-setting/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/upstream-skills-base-row/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/upstream-skills-base-row/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/working-directory-tool-removed/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/working-directory-tool-removed/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.4/forge-rate-limited-failure/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.4/forge-rate-limited-failure/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.4/workspace-write-boundary-follows-root/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.4/workspace-write-boundary-follows-root/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/archive-worktrees-without-sandbox-policy/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/archive-worktrees-without-sandbox-policy/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/compaction-summary-preview/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/compaction-summary-preview/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/cua-activity-helper/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/cua-activity-helper/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/cua-held-inputs/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/cua-held-inputs/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/cua-system-input/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/cua-system-input/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/independent-action-cards/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/independent-action-cards/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/list-agents-capacity/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/list-agents-capacity/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/office-single-skill/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/office-single-skill/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/personalized-recommendations-bundle-retired/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/personalized-recommendations-bundle-retired/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/pi-image-resize-defaults/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/pi-image-resize-defaults/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/ptc-default-scoped-repl/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/ptc-default-scoped-repl/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/sdk-prompt-time-zone/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/sdk-prompt-time-zone/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/session-query-inspect-session-removed/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/session-query-inspect-session-removed/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/system-prompt-integrations/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.5/system-prompt-integrations/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.1/node-24-22-3/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.1/node-24-22-3/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/apply-patch-default-on/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/apply-patch-default-on/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/bundle-row-package-selection/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/bundle-row-package-selection/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/client-packages-dynamic-plugins/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/client-packages-dynamic-plugins/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/conversation-focus-kinds/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/conversation-focus-kinds/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/cordis-inspect-providers-host-runner/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/cordis-inspect-providers-host-runner/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/cua-macos-show/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/cua-macos-show/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/cua-windows-partial-observations/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/cua-windows-partial-observations/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/desktop-channel-convergence/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/desktop-channel-convergence/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/factory-content-roots/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/factory-content-roots/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/forge-local-changes-head/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/forge-local-changes-head/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/forge-review-lists-host-scope/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/forge-review-lists-host-scope/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/forge-viewer-list-rows/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/forge-viewer-list-rows/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/general-settings-group-slots/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/general-settings-group-slots/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/headless-session-preset/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/headless-session-preset/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/hoc-slot-children-outlet/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/hoc-slot-children-outlet/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/invalid-tool-arguments-code/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/invalid-tool-arguments-code/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/list-item-roots/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/list-item-roots/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/office-tools-renamed-document/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/office-tools-renamed-document/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/react-19-client-runtime/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/react-19-client-runtime/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/responsive-standard-props/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/responsive-standard-props/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/sdk-cordis-inspect/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/sdk-cordis-inspect/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/session-panel-indicators/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/session-panel-indicators/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/slot-class-name-props/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/slot-class-name-props/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/sqlite-event-rows/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/sqlite-event-rows/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/theme-standard-prop/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/theme-standard-prop/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/time-context-reminder/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/time-context-reminder/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/tool-registry-roots/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/tool-registry-roots/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/voice-input-cloud-default/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/voice-input-cloud-default/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/windows-cua-identities/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/windows-cua-identities/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/workspace-changes-timeout/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.3-alpha.2/workspace-changes-timeout/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[ast-signature-changed]** `packages/experimental/environment-ssh` — 签名变化: record
    旧: var
    新: function(file:string,keys:readonly ScannedKey[])
- **[ast-signature-changed]** `packages/account/deepseek-auth` — 签名变化: connection
    旧: var
    新: var:DeepSeekAuthConnection
- **[ast-signature-changed]** `packages/experimental/client-ui-connectors` — 签名变化: release
    旧: var
    新: function(change:Change,server:string,refs:readonly string[])
- **[ast-signature-changed]** `packages/account/deepseek-account` — 签名变化: pending
    旧: var:PendingRemoteEvent
    新: var
- **[ast-signature-changed]** `packages/account/deepseek-account` — 签名变化: cancellation
    旧: var:RemoteEventCancellationFrame
    新: var
- **[ast-signature-changed]** `packages/experimental/text-to-speech-deepseek` — 签名变化: candidates
    旧: var:InvocationDescriptor[]
    新: function(ctx:Context)
- **[ast-signature-changed]** `packages/experimental/text-to-speech-deepseek` — 签名变化: request
    旧: var
    新: function(ctx:Context,input:SynthesisInput,signal:AbortSignal)
- **[ast-signature-changed]** `packages/experimental/client-ui-connectors` — 签名变化: conflict
    旧: var
    新: function(server:string,?cause:unknown)
- **[ast-signature-changed]** `packages/api/workspace-files` — 签名变化: WorkspaceFileScope
    旧: export interface WorkspaceFileScope { /** Session identity received on the wire. */ readonly sessionId: SessionId /** Session workspace root, or the deployment fallback when its header has no cwd. */ readonly workspaceRoot: string }
    新: export interface WorkspaceFileScope { /** Session identity received on the wire. */ readonly sessionId: SessionId /** * Session workspace root: for a live Session the root the sandbox policy * bounds it by; for a stored one its directory in the projection cache, else * its header directory, else the deployment fallback. */ readonly workspaceRoot: string }
- **[ast-signature-changed]** `packages/compaction/compaction-basic` — 签名变化: header
    旧: var
    新: var:EpochHeader
- **[ast-signature-changed]** `packages/account/deepseek-account` — 签名变化: content
    旧: var:string
    新: var
- **[ast-signature-changed]** `packages/boot/app-boot` — 签名变化: RecordedFailure
    旧: interface RecordedFailure { entry: Entry fiber: Fiber | undefined /** The entry's options as JSON. */ options: string /** The reload diagnostic; `undefined` for an import failure, which matches any diagnostic. */ diagnostic: string | undefined }
    新: interface RecordedFailure { entry: Entry | undefined fiber: Fiber | undefined /** The entry's options as JSON. */ options: string /** The reload diagnostic; `undefined` for an import failure, which matches any diagnostic. */ diagnostic: string | undefined }
- **[ast-signature-changed]** `packages/account/deepseek-account` — 签名变化: timer
    旧: var:ReturnType<typeof setTimeout>
    新: var
- **[ast-signature-changed]** `packages/account/deepseek-account` — 签名变化: details
    旧: var:string[]
    新: var
- **[ast-signature-changed]** `packages/boot/app-boot` — 签名变化: InactiveEntry
    旧: interface InactiveEntry { /** Loader entry used to identify the bootstrap Include and required ids. */ entry: Entry /** Activation errors and missing services remain distinct for presentation. */ outcome: { kind: 'failed'; error: unknown; phase?: string } | { kind: 'pending'; missing: string[] } }
    新: interface InactiveEntry { /** Loader entry used to identify the bootstrap Include; absent for options their group rejected before creating one. */ entry: Entry | undefined /** Entry id used for required ids, or `(no id)` for rejected options without a string id. */ id: string /** Module specifier; for rejected options, a non-string `name` rendered as JSON. */ name: string /** The options the group lists for this entry. */ options: unknown /** Activation errors and missing services remain distinct for presentation. */ outcome: { kind: 'failed'; error: unknown; phase?: string } | { kind: 'pending'; missing: string[] } }
- **[ast-signature-changed]** `packages/boot/app-boot` — 签名变化: inactiveDiagnostic
    旧: function({ entry, outcome }:InactiveEntry,stacks:any)
    新: function({ id, name, outcome }:InactiveEntry,stacks:any)
- **[ast-signature-changed]** `packages/boot/app-boot` — 签名变化: startupDiagnostic
    旧: function(binName:string,failures:readonly InactiveEntry[],required:ReadonlySet<Entry>)
    新: function(binName:string,failures:readonly InactiveEntry[],required:ReadonlySet<InactiveEntry>)
- **[ast-signature-changed]** `packages/boot/app-boot` — 签名变化: row
    旧: var
    新: var:{ id?: unknown; name?: unknown }
- **[ast-signature-changed]** `packages/account/deepseek-account` — 签名变化: url
    旧: var
    新: var:URL
- **[ast-signature-changed]** `packages/experimental/environment-ssh-config` — 签名变化: reload
    旧: var
    新: function()
- **[ast-signature-changed]** `packages/experimental/read-aloud` — 签名变化: selected
    旧: var
    新: function(snapshot:SynthesisSnapshot)
- **[ast-signature-changed]** `packages/experimental/environment` — 签名变化: unreachable
    旧: var
    新: function(error:unknown)
- **[ast-signature-changed]** `packages/bundle/headless` — 签名变化: RunOutcome
    旧: interface RunOutcome { text: string reason: SessionEvent<'turn/end'>['data']['reason'] | undefined }
    新: interface RunOutcome { /** Whether the interval has opened a turn; earlier events are not part of the run. */ started: boolean text: string reason: SessionEvent<'turn/end'>['data']['reason'] | undefined }
- **[ast-signature-changed]** `packages/bundle/headless` — 签名变化: summarize
    旧: function(session:Session,firstSeq:SessionLogOffset)
    新: function(outcome:RunOutcome,firstSeq:SessionLogOffset,event:SessionEvent)
- **[ast-signature-changed]** `packages/bundle/headless` — 签名变化: AdoptableHeader
    旧: interface AdoptableHeader { cwd?: string | undefined origin?: 'subagent' | undefined agentPreset?: string | undefined }
    新: interface AdoptableHeader { cwd?: string | undefined origin?: SessionOrigin | undefined }
- **[ast-signature-changed]** `packages/bundle/headless` — 签名变化: assertAdoptable
    旧: function(header:AdoptableHeader,events:Iterable<SessionEvent>,sessionId:SessionId,cwd:string)
    新: function(header:AdoptableHeader,preset:string | null,sessionId:SessionId,cwd:string)
- **[ast-signature-changed]** `packages/bundle/web-app` — 签名变化: openBrowser
    旧: function(url:string)
    新: function(url:string,?signal:AbortSignal)
- **[ast-signature-changed]** `packages/client/connection/src/types.ts` — 签名变化: ConnectionConfig
    旧: export interface ConnectionConfig { /** Browser recovery timing, injected into each served page. */ recovery?: ConnectionRecoveryConfig /** * Authorities this deployment serves beyond loopback: exact `host:port`, or * port-less `host` matching any port. The fence accepts loopback and the * listener's own bind IP independently; other remote authorities require * an entry here. A non-canonical or non-bare authority fails plugin load. */ trustedHosts?: string[] /** Absolute browser and API cookie lifetime in days. Default: 30. */ cookieMaxAgeDays?: number /** Maximum buffered JSON body for every `/api` request. Default: 300 MiB. */ maxRequestBodyBytes?: number }
    新: export interface ConnectionConfig { /** Browser recovery timing; the browser receives it through its synced Config and reads it once when the plugin activates. */ recovery?: Volatile<ConnectionRecoveryConfig> /** * Authorities this deployment serves beyond loopback: exact `host:port`, or * port-less `host` matching any port. The fence accepts loopback and the * listener's own bind IP independently; other remote authorities require * an entry here. A non-canonical or non-bare authority fails plugin load. */ trustedHosts?: string[] /** Maximum buffered JSON body for every `/api` request. Default: 300 MiB. */ maxRequestBodyBytes?: number }
- **[ast-signature-changed]** `packages/experimental/environment-ssh` — 签名变化: connect
    旧: var
    新: function(ctx:Context,config:z.infer<typeof configSchema> & { readonly daemonPath: string; readonly digest: string },cwd:string,knownHostsFiles:readonly string[],signal:AbortSignal)
- ★ **[ast-signature-changed]** `packages/client/modules` — 签名变化: ClientPackageSource
    旧: interface ClientPackageSource extends ResolvedPkgMeta { /** Loader specifier from the active row. */ loaderName: string /** Resolution base of the config tree that owns the row. */ baseUrl: string /** Stable source identity and contribution key. */ sourceKey: string }
    新: interface ClientPackageSource extends ResolvedPkgMeta { /** Loader specifier from the active row. */ loaderName: string /** Validated Loader spelling published in the boot graph. */ isolationMode: ClientIsolation | undefined isolation: ClientIsolationFlags /** Resolution base of the config tree that owns the row. */ baseUrl: string /** Stable source identity and contribution key. */ sourceKey: string }
- ★ **[ast-signature-changed]** `packages/client/modules` — 签名变化: WebPluginRecord
    旧: interface WebPluginRecord { entry: WebBootEntry /** Loader specifier whose active row contributes this browser module. */ loaderName: string /** Loader resolution input that selected this package instance. */ sourceKey: string meta: PkgMeta /** Exact build artifact included in the startup batches. */ bundle: Buffer /** Pre-read filesystem baseline handed to the HMR watcher. */ baseline: ClientArtifactBaseline }
    新: interface WebPluginRecord { entry: WebBootEntry isolation: ClientIsolationFlags /** Loader specifier whose active row contributes this browser module. */ loaderName: string /** Loader resolution input that selected this package instance. */ sourceKey: string meta: PkgMeta /** Exact build artifact included in the startup batches. */ bundle: Buffer /** Pre-read filesystem baseline handed to the HMR watcher. */ baseline: ClientArtifactBaseline }
- ★ **[ast-signature-changed]** `packages/client/modules` — 签名变化: graphRow
    旧: function(id:string,rev:string,fields:WebBootRowFields)
    新: function(id:string,rev:string,fields:WebBootRowFields,isolation:ClientIsolation | undefined)
- **[ast-signature-changed]** `packages/account/deepseek-account` — 签名变化: headers
    旧: var:Record<string, string>
    新: var
- **[ast-signature-changed]** `packages/experimental/environment-ssh-config` — 签名变化: schedule
    旧: var:(fn: () => void) => void
    新: var
- **[ast-signature-changed]** `packages/sandbox/sandbox-windows-acl` — 签名变化: api
    旧: var:StoreApi<T>
    新: var
- **[ast-signature-changed]** `packages/experimental/claude-code-mods` — 签名变化: definition
    旧: var:StoredFactory
    新: var
- **[ast-signature-changed]** `packages/compaction/compaction-basic` — 签名变化: conversationTarget
    旧: function(agent:Agent)
    新: function(agent:Agent,answered:AnsweredRoute)
- **[ast-signature-changed]** `packages/todo/tool-todo` — 签名变化: MessageSourceMap
    旧: interface MessageSourceMap { 'skill-catalog': SkillCatalogSource }
    新: interface MessageSourceMap { 'todo-reminder': { kind: 'todo-reminder' } & ContextFormed }
- **[ast-signature-changed]** `packages/core/agent` — 签名变化: CreateAgentOptions
    旧: export interface CreateAgentOptions { /** The live agent/session identity. */ readonly sessionId: SessionId /** * Session creation metadata: validated absolute `cwd`, `parentSession` * fork lineage, the `isSeeded` fork marker, the coarse `origin` * classification, and the `delegationDepth` recursion budget. Mirrors the * `cwd`/`parentSession`/`isSeeded`/`origin`/`delegationDepth` fields of * {@link CreateSessionOptions.meta} in dsh-session (the internal-only * `createdAt`, used when reconstructing a persisted session, is deliberately * excluded — a factory caller never sets it). This is durable session data, * so the session boundary validates and snapshots it before asynchronous * setup begins. */ readonly meta?: { readonly cwd?: string readonly parentSession?: SessionId readonly isSeeded?: boolean readonly origin?: 'subagent' readonly delegationDepth?: number readonly agentPreset?: string } /** Exact fork-inherited prefix length when the session metadata sets `isSeeded`. */ readonly inheritedEventCount?: SessionLogOffset /** * Initial replay/fork history, contiguous from seq 0 with lossless-JSON data. * A fork supplies an exact parent prefix, its inherited marker, and closers * for the open tail. Previously closed steps and turns remain unchanged. * The factory validates and snapshots the seed before publication. */ readonly seed?: readonly SessionEvent[] /** Route fallback and output controls; see {@link AgentOptions} for live accessor semantics. */ readonly agentOptions?: AgentOptions /** Optional creation-only cancellation signal; detached before the returned handle becomes visible. */ readonly signal?: AbortSignal /** * Creation-time composition of the agent's scoped world. The factory awaits * setup after minting `agentCtx`, entering the SessionStore, and completing * `session/created`. The Session * accepts live events during setup; the Agent remains outside its registry * until setup completes. Agent creation is announced after setup. Setup may return an {@link AgentSetupCommit}; the factory invokes its * synchronous `commit()` after every setup await settles and immediately * before registry publication. This lets mutable provisioning revalidate at * the exact publication boundary. Everything registered through `agentCtx` * (scoped tools, prompt sections/variables, `restrict()`, listeners, awaited * child plugins) exists before `agent/created`, * and the first prompt assembly. A setup * throw/rejection, commit throw, or owner disposal rolls the scope back * without announcing Agent creation. Already committed Session events remain stored. * * **Setup composes, it never drives**: the callback is trusted same-process * code and receives the full scoped context, so this is a contract rather * than a runtime restriction. Drive the agent only after creation resolves. */ readonly setup?: AgentSetup }
    新: export interface CreateAgentOptions { /** The live agent/session identity. */ readonly sessionId: SessionId /** * Session creation metadata: validated absolute `cwd`, the `parentSession` * creator or side source, the `isSeeded` fork marker, the coarse `origin` * classification, and the `delegationDepth` recursion budget. Mirrors the * `cwd`/`parentSession`/`isSeeded`/`origin`/`delegationDepth` fields of * {@link CreateSessionOptions.meta} in dsh-session (the internal-only * `createdAt`, used when reconstructing a persisted session, is deliberately * excluded — a factory caller never sets it). This is durable session data, * so the session boundary validates and snapshots it before asynchronous * setup begins. */ readonly meta?: { readonly cwd?: string readonly parentSession?: SessionId readonly isSeeded?: boolean readonly origin?: SessionOrigin readonly delegationDepth?: number readonly agentPreset?: string } /** Exact fork-inherited prefix length when the session metadata sets `isSeeded`. */ readonly inheritedEventCount?: SessionLogOffset /** * Initial replay or restored history, contiguous from seq 0 with lossless-JSON * data. The factory validates and snapshots these events before publication. * A fork supplies the parent's stored prefix through `endSeq` as a live log * or a persistence read returned it, then the child's own events. */ readonly seed?: readonly SessionEvent[] /** * The parent a seeded fork shares its prefix with. The persistence backend * stores the first `endSeq` seed events by reference or copy and rejects a * parent whose stored history is shorter than `endSeq`. */ readonly parentSource?: { /** Parent Session identity. */ readonly sessionId: SessionId /** Exclusive parent prefix length within `seed`, excluding read-time repairs. */ readonly endSeq: SessionLogOffset } /** Route fallback and output controls; see {@link AgentOptions} for live accessor semantics. */ readonly agentOptions?: AgentOptions /** Optional creation-only cancellation signal; detached before the returned handle becomes visible. */ readonly signal?: AbortSignal /** * Creation-time composition of the agent's scoped world. The factory awaits * setup after minting `agentCtx`, entering the SessionStore, and completing * `session/created`. The Session * accepts live events during setup; the Agent remains outside its registry * until setup completes. Agent creation is announced after setup. Setup may return an {@link AgentSetupCommit}; the factory invokes its * synchronous `commit()` after every setup await settles and immediately * before registry publication. This lets mutable provisioning revalidate at * the exact publication boundary. Everything registered through `agentCtx` * (scoped tools, prompt sections/variables, `restrict()`, listeners, awaited * child plugins) exists before `agent/created`, * and the first prompt assembly. A setup * throw/rejection, commit throw, or owner disposal rolls the scope back * without announcing Agent creation. Already committed Session events remain stored. * * **Setup composes, it never drives**: the callback is trusted same-process * code and receives the full scoped context, so this is a contract rather * than a runtime restriction. Drive the agent only after creation resolves. */ readonly setup?: AgentSetup }
- **[ast-signature-changed]** `packages/core/session` — 签名变化: input
    旧: var:unknown
    新: var
- **[ast-signature-changed]** `packages/experimental/client-ui-connectors` — 签名变化: step
    旧: var
    新: function(server:string,run:() => T | Promise<T>)
- **[ast-signature-changed]** `packages/core/session/src/fork-error.ts` — 签名变化: SessionForkError
    旧: class
    新: class(message:string,code:SessionForkErrorCode)
- **[ast-signature-changed]** `packages/core/tools` — 签名变化: AssembleContext
    旧: interface AssembleContext { /** Step-owned tool selection; absent when inspecting registered definitions. */ toolSet?: ResolvedToolSet }
    新: interface AssembleContext { /** Model step whose declared entries the assembly lists; absent when inspecting the root's current entries. */ toolStep?: ToolStep }
- **[ast-signature-changed]** `packages/core/system-prompt` — 签名变化: PromptSection
    旧: export interface PromptSection { /** Unique name — a duplicate registration throws (see {@link SystemPrompt.section}). */ readonly name: string /** * Sections are concatenated in ascending order. Equal orders use code-unit * name order. */ readonly order: number /** * Static text or a provider evaluated at each assembly with that assembly's * {@link AssembleContext}. The text may reference `{{variable}}`s — they are * interpolated later, by {@link renderPrompt}, unless `interpolate` is false. */ readonly text: string | ((context: AssembleContext) => string) /** Whether to interpolate prompt variables. Defaults to true; false preserves literal text. */ readonly interpolate?: boolean /** * Treat this contribution as the complete system prompt. Assembly still * runs the cooperative waterfall so tools, contexts, and variables can be * resolved, then restores this exact section as the sole prompt section. * More than one effective complete section makes assembly fail. */ readonly complete?: boolean }
    新: export interface PromptSection { /** Logical source name; the nearest scope and latest registration in that scope win. */ readonly name: string /** * Sections are concatenated in ascending order. Equal orders use code-unit * name order. */ readonly order: number /** * Static text or a provider evaluated with that assembly's {@link AssembleContext} * only while this registration is effective. The text may reference `{{variable}}`s — they are * interpolated later unless `interpolate` is false, then trimmed before rendering * and admission. Interior whitespace is preserved. */ readonly text: string | ((context: AssembleContext) => string) /** Whether to interpolate prompt variables. Defaults to true; false preserves literal text. */ readonly interpolate?: boolean /** * Treat this contribution as the complete system prompt. Assembly still * runs the cooperative waterfall so tools, contexts, and variables can be * resolved, then restores this exact section as the sole prompt section. * Admission appends prospective supersession notices on entry, changes, * and exit; earlier messages retain their positions until compaction. * More than one effective complete section makes assembly fail. */ readonly complete?: boolean /** Optional trimmed notice before changed text; blank text suppresses this notice. */ readonly replacement?: string /** * Literal notice, nonempty after trimming, sent when no visible registration remains * to Sessions that previously admitted this name. The last disposed definition captured * by the Session supplies the notice; omission uses a notice naming the section. * A remaining or newly registered definition is compared as ordinary source text. */ readonly retirement?: string }
- **[ast-signature-changed]** `packages/core/system-prompt` — 签名变化: AssembledSection
    旧: export interface AssembledSection { /** The contributing section's unique name. */ name: string /** The resolved (but not yet interpolated) section text. */ text: string /** Whether to interpolate prompt variables. Defaults to true; false preserves literal text. */ interpolate?: boolean }
    新: export interface AssembledSection { /** This contribution exclusively supersedes earlier system-prompt sections from admission onward. */ complete?: boolean /** Notice preceding an ordinary update to this section. */ replacement?: string /** This literal text retires a disposed registration. */ retire?: boolean /** Placement retained for canonical history reconstruction. */ order: number /** The contributing section's unique name. */ name: string /** The resolved (but not yet interpolated) section text. */ text: string /** Whether to interpolate prompt variables. Defaults to true; false preserves literal text. */ interpolate?: boolean }
- **[ast-signature-changed]** `packages/core/system-prompt` — 签名变化: PromptAssembly
    旧: export interface PromptAssembly extends PromptPresentation { tools: ToolSchema[] }
    新: export interface PromptAssembly extends PromptPresentation { /** * Compare the captured sections with the Session's committed state at the time of the call. * Append the returned writes in order, without yielding, before each model attempt. * A retry returns only the rebuild that compaction requires; an assembly without a Session returns none. * @param retry - whether an earlier attempt of the step already committed this assembly. */ systemUpdates: (retry: boolean) => readonly SystemUpdate[] tools: ToolSchema[] }
- **[ast-signature-changed]** `packages/core/system-prompt` — 签名变化: assembled
    旧: var
    新: var:AssembledSection
- **[ast-signature-changed]** `packages/connector/cli-account` — 签名变化: withdrawn
    旧: var
    新: var:Promise<void> | undefined
- **[ast-signature-changed]** `packages/account/deepseek-account` — 签名变化: Attempt
    旧: interface Attempt { locale: 'en_US' | 'zh_CN' clientHeaders: Record<string, string> view: SignInAttemptView controller: AbortController done: Promise<void> running: Promise<void> origin: string loginSource: 'web' | 'desktop' disposeCallback?: () => Promise<void> callback?: ServerResponse initialProfile?: { token: string; value: AccountDetails['profile'] } completionUrl?: string }
    新: interface Attempt { locale: 'en_US' | 'zh_CN' clientHeaders: Record<string, string> view: SignInAttemptView controller: AbortController done: Promise<void> running: Promise<void> origin: string loginSource: 'web' | 'desktop' disposeCallback?: () => boolean callback?: ServerResponse initialProfile?: { token: string; value: AccountDetails['profile'] } completionUrl?: string }
- **[ast-signature-changed]** `packages/connector/tencent-meeting` — 签名变化: executable
    旧: var:string
    新: var
- **[ast-signature-changed]** `packages/document/office-kit` — 签名变化: KitModule
    旧: type KitModule = Pick<typeof import('@deepseek-ai/libreoffice-kit'), 'createConverter'>
    新: type KitModule = Pick<typeof import('@deepseek-ai/libreoffice-kit'), 'ConversionError' | 'createConverter' | 'discoverRuntime'>
- **[ast-signature-changed]** `packages/document/office-kit` — 签名变化: LoadedKit
    旧: interface LoadedKit extends KitModule { readonly resolveEnginePackage: NonNullable<ConverterOptions['resolveEnginePackage']> }
    新: interface LoadedKit { readonly module: KitModule readonly resolveEnginePackage: NonNullable<ConverterOptions['resolveEnginePackage']> }
- **[ast-signature-changed]** `packages/document/tool-document` — 签名变化: officeFailure
    旧: function(verb:string,path:string,error:unknown)
    新: function(verb:string,path:string,error:unknown,?renderer:DocumentRenderer)
- **[ast-signature-changed]** `packages/interaction/action-cards` — 签名变化: ActionCardKind
    旧: export interface ActionCardKind<Details> { /** Value of the `action` argument. */ readonly action: string /** Skill whose instructions propose this action; a load in the current turn admits the call. */ readonly skill: string /** * Model-facing closing guidance that the result of an accepted call gives: one or two sentences on how to invite * the user to the card, in the user's language. Refused calls never carry it, so the model invites the user only to a * card that exists. */ readonly invitation: string /** Validates `details` when the model proposes and before each user action. */ readonly details: ZodType<Details> /** User actions besides `dismiss`, with the shared checks each requires; other verbs are refused as unavailable. */ readonly verbs: Readonly<Record<string, ActionCardVerb>> /** Recorded phases that still offer the action; dismissal is recorded for these and for an unstarted card. */ readonly openPhases?: readonly string[] /** Sentences the status notice adds when it reports this kind's decisions. */ readonly statusGuidance?: string /** Decision data fields the status notice reports; omitted reports every field. */ readonly statusFields?: readonly string[] /** * Fields recorded with a dismissal. * @param proposal - the dismissed card. * @param payload - fields the user's client sent. * @returns decision data, or undefined to record none. */ dismissal?(proposal: ActionCardProposalOf<Details>, payload: ActionCardFields | undefined): ActionCardFields | undefined /** * Bring the card's recorded decision up to date with state outside the Session, such as an installation that * finished while the Session was closed, recording each change with {@link ActionCards.record}. The service awaits it * before every user action, including `dismiss`, then reads the card's decision again, so a card that is no longer * open settles instead of being dismissed. * @param agent - live root of the card's Session. * @param proposal - the card with validated details. * @throws when that state cannot be read; the action is then refused as unavailable. */ reconcile?(agent: Agent, proposal: ActionCardProposalOf<Details>): Promise<void> /** * Handle one user action other than `dismiss` after the shared checks passed. The handler records each new * decision with {@link ActionCards.record}. * @param agent - live root of the card's Session. * @param proposal - the card with validated details. * @param verb - one of {@link verbs}. * @param payload - fields the user's client sent; the kind validates them. * @returns the action's result. */ act(agent: Agent, proposal: ActionCardProposalOf<Details>, verb: string, payload: ActionCardFields | undefined): Promise<ActionCardResult> }
    新: export interface ActionCardKind<Details> { /** Value of the card's `action` field. */ readonly action: string /** Validates `details` before each user action; a card that fails it offers only `dismiss`. */ readonly details: ZodType<Details> /** User actions besides `dismiss`, with the shared checks each requires; other verbs are refused as unavailable. */ readonly verbs: Readonly<Record<string, ActionCardVerb>> /** Recorded phases that still offer the action; dismissal is recorded for these and for an unstarted card. */ readonly openPhases?: readonly string[] /** Sentences the status notice adds when it reports this kind's decisions. */ readonly statusGuidance?: string /** Decision data fields the status notice reports; omitted reports every field. */ readonly statusFields?: readonly string[] /** * Fields recorded with a dismissal. * @param proposal - the dismissed card. * @param payload - fields the user's client sent. * @returns decision data, or undefined to record none. */ dismissal?(proposal: ActionCardProposalOf<Details>, payload: ActionCardFields | undefined): ActionCardFields | undefined /** * Bring the card's recorded decision up to date with state outside the Session, such as an installation that * finished while the Session was closed, recording each change with {@link ActionCards.record}. The service awaits it * before every user action, including `dismiss`, then reads the card's decision again, so a card that is no longer * open settles instead of being dismissed. * @param agent - live root of the card's Session. * @param proposal - the card with validated details. * @throws when that state cannot be read; the action is then refused as unavailable. */ reconcile?(agent: Agent, proposal: ActionCardProposalOf<Details>): Promise<void> /** * Handle one user action other than `dismiss` after the shared checks passed. The handler records each new * decision with {@link ActionCards.record}. * @param agent - live root of the card's Session. * @param proposal - the card with validated details. * @param verb - one of {@link verbs}. * @param payload - fields the user's client sent; the kind validates them. * @returns the action's result. */ act(agent: Agent, proposal: ActionCardProposalOf<Details>, verb: string, payload: ActionCardFields | undefined): Promise<ActionCardResult> }
- **[ast-signature-changed]** `packages/interaction/action-cards` — 签名变化: RegisteredKind
    旧: interface RegisteredKind { readonly skill: string readonly invitation: string readonly verbs: Readonly<Record<string, ActionCardVerb>> readonly openPhases: readonly string[] readonly statusGuidance: string | undefined readonly statusFields: readonly string[] | undefined /** Describe why details fail the kind's schema; undefined when they pass. */ readonly detailsIssues: (details: ActionCardFields) => string | undefined readonly dismissal: (proposal: ActionCardProposal, payload: ActionCardFields | undefined) => ActionCardFields | undefined /** Absent when the kind keeps no state outside the Session. */ readonly reconcile: ((agent: Agent, proposal: ActionCardProposal) => Promise<void>) | undefined readonly act: ( agent: Agent, proposal: ActionCardProposal, verb: string, payload: ActionCardFields | undefined, ) => Promise<ActionCardResult> }
    新: interface RegisteredKind { readonly verbs: Readonly<Record<string, ActionCardVerb>> readonly openPhases: readonly string[] readonly statusGuidance: string | undefined readonly statusFields: readonly string[] | undefined readonly dismissal: (proposal: ActionCardProposal, payload: ActionCardFields | undefined) => ActionCardFields | undefined /** Absent when the kind keeps no state outside the Session. */ readonly reconcile: ((agent: Agent, proposal: ActionCardProposal) => Promise<void>) | undefined readonly act: ( agent: Agent, proposal: ActionCardProposal, verb: string, payload: ActionCardFields | undefined, ) => Promise<ActionCardResult> }
- **[ast-signature-changed]** `packages/connector/feishu` — 签名变化: skill
    旧: var
    新: var:FeishuSkillProvider
- **[ast-signature-changed]** `packages/core/system-prompt` — 签名变化: updates
    旧: var
    新: var:SystemUpdate[]
- **[ast-signature-changed]** `packages/experimental/environment-ssh-config` — 签名变化: reconcile
    旧: var
    新: function(selected:readonly string[],loading:boolean)
- **[ast-signature-changed]** `packages/extensions/creation-recommendations` — 签名变化: card
    旧: var
    新: var:PageCard
- **[ast-signature-changed]** `packages/experimental/auto-review` — 签名变化: isDirectParentInstruction
    旧: function(source:MessageSource,parentSession:string | undefined)
    新: function(source:MessageSource,header:Session['header'])
- **[ast-signature-changed]** `packages/boot/app-boot/src/package-meta.ts` — 签名变化: textOf
    旧: function(blocks:readonly ContentBlock[])
    新: function(value:unknown,path:string)
- **[ast-signature-changed]** `packages/experimental/client-ui-forge` — 签名变化: ControllerConfig
    旧: type ControllerConfig = PanelConfig & { readonly maxBranches: number; readonly maxCommits: number; readonly worktreePrefix: string }
    新: type ControllerConfig = PanelConfig & { readonly maxBranches: number readonly maxCommits: number readonly lensTimeoutMs: number readonly maxLensReadBytes: number readonly maxCachedLensBytes: number readonly maxAnnotationsPerFile: number }
- **[ast-signature-changed]** `packages/experimental/client-ui-forge` — 签名变化: localAhead
    旧: var:number | null
    新: var
- **[ast-signature-changed]** `packages/extensions/creation-recommendations` — 签名变化: PageCard
    旧: interface PageCard extends PageData { readonly callId: ToolCallId readonly phase: string }
    新: interface PageCard extends PageData { readonly cardId: ActionCardId readonly phase: string }
- **[ast-signature-changed]** `packages/experimental/cua` — 签名变化: CuaConfig
    旧: export interface CuaConfig { /** Ask once per live Session before an explicitly requested system-pointer move. */ requireSystemPointerApproval: boolean /** Register tools for Agents using this preset; defaults to ptc. False enables global registration. */ agentPreset: string | false /** Legacy grants imported once into profile-scoped storage; later edits are ignored. */ allowedApps: Array<Omit<CuaApplicationGrant, 'id'> & { /** Unbranded digest at the profile configuration boundary; admitted by the Config schema. */ id: string }> /** Absolute executable inside the signed macOS helper .app; omission prepares the package-owned application. */ helperPath?: string /** Maximum time in milliseconds for native component preparation. */ buildTimeoutMs: number /** Deadline for one native operation, including capture and AX traversal. */ timeoutMs: number /** Maximum time to connect to or start the shared native helper. */ connectTimeoutMs: number /** Screenshot deadline including time queued behind other native operations. */ screenshotTimeoutMs: number /** Deadline for each individual Accessibility system call. */ axTimeoutMs: number /** Maximum bytes retained for one helper response frame. */ maxResponseBytes: number /** Maximum installed application matches returned for one discovery query. */ maxAppMatches: number /** Maximum bytes preserved from the system clipboard during one paste. */ maxClipboardBytes: number /** Maximum wait for clipboard data consumption after the Paste command returns. */ pasteReadTimeoutMs: number /** Maximum UTF-8 bytes admitted for one helper request frame. */ maxRequestBytes: number /** Duration in milliseconds of one same-window drag. */ dragDurationMs: number /** Maximum explicitly requested mouse-button hold in milliseconds; zero allows immediate release only. */ maxClickHoldMs: number /** Number of movement segments dispatched during a drag. */ dragSteps: number /** Delay in milliseconds after each Unicode key-down or key-up event. */ textEventIntervalMs: number /** Native connection cleanup, socket-write and launcher termination budget in milliseconds. */ graceMs: number /** Default node limit when an accessibility read omits maxElements. */ maxElements: number /** Default depth limit when an accessibility read omits maxDepth. */ maxDepth: number }
    新: export interface CuaConfig { /** Ask once per live Session before explicitly requested system keyboard or mouse input. */ requireSystemInputApproval: boolean /** * Preset receiving raw cua; every other Agent, with or without a preset, receives cua_run_code while its * program services are available. False registers raw cua globally. */ agentPreset: string | false /** Dedicated persistent program limits, independent of the profile's PTC runtime. */ standaloneRunCode: CuaStandaloneRunCodeConfig /** * Fixed request-image target for screenshots. Omission resolves the target from the Agent's model * route and refuses capture when that route declares no image input. */ screenshotTarget?: CuaScreenshotTargetConfig | undefined /** Legacy grants imported once into profile-scoped storage; later edits are ignored. */ allowedApps: Array<Omit<CuaApplicationGrant, 'id'> & { /** Unbranded digest at the profile configuration boundary; admitted by the Config schema. */ id: string }> /** Absolute executable inside the signed macOS helper .app; omission prepares the package-owned application. */ helperPath?: string /** Maximum time in milliseconds for native component preparation. */ buildTimeoutMs: number /** Deadline for one native operation, including capture and AX traversal. */ timeoutMs: number /** Maximum time to connect to or start the shared native helper. */ connectTimeoutMs: number /** Screenshot deadline including time queued behind other native operations. */ screenshotTimeoutMs: number /** Deadline for each individual Accessibility system call. */ axTimeoutMs: number /** Maximum bytes retained for one helper response frame. */ maxResponseBytes: number /** Maximum matches when a search query is provided. */ maxAppMatches: number /** Provider-specific clipboard byte limit for paste. */ maxClipboardBytes: number /** Provider-specific paste wait budget in milliseconds. */ pasteReadTimeoutMs: number /** Maximum UTF-8 bytes admitted for one helper request frame. */ maxRequestBytes: number /** Duration in milliseconds of one same-window drag. */ dragDurationMs: number /** Maximum explicitly requested mouse-button hold in milliseconds; zero allows immediate release only. */ maxClickHoldMs: number /** Number of movement segments dispatched during a drag. */ dragSteps: number /** Delay in milliseconds after each Unicode key-down or key-up event. */ textEventIntervalMs: number /** Native connection cleanup, socket-write and launcher termination budget in milliseconds. */ graceMs: number /** Default node limit when an accessibility read omits maxElements. */ maxElements: number /** Default depth limit when an accessibility read omits maxDepth. */ maxDepth: number }
- **[ast-signature-changed]** `packages/experimental/cua` — 签名变化: screenshotStore
    旧: function(ctx:Context,execution:Readonly<CuaExecution>)
    新: function(ctx:Context,execution:Readonly<CuaExecution>,configured:CuaScreenshotTargetConfig | undefined)
- **[ast-signature-changed]** `packages/experimental/cua` — 签名变化: CuaBackend
    旧: export interface CuaBackend { helperPath: string createChannel: NativeChannelFactory guidance: string capabilities: CuaStartupCapabilities /** Dispatch a directional key through the provider's execution-scoped input owner, after application authorization. */ sendKeyEvent?: (client: NativeClient, params: Record<string, JsonValue>, execution: Readonly<ToolExecution>) => Promise<JsonValue> /** * Build native permission parameters for the selected action and Client language. * @param method Native permission action. * @param permission System privilege selected by the user. * @param locale Current Client language. * @returns Parameters accepted by the provider's native implementation. */ permissionParameters: (method: 'requestPermission' | 'openPermissionSettings', permission: CuaSystemPermission, locale: string) => Record<string, JsonValue> }
    新: export interface CuaBackend { helperPath: string createChannel: NativeChannelFactory /** * Stop the provider's shared transport after every Agent and permission connection has closed. * @returns Transport shutdown completion. */ disposeNative?(): Promise<void> /** * Select platform operation instructions for the exposed tool form. * @param kind Raw cua calls or standalone cua_run_code programs. * @returns Instructions before shared capability guidance and configured limits are added. */ getGuidance(kind: 'raw' | 'standalone'): string capabilities: CuaStartupCapabilities /** Preserve discovery PIDs when getApp accepts a decimal PID as an exact process selector. */ acceptsPidSelector?: boolean /** Opt in to connection-scoped getHeldInputs and releaseHeldInputs; omission preserves the provider's existing protocol. */ heldInputState?: boolean /** Registers a window read. The returned receipt handler sees the native reply only after Host decoding succeeds. */ windowRead?: (read: CuaWindowRead) => (reply: JsonValue) => void /** * Build native permission parameters for the selected action and Client language. * @param method Native permission action. * @param permission System privilege selected by the user. * @param locale Current Client language. * @returns Parameters accepted by the provider's native implementation. */ permissionParameters: (method: 'requestPermission' | 'openPermissionSettings', permission: CuaSystemPermission, locale: string) => Record<string, JsonValue> }
- **[ast-signature-changed]** `packages/experimental/forge-session` — 签名变化: SessionWatch
    旧: interface SessionWatch { readonly listeners: Set<SessionChangeRequestsListener> /** Projection bindings that `forgeWatches` and the last notification reflect. */ bindings: readonly BindingState[] readonly forgeWatches: Map<ChangeRequestKey, () => void> }
    新: interface SessionWatch { readonly session: Session readonly listeners: Set<SessionChangeRequestsListener> /** How fresh a status the Session's first watcher asked for, which every forge watch of the Session asks for. */ readonly options: ChangeRequestWatchOptions /** Projection bindings that `forgeWatches` and the last notification reflect. */ bindings: readonly BindingState[] readonly forgeWatches: Map<ChangeRequestKey, () => void> }
- **[ast-signature-changed]** `packages/experimental/forge` — 签名变化: Watch
    旧: interface Watch { readonly key: ChangeRequestKey readonly ref: ChangeRequestRef readonly listeners: Set<ChangeRequestListener> latest: ChangeRequestUpdate | undefined /** Epoch milliseconds of the next poll; undefined while in flight or after a terminal state. */ dueAt: number | undefined failures: number /** Head commit whose `stale` diff or review read last polled at once, so further stale reads at it wait for the regular poll. */ staleHead: string | undefined }
    新: interface Watch { readonly key: ChangeRequestKey readonly ref: ChangeRequestRef /** Watchers of the snapshot; polls read the snapshot while there is one, and the brief otherwise. */ readonly listeners: Set<ChangeRequestListener> /** Watchers of the brief, which every poll result reaches. */ readonly briefListeners: Set<ChangeRequestBriefListener> /** Result of the latest snapshot poll; it stays while only brief watchers remain. */ latest: ChangeRequestUpdate | undefined /** Epoch milliseconds of the next poll; undefined while in flight or after a terminal state. */ dueAt: number | undefined /** * Epoch milliseconds from which a poll of the same lane also reads this change request: the midpoint of the wait * after a status. Undefined after a failure, whose backoff the change request waits out in full. */ joinAt: number | undefined /** Level of the poll in flight, when there is one. */ reading: StatusLevel | undefined /** Epoch milliseconds when the latest poll at either level started, or when the state a brief watcher knew was read. */ polledAt: number | undefined /** Whether the latest status reported an unknown mergeability. */ unknownMergeability: boolean /** Epoch milliseconds until which an announced change keeps polls at the active interval; undefined without one. */ expectingUntil: number | undefined failures: number /** Head commit whose `stale` diff or review read last polled at once, so further stale reads at it wait for the regular poll. */ staleHead: string | undefined }
- **[ast-signature-changed]** `packages/test-support/session-snapshot/src/harness.ts` — 签名变化: launched
    旧: var
    新: var:LaunchedAcpTestAgent | undefined
- **[ast-signature-changed]** `packages/settings/settings` — 签名变化: proto
    旧: var:Duplex | null
    新: var:unknown
- **[ast-signature-changed]** `packages/test-support/session-snapshot/src/harness.ts` — 签名变化: logs
    旧: var:string[]
    新: var:HarvestedLog[]
- **[ast-signature-changed]** `packages/experimental/im-session-commands/src/commands.ts` — 签名变化: decided
    旧: var:Omit<PtcRunResult, 'logs'>
    新: var
- **[ast-signature-changed]** `packages/experimental/worktree` — 签名变化: WorktreeSpec
    旧: interface WorktreeSpec { branch: string revision: string }
    新: interface WorktreeSpec { branch: string revision: string /** Whether the remote-tracking branch `revision` is fetched before it is resolved. */ fetch: boolean }
- **[ast-signature-changed]** `packages/experimental/client-ui-connectors` — 签名变化: change
    旧: var:GoalClearChangeMeta
    新: var
- **[ast-signature-changed]** `packages/guard/repeat-tool-reminder` — 签名变化: observe
    旧: function(exec:ToolExecution)
    新: function(exec:ToolExecution,result:Readonly<ToolExecutionResult>)
- **[ast-signature-changed]** `packages/bundle/web-app` — 签名变化: opening
    旧: var
    新: var:Promise<void> | undefined
- **[ast-signature-changed]** `packages/host/frontend-static` — 签名变化: serveStatic
    旧: function(request:Request,distRoot:string,distIndex:string,authorizeIndex:() => Response | undefined,renderIndex:(html: string) => string)
    新: function(request:Request,distRoot:string,distIndex:string,?renderIndex:(html: string) => string)
- **[ast-signature-changed]** `packages/experimental/environment-ssh` — 签名变化: ssh
    旧: var
    新: var:[string, ...string[]]
- **[ast-signature-changed]** `packages/host/webserver` — 签名变化: WebRoute
    旧: export interface WebRoute { kind: WebRouteKind /** Absolute pathname, no trailing slash. */ path: string /** Owns the full response lifecycle (may hold the response open, e.g. SSE). */ handler: (req: IncomingMessage, res: ServerResponse) => void | Promise<void> }
    新: export interface WebRoute { kind: WebRouteKind /** Absolute pathname, no trailing slash. */ path: string /** Owns the full response lifecycle (may hold the response open, e.g. SSE). */ handler: (req: IncomingMessage, res: ServerResponse, peer?: PeerScope) => void | Promise<void> /** Defaults to required. Anonymous handlers may receive no Peer. */ auth?: WebAuthenticationRule }
- **[ast-signature-changed]** `packages/host/webserver` — 签名变化: WebResourceRoute
    旧: export interface WebResourceRoute { kind: WebRouteKind /** Absolute pathname, no trailing slash. */ path: string /** Answers HTTP GET and HEAD requests and in-process reads. */ resource: WebResource }
    新: export interface WebResourceRoute { kind: WebRouteKind /** Absolute pathname, no trailing slash. */ path: string /** Answers HTTP GET and HEAD requests and in-process reads. */ resource: WebResource /** Defaults to required; in-process reads still enforce deny. */ auth?: WebAuthenticationRule }
- **[ast-signature-changed]** `packages/host/webserver` — 签名变化: WebUpgradeRoute
    旧: export interface WebUpgradeRoute { /** Absolute pathname, no trailing slash. */ path: string /** Owns protocol negotiation and the upgraded socket after dispatch. */ handler: (req: IncomingMessage, socket: Duplex, head: Buffer) => void | Promise<void> }
    新: export interface WebUpgradeRoute { /** Absolute pathname, no trailing slash. */ path: string /** Owns protocol negotiation and the upgraded socket after dispatch. */ handler: (req: IncomingMessage, socket: Duplex, head: Buffer, peer?: PeerScope) => void | Promise<void> /** Defaults to required. Anonymous handlers may receive no Peer. */ auth?: WebAuthenticationRule }
- **[ast-signature-changed]** `packages/session/working-directory` — 签名变化: SessionEventMap
    旧: interface SessionEventMap { /** Effective working directory; the immutable Session header retains the original project. */ 'working-directory/change': { /** Absolute directory used by subsequent directory-based operations. */ cwd: string } }
    新: interface SessionEventMap { /** * Directory change recorded by releases whose model could move the directory. Readers ignore it: a * Session that holds one resumes in its original project, or in the directory of its last * `workspace-root/change`. * @deprecated No writer records this event. `WorkingDirectoryService.set` records * `workspace-root/change`. */ 'working-directory/change': { /** Absolute directory the Session worked in after the change. */ cwd: string } /** Host move of the Session's directory; the immutable Session header retains the original project. */ 'workspace-root/change': { /** Absolute directory the Session works in from this event on. */ cwd: string } }
- **[ast-signature-changed]** `packages/experimental/environment-ssh` — 签名变化: question
    旧: var
    新: var:EnvironmentConfirmation
- **[ast-signature-changed]** `packages/experimental/forge` — 签名变化: wait
    旧: var
    新: var:Pick<Watch, 'dueAt' | 'joinAt'>
- **[ast-signature-changed]** `packages/jobs/jobs-local` — 签名变化: TrackedJob
    旧: interface TrackedJob { id: JobId toolCall: JobToolCall | undefined kind: JobKind label: string outputLimitBytes: number | undefined /** Exact lifecycle owner; session-id authorization is derived from it. */ owner: Agent | undefined cancel: (reason?: string) => void status: JobStatus ring: OutputRing /** The model's consuming cursor; {@link JobRegistry.readAt} never moves it. */ modelCursor: number /** Whether the first post-settlement read already handed out `result`. */ resultDelivered: boolean /** Producer-shared progress line and commit binding. */ state: ProducerState /** Terminal reason; a recorded kill reason is merged in at settlement. */ detail: string | undefined result: string | undefined startedAt: number finishedAt: number | undefined /** Reason recorded by {@link JobRegistry.kill}, merged into a `killed` settlement's detail. */ killReason: string | undefined /** Set once a kill or teardown cancel ran; settlement reports it as the cause. */ settleCause: JobSettleCause | undefined /** Resolves once the terminal record is committed and announced. */ settled: Promise<void> /** Resolver for {@link settled}, called by the first effective settlement. */ markSettled: () => void /** Removable resolvers for live waits; timeout/abort unregister before the job settles. */ waitResolvers: Set<() => void> /** The registry-owned pump over the spec's pull sources, when it named any. */ pump: PumpHandle | undefined /** * The spill file each pull source reported on its latest read, by source * index; an entry is undefined while that source keeps none. Source * metadata rather than per-chunk metadata, so it survives ring eviction and * follows a source that withdraws its file. */ spillPaths: (string | undefined)[] }
    新: interface TrackedJob { id: JobId toolCall: JobToolCall | undefined kind: JobKind label: string outputLimitBytes: number | undefined /** Exact lifecycle owner; session-id authorization is derived from it. */ owner: Agent | undefined cancel: (reason?: string) => void status: JobStatus ring: OutputRing /** The model's consuming cursor; {@link JobRegistry.readAt} never moves it. */ modelCursor: number /** Whether the first post-settlement read already handed out `result`. */ resultDelivered: boolean /** Producer-shared progress line and commit binding. */ state: ProducerState /** Terminal reason; a recorded kill reason is merged in at settlement. */ detail: string | undefined /** Exit code the producer reported at settlement. */ exitCode: number | undefined result: string | undefined startedAt: number finishedAt: number | undefined /** Reason recorded by {@link JobRegistry.kill}, merged into a `killed` settlement's detail. */ killReason: string | undefined /** Set once a kill or teardown cancel ran; settlement reports it as the cause. */ settleCause: JobSettleCause | undefined /** Resolves once the terminal record is committed and announced. */ settled: Promise<void> /** Resolver for {@link settled}, called by the first effective settlement. */ markSettled: () => void /** Removable resolvers for live waits; timeout/abort unregister before the job settles. */ waitResolvers: Set<() => void> /** The registry-owned pump over the spec's pull sources, when it named any. */ pump: PumpHandle | undefined /** * The spill file each pull source reported on its latest read, by source * index; an entry is undefined while that source keeps none. Source * metadata rather than per-chunk metadata, so it survives ring eviction and * follows a source that withdraws its file. */ spillPaths: (string | undefined)[] }
- **[ast-signature-changed]** `packages/experimental/frame-forwarding` — 签名变化: compact
    旧: var
    新: function(unread:readonly FrameForwardingEvent[],channels:FrameChannelSnapshot[],maxClosed:number)
- **[ast-signature-changed]** `packages/experimental/frame-forwarding` — 签名变化: claim
    旧: var
    新: var:SharedTextureClaim
- **[ast-signature-changed]** `packages/llm/llm-pi-ai` — 签名变化: directoryEntries
    旧: function(profiles:ReadonlyMap<string, ResolvedPiAiProviderProfile>,settingsNs:string)
    新: function(profiles:ReadonlyMap<string, ResolvedPiAiProviderProfile>,rows:ReadonlyMap<string, string>,settingsNs:string)
- **[ast-signature-changed]** `packages/experimental/cua-mcp` — 签名变化: adapter
    旧: var
    新: var:Promise<CuaMcpServer> | undefined
- **[ast-signature-changed]** `packages/api/session-controller` — 签名变化: models
    旧: var:LlmDiscoveredModel[]
    新: var
- **[ast-signature-changed]** `packages/core/system-prompt` — 签名变化: messages
    旧: var:RequestMessage[]
    新: var
- **[ast-signature-changed]** `packages/mcp/mcp-client` — 签名变化: StdioConfig
    旧: export interface StdioConfig { /** Selects child-process stdio transport. */ transport: 'stdio' /** * Stable local namespace for this server's model-facing tool names * (`mcp__<serverName>__<rawName>`). Must match `[A-Za-z0-9_-]{1,32}` and be * unique among live mcp-client instances in the same registration scope. */ serverName: string /** Executable used to start the server. */ command: string /** Arguments passed directly, without shell interpolation. */ args: string[] /** Extra env vars merged on top of scrubbed ambient env. */ env: Record<string, string> /** Working directory for the child process. */ cwd: string /** Timeout per tool call or resource request in milliseconds. */ toolCallTimeoutMs: number /** Optional budget for one connection attempt plus its initial tool sync, in milliseconds. */ startupTimeoutMs?: number /** Budget for transport closure and local cleanup, in milliseconds (default 5000). */ closeTimeoutMs: number /** Resolve `${credential:…}` in transport strings at runtime and redact resolved values from diagnostics (default false). */ expandTemplates: boolean /** Fail plugin activation when the initial connection or tool synchronization fails. */ failOnStartupError: boolean /** Maximum UTF-8 bytes of attributed server instructions (default 32768). */ maxInstructionBytes?: number /** Automatic reconnect policy after a lost connection; omission uses the defaults. */ reconnect?: ReconnectConfig }
    新: export interface StdioConfig { /** Selects child-process stdio transport. */ transport: 'stdio' /** * Stable local namespace for this server's model-facing tool names * (`mcp__<serverName>__<rawName>`). Must match `[A-Za-z0-9_-]{1,32}` and be * unique among live mcp-client instances in the same registration scope. */ serverName: string /** Executable used to start the server. */ command: string /** Arguments passed directly, without shell interpolation. */ args: string[] /** Extra env vars merged on top of scrubbed ambient env. */ env: Record<string, string> /** Working directory for the child process. */ cwd: string /** Timeout per tool call or resource request in milliseconds. */ toolCallTimeoutMs: number /** Optional budget for one connection attempt plus its initial tool sync, in milliseconds. */ startupTimeoutMs?: number /** Budget for transport closure and local cleanup, in milliseconds (default 5000). */ closeTimeoutMs: number /** Resolve `${credential:…}` in transport strings at runtime and redact resolved values from diagnostics (default false). */ expandTemplates: boolean /** Fail plugin activation when the initial connection or tool synchronization fails. */ failOnStartupError: boolean /** Maximum UTF-8 bytes of attributed server instructions (default 32768). */ maxInstructionBytes?: number /** Automatic reconnect policy after a lost connection; omission uses the defaults. */ reconnect?: ReconnectConfig /** `on-demand` lists the server's tools for agents to load instead of registering them (default `eager`). */ toolLoading: 'eager' | 'on-demand' /** Maximum characters of each tool's summary in an on-demand server's prompt catalog (default 160). */ catalogDescriptionMaxLength: number }
- **[ast-signature-changed]** `packages/mcp/mcp-client` — 签名变化: StreamableHttpConfig
    旧: export interface StreamableHttpConfig { /** Selects Streamable HTTP transport. */ transport: 'streamable-http' /** * Stable local namespace for this server's model-facing tool names * (`mcp__<serverName>__<rawName>`). Must match `[A-Za-z0-9_-]{1,32}` and be * unique among live mcp-client instances in the same registration scope. */ serverName: string /** MCP endpoint URL. */ url: string /** Additional headers attached to MCP requests. */ headers: Record<string, string> /** Timeout per tool call or resource request in milliseconds. */ toolCallTimeoutMs: number /** Optional budget for one connection attempt plus its initial tool sync, in milliseconds. */ startupTimeoutMs?: number /** Budget for transport closure and local cleanup, in milliseconds (default 5000). */ closeTimeoutMs: number /** Resolve `${credential:…}` in transport strings at runtime and redact resolved values from diagnostics (default false). */ expandTemplates: boolean /** Fail plugin activation when the initial connection or tool synchronization fails. */ failOnStartupError: boolean /** Maximum UTF-8 bytes of attributed server instructions (default 32768). */ maxInstructionBytes?: number /** Automatic reconnect policy after a lost connection; omission uses the defaults. */ reconnect?: ReconnectConfig }
    新: export interface StreamableHttpConfig { /** Optional per-entry OAuth identity; passive connections never start browser authorization. */ oauth?: McpOAuthConfig /** Selects Streamable HTTP transport. */ transport: 'streamable-http' /** * Stable local namespace for this server's model-facing tool names * (`mcp__<serverName>__<rawName>`). Must match `[A-Za-z0-9_-]{1,32}` and be * unique among live mcp-client instances in the same registration scope. */ serverName: string /** MCP endpoint URL. */ url: string /** Additional headers attached to MCP requests. */ headers: Record<string, string> /** Timeout per tool call or resource request in milliseconds. */ toolCallTimeoutMs: number /** Optional budget for one connection attempt plus its initial tool sync, in milliseconds. */ startupTimeoutMs?: number /** Budget for transport closure and local cleanup, in milliseconds (default 5000). */ closeTimeoutMs: number /** Resolve `${credential:…}` in transport strings at runtime and redact resolved values from diagnostics (default false). */ expandTemplates: boolean /** Fail plugin activation when the initial connection or tool synchronization fails. */ failOnStartupError: boolean /** Maximum UTF-8 bytes of attributed server instructions (default 32768). */ maxInstructionBytes?: number /** Automatic reconnect policy after a lost connection; omission uses the defaults. */ reconnect?: ReconnectConfig /** `on-demand` lists the server's tools for agents to load instead of registering them (default `eager`). */ toolLoading: 'eager' | 'on-demand' /** Maximum characters of each tool's summary in an on-demand server's prompt catalog (default 160). */ catalogDescriptionMaxLength: number }
- **[ast-signature-changed]** `packages/mcp/mcp-client/src/config.ts` — 签名变化: StdioConfigInput
    旧: type StdioConfigInput = Omit<StdioConfig, 'args' | 'env' | 'cwd' | 'toolCallTimeoutMs' | 'startupTimeoutMs' | 'failOnStartupError' | 'closeTimeoutMs' | 'expandTemplates'> & Partial<Pick<StdioConfig, 'args' | 'env' | 'cwd' | 'toolCallTimeoutMs' | 'startupTimeoutMs' | 'failOnStartupError' | 'closeTimeoutMs' | 'expandTemplates'>>
    新: type StdioConfigInput = Omit<StdioConfig, 'args' | 'env' | 'cwd' | 'toolCallTimeoutMs' | 'startupTimeoutMs' | 'failOnStartupError' | 'closeTimeoutMs' | 'expandTemplates' | 'toolLoading' | 'catalogDescriptionMaxLength'> & Partial<Pick<StdioConfig, 'args' | 'env' | 'cwd' | 'toolCallTimeoutMs' | 'startupTimeoutMs' | 'failOnStartupError' | 'closeTimeoutMs' | 'expandTemplates' | 'toolLoading' | 'catalogDescriptionMaxLength'>>
- **[ast-signature-changed]** `packages/mcp/mcp-client/src/config.ts` — 签名变化: StreamableHttpConfigInput
    旧: type StreamableHttpConfigInput = Omit<StreamableHttpConfig, 'headers' | 'toolCallTimeoutMs' | 'startupTimeoutMs' | 'failOnStartupError' | 'closeTimeoutMs' | 'expandTemplates'> & Partial<Pick<StreamableHttpConfig, 'headers' | 'toolCallTimeoutMs' | 'startupTimeoutMs' | 'failOnStartupError' | 'closeTimeoutMs' | 'expandTemplates'>>
    新: type StreamableHttpConfigInput = Omit<StreamableHttpConfig, 'oauth' | 'headers' | 'toolCallTimeoutMs' | 'startupTimeoutMs' | 'failOnStartupError' | 'closeTimeoutMs' | 'expandTemplates' | 'toolLoading' | 'catalogDescriptionMaxLength'> & Partial<Pick<StreamableHttpConfig, 'headers' | 'toolCallTimeoutMs' | 'startupTimeoutMs' | 'failOnStartupError' | 'closeTimeoutMs' | 'expandTemplates' | 'toolLoading' | 'catalogDescriptionMaxLength'>> & { oauth?: McpOAuthConfigInput }
- **[ast-signature-changed]** `packages/mcp/mcp-manager` — 签名变化: ConfigInput
    旧: interface ConfigInput { servers?: Record<string, EntryInput> }
    新: interface ConfigInput { servers?: Record<string, McpServerRegistration & Partial<Pick<McpManagedServerEntry, 'enabled'>>> }
- **[ast-signature-changed]** `packages/mcp/mcp-manager/src/entry.ts` — 签名变化: McpManagedServerEntry
    旧: export interface McpManagedServerEntry { /** Which transport the instance uses. */ transport: 'stdio' | 'streamable-http' /** stdio: executable used to start the server; `''` while unset. */ command: string /** stdio: arguments passed without shell interpolation. */ args: string[] /** stdio: extra child environment; values may use `${credential:…}` templates. */ env: Record<string, string> /** stdio: working directory for the child process. */ cwd: string /** streamable-http: MCP endpoint URL; `''` while unset. */ url: string /** streamable-http: extra request headers; values may use templates. */ headers: Record<string, string> /** Durable intent: whether the entry asks for a running instance. */ enabled: boolean /** Per-tool-call timeout override in milliseconds; omission uses the mcp-client default. */ toolCallTimeoutMs?: number /** Per-attempt startup budget in milliseconds; the manager schema defaults to 30000. */ startupTimeoutMs: number /** Cleanup budget override in milliseconds; omission uses the mcp-client default. */ closeTimeoutMs?: number /** Reconnect policy; the schema fills the mcp-client defaults. */ reconnect: ReconnectConfig }
    新: export interface McpManagedServerEntry { /** Optional OAuth configuration; each entry owns a distinct stable credential key, and the MCP client host resolves the rest. */ oauth?: McpOAuthConfigInput /** Which transport the instance uses. */ transport: 'stdio' | 'streamable-http' /** stdio: executable used to start the server; `''` while unset. */ command: string /** stdio: arguments passed without shell interpolation. */ args: string[] /** stdio: extra child environment; values may use `${credential:…}` templates. */ env: Record<string, string> /** stdio: working directory for the child process. */ cwd: string /** streamable-http: MCP endpoint URL; `''` while unset. */ url: string /** streamable-http: extra request headers; values may use templates. */ headers: Record<string, string> /** Durable intent: whether the entry asks for a running instance. */ enabled: boolean /** Per-tool-call timeout override in milliseconds; omission uses the mcp-client default. */ toolCallTimeoutMs?: number /** Per-attempt startup budget in milliseconds; the manager schema defaults to 30000. */ startupTimeoutMs: number /** Cleanup budget override in milliseconds; omission uses the mcp-client default. */ closeTimeoutMs?: number /** Reconnect policy; the MCP client host validates it, and omission uses the mcp-client defaults. */ reconnect?: ReconnectConfig /** `on-demand` keeps the server's tools out of every tool list until an agent loads them; default `eager`. */ toolLoading: 'eager' | 'on-demand' }
- **[ast-signature-changed]** `packages/mcp/mcp-manager/src/entry.ts` — 签名变化: EntryInput
    旧: type EntryInput = Omit<McpManagedServerEntry, 'command' | 'url' | 'args' | 'env' | 'cwd' | 'headers' | 'enabled' | 'reconnect' | 'startupTimeoutMs'> & Partial<Pick<McpManagedServerEntry, 'command' | 'url' | 'args' | 'env' | 'cwd' | 'headers' | 'enabled' | 'reconnect' | 'startupTimeoutMs'>>
    新: type EntryInput = Omit<McpManagedServerEntry, DefaultedField> & Partial<Pick<McpManagedServerEntry, DefaultedField>>
- **[ast-signature-changed]** `packages/mcp/mcp-manager` — 签名变化: ManagedRecord
    旧: interface ManagedRecord { /** Entry before template expansion, retained for change detection. */ entrySnapshot: ResolvedEntry /** The child mcp-client fiber. */ handle?: Fiber probes: Map<AbortController, Promise<McpProbeResult>> failure?: McpCloseResult /** Set when unmount begins: late activation callbacks must publish nothing. */ retired?: boolean /** Disposer of the status-cell subscription, once attached. */ detachStatus?: () => void }
    新: interface ManagedRecord { oauth?: McpOAuthAuthorization /** Pending local grant deletion owns replacement of this record. */ signingOut?: boolean /** Entry before template expansion, retained for change detection. */ entrySnapshot: ResolvedEntry /** The server instance the host mounted for this entry. */ instance?: McpServerInstance probes: Map<AbortController, Promise<McpProbeResult>> failure?: McpCloseResult /** Set when unmount begins: late activation callbacks must publish nothing. */ retired?: boolean /** Disposer of the status-cell subscription, once attached. */ detachStatus?: () => void }
- **[ast-signature-changed]** `packages/plan/plan-mode` — 签名变化: narration
    旧: var
    新: var:UserMessage | undefined
- **[ast-signature-changed]** `packages/sdk/server` — 签名变化: JsonRpcConfig
    旧: export interface JsonRpcConfig { /** Report max-token turn/subagent termination as a successful SDK result. */ maxTokensAsSuccess?: boolean /** Transport input override; production uses `process.stdin`. */ input?: Readable /** Transport output override; production uses `process.stdout`. */ output?: Writable /** Process-exit override; production uses `process.exit`. */ exit?: (code: number) => void }
    新: export interface JsonRpcConfig { /** Report max-token turn/subagent termination as a successful SDK result. */ maxTokensAsSuccess?: boolean /** Longest `initialize` wait, in milliseconds, for startup work that finishes after Loader settlement; `0` skips it. */ startupWaitMs?: number /** Transport input override; production uses `process.stdin`. */ input?: Readable /** Transport output override; production uses `process.stdout`. */ output?: Writable /** Process-exit override; production uses `process.exit`. */ exit?: (code: number) => void /** Process-event override; production uses `process`. */ processEvents?: RuntimeProcessEvents }
- **[ast-signature-changed]** `packages/session/session-persistence` — 签名变化: SessionPersistenceCreateOptions
    旧: export interface SessionPersistenceCreateOptions { /** Optional cancellation observed before backend work starts. */ readonly signal?: AbortSignal /** * Exact fork-inherited prefix length. Required when `header.isSeeded` is * true and must be omitted (or `0`) otherwise; the backend refuses a * mismatch at create. */ readonly inheritedEventCount?: SessionLogOffset }
    新: export interface SessionPersistenceCreateOptions { /** Optional cancellation observed before backend work starts. */ readonly signal?: AbortSignal /** * Exact fork-inherited prefix length. Required when `header.isSeeded` is * true and must be omitted (or `0`) otherwise; the backend refuses a * mismatch at create. */ readonly inheritedEventCount?: SessionLogOffset /** * Fork history durably stored before creation resolves; omission creates an * empty stored session. A backend that shares the parent's stored prefix * requires the parent to exist with at least `endSeq` persisted events and * writes only the events from `endSeq`; a copying backend writes all of * them. When `header.isSeeded` is true, the events include an inherited * `session/end-seed` marker at `inheritedEventCount`. */ readonly parentSource?: { /** Parent Session identity. */ readonly sessionId: SessionId /** Exclusive end of the parent prefix within `events`. */ readonly endSeq: SessionLogOffset /** Complete child history from seq 0: the parent's stored prefix through `endSeq`, then the child's events. */ readonly events: readonly SessionEvent[] } }
- **[ast-signature-changed]** `packages/experimental/environment-ssh-config` — 签名变化: work
    旧: var
    新: var:Promise<unknown>
- **[ast-signature-changed]** `packages/api/session-controller/src/types.ts` — 签名变化: SessionProjectionMap
    旧: interface SessionProjectionMap { /** Recorded current directory for Session observations, or null when none is recorded. */ workingDirectory: string | null }
    新: interface SessionProjectionMap { /** Eligible latest failed turn/end for an empty prompt, or null. */ conversationContinuation: SessionSeq | null /** * Image-intake limits enforced by the Session prompt endpoint. Boot * constant, excluded from Session summary payloads: every Session shares * it, so a list row would repeat one host-wide fact. */ imageLimits: SessionProjectionSummaryExcluded<ImageAttachmentLimits> }
- **[ast-signature-changed]** `packages/util/text-search` — 签名变化: strip
    旧: var
    新: function(value:string)
- **[ast-signature-changed]** `packages/shell/tool-bash` — 签名变化: validateBashArgs
    旧: function(args:BashToolArgs,effectiveMode:SandboxMode | undefined)
    新: function(args:BashToolArgs,effectiveMode:SandboxMode | undefined,advertised:AdvertisedArgs)
- **[ast-signature-changed]** `packages/shell/tool-pwsh` — 签名变化: validatePwshArgs
    旧: function(args:PwshToolArgs)
    新: function(args:PwshToolArgs,advertised:AdvertisedArgs)
- **[ast-signature-changed]** `packages/experimental/client-ui-connectors` — 签名变化: replace
    旧: var
    新: function(change:Change,row:ServerRow,entry:RowConfig)
- **[ast-signature-changed]** `packages/experimental/client-ui-connectors` — 签名变化: problems
    旧: var:string[]
    新: var
- **[ast-signature-changed]** `packages/test-support/tool-testkit` — 签名变化: executeModelToolFixture
    旧: function(ctx:Context,input:Pick<ToolExecutionInput, 'callId' | 'name' | 'arguments' | 'signal' | 'agent' | 'toolSet'>)
    新: function(ctx:Context,input:Pick<ToolExecutionInput, 'callId' | 'name' | 'arguments' | 'signal' | 'agent' | 'toolStep'>)
- **[ast-signature-changed]** `packages/experimental/environment` — 签名变化: methods
    旧: var:unknown
    新: var
- **[ast-signature-changed]** `packages/util/official-bundles` — 签名变化: OfficialBundleCatalogEntry
    旧: export interface OfficialBundleCatalogEntry { /** Exact npm package name accepted by the existing bundle installer. */ readonly packageName: string /** Package-owned Host platform declaration, available before installation. */ readonly platforms?: DshBundleManifest['platforms'] /** Package-owned localized text and a self-contained icon, embedded without provider code. */ readonly meta: Required<Pick<PluginLocalizedMeta, 'title' | 'description' | 'icon'>> }
    新: export interface OfficialBundleCatalogEntry { /** Exact npm package name accepted by the existing bundle installer. */ readonly packageName: string /** Package-owned Host platform declaration, available before installation. */ readonly platforms?: DshBundleManifest['platforms'] /** * Package-owned title and description, each keyed by language id with an entry for every shipped language, and a * self-contained icon, embedded without provider code. */ readonly meta: { readonly title: Exclude<LocalizedText, string> readonly description: Exclude<LocalizedText, string> readonly icon: string } }
- **[ast-signature-changed]** `packages/boot/app-boot` — 签名变化: frames
    旧: var:JsonWalkFrame[]
    新: var
- **[ast-signature-changed]** `packages/experimental/worktree` — 签名变化: left
    旧: var
    新: var:CreatedWorktree | EnteredWorktree | undefined
- **[ast-signature-changed]** `packages/web/web-deepseek-api` — 签名变化: baseURL
    旧: var:string
    新: var
- **[ast-signature-changed]** `packages/web/web-deepseek-api` — 签名变化: misconfigured
    旧: function(capability:Capability,route:RouteName,error:unknown)
    新: function(capability:Capability,kind:DeepSeekAuthKind,error:unknown)
- **[ast-signature-changed]** `packages/web/web-deepseek-api` — 签名变化: missingMessage
    旧: function(capability:Capability,rule:Rule,keyRef:CredentialRef)
    新: function(capability:Capability,rule:Rule,keyRef:string)
- **[ast-signature-changed]** `packages/web/web-search-deepseek` — 签名变化: SearchOptions
    旧: type SearchOptions = DeepSeekSearchProviderOptions & { readonly apiKeyEnv: CredentialRef }
    新: type SearchOptions = DeepSeekSearchProviderOptions & { /** * The request a search to `endpoint` makes for a model request on `route`, or `undefined` when the literal key is * the only credential it can send. */ readonly authRequest: (route: string | undefined, endpoint: string) => DeepSeekAuthRequest | undefined }
- **[ast-signature-changed]** `packages/workflow/workflow` — 签名变化: WorkflowErrorCode
    旧: export type WorkflowErrorCode = | 'SCRIPT_PARSE' | 'META_INVALID' | 'INVALID_ARGUMENT' | 'UNSUPPORTED_OPTION' | 'UNSUPPORTED_SCHEMA' | 'AGENT_CAP' | 'ITEM_CAP' | 'AGENT_START' | 'AGENT_RESULT' | 'RESULT_UNSERIALIZABLE' | 'CANCELLED'
    新: export type WorkflowErrorCode = | 'SCRIPT_PARSE' | 'META_INVALID' | 'INVALID_ARGUMENT' | 'UNSUPPORTED_OPTION' | 'UNSUPPORTED_SCHEMA' | 'AGENT_CAP' | 'ITEM_CAP' | 'AGENT_START' | 'AGENT_RESULT' | 'RESULT_UNSERIALIZABLE' | 'CANCELLED' | 'RUN_FAILED'
- **[ast-signature-changed]** `packages/api/session-controller/src/types.ts` — 签名变化: SessionSummary
    旧: export interface SessionSummary { /** Whether this Session currently owns a live Agent. */ readonly agentAvailable: boolean /** Current for attached Sessions; otherwise the persistence format status when reported. */ readonly formatStatus?: 'current' | 'migration-required' readonly sessionId: SessionId readonly updatedAt: number readonly running: boolean readonly blank: boolean readonly parentSessionId?: SessionId readonly origin?: 'subagent' readonly cwd?: string readonly projections?: SessionProjectionHints }
    新: export interface SessionSummary { /** Whether this Session currently owns a live Agent. */ readonly agentAvailable: boolean /** Current for attached Sessions; otherwise the persistence format status when reported. */ readonly formatStatus?: 'current' | 'migration-required' readonly sessionId: SessionId readonly updatedAt: number readonly running: boolean readonly blank: boolean readonly parentSessionId?: SessionId readonly origin?: SessionOrigin readonly cwd?: string readonly projections?: SessionProjectionHints }
- **[ast-signature-changed]** `packages/api/session-controller/src/types.ts` — 签名变化: SessionForkRequest
    旧: export interface SessionForkRequest { readonly sessionId: SessionId /** Exact inclusive source event seq; omission selects the latest completed-turn prefix. */ readonly atSeq?: number /** False asks the Host to check for required migration before forking. Defaults to true. */ readonly allowMigration?: boolean }
    新: export interface SessionForkRequest { readonly sessionId: SessionId /** Exact inclusive source event seq; omission selects the latest completed-turn prefix. */ readonly atSeq?: number /** False asks the Host to check for required migration before forking. Defaults to true. */ readonly allowMigration?: boolean /** Durable classification of the child; omission creates an ordinary Session. */ readonly origin?: 'side' }
- **[ast-signature-changed]** `packages/api/session-controller/src/types.ts` — 签名变化: SessionWireHeader
    旧: export interface SessionWireHeader { readonly version: number readonly id: SessionId readonly createdAt: number readonly cwd?: string readonly parentSession?: SessionId /** Whether the Session contains a fork-inherited prefix. */ readonly isSeeded: boolean readonly origin?: 'subagent' readonly delegationDepth?: number readonly agentPreset?: string }
    新: export interface SessionWireHeader { readonly version: number readonly id: SessionId readonly createdAt: number readonly cwd?: string readonly parentSession?: SessionId /** Whether the Session contains a fork-inherited prefix. */ readonly isSeeded: boolean readonly origin?: SessionOrigin readonly delegationDepth?: number readonly agentPreset?: string }
- **[ast-signature-changed]** `packages/experimental/im` — 签名变化: composition
    旧: var
    新: function(ctx:Context)
- **[ast-signature-changed]** `packages/experimental/cua` — 签名变化: parseRequest
    旧: function(method:string,schema:z.ZodType<T>,value:unknown)
    新: function(schema:z.ZodType<T>,args:unknown)
- **[ast-signature-changed]** `packages/api/workspace-files/src/types.ts` — 签名变化: WorkspaceDirectoryListing
    旧: export interface WorkspaceDirectoryListing { /** * The listed directory as a workspace path, relative to the workspace root * and empty for the root itself. A child's path is this value joined with * {@link WorkspaceDirectoryEntry.name} by `/`. */ readonly path: string /** * Direct children in the backend's stable name order, cut to the configured * entry cap. Presentation order is the caller's choice. */ readonly entries: readonly WorkspaceDirectoryEntry[] /** Whether the entry cap dropped children from {@link entries}. */ readonly truncated: boolean }
    新: export interface WorkspaceDirectoryListing { /** * The listed directory as a workspace path, relative to the workspace root * and empty for the root itself: the resolved directory when it is inside the * root, and its child names below the root when a link on its path resolves outside. A child's * path is this value joined with {@link WorkspaceDirectoryEntry.name} by `/`. */ readonly path: string /** * Direct children in the backend's stable name order, cut to the configured * entry cap. Presentation order is the caller's choice. */ readonly entries: readonly WorkspaceDirectoryEntry[] /** Whether the entry cap dropped children from {@link entries}. */ readonly truncated: boolean }
- **[ast-signature-changed]** `packages/attachment/attachment-local/src/request-image.ts` — 签名变化: requestImageVariantId
    旧: function(attachment:ImageAttachmentRef,target:ImageRequestTarget)
    新: function(attachment:ImageAttachmentRef,target:ImageRequestTarget,policy:RequestImageResizePolicy)
- **[ast-signature-changed]** `packages/attachment/attachment-local/src/request-image.ts` — 签名变化: createRequestImage
    旧: function(attachment:StoredImageAttachment,target:ImageRequestTarget,hasAlpha:boolean)
    新: function(attachment:StoredImageAttachment,target:ImageRequestTarget,hasAlpha:boolean,policy:RequestImageResizePolicy,signal:AbortSignal | undefined)
- **[ast-signature-changed]** `packages/attachment/attachment-local/src/request-image.ts` — 签名变化: readRequestImageFile
    旧: function(root:string,attachment:StoredImageAttachment,target:ImageRequestTarget,?signal:AbortSignal)
    新: function(root:string,attachment:StoredImageAttachment,target:ImageRequestTarget,policy:RequestImageResizePolicy,?signal:AbortSignal)
- **[ast-signature-changed]** `packages/attachment/attachment/src/request-projection.ts` — 签名变化: requestImageDimensions
    旧: function(width:number,height:number,maxPixels:number)
    新: function(width:number,height:number,maxPixels:number,maxWidth:any,maxHeight:any)
- **[ast-signature-changed]** `packages/attachment/attachment/src/types.ts` — 签名变化: ImageRequestTarget
    旧: export interface ImageRequestTarget { /** Target width in pixels; a target above the source keeps the source width. */ width: number /** Target height in pixels; a target above the source keeps the source height. */ height: number /** Encoded-byte target before base64 expansion or Files API upload; the smallest quality-ladder output is kept when no quality fits. */ maxBytes: number }
    新: export interface ImageRequestTarget { /** Maximum request width in pixels; byte-limit enforcement can produce a smaller image. */ width: number /** Maximum request height in pixels; byte-limit enforcement can produce a smaller image. */ height: number /** Hard encoded-byte limit before base64 expansion or Files API upload; successful results never exceed it. */ maxImageBytes: number /** Preferred encoded-byte target, no greater than maxImageBytes; exceeding only this target does not reduce resolution. */ imageTargetBytes: number }
- **[ast-signature-changed]** `packages/boot/app-boot/src/profile-context.ts` — 签名变化: ProfileContext
    旧: export interface ProfileContext { readonly name: string /** Packaged applications supply their bundled runtime instead of a PATH executable. */ readonly packageManager?: ProfilePnpmInvocation readonly dir: string readonly patchPath: string readonly installAnchor: string readonly cwd: string readonly home: string /** Bundle packages used to start this process, before any persisted edits. */ readonly startedBundles: readonly string[] /** Parsed command-line overlays, applied above profile and home patches. */ readonly overlays: readonly PatchOptions[] /** Launch-time DSH_TELEMETRY_DISABLED value; any non-empty value opts out. */ readonly telemetryDisabledEnv: string | undefined }
    新: export interface ProfileContext { readonly name: string /** Packaged applications supply their bundled runtime instead of a PATH executable. */ readonly packageManager?: ProfilePnpmInvocation readonly dir: string readonly patchPath: string readonly installAnchor: string readonly cwd: string readonly home: string /** Bundle packages used to start this process, before any persisted edits. */ readonly startedBundles: readonly string[] /** Absolute command-line overlay files in argv order, read on every composition and applied above profile and home patches. */ readonly overlayPaths: readonly string[] /** Launch-time DSH_TELEMETRY_DISABLED value; any non-empty value opts out. */ readonly telemetryDisabledEnv: string | undefined }
- **[ast-signature-changed]** `packages/boot/app-boot/src/profile.ts` — 签名变化: RuntimeResolution
    旧: export interface RuntimeResolution { /** Directory containing every profile; its node_modules is the interception layer. */ readonly profilesDir: string /** Active profile directory, when profile-scope entries were included. */ readonly profileDir: string | undefined /** Profile-declared packages installed in the profile's own node_modules. */ readonly localPackageNames: readonly string[] /** Installation-scope entries followed by profile-scope entries in precedence order. */ readonly entries: readonly RuntimeResolutionEntry[] /** Active profile links to external directories, sorted by name. */ readonly linkedRoots: readonly LinkedRoot[] }
    新: export interface RuntimeResolution { /** Directory containing every profile; its node_modules is the interception layer. */ readonly profilesDir: string /** Active profile directory, when profile-scope entries were included. */ readonly profileDir: string | undefined /** Profile-declared packages installed in the profile's own node_modules. */ readonly localPackageNames: readonly string[] /** Installation-scope entries followed by profile-scope entries in precedence order. */ readonly entries: readonly RuntimeResolutionEntry[] /** * The bundle each plugin package name is bound to; absent means none. The root config tree requests its rows from * the active profile directory itself, and such a request for a bound name resolves again from the bundle's * directory, as an import of that bundle does. No other importer uses this list. */ readonly bundlePlugins?: readonly BundlePlugin[] /** Active profile links to external directories, sorted by name. */ readonly linkedRoots: readonly LinkedRoot[] }
- **[ast-signature-changed]** `packages/boot/app-boot/src/profile.ts` — 签名变化: ProfileRuntimeResolution
    旧: class(source:ResolutionSource,table:RuntimeResolution)
    新: class(source:ResolutionSource,table:RuntimeResolution,bundlePluginWarnings:readonly string[])
- **[ast-signature-changed]** `packages/boot/app-boot/src/profile-resolution/resolver.ts` — 签名变化: CompiledResolution
    旧: interface CompiledResolution { readonly entries: ReadonlyMap<string, CompiledEntry> readonly profilesDir: string readonly profileDir: string | undefined readonly profilePaths: readonly string[] readonly profile: readonly string[] readonly installationPaths: readonly string[] readonly linkedPaths: readonly string[] readonly localPackageNames: ReadonlySet<string> readonly esmRoutes: ResolutionRoutes readonly cjsRoutes: ResolutionRoutes }
    新: interface CompiledResolution { readonly entries: ReadonlyMap<string, CompiledEntry> readonly bundlePlugins: ReadonlyMap<string, string> readonly profilesDir: string readonly profileDir: string | undefined readonly profilePaths: readonly string[] readonly profile: readonly string[] readonly installationPaths: readonly string[] readonly linkedPaths: readonly string[] readonly localPackageNames: ReadonlySet<string> readonly esmRoutes: ResolutionRoutes readonly cjsRoutes: ResolutionRoutes }
- **[ast-signature-changed]** `packages/boot/plugin-manager/src/types.ts` — 签名变化: ManagementError
    旧: export interface ManagementError { code: ReadOnlyReason | 'unknown-plugin' | 'invalid-spec' | 'already-installed' | 'ambiguous-install' | 'not-bundle' | 'not-removable' | 'stop-profile' | 'bundle-in-use' | 'stale-approval' | 'incompatible-version' | 'unsupported-platform' | 'unexpected-package' | 'operation-error' diagnostic?: string /** Present with `incompatible-version`: the packages the running DSH version rejects. */ incompatible?: IncompatiblePlugin[] }
    新: export interface ManagementError { code: ReadOnlyReason | 'unknown-plugin' | 'invalid-spec' | 'already-installed' | 'ambiguous-install' | 'not-bundle' | 'not-removable' | 'stop-profile' | 'bundle-in-use' | 'stale-approval' | 'incompatible-version' | 'unsupported-platform' | 'unexpected-package' | 'operation-error' diagnostic?: string /** Present with `incompatible-version`: the packages the running DSH version rejects. */ incompatible?: IncompatiblePlugin[] /** Present with `unsupported-platform`: the Host platforms the bundle supports. */ platforms?: string[] }
- **[ast-signature-changed]** `packages/boot/plugin-manager/src/types.ts` — 签名变化: UpdateBundleOptions
    旧: export interface UpdateBundleOptions { /** The registry asked first, normally the one that answered `listVersions`; absent, as for `listVersions`. */ readonly registry?: Registry /** * The Git spec of the target version: required for a bundle listed with `update: 'git'`, where it must pin a full * commit of the installed copy's repository directory, and refused for any other. */ readonly spec?: string /** Names the update's progress and the target installation's logs; `cancelInstall` stops only that installation. */ readonly requestId?: PluginInstallRequestId }
    新: export interface UpdateBundleOptions { /** The registry asked first, normally the one that answered `listVersions`; absent, as for `listVersions`. */ readonly registry?: Registry /** * The Git spec of the target version: required for a bundle listed with `update: 'git'`, where it must pin a full * commit of the installed copy's repository directory, and refused for any other. */ readonly spec?: string /** Names the update's progress and the target installation's logs; `cancelInstall` stops only that installation. */ readonly requestId?: PluginInstallRequestId /** * Pending build scripts to allow, as `InstallBundleOptions.approvedBuilds`. They are saved before the installed version * is removed and stay saved when the update fails; a name no longer pending refuses the update before anything changes. */ readonly approvedBuilds?: string[] }
- **[ast-signature-changed]** `packages/client/connection/src/rpc.ts` — 签名变化: ConnectionTrustRequest
    旧: export interface ConnectionTrustRequest { /** Request headers supplied by either the Fetch or node:http representation. */ readonly headers: Headers | Readonly<Record<string, string | readonly string[] | undefined>> }
    新: export interface ConnectionTrustRequest { /** Request headers supplied by either the Fetch or node:http representation. */ readonly headers: Headers | Readonly<Record<string, string | readonly string[] | undefined>> /** Cancellation of a Fetch request. */ readonly signal?: AbortSignal | undefined /** Current disconnection state of a Node carrier. */ readonly socket?: { readonly destroyed: boolean } | undefined /** Method and target supplied by the HTTP carrier. */ readonly method?: string | undefined readonly url?: string | undefined }
- **[ast-signature-changed]** `packages/client/connection/src/rpc.ts` — 签名变化: PeerAdmission
    旧: export type PeerAdmission = | { readonly peer: PeerScope } | { readonly rejection: 401 | 403 }
    新: export type PeerAdmission = | { readonly peer: PeerScope } | { readonly rejection: 401 | 403 | 503 }
- **[ast-signature-changed]** `packages/client/connection/src/rpc.ts` — 签名变化: HostConnectionHandle
    旧: export interface HostConnectionHandle { /** Generic RPC channel registry. */ readonly rpc: HostConnectionRpc /** Exact Fetch routes for streaming or browser-native responses. */ readonly fetch: HostConnectionFetch /** The owner Peer every authenticated browser connection shares. */ readonly browserPeer: PeerScope /** * Whether this deployment accepts authorities beyond loopback: true only * when a validated `trustedHosts` entry names a non-loopback hostname. */ readonly allowsRemoteAuthorities: boolean /** * Compose exact Fetch routes and the shared-channel RPC interceptor. * @param channel - shared channel mounted by Connection. * @returns Fetch handler for trusted, authenticated requests. */ createSharedFetchHandler(channel: '/api'): ConnectionFetchHandler /** * Apply Connection's Host/Origin checks and browser authentication to * another Web route. * @param request - request headers from the HTTP or upgrade request. * @returns rejection status, or undefined when the route may accept the request. */ requestRejection(request: ConnectionTrustRequest): ConnectionRequestRejection /** * Admit an HTTP request against its signed browser or API credential and live Peer. * @param request - request headers from the HTTP or upgrade request. * @returns the credential's Peer, or the rejection status. */ admit(request: ConnectionTrustRequest): PeerAdmission /** * Create an independent in-process Peer, disposed with the Context that read `ctx.connection`. * @param options - fixed principal and optional interaction participation (default `answer`). * @returns a new Peer distinct from every other Peer. */ createPeer(options: { readonly principal: Principal; readonly interactions?: 'answer' | 'none' }): PeerScope /** * Claim a physical socket for an API Peer; browser sockets share their owner Peer. * @param request - authenticated upgrade request headers. * @returns the Peer and idempotent release, or 409 for duplicate API ownership. * The carrier releases on socket termination or failed upgrade; release removes * API admission synchronously without cancelling independent HTTP calls. */ admitConnection(request: ConnectionTrustRequest): ConnectionAdmission /** * Authenticate one frontend index request, owning a token redirect or 401. * The cookie this mints is `Secure` when the mounted Web carrier serves TLS, * which only that listener's protocol decides. * @param request - root or configured-index HTTP request. * @param response - response owned when the result is false. * @returns true only when the frontend may serve index.html. */ authorizeIndex(request: ConnectionIndexRequest, response: ConnectionIndexResponse): boolean /** * Add the fresh process token to an ordinary Web application URL. * @param baseUrl - clean application URL whose authority and mount are preserved. * @returns tokenized URL for initial login; a mount proxy strips its prefix before {@link authorizeIndex}. */ authenticatedUrl(baseUrl: string): string }
    新: export interface HostConnectionHandle { /** Generic RPC channel registry. */ readonly rpc: HostConnectionRpc /** Exact Fetch routes for streaming or browser-native responses. */ readonly fetch: HostConnectionFetch /** Connection-owned Peer for trusted in-process callers, not network authentication. */ readonly browserPeer: PeerScope /** * Whether this deployment accepts authorities beyond loopback: true only * when a validated `trustedHosts` entry names a non-loopback hostname. */ readonly allowsRemoteAuthorities: boolean /** * Compose exact Fetch routes and the shared-channel RPC interceptor. * @param channel - shared channel mounted by Connection. * @returns Fetch handler for trusted, authenticated requests. */ createSharedFetchHandler(channel: '/api'): ConnectionFetchHandler /** * Apply Host/Origin checks and admit the first live Peer returned by a registered credential verifier. * @param request - request headers from the HTTP or upgrade request. * @returns the credential's Peer, or the rejection status. */ admit(request: ConnectionTrustRequest): PeerAdmission /** * Create an independent in-process Peer, disposed with the Context that read `ctx.connection`. * @param options - fixed principal and interaction participation (default answer). * @returns a new Peer distinct from every other Peer. */ createPeer(options: { readonly principal: Principal; readonly interactions?: 'answer' | 'none' }): PeerScope }
- **[ast-signature-changed]** `packages/client/connection/src/rpc-host.ts` — 签名变化: HostConnectionService
    旧: class(ctx:Context,trustedHosts:readonly string[],browserAuth:BrowserAuth)
    新: class(ctx:Context,trustedHosts:readonly string[])
- **[ast-signature-changed]** `packages/client/hmr/src/types.ts` — 签名变化: PluginsEventFrame
    旧: export type PluginsEventFrame = | { type: 'graph'; graph: WebBootGraph } | { type: 'rebuilt'; id: string; rev: string }
    新: export type PluginsEventFrame = PluginsEventBaseline | PluginsEventIncrement
- ★ **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: WebBootEntry
    旧: export interface WebBootEntry { /** Entry name == package name. */ id: string /** * Revisioned single-resource combo reference used by HMR. It is relative to * the document, so the browser resolves it under whatever mount served the page. */ url: string /** Opaque plugin-artifact revision used for HMR cache busting. */ rev: string /** Package-name dependency edges used for factory arrival and plugin composition. */ inject?: string[] /** Stage-one prefetch mark: load the script for factory registration during module-face boot. */ immediately?: boolean /** Non-baseline module specifiers this row requests; omitted when it requests none. */ external?: string[] }
    新: export interface WebBootEntry { /** Entry name == package name. */ id: string /** * Revisioned single-resource combo reference used by HMR. It is relative to * the document, so the browser resolves it under whatever mount served the page. */ url: string /** Opaque plugin-artifact revision used for HMR cache busting. */ rev: string /** Package-name dependency edges used for factory arrival and plugin composition. */ inject?: string[] /** Stage-one prefetch mark: load the script for factory registration during module-face boot. */ immediately?: boolean /** Non-baseline module specifiers this row requests; omitted when it requests none. */ external?: string[] /** Browser-synced values of the plugin's top-level volatile Config fields, secrets removed; omitted when it has none. */ config?: SyncedConfigValues /** Unstable isolation switch copied from the row's Loader entry; omitted when the package is not isolated. */ isolation?: ClientIsolation }
- ★ **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: WebBootGraph
    旧: export interface WebBootGraph { /** Consistency anchor over the current entry and batch descriptors. */ rev: string /** Host release identity; absent from a Host that publishes none. */ release?: WebBootRelease /** * Composed entries in module-graph order — a dynamic package row precedes * rows whose `external` requests that package. Cordis activation order is * unrelated and remains owned by fiber service waiting. */ entries: WebBootEntry[] /** Initial combo descriptors; every entry belongs to exactly one descriptor. */ batches: WebBootBatch[] }
    新: export interface WebBootGraph { /** Consistency anchor over the current entry and batch descriptors. */ rev: string /** Host release identity; absent from a Host that publishes none. */ release?: WebBootRelease /** * Composed entries in module-graph order — a dynamic package row precedes * rows whose `external` requests that package. Cordis activation order is * unrelated and remains owned by fiber service waiting. */ entries: WebBootEntry[] /** * Initial combo descriptors. Every entry whose isolation excludes `script` belongs to exactly one * descriptor; a script-isolated entry belongs to none and loads from its own {@link WebBootEntry.url}. */ batches: WebBootBatch[] }
- ★ **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: BootModuleRow
    旧: export interface BootModuleRow { /** Entry name == package name (module-table key). */ id: string /** Revisioned single-resource combo reference: the fallback when the row's batch fails and the reload target after HMR invalidation. */ url: string /** Content-addressed combo reference used before the first HMR invalidation. */ initialUrl: string /** Opaque plugin-artifact revision used after HMR invalidation. */ rev: string /** Injected package rows whose factories arrive before this row materializes. */ inject: string[] /** Module specifiers this row requests from the module table ([] when the wire omits them). */ external: string[] }
    新: export interface BootModuleRow { /** Entry name == package name (module-table key). */ id: string /** Revisioned single-resource combo reference: the fallback when the row's batch fails and the reload target after HMR invalidation. */ url: string /** Content-addressed combo reference used before the first HMR invalidation. */ initialUrl: string /** Opaque plugin-artifact revision used after HMR invalidation. */ rev: string /** Injected package rows whose factories arrive before this row materializes. */ inject: string[] /** Module specifiers this row requests from the module table ([] when the wire omits them). */ external: string[] /** Script and style isolation requested for this package; both false when the wire omits the mode. */ isolation: ClientIsolationFlags }
- ★ **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: BootPluginRow
    旧: export interface BootPluginRow { /** Entry name == package name. */ id: string /** Package-name dependency edges ([] when the wire omits them). */ inject: string[] /** Stage-one prefetch tier (false when the wire omits it). */ immediately: boolean }
    新: export interface BootPluginRow { /** Entry name == package name. */ id: string /** Package-name dependency edges ([] when the wire omits them). */ inject: string[] /** Stage-one prefetch tier (false when the wire omits it). */ immediately: boolean /** Synced Config values; undefined when the row has none. */ config?: SyncedConfigValues }
- **[ast-signature-changed]** `packages/util/package-manifest/src/client-module.ts` — 签名变化: ClientBundleRequire
    旧: export interface ClientBundleRequire { /** Resolve a module-table dependency synchronously. */ (specifier: string): unknown /** Load and resolve a package-local dynamic chunk asynchronously. */ async(specifier: string): Promise<unknown> /** * Resolve a package-asset reference (`plugins/<package>/assets/<path>`) the * build compiled from an asset import or stylesheet `url()` to the URL the * page loads; the reference itself unless the carrier maps it. */ asset(reference: string): string }
    新: export interface ClientBundleRequire { /** Resolve a previously arrived shared module, or a registered chunk of the owning package (`./client.<name>.js`), synchronously. */ (specifier: string): unknown /** * Load a module or an owning package's relative chunk using the existing module request semantics. * `options` applies only to a relative chunk request; another package's request ignores it. */ async(specifier: string, options?: ClientAsyncRequireOptions): Promise<unknown> /** Resolve a package asset reference. */ asset(reference: string): string }
- ★ **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: ClientModuleCreateOptions
    旧: export interface ClientModuleCreateOptions { /** Raw Host-injected boot graph; the modules bundle owns validation and projection. */ boot: unknown /** Module-table seed: platform-singleton specifier → shell instance. */ staticModules: Record<string, unknown> /** Bundle-load hook. Defaults to a same-origin classic `<script src>` element. */ loadBundle?: (url: string) => Promise<void> /** Package-asset reference hook behind {@link ClientBundleRequire.asset}. Defaults to returning the reference. */ resolveAsset?: (reference: string) => string }
    新: export interface ClientModuleCreateOptions { /** Raw Host-injected boot graph; the modules bundle owns validation and projection. */ boot: unknown /** Initially delivered manifests; registration does not evaluate their JavaScript or metadata. */ staticModules: readonly DshClientModuleManifest[] /** Execution hook for the module system’s Main Realm; defaults to the page script transport. */ loadBundle?: (url: string) => Promise<void> /** Package-asset reference hook behind {@link ClientBundleRequire.asset}. Defaults to returning the reference. */ resolveAsset?: (reference: string) => string }
- ★ **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: ClientModuleRecord
    旧: export interface ClientModuleRecord { /** Module id (entry name / package name). */ id: string /** Materialized exports (`module.exports` from a factory or bootstrap registration). */ exports: unknown /** Owned `<style data-plugin>` tag ids (`data-plugin-css` values) injected during materialization. */ styles: string[] /** Observed `require()` edges (module-graph boundary; only table words can appear). */ edges: Set<string> }
    新: export interface ClientModuleRecord { /** Module id (entry name / package name). */ id: string /** Package identity shared by its entry and package-local chunks. */ readonly ownerId: string /** Isolation of the owning package when its factory was loaded. */ readonly isolation: ClientIsolationFlags /** Materialized exports (`module.exports` from a factory or bootstrap registration). */ exports: unknown /** Deferred metadata producer; JavaScript materialization does not evaluate it. */ meta?: ClientModuleMetaFactory /** Observed `require()` edges (module-graph boundary; only table words can appear). */ edges: Set<string> }
- ★ **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: ClientModuleLoader
    旧: export interface ClientModuleLoader { /** Discriminant against Node's internal loader shapes ('v1'/'v2'). */ version: 'client' /** Latest parsed Host graph, updated by live entry reconciliation. */ manifest: BootManifest /** Page-owned entry reconciliation, shared by boot, graph updates and HMR. */ entries: ClientEntries /** Materialized-module registry: entry or package-local chunk id → record. */ loadCache: Map<string, ClientModuleRecord> /** * Internal contract consumed by the vendored Loader's `tree.import`. Resolves * `specifier` through the branch order documented on the module, fetching * and executing a bundle when needed. * @param specifier - module specifier (entry name or table word). * @param parentURL - importer URL (unused — the client module graph is flat). * @param attrs - Import attributes (unused; interface parity with Node's loader contract). * @returns the module's exports. */ import(specifier: string, parentURL: string, attrs: Record<string, unknown>): Promise<unknown> /** * Stage-one arrival: load the entry's declared dynamic requests, then its * own script, to register their factories (no materialization — module side * effects wait for import). * No-op for materialized bootstrap ids. A registered graph row still * registers any unresolved declared requests before skipping its own script; * concurrent arrivals share one in-flight task. To force a fresh load (HMR), * {@link invalidate} first. * @param id - graph entry name. */ prefetch(id: string): Promise<void> /** * The last failure of {@link import} or {@link prefetch} for one graph row: * transport, registration, dependency cascade, or factory execution. Cleared * by a later success and by {@link invalidate}. The boot audit reads it to * report why a Loader entry has no fiber. * @param id - graph entry name. * @returns the recorded failure, or `undefined` when the row never failed or succeeded since. */ importError(id: string): Error | undefined /** * Full reset of one non-bootstrap package: drop its entry and chunk factories * and materialized records so the next prefetch/import loads its one-resource * combo script rather than the initial multi-resource request. The bootstrap * module remains materialized. * @param id - entry name to invalidate. * @param rev - New content revision from the HMR frame; omitted to reuse * the graph revision or for page-local modules that register directly. */ invalidate(id: string, rev?: string): void }
    新: export interface ClientModuleLoader extends ScriptRealmRegistryHost { /** * Observe changes to {@link activeRecords} and to their cross-package dependency edges. * @param listener - Called after a record materializes, records are released, or a record requests another package. * @returns The subscription disposer. */ subscribeModules(listener: () => void): () => void /** * Records whose code can still be running: every {@link loadCache} record, plus the previous records of a * package under live replacement until its old runtime has been torn down. * @returns Previous records of replaced packages, then materialized records in registry order. */ activeRecords(): Iterable<ClientModuleRecord> /** * Resolve an asset reference through the startup carrier. * @param reference - Compiled package-asset reference. * @returns The carrier's resolved URL. */ resolveAsset(this: void, reference: string): string /** Discriminant against Node's internal loader shapes ('v1'/'v2'). */ version: 'client' /** Latest parsed Host graph, updated by live entry reconciliation. */ manifest: BootManifest /** Page-owned entry reconciliation, shared by boot, graph updates and HMR. */ entries: ClientEntries /** Materialized-module registry: entry or package-local chunk id → record. */ loadCache: Map<string, ClientModuleRecord> /** Initial execution environment, fixed when the module system is constructed. */ readonly mainRealm: Pick<ScriptRealm, 'id' | 'execute' | 'dispose'> /** Stop accepting scripts, dispose isolated Realms, and await pending carrier operations. */ dispose(): Promise<void> /** * Internal contract consumed by the vendored Loader's `tree.import`. Resolves * `specifier` through the branch order documented on the module, fetching * and executing a bundle when needed. * @param specifier - module specifier (entry name or table word). * @param parentURL - importer URL (unused — the client module graph is flat). * @param attrs - Import attributes (unused; interface parity with Node's loader contract). * @returns the module's exports. */ import(specifier: string, parentURL: string, attrs: Record<string, unknown>): Promise<unknown> /** * Stage-one arrival: load the entry's declared dynamic requests, then its * own script, to register their factories (no materialization — module side * effects wait for import). * No-op for materialized bootstrap ids. A registered graph row still * registers any unresolved declared requests before skipping its own script; * concurrent arrivals share one in-flight task. To force a fresh load (HMR), * {@link invalidate} first. * @param id - graph entry name. */ prefetch(id: string): Promise<void> /** * The last failure of {@link import} or {@link prefetch} for one graph row: * transport, registration, dependency cascade, or factory execution. Cleared * by a later success and by {@link invalidate}. The boot audit reads it to * report why a Loader entry has no fiber. * @param id - graph entry name. * @returns the recorded failure, or `undefined` when the row never failed or succeeded since. */ importError(id: string): Error | undefined /** * Full reset of one non-bootstrap package: drop its entry and chunk factories * and materialized records so the next prefetch/import loads its one-resource * combo script rather than the initial multi-resource request. The bootstrap * module remains materialized. * @param id - entry name to invalidate. * @param rev - New content revision from the HMR frame; omitted to reuse * the graph revision or for page-local modules that register directly. */ invalidate(id: string, rev?: string): void }
- ★ **[ast-signature-changed]** `packages/client/modules/src/client/manifest.ts` — 签名变化: ClientModuleSystemOptions
    旧: export interface ClientModuleSystemOptions { /** Boot graph validated by {@link parseBootManifest}, owned by the resulting module system. */ manifest: BootManifest /** Module-table seed: platform-singleton specifier → shell instance. */ staticModules: Record<string, unknown> /** Stable HTML-installed registration facade to switch from queue to live mode. */ registrationTarget: ClientModuleLoaderTarget /** Already-materialized modules bundle consumed while creating the system. */ bootstrapModule: ClientBootstrapModule /** Bundle-load hook. Defaults to a same-origin classic `<script src>` element. */ loadBundle?: (url: string) => Promise<void> /** Package-asset reference hook behind {@link ClientBundleRequire.asset}. Defaults to returning the reference. */ resolveAsset?: (reference: string) => string }
    新: export interface ClientModuleSystemOptions { /** Boot graph validated by {@link parseBootManifest}, owned by the resulting module system. */ manifest: BootManifest /** Initially delivered manifests; registration does not evaluate their JavaScript or metadata. */ staticModules: readonly DshClientModuleManifest[] /** Stable HTML-installed registration facade to switch from queue to live mode. */ registrationTarget: ClientModuleLoaderTarget /** Already-materialized modules bundle consumed while creating the system. */ bootstrapModule: ClientBootstrapModule /** Execution hook for the module system’s Main Realm; defaults to the page script transport. */ loadBundle?: (url: string) => Promise<void> /** Package-asset reference hook behind {@link ClientBundleRequire.asset}. Defaults to returning the reference. */ resolveAsset?: (reference: string) => string }
- **[ast-signature-changed]** `packages/util/time/src/cron.ts` — 签名变化: zone
    旧: var:DockZone
    新: var
- **[ast-signature-changed]** `packages/mcp/mcp-client/src/connection.ts` — 签名变化: settling
    旧: var
    新: var:Promise<void>
- **[ast-signature-changed]** `packages/experimental/webworker-runtime/src/storage/memory.ts` — 签名变化: resize
    旧: var
    新: function(bytes:Uint8Array,length:number)
- **[ast-signature-changed]** `packages/storage/storage-domain/src/spec.ts` — 签名变化: layout
    旧: var
    新: var:string
- **[ast-signature-changed]** `packages/util/http-proxy/src/install.ts` — 签名变化: overlay
    旧: var
    新: var:Record<string, string | undefined>
- ★ **[ast-signature-changed]** `packages/context/agent-instructions/src/render.ts` — 签名变化: style
    旧: var
    新: var:RenderStyle
- **[ast-signature-changed]** `packages/experimental/claude-code-mods/src/elements.ts` — 签名变化: ButtonProps
    旧: type ButtonProps = { variant?: ButtonVariant size?: 'md' | 'sm' icon?: ReactNode className?: string | undefined children?: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>
    新: export interface ButtonProps { readonly label: string readonly hotkey?: string | undefined readonly disabled?: boolean | undefined readonly onPress?: (() => unknown) | undefined }
- **[ast-signature-changed]** `packages/experimental/claude-code-mods/src/elements.ts` — 签名变化: element
    旧: var
    新: function(type:UiElement['type'],props:BoxProps | TextProps | ButtonProps)
- **[ast-signature-changed]** `packages/session-query/session-log-export/src/markdown.ts` — 签名变化: renderEntry
    旧: var
    新: function(entry:TurnEntry)
- **[ast-signature-changed]** `packages/util/time/src/rrule.ts` — 签名变化: below
    旧: var
    新: var:Date[]
- **[ast-signature-changed]** `packages/typert/generator/src/cordis-catalog.ts` — 签名变化: pointer
    旧: var:'outside' | 'list' | 'card'
    新: function(location:SourceLocation)
- **[ast-signature-changed]** `packages/test-support/session-snapshot/src/normalize.ts` — 签名变化: basename
    旧: function(path:string)
    新: var
- **[ast-signature-changed]** `packages/util/text-search` — 签名变化: ranked
    旧: var:Ranked<T>[]
    新: var:{ readonly index: number; readonly score: number }[]
- **[ast-signature-changed]** `packages/llm/llm-pi-ai/src/registry.ts` — 签名变化: added
    旧: var
    新: var:Registration
- **[ast-signature-changed]** `packages/host/webserver/src/injections.ts` — 签名变化: renderRow
    旧: var
    新: function(row:IndexInjection)
- **[ast-signature-changed]** `packages/session-query/session-query/src/extraction.ts` — 签名变化: blockText
    旧: function(node:MarkdownNode)
    新: function(block:SessionContentBlock)
- **[ast-signature-changed]** `packages/core/session/src/types.ts` — 签名变化: SessionHeader
    旧: export interface SessionHeader { /** * Current logical format version, stamped from {@link SESSION_FORMAT_VERSION}. * Historical physical headers are translated before entering this interface. */ readonly version: typeof SESSION_FORMAT_VERSION /** The session's id (mirrors the {@link Session}'s id). */ readonly id: SessionId /** Non-negative safe-integer Unix epoch milliseconds when the session was created. */ readonly createdAt: number /** Absolute working directory the session was created in (if any). */ readonly cwd?: string /** * Direct creator of a subagent Session. Ordinary forks omit this field; * historical ordinary forks may retain their source id here. Presence alone * does not classify a Session as a subagent; use `origin` for that distinction. */ readonly parentSession?: SessionId /** * Whether this Session contains a fork-inherited event prefix. The exact prefix * length is Session state rather than ordinary header metadata. */ readonly isSeeded: boolean /** * Coarse product classification for a session created as a subagent child. * This is presentation metadata, not proof that the child is continuable. */ readonly origin?: 'subagent' /** * Delegation depth: absent (zero) for a top-level session, parent depth + 1 * for a subagent child. Persisted so a recursion budget survives restart and * resume — a runtime-only depth would reset a resumed child to top-level. */ readonly delegationDepth?: number /** * Id of the agent preset this session's agent was composed from, when the * deployment composes per session. Durable because the preset decides the * session's tools and prompt: a resume that restored a different composition * would replay history the model can no longer act on. */ readonly agentPreset?: string }
    新: export interface SessionHeader { /** * Current logical format version, stamped from {@link SESSION_FORMAT_VERSION}. * Historical physical headers are translated before entering this interface. */ readonly version: typeof SESSION_FORMAT_VERSION /** The session's id (mirrors the {@link Session}'s id). */ readonly id: SessionId /** Non-negative safe-integer Unix epoch milliseconds when the session was created. */ readonly createdAt: number /** * Canonical absolute working directory the session was created in (if any). Producers resolve the * requested directory through the execution-world filesystem before recording it, so the later * canonical directory records of the working-directory service compare with it lexically. */ readonly cwd?: string /** * Direct creator of a subagent Session, or the source of a side conversation. Ordinary forks omit this field; * historical ordinary forks may retain their source id here. Presence alone * does not classify a Session as a subagent; use `origin` for that distinction. */ readonly parentSession?: SessionId /** * Whether this Session contains a fork-inherited event prefix. The exact prefix * length is Session state rather than ordinary header metadata. */ readonly isSeeded: boolean /** * Coarse product classification: `subagent` for a subagent child, `side` for * a side conversation forked from another Session. Absence means an ordinary * Session. This is presentation metadata, not proof that the Session is continuable. */ readonly origin?: SessionOrigin /** * Delegation depth: absent (zero) for a top-level session, parent depth + 1 * for a subagent child. Persisted so a recursion budget survives restart and * resume — a runtime-only depth would reset a resumed child to top-level. */ readonly delegationDepth?: number /** * Id of the agent preset this session's agent was composed from, when the * deployment composes per session. Durable because the preset decides the * session's tools and prompt: a resume that restored a different composition * would replay history the model can no longer act on. */ readonly agentPreset?: string }
- **[ast-signature-changed]** `packages/core/session/src/types.ts` — 签名变化: CreateSessionOptions
    旧: export interface CreateSessionOptions { /** Initial replay or fork history supplied at construction. */ readonly seed?: readonly SessionEvent[] /** * Exact fork-inherited prefix length when `meta.isSeeded` is true. The * constructor appends the child-owned tagged marker at the cut unless * the seed already includes it followed by child-owned fork closers. */ readonly inheritedEventCount?: SessionLogOffset /** * Storage metadata read once before publication. `isSeeded` marks fork * lineage; supplying replay history alone does not make it inherited. */ readonly meta?: { readonly cwd?: string readonly parentSession?: SessionId readonly createdAt?: number readonly isSeeded?: boolean readonly origin?: 'subagent' readonly delegationDepth?: number readonly agentPreset?: string } }
    新: export interface CreateSessionOptions { /** Initial replay or fork history supplied at construction. */ readonly seed?: readonly SessionEvent[] /** * Exact fork-inherited prefix length when `meta.isSeeded` is true. The * constructor appends the child-owned tagged marker at the cut unless * the seed already includes it followed by child-owned fork closers. */ readonly inheritedEventCount?: SessionLogOffset /** * Storage metadata read once before publication. `isSeeded` marks fork * lineage; supplying replay history alone does not make it inherited. */ readonly meta?: SessionHeaderMeta }
- **[ast-signature-changed]** `packages/core/session/src/types.ts` — 签名变化: TurnEndReasonMap
    旧: export interface TurnEndReasonMap { completed: { kind: 'completed' } /** A cancellation request interrupted the live turn. */ aborted: { kind: 'aborted'; reason: TurnEndCancelCause } blocked: { kind: 'blocked' } /** * The turn failed. `error` is always a structured failure: the `LlmError` * facts verbatim, or `{ message: errorChain(error), code }` flattened from * any other error, where `code` is `TOOL_ACTIVATION_FAILED` for a failed * tool condition and `UNKNOWN` otherwise. */ error: { kind: 'error'; error: LlmFailure } /** At least one step reached its output-token ceiling, even if a plugin continued the turn. */ 'max-tokens': { kind: 'max-tokens' } /** * A crash-orphaned turn was closed after the fact: agent-loop resume appends * this closer for a stored log whose last turn never ended, and session-query * synthesizes it on cold reads. The loop never emits this marker live, and * the events recorded before the crash remain intact. */ interrupted: { kind: 'interrupted' } /** * Fork-seed construction closed a turn that was still open at the fork * boundary in the source session. Only fork seeds carry this marker — the * loop never emits it — and the source events before the boundary remain * intact in the child. */ forked: { kind: 'forked' } }
    新: export interface TurnEndReasonMap { completed: { kind: 'completed' } /** A cancellation request interrupted the live turn. */ aborted: { kind: 'aborted'; reason: TurnEndCancelCause } blocked: { kind: 'blocked' } /** * The turn failed. `error` is always a structured failure: the `LlmError` * facts verbatim, or `{ message: errorChain(error), code }` flattened from * any other error under the `UNKNOWN` code. Released logs may also carry * `TOOL_ACTIVATION_FAILED`. */ error: { kind: 'error'; error: LlmFailure } /** At least one step reached its output-token ceiling, even if a plugin continued the turn. */ 'max-tokens': { kind: 'max-tokens' } /** * A crash-orphaned turn was closed after the fact: agent-loop resume appends * this closer for a stored log whose last turn never ended, and session-query * synthesizes it on cold reads. The loop never emits this marker live, and * the events recorded before the crash remain intact. */ interrupted: { kind: 'interrupted' } /** * Fork-seed construction closed a turn that was still open at the fork * boundary in the source session. Only fork seeds carry this marker — the * loop never emits it — and the source events before the boundary remain * intact in the child. */ forked: { kind: 'forked' } }
- **[ast-signature-changed]** `packages/core/session/src/surface.ts` — 签名变化: SessionSurface
    旧: export interface SessionSurface { /** Current surface event sequences in model-visible order. */ readonly nodes: readonly SessionSeq[] /** Monotonic count of committed positional replacements. */ readonly replaceGeneration: number /** Monotonic count of committed replacements and plugin-owned message changes. */ readonly contentGeneration: number }
    新: export interface SessionSurface { /** Current surface event sequences in model-visible order. */ readonly nodes: readonly SessionSeq[] /** Current system nodes in surface order, scanned from the surface on each read; citations do not affect membership. */ readonly systemNodes: readonly SystemSurfaceNode[] /** Monotonic count of committed positional replacements. */ readonly replaceGeneration: number /** Monotonic count of committed replacements and plugin-owned message changes. */ readonly contentGeneration: number }
- **[ast-signature-changed]** `packages/core/tool-registry-ptc/src/errors.ts` — 签名变化: ToolCallLimitExceededError
    旧: class(limit:number,callNumber:number,callsPerMinute:number)
    新: class(limit:number,callNumber:number,callsPerMinute:number,toolName:string)
- **[ast-signature-changed]** `packages/core/tool-registry-ptc/src/errors.ts` — 签名变化: CodeRunFailedError
    旧: class(message:string)
    新: class(message:string,code:CodeRunErrorCode,?options:ErrorOptions)
- **[ast-signature-changed]** `packages/core/tool-registry-ptc/src/ts-types.ts` — 签名变化: renderSdkProgramInstructions
    旧: function(programFormat:PtcProgramFormat)
    新: function()
- **[ast-signature-changed]** `packages/core/tool-registry-ptc/src/ts-types.ts` — 签名变化: renderBashExample
    旧: function(schemas:ToolSdkSchema[],programFormat:PtcProgramFormat)
    新: function(schemas:ToolSdkSchema[])
- **[ast-signature-changed]** `packages/test-support/tool-testkit` — 签名变化: members
    旧: var:string[]
    新: var
- **[ast-signature-changed]** `packages/core/tools/src/contracts.ts` — 签名变化: ToolDefinition
    旧: export interface ToolDefinition extends ToolSchema { /** Mandatory canonical output declaration. */ readonly output: ToolOutputDefinition /** * Run one accepted call and return only its canonical lossless-JSON value. * Async work must observe or forward `exec.signal` and settle only after its * owned work reaches quiescence. The executor preserves caller cancellation * through around-dispatch signal replacement and does not abandon this * promise, but it cannot hard-kill same-process code. * @param args - losslessly snapshotted, frozen model arguments. * @param exec - execution identity, cancellation signal, and context deferral. * @returns the canonical value declared by `output.schema`. */ execute(args: unknown, exec: ToolRunContext): Promise<unknown> /** * Install execution-prepared content before `tools/post-execute` policies. * The callback is captured when the call starts and runs once for a * normalized outcome entering post-execute. Policy replacements remain * authoritative; pipeline failures that bypass post-execute skip projection. * @param exec - immutable execution identity and arguments. * @param result - normalized result before post-execute policy. * @returns replacement content, or undefined to preserve the renderer output. */ projectContent?(exec: Readonly<ToolExecution>, result: Readonly<ToolExecutionResult>): ContentBlock[] | undefined /** * Synchronous last-mile transform for model-facing content. The executor * snapshots this callback when execution starts and invokes it exactly once * for every normalized outcome, including pipeline failures that bypass * `tools/post-execute`, immediately before lossless materialization. * Returning `undefined` preserves the content; every other result field * remains executor-owned. The callback must be total and must not throw. * @param exec - immutable execution identity and arguments. * @param result - complete normalized outcome before materialization. * @returns replacement content, or `undefined` to preserve it. */ finalizeContent?(exec: Readonly<ToolExecution>, result: Readonly<ToolExecutionResult>): ContentBlock[] | undefined /** * Cooperative tool-call timeout budget in milliseconds. Omit for no deadline. * Enforced by `@deepseek-ai/dsh-tool-call-timeout-policy` (a `tools/execute` wrapper); it * is NEVER sent to the model — `schemas()` whitelists only name/description/ * parameters. Declaring it asserts this tool forwards `exec.signal` to a * cooperative implementation that can reach quiescence when the signal aborts. */ timeoutMs?: number /** * Pure synchronous classifier for overlap with sibling tool calls. Only * `true` opts in; omission, exceptions, non-`true` returns, and invalid * `defineTool` arguments are exclusive. This metadata is never model-visible. * * Opted-in executions must not mutate parent-owned state. Shared state must * tolerate concurrent dispatch; recorder races are permitted only when they * commute or fail closed. See the * [parallel-tool-call Agent Note](../../../../.agents/notes/implemented/feature/2026-07-10-parallel-tool-call-execution.md) * for the full contract. * @param args - parsed arguments; `defineTool` validates before calling. * @returns Whether this call may join a parallel group. */ isConcurrencySafe?(args: unknown): boolean /** * Optional: how to present the PENDING state of one call in a UI, derived from * the call's `args` (parsed arguments, `unknown` — the tool validates/narrows * its own input). Returns a {@link ToolCallView} (a `card`-tagged render intent), * or `undefined` (or omit the method) to fall back to a generic presentation * (title = tool name, raw args as input). Pure and side-effect-free: a UI may * call it during live streaming AND a session-log replay, so it must depend * only on `args`. */ presentCall?(args: unknown): ToolCallView | undefined /** * Optional: how to present the COMPLETED state, given the same `args` and the * durable result projection (`content`, failure state, and optional `meta`). Returns a * {@link ToolResultView}, or `undefined` (or omit the method) to keep the * pending title and render the raw result content. Pure and side-effect-free * for the same replay reason. */ presentResult?(args: unknown, result: ToolResult): ToolResultView | undefined }
    新: export interface ToolDefinition extends ToolSchema { /** Mandatory canonical output declaration. */ readonly output: ToolOutputDefinition /** * Run one accepted call and return only its canonical lossless-JSON value. * Async work must observe or forward `exec.signal` and settle only after its * owned work reaches quiescence. The executor preserves caller cancellation * through around-dispatch signal replacement and does not abandon this * promise, but it cannot hard-kill same-process code. * @param args - losslessly snapshotted, frozen model arguments. * @param exec - execution identity, cancellation signal, and context deferral. * @returns the canonical value declared by `output.schema`. */ execute(args: unknown, exec: ToolRunContext): Promise<unknown> /** * Install execution-prepared content before `tools/post-execute` policies. * The callback is captured when the call starts and runs once for a * normalized outcome entering post-execute. Policy replacements remain * authoritative; pipeline failures that bypass post-execute skip projection. * @param exec - immutable execution identity and arguments. * @param result - normalized result before post-execute policy. * @returns replacement content, or undefined to preserve the renderer output. */ projectContent?(exec: Readonly<ToolExecution>, result: Readonly<ToolExecutionResult>): ContentBlock[] | undefined /** * Synchronous last-mile transform for model-facing content. The executor * snapshots this callback when execution starts and invokes it exactly once * for every normalized outcome, including pipeline failures that bypass * `tools/post-execute`, immediately before lossless materialization. * Returning `undefined` preserves the content; every other result field * remains executor-owned. The callback must be total and must not throw. * @param exec - immutable execution identity and arguments. * @param result - complete normalized outcome before materialization. * @returns replacement content, or `undefined` to preserve it. */ finalizeContent?(exec: Readonly<ToolExecution>, result: Readonly<ToolExecutionResult>): ContentBlock[] | undefined /** * Cooperative tool-call timeout budget in milliseconds. Omit for no deadline. * Enforced by `@deepseek-ai/dsh-tool-call-timeout-policy` (a `tools/execute` wrapper); it * is NEVER sent to the model — `projectToolSchema()` keeps only name/description/ * parameters. Declaring it asserts this tool forwards `exec.signal` to a * cooperative implementation that can reach quiescence when the signal aborts. */ timeoutMs?: number /** * Existing system prompt guidance that `ctx.tools.register()` shows only * while the viewing scope's registrations resolve this definition; not for * new tools, which describe themselves in their schema. Registries other * than `ctx.tools` ignore it. */ readonly guidance?: ToolGuidance /** * Pure synchronous classifier for overlap with sibling tool calls. Only * `true` opts in; omission, exceptions, non-`true` returns, and invalid * `defineTool` arguments are exclusive. This metadata is never model-visible. * * Opted-in executions must not mutate parent-owned state. Shared state must * tolerate concurrent dispatch; recorder races are permitted only when they * commute or fail closed. See the * [parallel-tool-call Agent Note](../../../../.agents/notes/implemented/feature/2026-07-10-parallel-tool-call-execution.md) * for the full contract. * @param args - parsed arguments; `defineTool` validates before calling. * @returns Whether this call may join a parallel group. */ isConcurrencySafe?(args: unknown): boolean /** * Optional: how to present the PENDING state of one call in a UI, derived from * the call's `args` (parsed arguments, `unknown` — the tool validates/narrows * its own input). Returns a {@link ToolCallView} (a `card`-tagged render intent), * or `undefined` (or omit the method) to fall back to a generic presentation * (title = tool name, raw args as input). Pure and side-effect-free: a UI may * call it during live streaming AND a session-log replay, so it must depend * only on `args`. */ presentCall?(args: unknown): ToolCallView | undefined /** * Optional: how to present the COMPLETED state, given the same `args` and the * durable result projection (`content`, failure state, and optional `meta`). Returns a * {@link ToolResultView}, or `undefined` (or omit the method) to keep the * pending title and render the raw result content. Pure and side-effect-free * for the same replay reason. */ presentResult?(args: unknown, result: ToolResult): ToolResultView | undefined }
- **[ast-signature-changed]** `packages/core/tools/src/contracts.ts` — 签名变化: ToolExecutionInput
    旧: export interface ToolExecutionInput { readonly callId: ToolCallId /** * Root model-requested call owning this execution tree. Callers omit it for * a root execution; nested dispatchers propagate the enclosing value. */ readonly rootCallId?: ToolCallId readonly name: string /** Binding-time tool schema for a PTC inner call; frozen by its producer and never logged. */ readonly schema?: ToolSchema /** Losslessly JSON-serializable parsed arguments (tools validate their own schema). */ readonly arguments: unknown /** The agent on whose behalf the call runs (set by the agent loop). */ readonly agent?: Agent /** Step admission shared by Native and PTC dispatch. Conditional tools require it. */ readonly toolSet?: ResolvedToolSet /** * Opaque token of the enclosing transport execution, when one exists. PTC * mode sets this on SDK sub-dispatches so commit-style observers can wait for * the outer `run_code` outcome without receiving its live mutable execution. * The token also marks the call as a transport sub-dispatch rather than a * model-direct call: with the PTC executor selected, only calls with a parent may * execute a native tool name — a model-direct call (no parent) is denied as * `UNKNOWN_TOOL` before the policy pipeline. */ readonly parent?: ToolExecutionToken /** Required caller-owned cancellation for this invocation. */ readonly signal: AbortSignal }
    新: export interface ToolExecutionInput { readonly callId: ToolCallId /** * Root model-requested call owning this execution tree. Callers omit it for * a root execution; nested dispatchers propagate the enclosing value. */ readonly rootCallId?: ToolCallId readonly name: string /** Binding-time tool schema for a PTC inner call; frozen by its producer and never logged. */ readonly schema?: ToolSchema /** Losslessly JSON-serializable parsed arguments (tools validate their own schema). */ readonly arguments: unknown /** The agent on whose behalf the call runs (set by the agent loop). */ readonly agent?: Agent /** * Model step whose declarations admit this call and its nested program calls. * A call outside a model step omits it and resolves the registry's current entries. */ readonly toolStep?: ToolStep /** * Opaque token of the enclosing program execution, when one exists. A PTC * registry sets this on program calls so commit-style observers can wait for * the outer program outcome without receiving its live mutable execution. * The token also marks the call as a program call rather than a model-direct * call: `ctx.tools.execute()` runs only model-direct calls, and one naming a * tool that the selected root offers only inside programs fails as * `UNKNOWN_TOOL` before the policy pipeline. */ readonly parent?: ToolExecutionToken /** Required caller-owned cancellation for this invocation. */ readonly signal: AbortSignal }
- **[ast-signature-changed]** `packages/core/tools/src/contracts.ts` — 签名变化: ToolExecution
    旧: export interface ToolExecution extends ToolExecutionInput { /** Root model-requested call, resolved for every root and nested execution. */ readonly rootCallId: ToolCallId /** Executor-assigned identity shared with nested calls only as their opaque `parent` token. */ readonly token: ToolExecutionToken }
    新: export interface ToolExecution extends ToolExecutionInput { /** Root model-requested call, resolved for every root and nested execution. */ readonly rootCallId: ToolCallId /** Executor-assigned identity shared with nested calls only as their opaque `parent` token. */ readonly token: ToolExecutionToken /** * The definition the registry resolved for this call, captured before policy * runs. Absent when no visible definition has the name or when the call's * model step declared a different definition; that call fails as * `UNKNOWN_TOOL`. Dispatch runs exactly this definition: when the registry * no longer offers it as dispatch starts, the call fails as `UNKNOWN_TOOL`. */ readonly definition?: ToolDefinition }
- **[ast-signature-changed]** `packages/core/tools/src/contracts.ts` — 签名变化: ToolNotFoundError
    旧: class(toolName:string,?reachableFrom:string)
    新: class(toolName:string,callable:readonly string[])
- **[ast-signature-changed]** `packages/core/tools/src/contracts.ts` — 签名变化: ToolRestriction
    旧: export interface ToolRestriction { /** Global tool names that stay visible; everything else is removed. */ readonly allow?: readonly string[] /** Global tool names removed from visibility. */ readonly deny?: readonly string[] }
    新: export interface ToolRestriction { /** Inherited tool names that stay visible; every other inherited tool is removed. */ readonly allow?: readonly string[] /** Inherited tool names removed from visibility; a name nothing offers is accepted. */ readonly deny?: readonly string[] }
- **[ast-signature-changed]** `packages/core/tools/src/registry.ts` — 签名变化: ToolBatchInput
    旧: export interface ToolBatchInput { readonly calls: readonly ToolCallBlock[] readonly signal: AbortSignal /** * Positive integer overriding the executor's concurrency limit for this batch. * Applies to concurrency-safe root calls; program subcall limits remain separate. * Undefined uses the executor's configured limit. */ readonly maxParallelToolCalls?: number /** * Owning Agent supplies scoped tools and execution context, including outside a turn. * Undefined for standalone calls outside an Agent, such as a service invocation. */ readonly agent?: Agent /** * Step admission for every call in the batch, including program subcalls. * Undefined admits only unconditional registrations. */ readonly toolSet?: ResolvedToolSet /** * Committed model step receiving root call/result events; requires `agent`. * Undefined when `agent` is absent or for calls outside a model response, such * as session initialization hooks. Without `log`, root call/result events are * omitted while `agent`, when provided, still supplies scope and execution context. */ readonly log?: { readonly turn: number readonly step: number } }
    新: export interface ToolBatchInput { readonly calls: readonly ToolCallBlock[] readonly signal: AbortSignal /** * Positive integer limiting how many concurrency-safe calls of this batch run * at once; program call limits remain separate. Undefined allows * `DEFAULT_MAX_PARALLEL_TOOL_CALLS` from `@deepseek-ai/dsh-tools/pipeline`. */ readonly maxParallelToolCalls?: number /** * Owning Agent supplies scoped tools and execution context, including outside a turn. * Undefined for standalone calls outside an Agent, such as a service invocation. */ readonly agent?: Agent /** * Model step whose declarations admit the calls, including program calls. * A call whose current entry differs from the declared one fails as `UNKNOWN_TOOL`. * Undefined resolves the root's current entries. */ readonly toolStep?: ToolStep /** * Committed model step receiving root call/result events; requires `agent`. * Undefined when `agent` is absent or for calls outside a model response, such * as session initialization hooks. Without `log`, root call/result events are * omitted while `agent`, when provided, still supplies scope and execution context. */ readonly log?: { readonly turn: number readonly step: number } }
- **[ast-signature-changed]** `packages/core/tools/src/schema.ts` — 签名变化: DefineToolOptions
    旧: export interface DefineToolOptions<S extends ParameterSchemaSpec, O extends ValueSchemaSpec> { /** Tool name (must be unique). */ readonly name: string /** Human-readable description sent to the model. */ readonly description: string /** Per-property parameter schema compiled to an implicit open object root. */ readonly parameters: S /** Canonical output schema plus pure Native and presentation projections. */ readonly output: { /** Schema enforced against every successful body or policy-replaced value. */ readonly schema: O /** Pure Native/model rendering of one validated canonical value. */ render(args: InferArgs<S>, value: InferValue<NoInfer<O>>): ContentBlock[] /** Pure replayable presentation metadata for native and nested calls. */ presentationMeta?(args: InferArgs<S>, value: InferValue<NoInfer<O>>): JsonValue } /** Requests deferred loading of the tool definition; see {@link @deepseek-ai/dsh-llm#ToolSchema.deferLoading}. */ readonly deferLoading?: true /** Optional positive cooperative timeout budget in milliseconds. */ readonly timeoutMs?: number /** * Pure classifier for sibling overlap. * @param args - typed validated arguments. * @returns Whether the call may join a parallel group. */ isConcurrencySafe?(args: InferArgs<S>): boolean /** * Execute the tool after argument validation. * @param args - typed validated arguments. * @param exec - execution identity, caller, cancellation, and nesting data. * @returns The canonical value declared by `output.schema`. */ execute(args: InferArgs<S>, exec: ToolRunContext): Promise<InferValue<NoInfer<O>>> /** * Install execution-prepared content before result policies. * @param exec - immutable execution identity and arguments. * @param result - normalized outcome entering post-execute. * @returns replacement content, or undefined to preserve it. */ projectContent?(exec: Readonly<ToolExecution>, result: Readonly<ToolExecutionResult>): ContentBlock[] | undefined /** * Optional last-mile content transform for every normalized outcome. Unlike * `execute`, arguments remain `unknown` because invalid-input failures also * reach this callback. See {@link ToolDefinition.finalizeContent}. * @param exec - immutable execution identity and arguments. * @param result - complete normalized outcome before materialization. * @returns replacement content, or `undefined` to preserve it. */ finalizeContent?(exec: Readonly<ToolExecution>, result: Readonly<ToolExecutionResult>): ContentBlock[] | undefined /** * Pure pending-state presenter. * @param args - typed validated arguments. * @returns Tool-owned render intent, or `undefined` for the generic card. */ presentCall?(args: InferArgs<S>): ToolCallView | undefined /** * Pure completed-state presenter. * @param args - typed validated arguments. * @param result - final model-facing tool result. * @returns Tool-owned render intent, or `undefined` for the generic card. */ presentResult?(args: InferArgs<S>, result: ToolResult): ToolResultView | undefined }
    新: export interface DefineToolOptions<S extends ParameterSchemaSpec, O extends ValueSchemaSpec> { /** Tool name (must be unique). */ readonly name: string /** Human-readable description sent to the model. */ readonly description: string /** Per-property parameter schema compiled to an implicit open object root. */ readonly parameters: S /** Canonical output schema plus pure Native and presentation projections. */ readonly output: { /** Schema enforced against every successful body or policy-replaced value. */ readonly schema: O /** Pure Native/model rendering of one validated canonical value. */ render(args: InferArgs<S>, value: InferValue<NoInfer<O>>): ContentBlock[] /** Pure replayable presentation metadata for native and nested calls. */ presentationMeta?(args: InferArgs<S>, value: InferValue<NoInfer<O>>): JsonValue } /** Requests deferred loading of the tool definition; see {@link @deepseek-ai/dsh-llm#ToolSchema.deferLoading}. */ readonly deferLoading?: true /** Optional positive cooperative timeout budget in milliseconds. */ readonly timeoutMs?: number /** Existing prompt guidance; see {@link ToolDefinition.guidance}. */ readonly guidance?: ToolGuidance /** * Pure classifier for sibling overlap. * @param args - typed validated arguments. * @returns Whether the call may join a parallel group. */ isConcurrencySafe?(args: InferArgs<S>): boolean /** * Execute the tool after argument validation. * @param args - typed validated arguments. * @param exec - execution identity, caller, cancellation, and nesting data. * @returns The canonical value declared by `output.schema`. */ execute(args: InferArgs<S>, exec: ToolRunContext): Promise<InferValue<NoInfer<O>>> /** * Install execution-prepared content before result policies. * @param exec - immutable execution identity and arguments. * @param result - normalized outcome entering post-execute. * @returns replacement content, or undefined to preserve it. */ projectContent?(exec: Readonly<ToolExecution>, result: Readonly<ToolExecutionResult>): ContentBlock[] | undefined /** * Optional last-mile content transform for every normalized outcome. Unlike * `execute`, arguments remain `unknown` because invalid-input failures also * reach this callback. See {@link ToolDefinition.finalizeContent}. * @param exec - immutable execution identity and arguments. * @param result - complete normalized outcome before materialization. * @returns replacement content, or `undefined` to preserve it. */ finalizeContent?(exec: Readonly<ToolExecution>, result: Readonly<ToolExecutionResult>): ContentBlock[] | undefined /** * Pure pending-state presenter. * @param args - typed validated arguments. * @returns Tool-owned render intent, or `undefined` for the generic card. */ presentCall?(args: InferArgs<S>): ToolCallView | undefined /** * Pure completed-state presenter. * @param args - typed validated arguments. * @param result - final model-facing tool result. * @returns Tool-owned render intent, or `undefined` for the generic card. */ presentResult?(args: InferArgs<S>, result: ToolResult): ToolResultView | undefined }
- **[ast-signature-changed]** `packages/deliverables/workspace-changes/src/types.ts` — 签名变化: WorkspaceChangesSummary
    旧: export interface WorkspaceChangesSummary { /** The turn whose file changes this summary describes. */ turn: number /** The Session working directory `path` values are relative to. */ cwd: string /** Changed files in `display` order, capped at the plugin's `maxFiles`. */ files: WorkspaceChangedFile[] /** Complete changed-file count, including files omitted by the cap. */ total: number /** Lines added over every changed file, including files omitted by the cap. */ added: number /** Lines deleted over every changed file, including files omitted by the cap. */ deleted: number /** Git tree ids of the turn-start and turn-end snapshots; absent when no snapshot was taken. */ snapshot?: { before: string; after: string } }
    新: export interface WorkspaceChangesSummary { /** The turn whose file changes this summary describes. */ turn: number /** The Session working directory `path` values are relative to, as it stood when the turn started. */ cwd: string /** Changed files in `display` order, capped at the plugin's `maxFiles`. */ files: WorkspaceChangedFile[] /** Complete changed-file count, including files omitted by the cap. */ total: number /** Lines added over every changed file, including files omitted by the cap. */ added: number /** Lines deleted over every changed file, including files omitted by the cap. */ deleted: number /** Git tree ids of the turn-start and turn-end snapshots; absent when no snapshot was taken. */ snapshot?: { before: string; after: string } }
- **[ast-signature-changed]** `packages/document/office-kit/src/types.ts` — 签名变化: OfficeImagesRequest
    旧: export interface OfficeImagesRequest { readonly extension: OfficeImageInputExtension readonly source: OfficeKitSource /** Distinct one-based pages or slides; omission renders every page. */ readonly pages?: readonly number[] /** Exact worksheet name; omission renders each visible worksheet's data area. */ readonly sheet?: string /** A1 rectangle inside `sheet`. */ readonly range?: string /** Raster resolution from 24 to 600; omission uses the engine default. */ readonly dpi?: number /** Inclusive count of returned images, including worksheet fragments; a larger selection rejects. */ readonly maxImages: number /** Inclusive pixel count of each image. */ readonly maxPixels: number /** Inclusive width and height of each image. */ readonly maxDimension: number /** Inclusive PNG bytes across all returned images. */ readonly maxBytes: number }
    新: export interface OfficeImagesRequest { readonly extension: OfficeImageInputExtension readonly source: OfficeKitSource /** * Backend to use exclusively; omission selects the first available backend of the provider's `renderers` order * for this input. `poppler` accepts only `pdf`. */ readonly renderer?: DocumentRenderer /** Distinct one-based pages or slides; omission renders every page. */ readonly pages?: readonly number[] /** Exact worksheet name; omission renders each visible worksheet's data area. */ readonly sheet?: string /** A1 rectangle inside `sheet`. */ readonly range?: string /** Raster resolution from 24 to 600; omission uses the engine default. */ readonly dpi?: number /** Inclusive count of returned images, including worksheet fragments; a larger selection rejects. */ readonly maxImages: number /** Inclusive pixel count of each image. */ readonly maxPixels: number /** Inclusive width and height of each image. */ readonly maxDimension: number /** Inclusive PNG bytes across all returned images. */ readonly maxBytes: number }
- **[ast-signature-changed]** `packages/document/office-kit/src/types.ts` — 签名变化: OfficeImagesResult
    旧: export interface OfficeImagesResult { /** Images in document order. */ readonly images: readonly OfficeImage[] /** Pages, slides, or visible worksheets in the document. */ readonly pageCount: number /** Raster resolution used. */ readonly dpi: number /** Requested OOXML font families unavailable to this rendering. */ readonly missingFonts: string[] }
    新: export interface OfficeImagesResult { /** Images in document order. */ readonly images: readonly OfficeImage[] /** Pages, slides, or visible worksheets in the document. */ readonly pageCount: number /** Raster resolution used. */ readonly dpi: number /** Requested OOXML font families unavailable to this rendering. */ readonly missingFonts: string[] /** Backend that rendered the images. */ readonly renderer: DocumentRenderer }
- **[ast-signature-changed]** `packages/interaction/action-cards/src/types.ts` — 签名变化: ActionCardProposal
    旧: export interface ActionCardProposal { /** Id of the logged tool call. */ readonly callId: ToolCallId /** Turn whose answer the card follows. */ readonly turn: number /** Registered action kind named by the call. */ readonly action: string readonly title: string /** What the action does, in the user's language. */ readonly brief: string /** Fields the kind's skill asks for. */ readonly details: ActionCardFields }
    新: export interface ActionCardProposal { readonly cardId: ActionCardId /** Turn whose answer the card follows. */ readonly turn: number /** Registered action kind the card names. */ readonly action: string readonly title: string /** What the action does, in the user's language. */ readonly brief: string /** Fields the kind's skill asks for. */ readonly details: ActionCardFields }
- **[ast-signature-changed]** `packages/interaction/action-cards/src/types.ts` — 签名变化: ActionCardDecision
    旧: export interface ActionCardDecision { readonly callId: ToolCallId readonly action: string readonly phase: string /** Kind-defined fields such as a chosen location or a created package. */ readonly data?: ActionCardFields | undefined }
    新: export interface ActionCardDecision { readonly cardId: ActionCardId readonly action: string readonly phase: string /** Kind-defined fields such as a chosen location or a created package. */ readonly data?: ActionCardFields | undefined }
- **[ast-signature-changed]** `packages/experimental/client-ui-forge/src/types.ts` — 签名变化: ForgeSessionWorktree
    旧: export interface ForgeSessionWorktree { /** Canonical checkout directory. */ readonly path: string /** Branch created for the checkout. */ readonly branch: string /** Requested base branch, or null when the checkout started from HEAD of the source checkout. */ readonly from: string | null /** Commit object name the branch started from. */ readonly baseCommit: string /** Canonical root of the source checkout. */ readonly repositoryRoot: string }
    新: export interface ForgeSessionWorktree { /** Canonical checkout directory. */ readonly path: string /** Branch created for the checkout. */ readonly branch: string /** * Requested base: the full name of a local or remote-tracking branch, a short branch name that earlier panels * recorded, or null when the checkout started from HEAD of the source checkout. */ readonly from: string | null /** Commit object name the branch started from. */ readonly baseCommit: string /** Canonical root of the source checkout. */ readonly repositoryRoot: string }
- **[ast-signature-changed]** `packages/experimental/client-ui-forge/src/types.ts` — 签名变化: WorktreeRecord
    旧: export type WorktreeRecord = /** Create a worktree before the Session's first step, starting from `from`, or from HEAD when it is null. */ | { readonly action: 'request'; readonly from: string | null } /** Withdraw the open request. */ | { readonly action: 'cancel' } /** The requested worktree was created and became the Session's working directory. */ | { readonly action: 'created'; readonly worktree: ForgeSessionWorktree } /** Restoration started; the checkout stays unavailable until restoration completes. */ | { readonly action: 'restoring' } /** The recorded worktree was completely restored. */ | { readonly action: 'restored' }
    新: export type WorktreeRecord = /** * Create a worktree before the Session's first step, starting from `from`, or from HEAD when it is null, on the * branch `name`, or on a generated branch name when `name` is absent. */ | { readonly action: 'request'; readonly from: string | null; readonly name?: string } /** Withdraw the open request. */ | { readonly action: 'cancel' } /** The requested worktree was created and became the Session's working directory. */ | { readonly action: 'created'; readonly worktree: ForgeSessionWorktree } /** Restoration started; the checkout stays unavailable until restoration completes. */ | { readonly action: 'restoring' } /** The recorded worktree was completely restored. */ | { readonly action: 'restored' }
- **[ast-signature-changed]** `packages/experimental/client-ui-forge/src/types.ts` — 签名变化: ForgeWorktreeRequest
    旧: export interface ForgeWorktreeRequest { /** Base branch, or null for HEAD of the source checkout. */ readonly from: string | null }
    新: export interface ForgeWorktreeRequest { /** * Base: the full name of a local or remote-tracking branch, a short branch name that earlier panels recorded, or * null for HEAD of the source checkout. A remote-tracking branch is fetched before each attempt that does not skip it. */ readonly from: string | null /** New branch name the user chose, which every attempt uses, or null for a generated name per attempt. */ readonly name: string | null }
- **[ast-signature-changed]** `packages/experimental/client-ui-forge/src/types.ts` — 签名变化: ForgeWorktreeCreation
    旧: export interface ForgeWorktreeCreation { /** Running step: `prepare` validates and creates the branch, then `checkout` writes the files. */ readonly phase: 'prepare' | 'checkout' /** Branch the attempt creates. */ readonly branch: string /** Base branch, or null for HEAD. */ readonly from: string | null /** * Whether a message waits for the creation before its turn starts. Only * such a creation can be stopped, after which the message keeps waiting; a * creation at the first step serves a message the Session already holds. */ readonly held: boolean }
    新: export interface ForgeWorktreeCreation { /** * Running step: `fetch` fetches a remote base branch, `prepare` validates and creates the branch, then * `checkout` writes the files. */ readonly phase: 'fetch' | 'prepare' | 'checkout' /** Branch the attempt creates. */ readonly branch: string /** Base as the request names it, or null for HEAD. */ readonly from: string | null /** Whether the attempt fetches its remote base branch first. */ readonly fetch: boolean /** * Whether a message waits for the creation before its turn starts. Only * such a creation can be stopped, after which the message keeps waiting; a * creation at the first step serves a message the Session already holds. */ readonly held: boolean }
- **[ast-signature-changed]** `packages/experimental/client-ui-forge/src/types.ts` — 签名变化: ForgeWorktreeFailure
    旧: export interface ForgeWorktreeFailure { /** Branch the attempt created, or null when it failed before naming one. */ readonly branch: string | null /** Base branch of the attempt, or null for HEAD. */ readonly from: string | null /** Step that failed. */ readonly phase: 'prepare' | 'checkout' /** Failure text. */ readonly message: string }
    新: export interface ForgeWorktreeFailure { /** Branch the attempt created, or null when it failed before naming one. */ readonly branch: string | null /** Base of the attempt as the request names it, or null for HEAD. */ readonly from: string | null /** Whether the attempt fetched, or tried to fetch, its remote base branch first. */ readonly fetch: boolean /** Step that failed. */ readonly phase: 'fetch' | 'prepare' | 'checkout' /** Failure text. */ readonly message: string /** Whether the branch or the checkout directory of that name already existed, which another name avoids. */ readonly exists: boolean }
- **[ast-signature-changed]** `packages/experimental/client-ui-forge/src/types.ts` — 签名变化: ForgePanelWorktree
    旧: export interface ForgePanelWorktree { /** * Whether the Session can still request or withdraw a worktree: a worktree * service is mounted, no turn has started, and none was created. */ readonly editable: boolean /** Why the checkout cannot host a worktree, or null when it can, before the first inspection, and after a failed one. */ readonly blocker: ForgeWorktreeBlocker | null /** Open request, or null without one. */ readonly request: ForgeWorktreeRequest | null /** Created worktree, or null before creation. */ readonly created: ForgeSessionWorktree | null /** Running creation, or null. */ readonly creation: ForgeWorktreeCreation | null /** * The last failed attempt of the creation a message waits for, or null. It * clears when another attempt starts, when the request changes or is * withdrawn, and when the wait ends. */ readonly failure: ForgeWorktreeFailure | null /** The created worktree the Session works in when its directory is gone, or null. */ readonly missing: ForgeMissingWorktree | null /** Running restoration of the removed worktree, or null. */ readonly restoration: ForgeWorktreeRestoration | null /** What a message of the Session waits for before its turn starts, or null while none waits. */ readonly waiting: ForgeWorktreeWaiting | null }
    新: export interface ForgePanelWorktree { /** * Whether the Session can still request or withdraw a worktree: a worktree * service is mounted, no turn has started, and none was created. */ readonly editable: boolean /** Why the checkout cannot host a worktree, or null when it can, before the first inspection, and after a failed one. */ readonly blocker: ForgeWorktreeBlocker | null /** Prefix of generated branch names, the Config `worktreePrefix`, which a name the user types starts from. */ readonly namePrefix: string /** Open request, or null without one. */ readonly request: ForgeWorktreeRequest | null /** Created worktree, or null before creation. */ readonly created: ForgeSessionWorktree | null /** Running creation, or null. */ readonly creation: ForgeWorktreeCreation | null /** * The last failed attempt of the creation a message waits for, or null. It * clears when another attempt starts, when the request changes or is * withdrawn, and when the wait ends. */ readonly failure: ForgeWorktreeFailure | null /** The created worktree the Session works in when its directory is gone, or null. */ readonly missing: ForgeMissingWorktree | null /** Running restoration of the removed worktree, or null. */ readonly restoration: ForgeWorktreeRestoration | null /** What a message of the Session waits for before its turn starts, or null while none waits. */ readonly waiting: ForgeWorktreeWaiting | null }
- **[ast-signature-changed]** `packages/experimental/client-ui-forge/src/types.ts` — 签名变化: ForgePanelChangeRequest
    旧: export interface ForgePanelChangeRequest extends SessionChangeRequest { /** Latest snapshot a poll returned, kept while later polls fail, or null before the first successful poll. */ readonly snapshot: ChangeRequestSnapshot | null }
    新: export interface ForgePanelChangeRequest extends SessionChangeRequest { /** How readers name the change request's code host and its change requests, or null when no provider serves its URL. */ readonly forge: ForgeDescription | null /** Latest snapshot a poll returned, kept while later polls fail, or null before the first successful poll. */ readonly snapshot: ChangeRequestSnapshot | null /** * Number of review changes `forge/review-changed` announced for the change request since the panel host started; it * grows when any plugin's write is accepted, so a reader shows threads and viewed marks read after it. */ readonly reviewRevision: number }
- **[ast-signature-changed]** `packages/experimental/client-ui-forge/src/types.ts` — 签名变化: ForgeBaseBranch
    旧: export interface ForgeBaseBranch { /** Full ref name: `refs/heads/<branch>` or `refs/remotes/<remote>/<branch>`. */ readonly ref: string /** The ref without `refs/heads/` or `refs/remotes/`, such as `master` or `origin/master`. */ readonly name: string }
    新: export interface ForgeBaseBranch { /** Full ref name: `refs/heads/<branch>` or `refs/remotes/<remote>/<branch>`. */ readonly ref: string /** The ref without `refs/heads/` or `refs/remotes/`, such as `master` or `origin/master`. */ readonly name: string /** * Directory Git registered for the worktree that has this local branch checked out, absent when none has; a scope * that names the branch as its head reads that worktree. */ readonly worktree?: string }
- **[ast-signature-changed]** `packages/experimental/client-ui-forge/src/types.ts` — 签名变化: ForgeAutomaticBase
    旧: export interface ForgeAutomaticBase { /** The created worktree's base branch or abbreviated base commit, or the default branch of the code host remote. */ readonly name: string /** Whether the fork point is the base commit of the worktree the Session created rather than a merge base. */ readonly worktree: boolean }
    新: export interface ForgeAutomaticBase { /** * The created worktree's base branch or abbreviated base commit, or the default branch of the code host remote; * for a scope with a `head`, the Session's checked-out branch, or its abbreviated HEAD commit when detached. */ readonly name: string /** Whether the fork point is the base commit of the worktree the Session created rather than a merge base. */ readonly worktree: boolean }
- **[ast-signature-changed]** `packages/experimental/client-ui-forge/src/types.ts` — 签名变化: ForgeBaseBranches
    旧: export interface ForgeBaseBranches { /** The fork point used while no base branch is chosen, whatever the query; null without one. */ readonly automatic: ForgeAutomaticBase | null /** Remote-tracking branches without symbolic refs such as `origin/HEAD`, most recently committed first, at most `maxBranches`. */ readonly remote: readonly ForgeBaseBranch[] /** Local branches other than the checked-out one, most recently committed first, at most `maxBranches`. */ readonly local: readonly ForgeBaseBranch[] }
    新: export interface ForgeBaseBranches { /** The fork point used while no base branch is chosen, whatever the query; null without one. */ readonly automatic: ForgeAutomaticBase | null /** Remote-tracking branches without symbolic refs such as `origin/HEAD`, most recently committed first, at most `maxBranches`. */ readonly remote: readonly ForgeBaseBranch[] /** Local branches other than the one the scope shows, most recently committed first, at most `maxBranches`. */ readonly local: readonly ForgeBaseBranch[] }
- **[ast-signature-changed]** `packages/experimental/client-ui-forge/src/types.ts` — 签名变化: ForgeLocalScope
    旧: export type ForgeLocalScope = /** * The working tree and untracked files against a fork point: the merge base of HEAD with the * `base` ref, or while `base` is null, the base commit of the worktree the Session created, * else the merge base of HEAD with the default branch of the code host remote. With `commits`, only the changes * of those commits between the fork point and HEAD, without uncommitted or untracked files. */ | { readonly kind: 'branch'; readonly base: string | null; readonly commits: ForgeCommitRange | null } /** The working tree and untracked files against HEAD. */ | { readonly kind: 'uncommitted' } /** The working tree and untracked files against the index. */ | { readonly kind: 'unstaged' } /** The index against HEAD. */ | { readonly kind: 'staged' }
    新: export type ForgeLocalScope = /** * The working tree and untracked files against a fork point: the merge base of HEAD with the `base` ref. While * `base` is null, a scope with a `head` uses the merge base with the commit the Session's own HEAD names; a scope * without one uses the base commit of the worktree the Session created, else the merge base of HEAD with the * default branch of the code host remote. With `commits`, only the changes of those commits between the fork * point and HEAD, without uncommitted or untracked files. */ | { readonly kind: 'branch'; readonly head?: string; readonly base: string | null; readonly commits: ForgeCommitRange | null } /** The working tree and untracked files against HEAD. */ | { readonly kind: 'uncommitted'; readonly head?: string } /** The working tree and untracked files against the index. */ | { readonly kind: 'unstaged'; readonly head?: string } /** The index against HEAD. */ | { readonly kind: 'staged'; readonly head?: string }
- **[ast-signature-changed]** `packages/experimental/client-ui-forge/src/types.ts` — 签名变化: ForgeDiffFile
    旧: export interface ForgeDiffFile { /** Path relative to the repository root after the change, or before it for a deleted file. */ readonly path: string /** Path before a rename, else null. */ readonly previousPath: string | null /** How the file changed. */ readonly status: ForgeDiffStatus /** Whether the content is binary, which carries no hunks. */ readonly binary: boolean /** Whether an untracked file exceeds `maxDiffBytes`, so it carries no hunks. */ readonly oversized: boolean /** Whether Git does not track the file yet; only local diffs list such files. */ readonly untracked: boolean /** Lines added. */ readonly additions: number /** Lines deleted. */ readonly deletions: number /** Hunks in file order; none for a binary file or a change of mode or name only. */ readonly hunks: readonly ForgeDiffHunk[] /** Review layer the path falls in. */ readonly layer: ForgeFileLayer /** * Digest of the file's change: its paths, status, and hunks, plus the blob names of a binary change, or the content * of an untracked binary file. Equal digests describe the same change; reading the same comparison again keeps it. */ readonly digest: string }
    新: export interface ForgeDiffFile { /** Path relative to the repository root after the change, or before it for a deleted file. */ readonly path: string /** Path before a rename, else null. */ readonly previousPath: string | null /** How the file changed. */ readonly status: ForgeDiffStatus /** Whether the content is binary, which carries no hunks. */ readonly binary: boolean /** Whether an untracked file exceeds `maxDiffBytes`, so it carries no hunks. */ readonly oversized: boolean /** Whether Git does not track the file yet; only local diffs list such files. */ readonly untracked: boolean /** Whether the path is a submodule, whose change is the commit recorded for it and whose hunks hold no file content. */ readonly submodule: boolean /** Lines added. */ readonly additions: number /** Lines deleted. */ readonly deletions: number /** Hunks in file order; none for a binary file or a change of mode or name only. */ readonly hunks: readonly ForgeDiffHunk[] /** Review layer the path falls in. */ readonly layer: ForgeFileLayer /** * Digest of the file's change: its paths, status, and hunks, plus the blob names of a binary change, or the content * of an untracked binary file. Equal digests describe the same change; reading the same comparison again keeps it. */ readonly digest: string }
- **[ast-signature-changed]** `packages/experimental/client-ui-forge/src/types.ts` — 签名变化: ForgeLocalDiff
    旧: export interface ForgeLocalDiff { /** Ref or abbreviated commit the `branch` scope compares with, such as `origin/master`; null for other scopes. */ readonly base: string | null /** Changed files in Git's path order, untracked files last. */ readonly files: readonly ForgeDiffFile[] /** Untracked files left out beyond `maxUntrackedFiles`. */ readonly omitted: number }
    新: export interface ForgeLocalDiff { /** Ref or abbreviated commit the `branch` scope compares with, such as `origin/master`; null for other scopes. */ readonly base: string | null /** Changed files in Git's path order, untracked files last. */ readonly files: readonly ForgeDiffFile[] /** Untracked files left out beyond `maxUntrackedFiles`. */ readonly omitted: number /** * Top-level directory of the worktree the scope read for its `head`; absent for the Session's own checkout and for * a head read from its commits. */ readonly worktree?: string }
- **[ast-signature-changed]** `packages/experimental/cua/src/types.ts` — 签名变化: CuaOperation
    旧: export type CuaOperation = z.output<typeof SystemPointerRequest>
    新: export type CuaOperation = z.output<typeof SystemInputRequest>
- **[ast-signature-changed]** `packages/experimental/cua/src/types.ts` — 签名变化: CuaStartupCapabilities
    旧: export type CuaStartupCapabilities = Pick< CuaCapabilities, 'platform' | 'methods' | 'appLevelAccessibility' | 'keyboard' | 'browser' | 'coordinateSpace' > & { systemPointer?: boolean }
    新: export type CuaStartupCapabilities = Pick< CuaCapabilities, 'platform' | 'methods' | 'appLevelAccessibility' | 'keyboard' | 'browser' | 'coordinateSpace' > & { systemInput?: boolean }
- **[ast-signature-changed]** `packages/experimental/cua/src/types.ts` — 签名变化: CuaAppInfo
    旧: export type CuaAppInfo = Pick<Extract<CuaFoundAppInfo, { isRunning: true }>, 'id' | 'displayName' | 'isRunning' | 'pid'>
    新: export type CuaAppInfo = Pick<z.output<typeof AppsResult>[number], 'id' | 'identity' | 'displayName' | 'isRunning'> & { /** Running process selector on macOS. */ pid?: number | undefined }
- **[ast-signature-changed]** `packages/experimental/cua/src/types.ts` — 签名变化: CuaClickOptions
    旧: export type CuaClickOptions = Pick<CuaParameters<'click'>, 'mouseButton' | 'clickCount' | 'modifiers' | 'holdMs'> & CuaCoordinateOptions
    新: export type CuaClickOptions = Pick<CuaParameters<'click'>, 'mouseButton' | 'clickCount' | 'modifiers' | 'holdMs'> & CuaCoordinateOptions & CuaSystemInputOptions
- **[ast-signature-changed]** `packages/experimental/cua/src/types.ts` — 签名变化: CuaDragOptions
    旧: export type CuaDragOptions = Pick<CuaParameters<'drag'>, 'mouseButton' | 'modifiers'> & CuaCoordinateOptions
    新: export type CuaDragOptions = Pick<CuaParameters<'drag'>, 'mouseButton' | 'modifiers' | 'useSystemInput'> & CuaCoordinateOptions
- **[ast-signature-changed]** `packages/experimental/cua/src/types.ts` — 签名变化: CuaSurface
    旧: export interface CuaSurface { /** * Unhide the app and restore a minimized selected, focused, main or sole window without requesting activation. * @returns Dispatch evidence, the selected window when available, and sampled foreground change; read fresh state before input. */ show(): Promise<CuaShowResult> /** * Read the full accessibility tree, with menu contents collapsed by default. * The returned tree becomes the application's current snapshot; use element ids from its latest successful read. * @param options - Output, traversal limits, menu expansion and field detail options. * @returns Accessibility tree text with element ids, up to the limits for this read. */ getAccessibilityTree(options?: CuaAxOptions): Promise<string> /** * List the actions currently advertised by an element, including attribute-setting operations. * @param elementId - Element id from the application's current snapshot. * @returns Provider-defined action names; empty when the element advertises none. */ listActions(elementId: CuaElementId): Promise<string[]> /** * Perform an element action, including attribute-setting operations. * @param elementId - Element id from the application's current snapshot. * @param action - Exact action name from listActions. * @param argument - Direct action argument; omit or pass null for a no-argument action, or pass the value itself for attribute setting. * @returns Whether the provider successfully executed the requested operation. */ performAction(elementId: CuaElementId, action: string, argument?: JsonValue): Promise<CuaActionResult> /** * Invoke the element's default action. * If the element's type does not support a default action, the result's dispatched field is false. * @param elementId - Element id from the application's current snapshot. * @returns Whether the provider successfully executed the requested operation. */ invoke(elementId: CuaElementId): Promise<CuaActionResult> /** * Set an observed control value. * @param elementId - Element id from the application's current snapshot. * @param value - Replacement value as JSON; supported values are defined by the platform provider. * @returns dispatch evidence. */ setValue(elementId: CuaElementId, value: JsonValue): Promise<CuaActionResult> /** * Select one literal text occurrence through writable AXSelectedTextRange and verify its range. * @param elementId - Element id from the application's current snapshot. * @param text - Nonempty literal text; multiple matches require adjacent context. * @param options - Adjacent prefix/suffix and selection or cursor placement. * @returns Dispatch evidence; rejects unsupported, ambiguous or changed text without keyboard fallback. */ selectText(elementId: CuaElementId, text: string, options?: CuaSelectTextOptions): Promise<CuaActionResult> /** * Type text at the current input focus. * Rejects when the provider does not support keyboard input at this scope. * @param text - Literal text; cancellation may leave a prefix entered. * @returns Whether the provider successfully executed the requested operation. */ typeText(text: string): Promise<CuaActionResult> /** * Paste text or HTML at the target's current input focus. * Rejects when the provider does not support keyboard input at this scope. * PASTE_NOT_CONSUMED means no clipboard read within the configured deadline after dispatch; inspect before retrying. * @param text - Clipboard contents in the selected format; defaults to plain text. * @param options - Clipboard format. Original contents are restored unless another writer changes them. * @returns Dispatch evidence; unsupported Paste commands fail without typing fallback. */ paste(text: string, options?: CuaPasteOptions): Promise<CuaActionResult> /** * Press and release one key at the current input focus. * Rejects when the provider does not support keyboard input at this scope. * @param key - Provider-defined key name to press and release; not a chord. * @param modifiers - Platform- or provider-defined modifier names held for this keystroke; omitted means none. * @returns Whether the provider successfully executed the requested operation. */ pressKey(key: string, modifiers?: string[]): Promise<CuaActionResult> /** * Send one key-down or key-up event at the current input focus. * Does not send the opposite event. * Rejects when the provider does not support keyboard input at this scope. * @param key - Platform-defined key name; modifier keys may themselves be targets. * @param direction - Explicit event direction; the opposite event is never sent implicitly. * @returns Whether the provider successfully executed the requested operation. */ sendKeyEvent(key: string, direction: 'down' | 'up'): Promise<CuaActionResult> }
    新: export interface CuaSurface { /** * Show an application window at app scope, or the selected window at window scope. * @returns Dispatch evidence, the selected window when available, and sampled foreground change; read fresh state before input. */ show(): Promise<CuaShowResult> /** * Read the accessibility tree, with menu contents collapsed by default. * The returned tree becomes the application's current snapshot; use element ids from its latest successful read. * Providers may mark unavailable branches whose contents are unknown and have no element ids. * @param options - Traversal limits, menu expansion, field details and optional difference output. * @returns Full tree or difference text with current element ids, up to the limits for this read. */ getAccessibilityTree(options?: CuaAccessibilityOptions): Promise<string> /** * List the actions currently advertised by an element, including attribute-setting operations. * @param elementId - Element id from the application's current snapshot. * @returns Provider-defined action names; empty when the element advertises none. */ listActions(elementId: CuaElementId): Promise<string[]> /** * Describe an action's parameters without reading an element or requiring an accessibility snapshot. * The schema does not establish that an element supports the action. Attributes whose types depend on * live values expose the supported type alternatives; performAction still checks the element's actual type and state. * @param action - Nonempty, case-sensitive provider action name, as used by performAction. * @returns JSON Schema for the action-specific `{ argument }` parameters, not the complete performAction request. */ getActionSchema(action: string): Promise<CuaActionSchema> /** * Perform an element action, including attribute-setting operations. * @param elementId - Element id from the application's current snapshot. * @param action - Exact action name from listActions. * @param argument - Direct action argument; omit or pass null for a no-argument action, or pass the value itself for attribute setting. * @returns Whether the provider successfully executed the requested operation. */ performAction(elementId: CuaElementId, action: string, argument?: JsonValue): Promise<CuaActionResult> /** * Invoke the element's default action. * If the element's type does not support a default action, the result's dispatched field is false. * @param elementId - Element id from the application's current snapshot. * @returns Whether the provider successfully executed the requested operation. */ invoke(elementId: CuaElementId): Promise<CuaActionResult> /** * Set an observed control value. * @param elementId - Element id from the application's current snapshot. * @param value - Replacement value as JSON; supported values are defined by the platform provider. * @returns dispatch evidence. */ setValue(elementId: CuaElementId, value: JsonValue): Promise<CuaActionResult> /** * Select one literal text occurrence through the provider's accessibility interface and verify its range. * @param elementId - Element id from the application's current snapshot. * @param text - Nonempty literal text; multiple matches require adjacent context. * @param options - Adjacent prefix/suffix and selection or cursor placement. * @returns Dispatch evidence; rejects unsupported, ambiguous or changed text without keyboard fallback. */ selectText(elementId: CuaElementId, text: string, options?: CuaSelectTextOptions): Promise<CuaActionResult> /** * Type text at the current input focus. * Rejects when the provider does not support keyboard input at this scope. * @param text - Literal text; cancellation may leave a prefix entered. * @returns Whether the provider successfully executed the requested operation. */ typeText(text: string): Promise<CuaActionResult> /** * Paste text or HTML at the target's current input focus. * Rejects when the provider does not support keyboard input at this scope. * @param text - Clipboard contents in the selected format; defaults to plain text. * @param options - Clipboard format. * @returns Dispatch evidence; unsupported Paste commands fail without typing fallback. */ paste(text: string, options?: CuaPasteOptions): Promise<CuaActionResult> /** * Press and release one key at the current input focus. * Rejects when the provider does not support keyboard input at this scope. * @param key - Provider-defined key name to press and release; not a chord. * @param modifiers - Modifier names held for this keystroke. The provider validates the names; omitted means none. * @param options - System input selection; omitted uses the provider default. * @returns Whether the provider successfully executed the requested operation. */ pressKey(key: string, modifiers?: string[], options?: CuaSystemInputOptions): Promise<CuaActionResult> /** * Send one key-down or key-up event at the current input focus. * Explicit downs persist across programs and turns; successful programs remind about remaining holds. * MCP client pauses between completed calls do not notify the provider and leave held input unchanged. * Program failure, cancellation, connection closure and disposal release owned input on supported providers. * Rejects when the provider does not support keyboard input at this scope. * @param key - Platform-defined key name; modifier keys may themselves be targets. * @param direction - Down establishes a hold; up immediately releases owned input through its original input route. * @param options - Input selection, matching the corresponding down or up; omitted uses the provider default. * @returns Whether the provider successfully executed the requested operation. */ sendKeyEvent(key: string, direction: 'down' | 'up', options?: CuaSystemInputOptions): Promise<CuaActionResult> }
- **[ast-signature-changed]** `packages/experimental/cua/src/types.ts` — 签名变化: CuaWindow
    旧: export interface CuaWindow extends CuaSurface { readonly windowId: number /** * Capture the selected window. * @param options - emission options. * @returns encoded model-request image with its format, pixel dimensions and window; use mimeType when saving or declaring the image. */ getScreenshot(options?: CuaObservationOptions): Promise<CuaScreenshot> /** * Request a mouse move to an element or a point without pressing a button. * The provider reports the route and whether the system pointer moved. * Returning and subsequent observations do not restore the previous pointer position. * Other input and application changes can interrupt the interaction; observe before continuing. * @param target - current element id or screenshot-local [x,y]. * @param options - Coordinate mode for points. Only providers reporting systemPointer accept useSystemPointer. * True requests physical movement for this call only. * @returns dispatch evidence and the selected route; observe the resulting UI after any UI delay. */ mouseMove(target: CuaElementId | readonly [number, number], options?: CuaCoordinateOptions & { useSystemPointer?: boolean }): Promise<CuaHoverResult> /** * Click a current element id or screenshot-local point. * Cancellation or timeout releases the held button; received input cannot be undone. The operation deadline includes holdMs. * @param target - element id or [x,y]. * @param options - button, click count, modifiers, optional hold duration and coordinate mode. * @returns dispatch evidence. */ click(target: CuaElementId | readonly [number, number], options?: CuaClickOptions): Promise<CuaActionResult> /** * Scroll at a screenshot-local point or integer ratio. * @param options - point, coordinate mode and line deltas; at least one delta must be nonzero. * @returns dispatch evidence. */ scroll(options: CuaScrollOptions): Promise<CuaActionResult> /** * Drag between points in one window while holding the selected button and modifiers. * @param from - starting screenshot-local point or integer ratio. * @param to - destination in the same coordinate mode. * @param options - button, modifiers and coordinate mode for the complete gesture. * @returns dispatch evidence. */ drag(from: readonly [number, number], to: readonly [number, number], options?: CuaDragOptions): Promise<CuaActionResult> }
    新: export interface CuaWindow extends CuaSurface { /** Opaque window identifier issued by the platform provider. */ readonly windowId: string /** * Capture the selected window. * @returns Stored Image with a readable path and pixel dimensions, ready for explicit inspection. */ getScreenshot(): Promise<CuaProgramImage> /** * Request a mouse move to an element or a point without pressing a button. * The provider reports the route and whether the system pointer moved. * Returning and subsequent observations do not restore the previous pointer position. * Other input and application changes can interrupt the interaction; observe before continuing. * @param target - current element id or screenshot-local [x,y]. * @param options - Coordinate mode for points. Only providers reporting systemInput accept useSystemInput. * True requests physical movement for this call only. * @returns dispatch evidence and the selected route; observe the resulting UI after any UI delay. */ mouseMove(target: CuaElementId | readonly [number, number], options?: CuaCoordinateOptions & CuaSystemInputOptions): Promise<CuaHoverResult> /** * Send one mouse-button down or up event without moving the pointer. * Uses the same held-input lifecycle as {@link CuaSurface.sendKeyEvent}; up uses the saved window and input route. * Error and cancellation cleanup releases keys and buttons together in reverse dispatch order. * @param mouseButton - Mouse button to press or release. * @param direction - Explicit event direction. * @param options - Request a system button on a provider reporting systemInput. * @returns Whether the provider successfully executed the requested operation. */ toggleMouse(mouseButton: CuaMouseButton, direction: 'down' | 'up', options?: CuaSystemInputOptions): Promise<CuaActionResult> /** * Click a current element id or screenshot-local point. * Cancellation or timeout releases the held button; received input cannot be undone. The operation deadline includes holdMs. * @param target - element id or [x,y]. * @param options - button, click count, modifiers, optional hold duration and coordinate mode. * @returns dispatch evidence. */ click(target: CuaElementId | readonly [number, number], options?: CuaClickOptions): Promise<CuaActionResult> /** * Scroll at a screenshot-local point or integer ratio. * @param options - point, coordinate mode and line deltas; at least one delta must be nonzero. * @returns dispatch evidence. */ scroll(options: CuaScrollOptions): Promise<CuaActionResult> /** * Drag between points in one window while holding the selected button and modifiers. * @param from - starting screenshot-local point or integer ratio. * @param to - destination in the same coordinate mode. * @param options - button, modifiers and coordinate mode. Only providers reporting systemInput accept useSystemInput. * @returns dispatch evidence. */ drag(from: readonly [number, number], to: readonly [number, number], options?: CuaDragOptions): Promise<CuaActionResult> }
- **[ast-signature-changed]** `packages/experimental/forge-session/src/types.ts` — 签名变化: CommandEvidence
    旧: export interface CommandEvidence { /** Origin of the change request URLs the result prints, or null when the command prints none of its own. */ readonly urls: 'created' | 'referenced' | null /** Whether the result can report pushed refs. */ readonly pushes: boolean /** Change request URLs explicitly selected by URL or by number, repository, and host. */ readonly named: readonly string[] }
    新: export interface CommandEvidence { /** Origin of the change request URLs the result prints, or null when the command prints none of its own. */ readonly urls: 'created' | 'referenced' | null /** Whether the result can report pushed refs. */ readonly pushes: boolean /** Change request URLs explicitly selected by URL or by number, repository, and host. */ readonly named: readonly string[] /** Ids of the rules whose commands the command runs, whose output forms read the result's URLs. */ readonly rules: readonly string[] }
- **[ast-signature-changed]** `packages/experimental/forge-session/src/types.ts` — 签名变化: BindingRecord
    旧: export interface BindingRecord { /** * `track` binds or restores, `dismiss` hides, `discover` binds a branch lookup, * and `reference` binds a CLI selector lookup without restoring dismissed entries. */ readonly action: 'track' | 'dismiss' | 'discover' | 'reference' /** Web URL of the change request. */ readonly url: string }
    新: export interface BindingRecord { /** * `track` binds or restores, `dismiss` hides, `discover` binds a branch lookup, * and `reference` binds a command lookup without restoring dismissed entries. */ readonly action: 'track' | 'dismiss' | 'discover' | 'reference' /** Web URL of the change request. */ readonly url: string }
- **[ast-signature-changed]** `packages/experimental/forge-session/src/types.ts` — 签名变化: PushedBranch
    旧: export interface PushedBranch { /** Remote as `git push` printed it after `To`. */ readonly remote: string /** Branch name on the remote. */ readonly branch: string /** Sequence number of the latest `tool/result` event that reported this branch. */ readonly seq: SessionSeq }
    新: export interface PushedBranch { /** Remote as `git push` printed it after `To`. */ readonly remote: string /** Branch name on the remote. */ readonly branch: string /** Sequence number of the latest `tool/result` or `tool/ptc-dispatch` event that reported this branch. */ readonly seq: SessionSeq }
- **[ast-signature-changed]** `packages/experimental/forge/src/types.ts` — 签名变化: ChangeRequestSnapshot
    旧: export interface ChangeRequestSnapshot { /** Change request the snapshot describes. */ readonly ref: ChangeRequestRef /** Web page of the change request. */ readonly url: string /** Title as the author wrote it. */ readonly title: string /** Lifecycle state. */ readonly state: ChangeRequestState /** Whether the author marked the change request as a draft. */ readonly draft: boolean /** Author login, or null when the host hides it. */ readonly author: string | null /** Branch that carries the proposed commits. */ readonly headBranch: string /** Commit object name at the head of the change request. */ readonly headSha: string /** Branch the change request merges into. */ readonly baseBranch: string /** * Base commit the host recorded with `headSha`, whose merge base with the head starts the change request's diff; * omitted when the provider does not report it. */ readonly baseSha?: string /** Lines the change request adds. */ readonly additions: number /** Lines the change request deletes. */ readonly deletions: number /** Merge conflict status; `unknown` while the host computes it. */ readonly mergeability: Mergeability /** * Whether the host would merge the change request now for the signed-in * user: open, not a draft, and meeting the base branch's merge rules. */ readonly mergeReady: boolean /** Merge methods the repository accepts, the signed-in user's usual one first. */ readonly mergeMethods: readonly MergeMethod[] /** * Ways the signed-in user can bring the base branch's new commits into the head branch now; empty while the head is * up to date, while the branches conflict, when the user cannot update the head branch, or when the provider cannot, * so a head behind its base cannot be told apart from a current one for a user without the right to update it. */ readonly branchUpdates: readonly BranchUpdateMethod[] /** Aggregate review outcome. */ readonly reviewDecision: ReviewDecision /** Reviewers whose review is requested, in host order, then other accounts that reviewed, each once; the author is never listed. */ readonly reviewers: readonly ChangeRequestReviewer[] /** Whether the host reported more review requests or reviews than the provider read, so `reviewers` may be incomplete. */ readonly reviewersTruncated: boolean /** Whether the signed-in user may request reviews of the change request through its provider. */ readonly canRequestReviews: boolean /** Checks on the head commit in host order. */ readonly checks: readonly ChangeRequestCheck[] /** Combined check outcome. */ readonly checksRollup: ChecksRollup /** Whether the host reported more checks than `checks` contains. */ readonly checksTruncated: boolean /** Whether the signed-in user may rerun the failed checks that name a `rerun`. */ readonly canRerunChecks: boolean /** Number of counted review threads that are not resolved. */ readonly unresolvedThreads: number /** Whether the change request has more review threads than the provider counted, so `unresolvedThreads` is a lower bound. */ readonly threadsTruncated: boolean /** Issues linked to the change request, which the host closes once it merges, in host order. */ readonly closingIssues: readonly ChangeRequestIssue[] /** Whether the host reported more closing issues than `closingIssues` holds. */ readonly closingIssuesTruncated: boolean /** ISO 8601 time of the host's last update to the change request. */ readonly updatedAt: string /** ISO 8601 time the change request was merged or closed, or null while it is open. */ readonly closedAt: string | null }
    新: export interface ChangeRequestSnapshot { /** Change request the snapshot describes. */ readonly ref: ChangeRequestRef /** Web page of the change request. */ readonly url: string /** Title as the author wrote it. */ readonly title: string /** Lifecycle state. */ readonly state: ChangeRequestState /** Whether the author marked the change request as a draft. */ readonly draft: boolean /** Author login, or null when the host hides it. */ readonly author: string | null /** Branch that carries the proposed commits. */ readonly headBranch: string /** Commit object name at the head of the change request. */ readonly headSha: string /** Branch the change request merges into. */ readonly baseBranch: string /** * Base commit the host recorded with `headSha`, whose merge base with the head starts the change request's diff; * omitted when the provider does not report it. */ readonly baseSha?: string /** Lines the change request adds. */ readonly additions: number /** Lines the change request deletes. */ readonly deletions: number /** Merge conflict status; `unknown` while the host computes it. */ readonly mergeability: Mergeability /** * Whether the host would merge the change request now for the signed-in * user: open, not a draft, and meeting the base branch's merge rules. */ readonly mergeReady: boolean /** Merge methods the repository accepts, the signed-in user's usual one first. */ readonly mergeMethods: readonly MergeMethod[] /** * How the change request stands with its host's automatic merge; omitted by a provider that sets none, whose change * requests then offer no automatic merge. */ readonly autoMerge?: ChangeRequestAutoMerge /** * Ways the signed-in user can bring the base branch's new commits into the head branch now; empty while the head is * up to date, while the branches conflict, when the user cannot update the head branch, or when the provider cannot, * so a head behind its base cannot be told apart from a current one for a user without the right to update it. */ readonly branchUpdates: readonly BranchUpdateMethod[] /** Aggregate review outcome. */ readonly reviewDecision: ReviewDecision /** Reviewers whose review is requested, in host order, then other accounts that reviewed, each once; the author is never listed. */ readonly reviewers: readonly ChangeRequestReviewer[] /** Whether the host reported more review requests or reviews than the provider read, so `reviewers` may be incomplete. */ readonly reviewersTruncated: boolean /** Whether the signed-in user may request reviews of the change request through its provider. */ readonly canRequestReviews: boolean /** Checks on the head commit in host order. */ readonly checks: readonly ChangeRequestCheck[] /** Combined check outcome. */ readonly checksRollup: ChecksRollup /** Whether the host reported more checks than `checks` contains. */ readonly checksTruncated: boolean /** Whether the signed-in user may rerun the failed checks that name a `rerun`. */ readonly canRerunChecks: boolean /** Number of counted review threads that are not resolved. */ readonly unresolvedThreads: number /** Whether the change request has more review threads than the provider counted, so `unresolvedThreads` is a lower bound. */ readonly threadsTruncated: boolean /** Issues linked to the change request, which the host closes once it merges, in host order. */ readonly closingIssues: readonly ChangeRequestIssue[] /** Whether the host reported more closing issues than `closingIssues` holds. */ readonly closingIssuesTruncated: boolean /** ISO 8601 time of the host's last update to the change request. */ readonly updatedAt: string /** ISO 8601 time the change request was merged or closed, or null while it is open. */ readonly closedAt: string | null }
- **[ast-signature-changed]** `packages/experimental/forge/src/types.ts` — 签名变化: ForgeFailure
    旧: export interface ForgeFailure { /** * `not-found`: the host does not expose it; `unauthenticated`: credentials are missing or rejected; * `too-large`: the host or the provider refuses an answer over its size limit, so reading again fails * the same way; `stale`: the head is no longer the commit the read named, so reading again at the head of * a later status can succeed; `unsupported`: the provider does not offer the read; `unavailable`: any other failure. */ readonly code: 'not-found' | 'unauthenticated' | 'too-large' | 'stale' | 'unsupported' | 'unavailable' /** Human-readable cause. */ readonly message: string }
    新: export interface ForgeFailure { /** * `not-found`: the host does not expose it; `unauthenticated`: credentials are missing or rejected; * `too-large`: the host or the provider refuses an answer over its size limit, so reading again fails * the same way; `stale`: the head is no longer the commit the read named, so reading again at the head of * a later status can succeed; `rate-limited`: the host refused the read under its rate limit, so reading again * succeeds only after the limit resets; `unsupported`: the provider does not offer the read; `unavailable`: any other * failure. */ readonly code: 'not-found' | 'unauthenticated' | 'too-large' | 'stale' | 'rate-limited' | 'unsupported' | 'unavailable' /** Human-readable cause. */ readonly message: string }
- **[ast-signature-changed]** `packages/experimental/forge/src/types.ts` — 签名变化: ForgeReviewThread
    旧: export interface ForgeReviewThread { /** Host identity of the thread. */ readonly id: ForgeThreadId /** Repository-relative path the thread is on. */ readonly path: string /** Old (`L`) or new (`R`) side of the diff the lines number. */ readonly side: 'L' | 'R' /** Whether the thread is on lines or on the whole file. */ readonly subject: 'line' | 'file' /** Lines in the diff that ends at the head commit of the read, whose `commit` is that head; null for an outdated or file thread. */ readonly current: ForgeAnchor | null /** Lines in the diff that ended at the commit the thread was written on; null for a file thread. */ readonly original: ForgeAnchor | null /** Diff hunk the host recorded when the thread was written, ending at its last line; null when it recorded none. */ readonly diffHunk: string | null /** Whether the thread is marked resolved. */ readonly resolved: boolean /** Whether the signed-in user can reply to the thread through `writeReview`; false for a provider without it. */ readonly viewerCanReply: boolean /** * Whether the signed-in user can mark the thread resolved, or unresolved when `resolved`, through `writeReview`; false * for a provider without it. */ readonly viewerCanResolve: boolean /** Comments oldest first; the first starts the thread. */ readonly comments: readonly ForgeReviewComment[] }
    新: export interface ForgeReviewThread { /** Host identity of the thread. */ readonly id: ForgeThreadId /** Repository-relative path the thread is on. */ readonly path: string /** Old (`L`) or new (`R`) side of the diff the lines number. */ readonly side: 'L' | 'R' /** Whether the thread is on lines or on the whole file. */ readonly subject: 'line' | 'file' /** Lines in the diff that ends at the head commit of the read, whose `commit` is that head; null for an outdated or file thread. */ readonly current: ForgeAnchor | null /** * Lines in the diff that ended at a commit whose file holds the lines as the thread was written on them: the commit * the thread was written on, or a later one the host carried the thread to while the lines stayed unchanged; null for * a file thread. */ readonly original: ForgeAnchor | null /** Diff hunk the host recorded when the thread was written, ending at its last line; null when it recorded none. */ readonly diffHunk: string | null /** Whether the thread is marked resolved. */ readonly resolved: boolean /** Whether the signed-in user can reply to the thread through `writeReview`; false for a provider without it. */ readonly viewerCanReply: boolean /** * Whether the signed-in user can mark the thread resolved, or unresolved when `resolved`, through `writeReview`; false * for a provider without it. */ readonly viewerCanResolve: boolean /** Comments oldest first; the first starts the thread. */ readonly comments: readonly ForgeReviewComment[] }
- **[ast-signature-changed]** `packages/experimental/forge/src/types.ts` — 签名变化: ForgeReviewData
    旧: export interface ForgeReviewData { /** Head commit the threads were read at; `current` positions number its files. */ readonly headSha: string /** Login of the signed-in user the provider read as, or null when the host does not name one. */ readonly viewer: string | null /** Threads in host order, at most the provider's limit. */ readonly threads: readonly ForgeReviewThread[] /** Whether the change request has more threads than `threads` holds. */ readonly truncated: boolean /** The signed-in user's pending review, or null without one. */ readonly pendingReview: ForgePendingReview | null /** * Whether the signed-in user can add comments to a pending review and submit or discard it through `writeReview`; * false for a provider without it. */ readonly viewerCanReview: boolean }
    新: export interface ForgeReviewData { /** Head commit the threads were read at; `current` positions number its files. */ readonly headSha: string /** Login of the signed-in user the provider read as, or null when the host does not name one. */ readonly viewer: string | null /** Threads in host order, at most the provider's limit. */ readonly threads: readonly ForgeReviewThread[] /** Whether the change request has more threads than `threads` holds. */ readonly truncated: boolean /** The signed-in user's pending review, or null without one. */ readonly pendingReview: ForgePendingReview | null /** * Whether the signed-in user can add comments to a pending review and submit or discard it through `writeReview`; * false for a provider without it. */ readonly viewerCanReview: boolean /** * Decisions the host lets the signed-in user record in a submitted review of this change request, such as only * `comment` on their own pull request on GitHub; empty when `viewerCanReview` is false. */ readonly reviewEvents: readonly ForgeReviewEvent[] }
- **[ast-signature-changed]** `packages/experimental/forge/src/types.ts` — 签名变化: ForgeReadiness
    旧: export interface ForgeReadiness { /** `ready`, `unauthenticated` (sign-in needed), or `unavailable` (tool missing or host unreachable). */ readonly state: 'ready' | 'unauthenticated' | 'unavailable' /** Human-readable detail, or null when ready. */ readonly message: string | null }
    新: export interface ForgeReadiness { /** `ready`, `unauthenticated` (sign-in needed), or `unavailable` (tool missing or host unreachable). */ readonly state: 'ready' | 'unauthenticated' | 'unavailable' /** Human-readable detail, or null when ready. */ readonly message: string | null /** Shell command the user runs on the host to sign in, while `unauthenticated`; null otherwise or when the provider names none. */ readonly signIn: { readonly command: string } | null }
- **[ast-signature-changed]** `packages/experimental/forge/src/types.ts` — 签名变化: ForgeProvider
    旧: export interface ForgeProvider { /** Forge family name stored in every repository this provider returns. */ readonly forge: string /** Publish a comment or completed review. Omission declares that this provider cannot write reviews. */ submitReview?(ref: ChangeRequestRef, request: ForgeReviewRequest, signal: AbortSignal): Promise<ForgeReviewResult> /** * Read the review threads of a change request at head commit `headSha`. The threads are returned only when the * read names `headSha` as the head; once the head is another commit, the read resolves to a `stale` failure. * Omission declares that this provider cannot read reviews. */ readReview?(ref: ChangeRequestRef, headSha: string, signal: AbortSignal): Promise<ForgeReviewData | ForgeFailure> /** * Write to the review threads or the pending review of a change request while its head is `write.headSha`; once the * head is another commit, the write resolves to `stale` without writing. A write is never retried. Omission declares * that this provider cannot write reviews, and its `readReview` then reports no viewer permission. */ writeReview?(ref: ChangeRequestRef, write: ForgeReviewWrite, signal: AbortSignal): Promise<ForgeReviewWriteResult> /** Map a Git remote URL to its repository, or undefined when this provider does not serve it. */ repositoryFromRemote(url: string): ForgeRepository | undefined /** Map a change request web URL to its reference, or undefined when this provider does not serve it. */ changeRequestFromUrl(url: string): ChangeRequestRef | undefined /** Build the canonical web URL of a change request this provider serves. */ changeRequestUrl(ref: ChangeRequestRef): string /** Read the status of several change requests, returning one result per requested key. */ fetch( refs: readonly ChangeRequestRef[], signal: AbortSignal, ): Promise<ReadonlyMap<ChangeRequestKey, ChangeRequestSnapshot | ForgeFailure>> /** Read all checks for one change request on demand; omission declares that only the polling preview is available. */ fetchChecks?(ref: ChangeRequestRef, signal: AbortSignal): Promise<ChangeRequestSnapshot | ForgeFailure> /** Find open change requests whose head is `branch` in `repository`, excluding the default branch and forks. */ findByHead(repository: ForgeRepository, branch: string, signal: AbortSignal): Promise<readonly ChangeRequestRef[]> /** Report whether the provider can reach `host` with current credentials. */ readiness(host: string, signal: AbortSignal): Promise<ForgeReadiness> /** Mark a draft change request ready for review, resolving to undefined once the host accepted it. */ markReady(ref: ChangeRequestRef, signal: AbortSignal): Promise<ForgeActionFailure | undefined> /** Merge a change request while its head is still `request.headSha`, resolving to undefined once merged. */ merge(ref: ChangeRequestRef, request: MergeRequest, signal: AbortSignal): Promise<ForgeActionFailure | undefined> /** * Read the changes of a change request at head commit `headSha` as the host computes them, as one unified * patch with `a/` and `b/` path prefixes. A patch is returned only when it describes `headSha`; once the * head is another commit, the read resolves to a `stale` failure. `base`, when given, is the `baseSha` the * latest status recorded with `headSha`; a provider may start reading from it before it confirms the head. */ diff(ref: ChangeRequestRef, headSha: string, signal: AbortSignal, base?: string): Promise<string | ForgeFailure> /** Read the text of `path` at `commit` in the change request's repository. */ fileText(ref: ChangeRequestRef, commit: string, path: string, signal: AbortSignal): Promise<string | ForgeFailure> /** Build the web page of `path` at `commit` in the change request's repository. */ fileUrl(ref: ChangeRequestRef, commit: string, path: string): string /** * List the commits of a change request at its current head. A provider implements `commits` and `compare` * together; omitting either declares that the change request can be read only as a whole. */ commits?(ref: ChangeRequestRef, signal: AbortSignal): Promise<ForgeCommitList | ForgeFailure> /** * Read the changes from commit `base` to commit `head` in the change request's repository, as one unified patch * with `a/` and `b/` path prefixes. Both are full object names; `head` descends from `base`. */ compare?(ref: ChangeRequestRef, base: string, head: string, signal: AbortSignal): Promise<string | ForgeFailure> /** * Read the signed-in user's viewed marks on the change request's files at head commit `headSha`. The marks are * returned only when the read names `headSha` as the head; once the head is another commit, the read resolves to a * `stale` failure. A provider implements `viewedFiles` and `setViewed` together; omitting either declares that the * host keeps no viewed marks. */ viewedFiles?(ref: ChangeRequestRef, headSha: string, signal: AbortSignal): Promise<ForgeViewedFiles | ForgeFailure> /** * Set or clear the signed-in user's viewed mark on one file while the head is still `request.headSha`, resolving to * undefined once the host saved it. */ setViewed?(ref: ChangeRequestRef, request: ForgeViewedRequest, signal: AbortSignal): Promise<ForgeActionFailure | undefined> /** * Rerun the failed checks of the head commit that name a `rerun` none of whose checks is pending, while the head is * still `request.headSha`, resolving to undefined once the host accepted every rerun. Omission declares that the * provider reruns no checks, and its snapshots then name none. */ rerunChecks?(ref: ChangeRequestRef, request: ForgeRerunRequest, signal: AbortSignal): Promise<ForgeActionFailure | undefined> /** * Request reviews from more reviewers, resolving to undefined once the host accepted the request. A provider implements * `requestReviews` and `reviewerCandidates` together; omitting either declares that it requests no reviews, and its * snapshots then deny `canRequestReviews`. */ requestReviews?(ref: ChangeRequestRef, request: ForgeReviewersRequest, signal: AbortSignal): Promise<ForgeActionFailure | undefined> /** List accounts whose login or name matches `query`, the host's suggestions first, for a review request. */ reviewerCandidates?(ref: ChangeRequestRef, query: string, signal: AbortSignal): Promise<readonly ForgeReviewerCandidate[] | ForgeFailure> /** * Bring the base branch's new commits into the head branch while its head is still `request.headSha`, resolving to * undefined once the host accepted the update. Omission declares that the provider updates no branches, and its * snapshots then offer no `branchUpdates`. */ updateBranch?(ref: ChangeRequestRef, request: BranchUpdateRequest, signal: AbortSignal): Promise<ForgeActionFailure | undefined> }
    新: export interface ForgeProvider { /** Forge family name stored in every repository this provider returns. */ readonly forge: string /** * Lowercase host names this provider serves, such as `github.com`; `repositoryFromRemote` and `changeRequestFromUrl` * return only these hosts, and no other registered provider may list one of them. */ readonly hosts: readonly string[] /** Product name readers know this provider's hosts by, such as `GitHub`. */ readonly label: string /** What this provider's hosts call a change request. */ readonly changeRequestNoun: ChangeRequestNoun /** * Where and which lists of the signed-in user's change requests this provider reads. A provider declares `viewer` and * implements `listForViewer` and `countForViewer` together; omitting any declares that it reads no viewer lists. */ readonly viewer?: ForgeViewerCapability /** * Read one viewer list, most recently updated first. A query outside {@link ForgeProvider.viewer} resolves to an * `unsupported` failure. */ listForViewer?(query: ForgeViewerQuery, signal: AbortSignal): Promise<ForgeViewerList | ForgeFailure> /** Count the change requests in every list of {@link ForgeViewerCapability.filters} on one of its hosts. */ countForViewer?(host: string, signal: AbortSignal): Promise<ReadonlyMap<ForgeViewerFilter, number> | ForgeFailure> /** Read the description and labels of a change request. Omission declares that this provider reads no descriptions. */ readDescription?(ref: ChangeRequestRef, signal: AbortSignal): Promise<ChangeRequestDescription | ForgeFailure> /** * Read the activity of a change request: the comments in its conversation, its submitted reviews, its commits, and * the changes of its state. Omission declares that this provider reads no activity. */ readActivity?(ref: ChangeRequestRef, signal: AbortSignal): Promise<ChangeRequestActivity | ForgeFailure> /** * Add a comment of Markdown source `body` to a change request's conversation, resolving to undefined once the host * saved it. A comment is never retried. Omission declares that this provider adds no comments, and its `readActivity` * then denies `viewerCanComment`. */ addComment?(ref: ChangeRequestRef, body: string, signal: AbortSignal): Promise<ForgeActionFailure | undefined> /** Publish a comment or completed review. Omission declares that this provider cannot write reviews. */ submitReview?(ref: ChangeRequestRef, request: ForgeReviewRequest, signal: AbortSignal): Promise<ForgeReviewResult> /** * Read the review threads of a change request at head commit `headSha`. The threads are returned only when the * read names `headSha` as the head; once the head is another commit, the read resolves to a `stale` failure. * Omission declares that this provider cannot read reviews. */ readReview?(ref: ChangeRequestRef, headSha: string, signal: AbortSignal): Promise<ForgeReviewData | ForgeFailure> /** * Write to the review threads or the pending review of a change request while its head is `write.headSha`; once the * head is another commit, the write resolves to `stale` without writing. A write is never retried. Omission declares * that this provider cannot write reviews, and its `readReview` then reports no viewer permission. */ writeReview?(ref: ChangeRequestRef, write: ForgeReviewWrite, signal: AbortSignal): Promise<ForgeReviewWriteResult> /** Map a Git remote URL to its repository, or undefined when this provider does not serve it. */ repositoryFromRemote(url: string): ForgeRepository | undefined /** Map a change request web URL to its reference, or undefined when this provider does not serve it. */ changeRequestFromUrl(url: string): ChangeRequestRef | undefined /** Build the canonical web URL of a change request this provider serves. */ changeRequestUrl(ref: ChangeRequestRef): string /** Read the status of several change requests, returning one result per requested key. */ fetch( refs: readonly ChangeRequestRef[], signal: AbortSignal, ): Promise<ReadonlyMap<ChangeRequestKey, ChangeRequestSnapshot | ForgeFailure>> /** * Read the briefs of several change requests, returning one result per requested key. Omission declares that the * provider reads briefs as snapshots through {@link ForgeProvider.fetch}. */ fetchBriefs?( refs: readonly ChangeRequestRef[], signal: AbortSignal, ): Promise<ReadonlyMap<ChangeRequestKey, ChangeRequestBrief | ForgeFailure>> /** * Most change requests of one host that one polling call of {@link ForgeProvider.fetch} reads, a positive safe * integer. The registry then calls `fetch` once for every that many due change requests of a host, one call after * another, each within its own fetch deadline, and publishes the results of a call when it returns. Omission * declares that one call reads every due change request of the forge. */ readonly snapshotBatchSize?: number /** The same bound for one polling call of {@link ForgeProvider.fetchBriefs}. */ readonly briefBatchSize?: number /** Read all checks for one change request on demand; omission declares that only the polling preview is available. */ fetchChecks?(ref: ChangeRequestRef, signal: AbortSignal): Promise<ChangeRequestSnapshot | ForgeFailure> /** Find open change requests whose head is `branch` in `repository`, excluding the default branch and forks. */ findByHead(repository: ForgeRepository, branch: string, signal: AbortSignal): Promise<readonly ChangeRequestRef[]> /** Report whether the provider can reach `host` with current credentials. */ readiness(host: string, signal: AbortSignal): Promise<ForgeReadiness> /** Mark a draft change request ready for review, resolving to undefined once the host accepted it. */ markReady(ref: ChangeRequestRef, signal: AbortSignal): Promise<ForgeActionFailure | undefined> /** Merge a change request while its head is still `request.headSha`, resolving to undefined once merged. */ merge(ref: ChangeRequestRef, request: MergeRequest, signal: AbortSignal): Promise<ForgeActionFailure | undefined> /** * Turn the host's automatic merge of a change request on, while its head is still the request's `headSha`, or off, * resolving to undefined once the host accepted it. Omission declares that the provider sets no automatic merge, and * its snapshots then carry no `autoMerge`. */ setAutoMerge?( ref: ChangeRequestRef, request: AutoMergeRequest, signal: AbortSignal, ): Promise<ForgeActionFailure | undefined> /** * Read the changes of a change request at head commit `headSha` as the host computes them, as one unified * patch with `a/` and `b/` path prefixes. A patch is returned only when it describes `headSha`; once the * head is another commit, the read resolves to a `stale` failure. `base`, when given, is the `baseSha` the * latest status recorded with `headSha`; a provider may start reading from it before it confirms the head. */ diff(ref: ChangeRequestRef, headSha: string, signal: AbortSignal, base?: string): Promise<string | ForgeFailure> /** Read the text of `path` at `commit` in the change request's repository. */ fileText(ref: ChangeRequestRef, commit: string, path: string, signal: AbortSignal): Promise<string | ForgeFailure> /** Build the web page of `path` at `commit` in the change request's repository. */ fileUrl(ref: ChangeRequestRef, commit: string, path: string): string /** * List the commits of a change request at its current head. A provider implements `commits` and `compare` * together; omitting either declares that the change request can be read only as a whole. */ commits?(ref: ChangeRequestRef, signal: AbortSignal): Promise<ForgeCommitList | ForgeFailure> /** * Read the changes from commit `base` to commit `head` in the change request's repository, as one unified patch * with `a/` and `b/` path prefixes. Both are full object names; `head` descends from `base`. */ compare?(ref: ChangeRequestRef, base: string, head: string, signal: AbortSignal): Promise<string | ForgeFailure> /** * Find the merge base of commits `base` and `head` in the change request's repository, as a full object name: the * commit whose files the old side of a change request's diff shows. Omission declares that the provider cannot name * it, so readers of the old side get `unsupported`. */ mergeBase?(ref: ChangeRequestRef, base: string, head: string, signal: AbortSignal): Promise<string | ForgeFailure> /** * Read the signed-in user's viewed marks on the change request's files at head commit `headSha`. The marks are * returned only when the read names `headSha` as the head; once the head is another commit, the read resolves to a * `stale` failure. A provider implements `viewedFiles` and `setViewed` together; omitting either declares that the * host keeps no viewed marks. */ viewedFiles?(ref: ChangeRequestRef, headSha: string, signal: AbortSignal): Promise<ForgeViewedFiles | ForgeFailure> /** * Set or clear the signed-in user's viewed mark on one file while the head is still `request.headSha`, resolving to * undefined once the host saved it. */ setViewed?(ref: ChangeRequestRef, request: ForgeViewedRequest, signal: AbortSignal): Promise<ForgeActionFailure | undefined> /** * Rerun the failed checks of the head commit that name a `rerun` none of whose checks is pending, while the head is * still `request.headSha`, resolving to undefined once the host accepted every rerun. Omission declares that the * provider reruns no checks, and its snapshots then name none. */ rerunChecks?(ref: ChangeRequestRef, request: ForgeRerunRequest, signal: AbortSignal): Promise<ForgeActionFailure | undefined> /** * Request reviews from more reviewers, resolving to undefined once the host accepted the request. A provider implements * `requestReviews` and `reviewerCandidates` together; omitting either declares that it requests no reviews, and its * snapshots then deny `canRequestReviews`. */ requestReviews?(ref: ChangeRequestRef, request: ForgeReviewersRequest, signal: AbortSignal): Promise<ForgeActionFailure | undefined> /** List accounts whose login or name matches `query`, the host's suggestions first, for a review request. */ reviewerCandidates?(ref: ChangeRequestRef, query: string, signal: AbortSignal): Promise<readonly ForgeReviewerCandidate[] | ForgeFailure> /** * Bring the base branch's new commits into the head branch while its head is still `request.headSha`, resolving to * undefined once the host accepted the update. A host whose update names the expected head checks it with the update; * for one whose update cannot, the provider reads the head just before it, so a push between the read and the update * is updated too. Omission declares that the provider updates no branches, and its snapshots then offer no * `branchUpdates`. */ updateBranch?(ref: ChangeRequestRef, request: BranchUpdateRequest, signal: AbortSignal): Promise<ForgeActionFailure | undefined> }
- **[ast-signature-changed]** `packages/experimental/liveshare-protocol/src/tunnel-protocol.ts` — 签名变化: TunnelShareSpec
    旧: export interface TunnelShareSpec extends SharePermissions { /** How a viewer reaches the owner; absent reads as `{ mode: 'relay' }`, today's only shape. */ readonly connection?: ShareConnection readonly shareId: string readonly sessionId: string /** Display-only share title; the host refreshes it with `reconcileShareTitles()` when renamed. */ readonly sessionTitle: string readonly accessMode: 'open' | 'selected' readonly relay: string readonly gatewayToken: string readonly ownerProviderId?: string readonly ownerTenantId?: string readonly ownerDisplayName: string /** Display-only: the owner's DSH version shown on the Relay share picker. */ readonly dshVersion?: string /** * Stable id of the owner DSH instance that published this share. Not display-only: the Relay groups * shares of the same owner instance by it. */ readonly ownerInstanceId?: string /** * Whether this share lets an admitted viewer fork it. * * Its own switch, independent of {@link TunnelShareSpec.sessionMode}: a view-tier share may allow * forking and a writable one may refuse it. Absent means no forking. */ readonly allowsFork?: boolean /** * Tier this share was created with. * * `view` reads the shared Session and drives its loop inside the granted workspace without writing it; * `write` also modifies the files inside that workspace. Absent reads as `view`. */ readonly sessionMode?: 'view' | 'write' /** * Relay-issued owner credential proving which logged-in subject publishes this share. The Relay * refuses a new share without it and ignores self-reported identity fields when it is present. */ readonly ownerCredential?: string readonly allowedSubjectIds: readonly string[] /** ISO time after which the Relay denies viewers; absent means the share never expires. */ readonly expiresAt?: string }
    新: export interface TunnelShareSpec extends SharePermissions { /** How a viewer reaches the owner; absent reads as `{ mode: 'relay' }`, today's only shape. */ readonly connection?: ShareConnection readonly shareId: string readonly sessionId: string /** Display-only share title; the host refreshes it with `reconcileShareTitles()` when renamed. */ readonly sessionTitle: string readonly accessMode: 'open' | 'selected' readonly relay: string readonly gatewayToken: string readonly ownerProviderId?: string readonly ownerTenantId?: string readonly ownerDisplayName: string /** Display-only: the owner's DSH version shown on the Relay share picker. */ readonly dshVersion?: string /** * Display-only: the operating system this owner runs on, shown beside the share title. * * Absent means this owner reports no platform: the build runs on one outside * {@link LIVESHARE_OWNER_PLATFORMS}, and the Relay shows no platform rather than guessing. */ readonly platform?: LiveshareOwnerPlatform /** * Stable id of the owner DSH instance that published this share. Not display-only: the Relay groups * shares of the same owner instance by it. */ readonly ownerInstanceId?: string /** * Whether this share lets an admitted viewer fork it. * * Its own switch, independent of {@link TunnelShareSpec.sessionMode}: a view-tier share may allow * forking and a writable one may refuse it. Absent means no forking. */ readonly allowsFork?: boolean /** * Tier this share was created with. * * `view` reads the shared Session and drives its loop inside the granted workspace without writing it; * `write` also modifies the files inside that workspace. Absent reads as `view`. */ readonly sessionMode?: 'view' | 'write' /** * Relay-issued owner credential proving which logged-in subject publishes this share. The Relay * refuses a new share without it and ignores self-reported identity fields when it is present. */ readonly ownerCredential?: string readonly allowedSubjectIds: readonly string[] /** ISO time after which the Relay denies viewers; absent means the share never expires. */ readonly expiresAt?: string }
- **[ast-signature-changed]** `packages/experimental/liveshare-protocol/src/tunnel-protocol.ts` — 签名变化: TunnelWorkerEvent
    旧: export type TunnelWorkerEvent = | { readonly type: 'ready' } | { readonly type: 'share-rpc-request' readonly registrationToken: TunnelRegistrationToken readonly token: TunnelRequestToken readonly id: number readonly shareId: string /** Opaque viewer request the Relay forwarded; the owner host is its only reader. */ readonly body: unknown /** Viewer identity the Relay authenticated, which the owner host reads instead of the body. */ readonly actor: ShareRpcActor } | { readonly type: 'share-rpc-cancel' readonly registrationToken: TunnelRegistrationToken readonly token: TunnelRequestToken readonly id: number readonly shareId: string } | (ShareAccessStateFrame & TunnelRegistrationIdentity) | ({ readonly type: 'share-connected' } & TunnelRegistrationIdentity) | ({ readonly type: 'share-error'; readonly message: string } & TunnelRegistrationIdentity) | ({ readonly type: 'share-closed' } & TunnelRegistrationIdentity)
    新: export type TunnelWorkerEvent = | { readonly type: 'ready' } | { readonly type: 'share-rpc-request' readonly registrationToken: TunnelRegistrationToken readonly token: TunnelRequestToken readonly id: number readonly shareId: string /** Opaque viewer request the Relay forwarded; the owner host is its only reader. */ readonly body: unknown /** Viewer identity the Relay authenticated, which the owner host reads instead of the body. */ readonly actor: ShareRpcActor } | { readonly type: 'share-rpc-cancel' readonly registrationToken: TunnelRegistrationToken readonly token: TunnelRequestToken readonly id: number readonly shareId: string } | (ShareAccessStateFrame & TunnelRegistrationIdentity) | ({ readonly type: 'share-connected' } & TunnelRegistrationIdentity) | ({ readonly type: 'share-error'; readonly message: string; readonly reconnectStopped?: true } & TunnelRegistrationIdentity) | ({ readonly type: 'share-closed' } & TunnelRegistrationIdentity)
- **[ast-signature-changed]** `packages/extensions/plugin-recommendations/src/types.ts` — 签名变化: PluginData
    旧: export interface PluginData { /** `restart-required` when the saved selection applies only after DSH restarts. */ readonly application?: 'restart-required' | undefined /** Plugin manager error code of a failed change, or `operation-error` when the change was rejected; no diagnostic text is recorded. */ readonly errorCode?: ManagementError['code'] | undefined }
    新: export interface PluginData { /** `restart-required` when the saved selection applies only after DSH restarts. */ readonly application?: 'restart-required' | undefined /** Plugin manager error code of a failed change, or `operation-error` when the change was rejected; no diagnostic text is recorded. */ readonly errorCode?: ManagementError['code'] | undefined /** * Install scripts awaiting the user's permission, as the profile's pnpm settings name them, recorded only when pnpm * stopped a connector installation on them (package failure kind `build-blocked`); the card's `approve` allows * exactly these. Any other failure records none, because the plugin manager lists every undecided script in the * profile after any failed run. The status notice omits them. */ readonly pendingBuilds?: string[] | undefined }
- **[ast-signature-changed]** `packages/extensions/plugin-recommendations/src/types.ts` — 签名变化: RecommendationDetails
    旧: export type RecommendationDetails = | { readonly status: 'available'; readonly title: LocalizedText; readonly description: LocalizedText; readonly enabled: boolean } | { readonly status: 'refused'; readonly reason: 'unknown' | 'unavailable' | 'not-live-root' | 'closing' }
    新: export type RecommendationDetails = | { readonly status: 'available' readonly title: LocalizedText readonly description: LocalizedText readonly enabled: boolean /** Present for an official connector, whose account the user connects on its Plugins page. */ readonly connector?: true } | { readonly status: 'installable'; readonly title: LocalizedText; readonly description: LocalizedText } | { readonly status: 'refused'; readonly reason: 'unknown' | 'unavailable' | 'not-live-root' | 'closing' }
- **[ast-signature-changed]** `packages/experimental/speech-to-text/src/types.ts` — 签名变化: SpeechProviderInfo
    旧: export interface SpeechProviderInfo { readonly id: SpeechProviderId readonly name: string readonly location: 'host-local' | 'cloud' /** Accepted language hints, including automatic detection when supported. */ readonly languages: readonly string[] readonly setupEstimate?: SpeechSetupEstimate /** Origins offered for an explicit preparation download; omitted or empty when no choice applies. */ readonly downloadSources?: readonly string[] }
    新: export interface SpeechProviderInfo { readonly id: SpeechProviderId readonly name: string readonly location: 'host-local' | 'cloud' /** Accepted language hints; must include `auto`, which a provider receives for any other hint it does not list. */ readonly languages: readonly string[] readonly setupEstimate?: SpeechSetupEstimate /** Origins offered for an explicit preparation download; omitted or empty when no choice applies. */ readonly downloadSources?: readonly string[] }
- **[ast-signature-changed]** `packages/experimental/speech-to-text/src/types.ts` — 签名变化: SpeechPreparationState
    旧: export type SpeechPreparationState = ( | { readonly phase: 'unprepared' | 'ready' | 'standby' | 'cancelled' } | { readonly phase: 'downloading'; readonly resource: string; readonly completedBytes: number; readonly totalBytes?: number } | { readonly phase: 'checking' | 'loading' | 'waking' | 'cancelling'; readonly startedAt: number } | { readonly phase: 'failed'; readonly message: string; readonly download?: SpeechDownloadFailure } ) & { readonly step?: SpeechPreparationStepKind readonly steps?: readonly SpeechPreparationStep[] }
    新: export type SpeechPreparationState = ( | { readonly phase: 'unprepared' | 'ready' | 'standby' | 'cancelled' } | { readonly phase: 'unavailable'; readonly reason: SpeechUnavailableReason } | { readonly phase: 'downloading'; readonly resource: string; readonly completedBytes: number; readonly totalBytes?: number } | { readonly phase: 'checking' | 'loading' | 'waking' | 'cancelling'; readonly startedAt: number } | { readonly phase: 'failed'; readonly message: string; readonly download?: SpeechDownloadFailure } ) & { readonly step?: SpeechPreparationStepKind readonly steps?: readonly SpeechPreparationStep[] }
- **[ast-signature-changed]** `packages/experimental/speech-to-text/src/types.ts` — 签名变化: SpeechSelection
    旧: export interface SpeechSelection { readonly providerId: SpeechProviderId readonly language: string }
    新: export interface SpeechSelection { /** `auto` follows the configured order; `explicit` keeps the user's exact provider. */ readonly mode: 'auto' | 'explicit' /** Provider that a recording started now uses. */ readonly providerId: SpeechProviderId /** Saved language hint; a provider accepting only `auto` receives `auto` instead. */ readonly language: string }
- **[ast-signature-changed]** `packages/experimental/speech-to-text/src/types.ts` — 签名变化: SpeechSelectionPatch
    旧: export interface SpeechSelectionPatch { readonly providerId?: SpeechProviderId readonly language?: string }
    新: export interface SpeechSelectionPatch { readonly providerId?: SpeechProviderId | SpeechAutomaticChoice readonly language?: string }
- **[ast-signature-changed]** `packages/experimental/speech-to-text/src/types.ts` — 签名变化: SpeechInput
    旧: export interface SpeechInput { readonly audio: Uint8Array readonly language: string }
    新: export interface SpeechInput { readonly audio: Uint8Array /** A hint the provider lists in `languages`. */ readonly language: string }
- **[ast-signature-changed]** `packages/experimental/webworker-packer/src/pack.ts` — 签名变化: PackOptions
    旧: export interface PackOptions { /** Shipped profile template the worker host boots, recorded in the manifest. */ readonly profile: string /** * Package names whose dependency closures the image materializes: the bundles the * image offers and every package their patch rows name. */ readonly roster: readonly string[] /** Installation manifest copied alone, without its package or dependency closure. */ readonly installation?: ImageInstallation /** Virtual root the image mounts under; defaults to {@link DEFAULT_ROOT}. */ readonly root?: string /** Package name to absolute directory, for workspace and vendored packages. */ readonly workspaces: ReadonlyMap<string, string> /** Directory Node-style dependency resolution walks up from for the roster. */ readonly resolveFrom: string /** Config trees to copy in beside the composition. */ readonly configTrees?: readonly ConfigTree[] /** Empty directories to create; defaults to `home/`, `workspace/`, `tmp/`. */ readonly emptyDirectories?: readonly string[] /** Patch rows written to {@link HOME_PATCH_PATH}, which the image's app-boot reads as the home layer. */ readonly homePatch?: readonly PatchOptions[] /** * Extra sweep roots: image specifiers requested by code outside the image. * Defaults to the worker assembly's own entries. */ readonly entries?: readonly string[] }
    新: export interface PackOptions { /** Shipped profile template the worker host boots, recorded in the manifest. */ readonly profile: string /** * Package names whose dependency closures the image materializes: the bundles the * image offers and every package their patch rows name. */ readonly roster: readonly string[] /** Installation manifest copied alone, without its package or dependency closure. */ readonly installation?: ImageInstallation /** Virtual root the image mounts under; defaults to {@link DEFAULT_ROOT}. */ readonly root?: string /** Package name to absolute directory, for workspace and vendored packages. */ readonly workspaces: ReadonlyMap<string, string> /** Directory Node-style dependency resolution walks up from for the roster. */ readonly resolveFrom: string /** Config trees to copy in beside the composition. */ readonly configTrees?: readonly ConfigTree[] /** Empty directories to create; defaults to `home/`, `workspace/`, `tmp/`. */ readonly emptyDirectories?: readonly string[] /** Patch rows written to {@link HOME_PATCH_PATH}, which the image's app-boot reads as the home layer. */ readonly homePatch?: readonly PatchOptions[] /** * Patch rows written to {@link profilePatchPath} for {@link profile}: the editable profile layer the image's app-boot * reads after the bundle layers and before the home layer. */ readonly profilePatch?: readonly PatchOptions[] /** * Extra sweep roots: image specifiers requested by code outside the image. * Defaults to the worker assembly's own entries. */ readonly entries?: readonly string[] }
- **[ast-signature-changed]** `packages/experimental/webworker-packer/src/repository.ts` — 签名变化: ProfileRoster
    旧: export interface ProfileRoster { /** The profile template's bundles, then the installation's optional bundles. */ readonly bundles: readonly string[] /** Those bundle packages plus every package their patch rows name, deduplicated. */ readonly roster: readonly string[] }
    新: export interface ProfileRoster { /** The profile template's bundles, then the installation's optional bundles. */ readonly bundles: readonly string[] /** Those bundle packages, every package their patch rows name, and the preview's mock model package, deduplicated. */ readonly roster: readonly string[] }
- **[ast-signature-changed]** `packages/experimental/webworker-runtime/src/fixture-manifest.ts` — 签名变化: PreviewFixtureManifest
    旧: export interface PreviewFixtureManifest { readonly version: number /** Required default fixture id, or null when the chooser should default to an empty overlay. */ readonly defaultFixture: string | null readonly fixtures: readonly PreviewFixtureManifestEntry[] }
    新: export interface PreviewFixtureManifest { readonly version: number /** Required default fixture id, or null when the chooser should default to an empty overlay. */ readonly defaultFixture: string | null readonly fixtures: readonly PreviewFixtureManifestEntry[] /** Links shown on the source chooser; the parser reads an absent list as empty. */ readonly links: readonly PreviewLink[] }
- **[ast-signature-changed]** `packages/experimental/worktree/src/types.ts` — 签名变化: CreateWorktreeRequest
    旧: export interface CreateWorktreeRequest { /** New branch name, also used as the relative checkout directory; omission generates a name. */ name?: string /** Local revision to resolve before creation; omission selects HEAD. */ from?: string }
    新: export interface CreateWorktreeRequest { /** New branch name, also used as the relative checkout directory; omission generates a name. */ name?: string /** Local revision to resolve before creation; omission selects HEAD. */ from?: string /** * Fetch `from` from its remote before resolving it. `from` must then be the full name of a remote-tracking * branch, `refs/remotes/<remote>/<branch>`, of a configured remote; only that branch is fetched, without tags. */ fetch?: boolean }
- **[ast-signature-changed]** `packages/experimental/worktree/src/types.ts` — 签名变化: CreateWorktreePhase
    旧: export type CreateWorktreePhase = 'prepare' | 'checkout'
    新: export type CreateWorktreePhase = 'fetch' | 'prepare' | 'checkout'
- **[ast-signature-changed]** `packages/experimental/worktree/src/projection.ts` — 签名变化: WorktreeProjectionState
    旧: export interface WorktreeProjectionState { readonly created: readonly WorktreeCreation[] readonly inheritedEventCount: number }
    新: export interface WorktreeProjectionState { readonly created: readonly WorktreeCreation[] readonly entered: readonly EnteredWorktree[] readonly inheritedEventCount: number }
- **[ast-signature-changed]** `packages/goal/goal/src/domain.ts` — 签名变化: GoalErrorCode
    旧: export type GoalErrorCode = | 'GOAL_AGENT_NOT_LIVE' | 'GOAL_NOT_FOUND' | 'GOAL_ALREADY_EXISTS' | 'GOAL_STALE_REVISION' | 'GOAL_INVALID_OBJECTIVE' | 'GOAL_INVALID_MAX_ROUNDS' | 'GOAL_INVALID_BLOCK_REASON' | 'GOAL_INVALID_EDIT' | 'GOAL_INVALID_TRANSITION'
    新: export type GoalErrorCode = | 'GOAL_AGENT_NOT_LIVE' | 'GOAL_NOT_FOUND' | 'GOAL_ALREADY_EXISTS' | 'GOAL_STALE_REVISION' | 'GOAL_INVALID_OBJECTIVE' | 'GOAL_INVALID_MAX_ROUNDS' | 'GOAL_INVALID_BLOCK_REASON' | 'GOAL_INVALID_EDIT' | 'GOAL_INVALID_TRANSITION' | 'GOAL_STATE_CORRUPT'
- **[ast-signature-changed]** `packages/util/text-search` — 签名变化: fold
    旧: var
    新: function(value:string)
- **[ast-signature-changed]** `packages/jobs/jobs/src/types.ts` — 签名变化: JobOutcome
    旧: export interface JobOutcome { /** How the job ended: finished (`completed`), cancelled (`killed`), or broke (`failed`). */ status: 'completed' | 'killed' | 'failed' /** * Terminal reason rendered into status lines (`exit code: 3`, `max-tokens`). * When the job settles `killed` after a {@link JobRegistry.kill} with a * reason, the registry appends that reason. */ detail?: string /** * Return value for jobs whose result is a value rather than a stream (a * workflow's rendered result, a subagent's report). The output ring carries * the stream; this is handed out once by the model's next {@link JobRegistry.read}. */ result?: string }
    新: export interface JobOutcome { /** How the job ended: finished (`completed`), cancelled (`killed`), or broke (`failed`). */ status: 'completed' | 'killed' | 'failed' /** * Terminal reason rendered into status lines (`exit code: 3`, `max-tokens`). * When the job settles `killed` after a {@link JobRegistry.kill} with a * reason, the registry appends that reason. */ detail?: string /** * Exit code of the process the job ran, for a producer that runs one. A * nonzero code on a `completed` job means the command reported failure while * the job itself finished. */ exitCode?: number /** * Return value for jobs whose result is a value rather than a stream (a * workflow's rendered result, a subagent's report). The output ring carries * the stream; this is handed out once by the model's next {@link JobRegistry.read}. */ result?: string }
- **[ast-signature-changed]** `packages/experimental/forge` — 签名变化: timing
    旧: var
    新: var:WatchTiming
- **[ast-signature-changed]** `packages/llm/llm-deepseek/src/types.ts` — 签名变化: DeepSeekCatalogModel
    旧: export interface DeepSeekCatalogModel { /** Wire model id accepted by the configured endpoint. */ id: string /** Selector label; defaults to {@link id}. */ name?: string /** Optional selector detail for deployments with similar model variants. */ description?: string /** Known combined request/response context capacity; omitted when deployment metadata is unavailable. */ contextWindow?: number /** Per-request output cap for this model; omission falls back to the profile's {@link DeepSeekConnectionOptions.maxTokens}. */ maxTokens?: number /** Accepted request modalities; omission is text-only. */ inputModalities?: ModelModality[] /** * Total-pixel budget replacing the published token-grid projection for one * deterministic request preview, or the 512-by-512 `low` preset; omission * projects onto the token grid. */ imagePixelBudget?: number | 'low' /** Encoded-byte target for one deterministic request preview; the smallest quality-ladder output is used when no quality fits. */ imageMaxBytes?: number /** * `'in-history'` declares that the endpoint reads the latest `system` * message at any position of the conversation as the complete effective * system prompt; omission means only a leading system message is read. */ systemPromptUpdate?: SystemPromptUpdate /** * `'addition-only'` declares that the endpoint activates a `defer_loading` * tool from a later `tool_addition` block; `'in-history'` additionally * reads removal notices in conversation order. Omission declares the * complete tool list on every request. */ toolUpdate?: ToolUpdate }
    新: export interface DeepSeekCatalogModel { /** Wire model id accepted by the configured endpoint. */ id: string /** Selector label; defaults to {@link id}. */ name?: string /** Optional selector detail for deployments with similar model variants. */ description?: string /** Known combined request/response context capacity; omitted when deployment metadata is unavailable. */ contextWindow?: number /** Per-request output cap for this model; omission falls back to the profile's {@link DeepSeekConnectionOptions.maxTokens}. */ maxTokens?: number /** Accepted request modalities; omission is text-only. */ inputModalities?: ModelModality[] /** * Total-pixel budget replacing the published token-grid projection for one * deterministic request preview, or the 512-by-512 `low` preset; omission * projects onto the token grid. */ imagePixelBudget?: number | 'low' /** Encoded-byte target for one deterministic request preview; the smallest quality-ladder output is used when no quality fits. */ imageTargetBytes?: number /** * `'in-history'` declares that the endpoint reads the latest `system` * message at any position of the conversation as the complete effective * system prompt; omission means only a leading system message is read. */ systemPromptUpdate?: SystemPromptUpdate /** * `'addition-only'` declares that the endpoint activates a `defer_loading` * tool from a later `tool_addition` block; `'in-history'` additionally * reads removal notices in conversation order. Omission declares the * complete tool list on every request. */ toolUpdate?: ToolUpdate }
- **[ast-signature-changed]** `packages/llm/llm-deepseek/src/types.ts` — 签名变化: DeepSeekRequestAuth
    旧: export interface DeepSeekRequestAuth { /** Credential headers sent unchanged to the resolved endpoint. */ headers: Readonly<Record<string, string>> /** Classify a failure using the captured credential; callback failure preserves the original error. */ onRequestError?: (error: unknown) => Promise<unknown> }
    新: export interface DeepSeekRequestAuth { /** Request headers carrying the credential. */ readonly headers: Readonly<Record<string, string>> /** * Aborts when the owner withdraws the credential while the request may carry it, as an account sign-out does. It * ends the request and its file operations as the caller's cancellation does. Absent for credentials that are * never withdrawn. */ readonly revoked?: AbortSignal /** * Classify a failure using the captured credential; callback failure preserves the original error. The end a * withdrawn credential causes arrives here too, for the provider plugin to name. */ onRequestError?: (error: unknown) => Promise<unknown> }
- **[ast-signature-changed]** `packages/llm/llm-deepseek/src/types.ts` — 签名变化: DeepSeekAdapterOptions
    旧: export interface DeepSeekAdapterOptions<Connection extends DeepSeekConnectionOptions = DeepSeekConnectionOptions> { /** Report unusable native Messages replay metadata without exposing content or signatures. */ onReplayDegrade?: (detail: { provider: string; model: string; reason: string }) => void /** Report extension fields omitted from one request because the merged request failed to serialize. */ onExtensionsOmitted?: (detail: { provider: string; model: string; fields: readonly string[]; error: unknown }) => void /** Report an extension acceptance failure after HTTP 2xx; the request continues. */ onExtensionsUnaccepted?: (detail: { provider: string; model: string; error: unknown }) => void /** Provider label for selectors; omission uses the protocol family name. */ providerName?: string /** Provider-owned catalog availability; omission exposes no discovery entries. */ discoverModels?: (provider: string) => Promise<LlmModelInfo[]> /** Current validated connection facts; called once per operation. */ options: () => Connection /** * Resolve the connection for one exact-model lookup or prepared call, for * example after a provider-owned catalog load; must settle promptly after * `signal` aborts. Omission uses {@link options}. */ connect?: (signal?: AbortSignal) => Promise<Connection> /** Refuse a model before any network I/O by throwing an `LlmError`; omission admits every model. */ admit?: (connection: Connection, model: string) => void /** Resolve authentication from this request's connection snapshot; never re-read the endpoint. */ resolveAuth: (connection: Connection) => Promise<DeepSeekRequestAuth> /** Resolve the harness-home anonymous id shared with telemetry and feedback. */ resolveUserId: () => AnonymousUserId /** Resolve the current durable attachment service; absence rejects image input. */ resolveAttachments?: () => AttachmentStore | undefined /** Bridge one attachment reference into the current model-tool execution world. */ resolveImageAccess?: (attachments: AttachmentStore, ref: ImageAttachmentRef) => ImageAttachmentAccess | undefined /** Resolve the process-wide upload reuse store. */ resolveFiles?: () => DeepSeekFileStore /** Prepare the official API's plugin-contributed top-level fields for one exact wire request. */ prepareExtensions: (request: DeepSeekLlmApiExtensionRequest) => Promise<PreparedDeepSeekLlmApiExtensions> }
    新: export interface DeepSeekAdapterOptions<Connection extends DeepSeekConnectionOptions = DeepSeekConnectionOptions> { /** Report unusable native Messages replay metadata without exposing content or signatures. */ onReplayDegrade?: (detail: { provider: string; model: string; reason: string }) => void /** Report extension fields omitted from one request because the merged request failed to serialize. */ onExtensionsOmitted?: (detail: { provider: string; model: string; fields: readonly string[]; error: unknown }) => void /** Report an extension acceptance failure after HTTP 2xx; the request continues. */ onExtensionsUnaccepted?: (detail: { provider: string; model: string; error: unknown }) => void /** Provider label for selectors; omission uses the protocol family name. */ providerName?: string /** Provider-owned catalog availability; omission exposes no discovery entries. */ discoverModels?: (provider: string) => Promise<LlmModelInfo[]> /** Current validated connection facts; called once per operation. */ options: () => Connection /** * Resolve the connection for one exact-model lookup or prepared call, for * example after a provider-owned catalog load; must settle promptly after * `signal` aborts. Omission uses {@link options}. */ connect?: (signal?: AbortSignal) => Promise<Connection> /** Refuse a model before any network I/O by throwing an `LlmError`; omission admits every model. */ admit?: (connection: Connection, model: string) => void /** * Release authentication for `endpoint` from this request's connection * snapshot, or `undefined` when the route has no credential for it; never * re-read the endpoint. Model requests pass the connection's own base URL. */ resolveAuth: (connection: Connection, endpoint: string) => Promise<DeepSeekRequestAuth | undefined> /** * The failure a model request reports when {@link resolveAuth} releases no * credential for the route's own endpoint; omission reports `MISSING_CREDENTIAL`. */ missingCredential?: (connection: Connection, provider: string) => LlmError /** Resolve the harness-home anonymous id shared with telemetry and feedback. */ resolveUserId: () => AnonymousUserId /** Resolve the current durable attachment service; absence rejects image input. */ resolveAttachments?: () => AttachmentStore | undefined /** Bridge one attachment reference into the current model-tool execution world. */ resolveImageAccess?: (attachments: AttachmentStore, ref: ImageAttachmentRef) => ImageAttachmentAccess | undefined /** Resolve the process-wide upload reuse store. */ resolveFiles?: () => DeepSeekFileStore /** Prepare the official API's plugin-contributed top-level fields for one exact wire request. */ prepareExtensions: (request: DeepSeekLlmApiExtensionRequest) => Promise<PreparedDeepSeekLlmApiExtensions> /** Resolve the plugin-registered `x-deepseek-harness-` headers for one model request; omission sends none. */ resolveHeaders?: (request: DeepSeekLlmApiHeaderRequest) => Readonly<Record<string, string>> }
- **[ast-signature-changed]** `packages/llm/llm-deepseek/src/file-store.ts` — 签名变化: DeepSeekFilePolicy
    旧: export interface DeepSeekFilePolicy { expiresAfterSeconds: number refreshMarginSeconds: number quotaCleanupBatch: number }
    新: export interface DeepSeekFilePolicy { expiresAfterSeconds: number refreshMarginSeconds: number quotaCleanupBatch: number /** Maximum simultaneous file resolutions in one model request. */ uploadConcurrency: number /** Per-image resolution deadline, including retry delays. */ uploadTimeoutMs: number /** Additional attempts shared by rate-limit and quota recovery. */ uploadMaxRetries: number /** Local delay after HTTP 429, in milliseconds. */ uploadRetryDelayMs: number }
- **[ast-signature-changed]** `packages/llm/llm-deepseek/src/file-store.ts` — 签名变化: SharedUpload
    旧: interface SharedUpload { controller: AbortController promise: Promise<DeepSeekFileReference> settled: boolean waiters: number }
    新: interface SharedUpload { controller: AbortController promise: Promise<DeepSeekFileReference> settled: boolean waiters: number onUploadTimeout?: (reason: TimeoutReason) => void }
- **[ast-signature-changed]** `packages/llm/llm-deepseek/src/files-api.ts` — 签名变化: DeepSeekFilesError
    旧: class(message:string,status:number,detail:string)
    新: class(message:string,status:number,detail:string,?headers:Headers)
- **[ast-signature-changed]** `packages/llm/llm-deepseek/src/host.ts` — 签名变化: createModelListingCache
    旧: function(ctx:Context,owner:string,provider:string,dependencies:Pick<ListingCacheDependencies, 'settings' | 'credential' | 'load'>)
    新: function(ctx:Context,owner:string,provider:string,dependencies:Pick<ListingCacheDependencies, 'settings' | 'credential'> & Partial<Pick<ListingCacheDependencies, 'load'>>)
- **[ast-signature-changed]** `packages/llm/llm-deepseek/src/host.ts` — 签名变化: registerDeepSeekProvider
    旧: function(ctx:Context,provider:string,dependencies:Pick<DeepSeekAdapterOptions<C>, 'options' | 'resolveAuth' | 'providerName' | 'discoverModels' | 'connect' | 'admit'>)
    新: function(ctx:Context,provider:string,dependencies:Pick<DeepSeekAdapterOptions<C>, 'options' | 'resolveAuth' | 'missingCredential' | 'providerName' | 'discoverModels' | 'connect' | 'admit'>)
- **[ast-signature-changed]** `packages/experimental/im-session-commands/src/locale.ts` — 签名变化: en
    旧: var
    新: var:SessionCommandStrings
- **[ast-signature-changed]** `packages/llm/llm-deepseek/src/listing-cache.ts` — 签名变化: ListingCacheDependencies
    旧: export interface ListingCacheDependencies { /** Latest route configuration for automatic refresh; `undefined` stops following the listing. */ readonly settings: () => ListingSettings | undefined /** The credential the route sends to `url`, or `undefined` when it has none. */ readonly credential: (url: string) => Promise<string | undefined> /** Perform one listing request authenticated with `credential`; `signal` carries the {@link LISTING_TIMEOUT} request deadline. */ readonly load: (url: string, credential: string, signal: AbortSignal) => Promise<ModelListing> /** Wall clock used for listing age. */ readonly now: () => number /** Report a loaded listing. */ readonly info: (message: string) => void /** Report the first failure of a failing streak. */ readonly warn: (message: string) => void /** Publish a changed view; readers can immediately read `current()`. */ readonly changed: () => void }
    新: export interface ListingCacheDependencies { /** Latest route configuration for automatic refresh; `undefined` stops following the listing. */ readonly settings: () => ListingSettings | undefined /** Headers carrying the credential the route sends to `url`, or `undefined` when it has none. */ readonly credential: (url: string) => Promise<Readonly<Record<string, string>> | undefined> /** Perform one listing request sending `headers`; `signal` carries the {@link LISTING_TIMEOUT} request deadline. */ readonly load: (url: string, headers: Readonly<Record<string, string>>, signal: AbortSignal) => Promise<ModelListing> /** Wall clock used for listing age. */ readonly now: () => number /** Report a loaded listing. */ readonly info: (message: string) => void /** Report the first failure of a failing streak. */ readonly warn: (message: string) => void /** Publish a changed view; readers can immediately read `current()`. */ readonly changed: () => void }
- **[ast-signature-changed]** `packages/llm/llm-pi-ai/src/config.ts` — 签名变化: PiAiProviderProfile
    旧: export interface PiAiProviderProfile { /** Credential reference (environment-variable name) resolved per request through `ctx.credentials`. */ apiKeyEnv?: string /** Name shown by configuration surfaces; defaults to the route key. */ displayName?: string /** * Wire protocol every model on this route speaks. Omission keeps each * installed catalog model's own protocol, which is why a catalog route needs * no protocol at all; a route the catalog does not ship must name one. */ api?: string /** Endpoint for this route's models; defaults to the installed catalog's endpoint. */ baseURL?: string /** * This route's model catalog. Omission serves the installed catalog for the * route unchanged; an explicit list replaces it, each entry defaulting its * unset fields from the installed model of the same id. */ models?: PiAiModelProfile[] /** * Installed-catalog customizations by model id: each entry reshapes that * one model with the same fields a {@link models} entry takes, while the * rest of the catalog keeps serving untouched. Only meaningful on a catalog * route with no `models` list — `models` already replaces the catalog, so * an override beside it, on a route the catalog does not ship, or naming a * model the catalog does not describe is refused rather than skipped. */ modelOverrides?: Record<string, PiAiModelOverride> /** * pi-ai wire-compatibility switches defaulting every model on this route * whose protocol declares them; each model's own `compat` overrides per * field. What neither sets keeps the installed catalog entry's value, then * pi-ai's own detection. A switch no model on the route could read is * refused rather than left looking applied. */ compat?: PiAiCompatProfile /** * Context capacity for a model this route lists that neither the entry nor * the installed catalog sizes (default 1,000,000). A guess by construction, so * a deployment whose gateway serves smaller models corrects it here. */ defaultContextWindow?: number /** * Output capability for a model this route lists that neither the entry nor * the installed catalog sizes (default 128,000). This sizes the model; it * never becomes a per-request cap on its own. */ defaultMaxTokens?: number /** * Request modalities for a model this route lists that neither its entry's * {@link PiAiModelProfile.input} nor the installed catalog declares (default * `[text]`). A fallback like the capacities above, not an override: a * catalog model keeps the modalities the catalog records for it, and this * value never narrows one. A gateway serving vision models the catalog does * not describe declares `[text, image]` once here instead of on every entry. * Unlike an entry's list, this one may not be empty — nothing sits below it * to answer instead. */ defaultInput?: PiAiModality[] /** Provider request headers, validated against Fetch when the profile resolves; Harness attribution wins reserved names. */ headers?: Record<string, string> /** Provider-neutral pi-ai reasoning level. */ reasoning?: ModelThinkingLevel /** Token budgets used by reasoning providers that support them. */ thinkingBudgets?: ThinkingBudgets /** Prompt-cache retention preference. */ cacheRetention?: CacheRetention /** Streaming transport preference. */ transport?: Transport /** HTTP/provider SDK timeout in milliseconds. */ timeoutMs?: number /** WebSocket connection timeout in milliseconds. */ websocketConnectTimeoutMs?: number /** Maximum provider idle time while one stream read is outstanding. */ streamIdleTimeoutMs?: number /** * Maximum base64-encoded image payload per request. When a request's * accumulated images exceed it, the oldest images are replaced by text * placeholders until the request fits, so a long session keeps completing * requests instead of being rejected by a request-size cap. */ maxRequestImageBytes?: number /** * Maximum retained image occurrences per request. A request carrying more * fails with `IMAGE_OFFLOAD_REQUIRED` naming how many of the oldest * occurrences to offload. */ maxRequestImages?: number /** * Oldest occurrences offloaded per count overflow (default 10, capped at * {@link maxRequestImages}); an explicit value must not exceed it. Larger * steps rewrite the request prefix less often. */ imageOffloadCountQuantum?: number /** Total-pixel budget for each deterministic inline request version. */ requestImagePixelBudget?: number /** * Raw encoded-byte target for each deterministic inline request version; * the smallest quality-ladder output is used when no quality fits. */ requestImageMaxBytes?: number /** Provider-owned model-request retry policy; omission uses normal mode with five retries. */ retryPolicy?: RetryPolicyConfig }
    新: export interface PiAiProviderProfile { /** Credential reference (environment-variable name) resolved per request through `ctx.credentials`. */ apiKeyEnv?: string /** Name shown by configuration surfaces; defaults to the route key. */ displayName?: string /** * Wire protocol every model on this route speaks. Omission keeps each * installed catalog model's own protocol, which is why a catalog route needs * no protocol at all; a route the catalog does not ship must name one. */ api?: string /** Endpoint for this route's models; defaults to the installed catalog's endpoint. */ baseURL?: string /** * This route's model catalog. Omission serves the installed catalog for the * route unchanged; an explicit list replaces it, each entry defaulting its * unset fields from the installed model of the same id. */ models?: PiAiModelProfile[] /** * Installed-catalog customizations by model id: each entry reshapes that * one model with the same fields a {@link models} entry takes, while the * rest of the catalog keeps serving untouched. Only meaningful on a catalog * route with no `models` list — `models` already replaces the catalog, so * an override beside it, on a route the catalog does not ship, or naming a * model the catalog does not describe is refused rather than skipped. */ modelOverrides?: Record<string, PiAiModelOverride> /** * pi-ai wire-compatibility switches defaulting every model on this route * whose protocol declares them; each model's own `compat` overrides per * field. What neither sets keeps the installed catalog entry's value, then * pi-ai's own detection. A switch no model on the route could read is * refused rather than left looking applied. */ compat?: PiAiCompatProfile /** * Context capacity for a model this route lists that neither the entry nor * the installed catalog sizes (default 1,000,000). A guess by construction, so * a deployment whose gateway serves smaller models corrects it here. */ defaultContextWindow?: number /** * Output capability for a model this route lists that neither the entry nor * the installed catalog sizes (default 128,000). This sizes the model; it * never becomes a per-request cap on its own. */ defaultMaxTokens?: number /** * Request modalities for a model this route lists that neither its entry's * {@link PiAiModelProfile.input} nor the installed catalog declares (default * `[text]`). A fallback like the capacities above, not an override: a * catalog model keeps the modalities the catalog records for it, and this * value never narrows one. A gateway serving vision models the catalog does * not describe declares `[text, image]` once here instead of on every entry. * Unlike an entry's list, this one may not be empty — nothing sits below it * to answer instead. */ defaultInput?: PiAiModality[] /** Provider request headers, validated against Fetch when the profile resolves; Harness attribution wins reserved names. */ headers?: Record<string, string> /** Provider-neutral pi-ai reasoning level. */ reasoning?: ModelThinkingLevel /** Token budgets used by reasoning providers that support them. */ thinkingBudgets?: ThinkingBudgets /** Prompt-cache retention preference. */ cacheRetention?: CacheRetention /** Streaming transport preference. */ transport?: Transport /** HTTP/provider SDK timeout in milliseconds. */ timeoutMs?: number /** WebSocket connection timeout in milliseconds. */ websocketConnectTimeoutMs?: number /** Maximum provider idle time while one stream read is outstanding. */ streamIdleTimeoutMs?: number /** * Maximum base64-encoded image payload per request. When a request's * accumulated images exceed it, the oldest images are replaced by text * placeholders until the request fits, so a long session keeps completing * requests instead of being rejected by a request-size cap. */ maxRequestImageBytes?: number /** * Maximum retained image occurrences per request. A request carrying more * fails with `IMAGE_OFFLOAD_REQUIRED` naming how many of the oldest * occurrences to offload. */ maxRequestImages?: number /** * Oldest occurrences offloaded per count overflow (default 10, capped at * {@link maxRequestImages}); an explicit value must not exceed it. Larger * steps rewrite the request prefix less often. */ imageOffloadCountQuantum?: number /** Fixed divisor of maxRequestImageBytes when allocating hard per-image budgets; independent of current image count. Default: 20. */ requestImageBudgetCount?: number /** Total-pixel budget for each deterministic inline request version. */ requestImagePixelBudget?: number /** Maximum width and height for each request image; omission uses the selected pi-ai model's resize limits. */ requestImageMaxDimension?: number /** * Hard per-image encoded-byte cap overriding the selected model's base64 budget. * The effective cap is the smaller of this value and the route's equal share of maxRequestImageBytes. * Omission uses the catalog budget converted to raw bytes, or 1 MiB without catalog metadata. */ requestImageMaxBytes?: number /** Provider-owned model-request retry policy; omission uses normal mode with five retries. */ retryPolicy?: RetryPolicyConfig }
- **[ast-signature-changed]** `packages/llm/llm-pi-ai/src/config.ts` — 签名变化: ResolvedPiAiProviderProfile
    旧: export interface ResolvedPiAiProviderProfile extends Omit<PiAiProviderProfile, 'apiKeyEnv' | 'retryPolicy' | 'models' | 'displayName'> { /** Harness route key and the `Models` collection key (the configuration dict key). */ provider: string /** Resolved display name for selectors and configuration surfaces. */ displayName: string /** Validated credential reference, when one is configured. */ apiKeyEnv?: CredentialRef /** Positive finite provider-idle interval after defaulting. */ streamIdleTimeoutMs: number /** Positive request-level base64 image payload bound after defaulting. */ maxRequestImageBytes: number /** Positive request-level retained image count bound after defaulting. */ maxRequestImages: number /** Positive count-overflow offload step, at most {@link maxRequestImages}, after defaulting. */ imageOffloadCountQuantum: number /** Positive total-pixel request-version budget after defaulting. */ requestImagePixelBudget: number /** Positive raw request-version byte target after defaulting; the smallest quality-ladder output is used when no quality fits. */ requestImageMaxBytes: number /** Immutable retry policy captured with this provider route. */ retryPolicy: ResolvedRetryPolicy /** * The pi-ai provider containing this route's serviceable models. Absent when * a stored route cannot be constructed; its configuration remains editable. */ piProvider?: Provider /** First model diagnostic, or the route failure when no model diagnostic is available. */ catalogError?: string /** Per-model failures reported before attempting a request. */ modelErrors: ReadonlyMap<string, string> /** * Per-request output caps this profile explicitly configured, by model id. * The seam materializes one only into a request that names no cap of its * own, so a catalog capability must not appear here. */ configuredMaxTokens: ReadonlyMap<string, number> }
    新: export interface ResolvedPiAiProviderProfile extends Omit<PiAiProviderProfile, 'apiKeyEnv' | 'retryPolicy' | 'models' | 'displayName' | 'requestImageMaxBytes'> { /** Harness route key and the `Models` collection key (the configuration dict key). */ provider: string /** Resolved display name for selectors and configuration surfaces. */ displayName: string /** Validated credential reference, when one is configured. */ apiKeyEnv?: CredentialRef /** Positive finite provider-idle interval after defaulting. */ streamIdleTimeoutMs: number /** Positive request-level base64 image payload bound after defaulting. */ maxRequestImageBytes: number /** Positive request-level retained image count bound after defaulting. */ maxRequestImages: number /** Positive count-overflow offload step, at most {@link maxRequestImages}, after defaulting. */ imageOffloadCountQuantum: number /** Positive fixed divisor of the aggregate image-byte budget after defaulting. */ requestImageBudgetCount: number /** Positive total-pixel request-version budget after defaulting. */ requestImagePixelBudget: number /** Configured hard per-image cap in raw encoded bytes, before the request budget is shared. */ maxImageBytes?: number /** Immutable retry policy captured with this provider route. */ retryPolicy: ResolvedRetryPolicy /** * The pi-ai provider containing this route's serviceable models. Absent when * a stored route cannot be constructed; its configuration remains editable. */ piProvider?: Provider /** First model diagnostic, or the route failure when no model diagnostic is available. */ catalogError?: string /** Per-model failures reported before attempting a request. */ modelErrors: ReadonlyMap<string, string> /** * Per-request output caps this profile explicitly configured, by model id. * The seam materializes one only into a request that names no cap of its * own, so a catalog capability must not appear here. */ configuredMaxTokens: ReadonlyMap<string, number> }
- **[ast-signature-changed]** `packages/llm/llm/src/message.ts` — 签名变化: SystemPromptMessageSource
    旧: export interface SystemPromptMessageSource { kind: 'system-prompt' }
    新: export interface SystemPromptMessageSource { kind: 'system-prompt' /** Exclusive guidance from this message onward; earlier messages keep their positions. */ readonly complete?: true /** Original admission supersedes all previously admitted sources; omission applies a delta. */ readonly reset?: true /** Source states referencing instruction and notice blocks; absent on legacy whole-prompt messages. */ readonly sections?: readonly SystemPromptSectionState[] }
- **[ast-signature-changed]** `packages/mcp/mcp-client/src/connection.ts` — 签名变化: startConnection
    旧: function(ctx:Context,config:Config,policy:ResolvedReconnectPolicy,status:McpStatusCell)
    新: function(ctx:Context,config:Config,policy:ResolvedReconnectPolicy,status:McpStatusCell,?oauth:McpOAuthCredentials)
- **[ast-signature-changed]** `packages/mcp/mcp-client/src/connection.ts` — 签名变化: bindingValue
    旧: var:{ config?: Config } | undefined
    新: var:{ config?: Config; grantId?: string } | undefined
- **[ast-signature-changed]** `packages/mcp/mcp-client/src/connection.ts` — 签名变化: lost
    旧: function(record:Generation,error:string)
    新: function(record:Generation,error:string,?reason:Error)
- **[ast-signature-changed]** `packages/mcp/mcp-client/src/tools.ts` — 签名变化: ToolBridgeOptions
    旧: export interface ToolBridgeOptions { serverName: string toolCallTimeoutMs: number /** Generation cancellation combined with each tool execution's signal. */ signal: AbortSignal /** * Remove secret values from tool-call failures before they reach callers. * @param text - transport or protocol failure text, or MCP `isError` result text. * @returns the text with secret values replaced. */ redact?: (text: string) => string }
    新: export interface ToolBridgeOptions { serverName: string toolCallTimeoutMs: number /** Generation cancellation combined with each tool execution's signal. */ signal: AbortSignal /** * Remove secret values from tool-call failures before they reach callers; * a failure keeps its `name` and `code`. * @param text - transport or protocol failure text, or MCP `isError` result text. * @returns the text with secret values replaced. */ redact?: (text: string) => string /** On-demand loading: the generation is published to this loader instead of the tool registry. */ loader?: McpToolLoader /** Registers the generation's tools and records them for the instance's status handle. */ registrar: McpToolRegistrar /** Supervised connection: lets a call the server refused for its session be sent once more after the reconnect. */ recovery?: McpCallRecovery }
- **[ast-signature-changed]** `packages/mcp/mcp-client/src/tools.ts` — 签名变化: McpToolRegistrationError
    旧: class()
    新: class(message:string,?options:ErrorOptions)
- **[ast-signature-changed]** `packages/mcp/mcp-client/src/tools.ts` — 签名变化: PreparedProjection
    旧: interface PreparedProjection { /** Canonical MCP value returned by execute before registry materialization. */ value: McpResult /** Synchronous output.render projection expected before finalization. */ fallback: ContentBlock[] /** Image-enriched or explicit-refusal projection prepared during execute. */ content: ContentBlock[] }
    新: interface PreparedProjection { /** Canonical MCP value returned by execute before registry materialization. */ value: McpResult /** Image-enriched or explicit-refusal projection prepared during execute. */ content: ContentBlock[] }
- **[ast-signature-changed]** `packages/mcp/mcp-client/src/status.ts` — 签名变化: McpConnectionStatusHandle
    旧: export interface McpConnectionStatusHandle { /** * The current status. * @returns the latest status the supervisor published. */ current(): McpConnectionStatus /** * The latest generation's cleanup result, independent of connection status. * @returns unconfirmed while a generation is open, or its recorded cleanup result. */ closure(): McpCloseResult /** * Observe status transitions. Callbacks run synchronously in publish order; * a throwing callback is contained and logged without affecting the * supervisor or other callbacks. * @param callback - invoked with each published status. * @returns the disposer removing this observer. */ onChange(callback: (status: McpConnectionStatus) => void | Promise<void>): () => void }
    新: export interface McpConnectionStatusHandle { /** * The current status. * @returns the latest status the supervisor published. */ current(): McpConnectionStatus /** * The latest generation's cleanup result, independent of connection status. * @returns unconfirmed while a generation is open, or its recorded cleanup result. */ closure(): McpCloseResult /** * Observe status transitions. Callbacks run synchronously in publish order; * a throwing callback is contained and logged without affecting the * supervisor or other callbacks. * @param callback - invoked with each published status. * @returns the disposer removing this observer. */ onChange(callback: (status: McpConnectionStatus) => void | Promise<void>): () => void /** * Whether this instance currently has one tool definition registered: a tool * of its current generation or, with on-demand loading, its loader tool or a * tool an Agent loaded. A generation swap, reconnection, or unload withdraws * the earlier definitions. * @param definition - tool definition to look up by identity. * @returns whether the definition is one of this instance's live registrations. */ registers(definition: ToolDefinition): boolean }
- **[ast-signature-changed]** `packages/mcp/mcp-client/src/types.ts` — 签名变化: McpConnectionStatus
    旧: export type McpConnectionStatus = | { state: 'closed'; result: McpCloseResult } | { state: 'waiting-credentials'; lastError: string } | { /** A connection attempt is in flight. */ state: 'connecting' /** Consecutive failed attempts in the current outage before this one; `0` on the first-ever attempt. */ attempt: number } | { /** Connected with the current tool generation registered. */ state: 'connected' /** Registered tools in the live generation. */ toolCount: number /** Epoch milliseconds when connect plus initial tool sync completed. */ connectedAt: number } | { /** Waiting out the backoff delay before the next reconnect attempt. */ state: 'reconnecting' /** Consecutive failed attempts in the current outage. */ attempt: number /** Attempt budget per outage from the resolved reconnect policy. */ maxAttempts: number /** Epoch milliseconds when the next attempt fires. */ nextRetryAtMs: number /** Most recent connection failure, as diagnostic text. */ lastError: string } | { /** * The supervisor stopped automatic attempts. `gave-up` * exhausted the per-outage attempt budget and unregistered the tools; * `reconnect-disabled` lost (or never made) the connection with reconnect * off; `unclosed-generation` blocks replacement because transport closure * or local cleanup is incomplete. */ state: 'failed' /** Which supervisor stop produced this terminal state. */ reason: 'gave-up' | 'reconnect-disabled' | 'unclosed-generation' /** Most recent connection failure, when one was observed. */ lastError?: string }
    新: export type McpConnectionStatus = | { state: 'closed'; result: McpCloseResult } | { /** A credential template names a missing value; the connection retries when a credential record changes. */ state: 'waiting-credentials' /** The resolution failure, as diagnostic text. */ lastError: string } | { /** An OAuth connection has no usable grant and waits for explicit authorization. */ state: 'waiting-authorization' /** Why the saved grant cannot be used. */ reason: McpAuthorizationReason /** The authorization failure, as diagnostic text. */ lastError: string } | { /** A connection attempt is in flight. */ state: 'connecting' /** Consecutive failed attempts in the current outage before this one; `0` on the first-ever attempt. */ attempt: number } | { /** Connected with the current tool generation registered. */ state: 'connected' /** Registered tools in the live generation. */ toolCount: number /** Epoch milliseconds when connect plus initial tool sync completed. */ connectedAt: number } | { /** Waiting out the backoff delay before the next reconnect attempt. */ state: 'reconnecting' /** Consecutive failed attempts in the current outage. */ attempt: number /** Attempt budget per outage from the resolved reconnect policy. */ maxAttempts: number /** Epoch milliseconds when the next attempt fires. */ nextRetryAtMs: number /** Most recent connection failure, as diagnostic text. */ lastError: string } | { /** * The supervisor stopped automatic attempts. `gave-up` * exhausted the per-outage attempt budget and unregistered the tools; * `reconnect-disabled` lost (or never made) the connection with reconnect * off; `unclosed-generation` blocks replacement because transport closure * or local cleanup is incomplete. */ state: 'failed' /** Which supervisor stop produced this terminal state. */ reason: 'gave-up' | 'reconnect-disabled' | 'unclosed-generation' /** Most recent connection failure, when one was observed. */ lastError?: string }
- **[ast-signature-changed]** `packages/mcp/mcp-manager/src/types.ts` — 签名变化: McpManagedServerView
    旧: export interface McpManagedServerView { /** The configured `servers` key or registered name; also the instance's `serverName` tool namespace. */ name: string /** Whether a configured or registered entry still exists; false for retained cleanup failures after removal. */ configured: boolean /** Current runtime status. */ status: McpManagedServerStatus }
    新: export interface McpManagedServerView { /** The latest explicit authorization attempt for an OAuth entry, until its owner is retired. */ authorization?: McpOAuthAttemptView /** The configured `servers` key or registered name; also the instance's `serverName` tool namespace. */ name: string /** Whether a configured or registered entry still exists; false for retained cleanup failures after removal. */ configured: boolean /** Current runtime status. */ status: McpManagedServerStatus }
- **[ast-signature-changed]** `packages/plan/plan-mode/src/types.ts` — 签名变化: PlanUnitState
    旧: export interface PlanUnitState { /** Logged plan mode. */ active: boolean /** The selection's target mode; null when no selection is outstanding. */ wanted: boolean | null /** The latest plan command awaiting its paired settlement. */ running: { commandId: CommandId; wanted: boolean } | null /** Active state recorded by the latest `request/header`, or null. */ activeAtLastHeader: boolean | null /** Whether a logged `plan/mode` has ever activated plan mode in this Session. */ entered: boolean }
    新: export interface PlanUnitState { /** Logged plan mode. */ active: boolean /** The selection's target mode; null when no selection is outstanding. */ wanted: boolean | null /** The latest plan command awaiting its paired settlement. */ running: { commandId: CommandId; wanted: boolean } | null /** Whether a logged `plan/mode` has ever activated plan mode in this Session. */ entered: boolean }
- **[ast-signature-changed]** `packages/ptc-runtime/ptc-runtime/src/types.ts` — 签名变化: PtcProgramFormat
    旧: export type PtcProgramFormat = 'function-body' | 'repl' | 'script'
    新: export type PtcProgramFormat = 'function-body' | 'repl' | 'script' | 'scoped-repl'
- **[ast-signature-changed]** `packages/ptc-runtime/ptc-runtime/src/types.ts` — 签名变化: PtcBindingErrorClass
    旧: export interface PtcBindingErrorClass { /** Constructor global and resulting `Error.name`; same portable identifier rule as {@link PtcBindingNamespace.global}. */ name: string /** * Non-empty own property for the member name. The portable exclusion set is * `RESERVED_ERROR_MEMBERS` plus dunder-form names (`__x__`, non-empty * middle), enforced identically by every backend; any other name — * identifiers or not — is accepted everywhere. */ memberNameProperty: string }
    新: export interface PtcBindingErrorClass { /** Constructor global and resulting `Error.name`; same identifier rule as {@link PtcBindingNamespace.global}. */ name: string /** * Non-empty own property for the member name, excluding `name`, `message`, * and `stack` (`RESERVED_ERROR_MEMBERS`). Other property names are accepted. */ memberNameProperty: string }
- **[ast-signature-changed]** `packages/ptc-runtime/ptc-runtime/src/types.ts` — 签名变化: PtcBindingNamespace
    旧: export interface PtcBindingNamespace { /** * The global identifier the program sees. Must match the LANGUAGE-PORTABLE * identifier subset `[A-Za-z_][A-Za-z0-9_]*` and no language's reserved * words, so the same namespace list works against every backend regardless * of `language` — a JS-only spelling like `$tools` is rejected by design, * not just by the Python backend. Names that satisfy the identifier rule but * name a backend-owned slot (`RESERVED_BINDING_GLOBALS`, e.g. `console`, * `__dsh_main__`) are also refused everywhere; see its declaration for the * exact set and why each entry is reserved. */ global: string /** The callable members, keyed by the exact name the program calls. */ functions: Record<string, PtcBindingFunction> /** Optional program-visible typed rejection contract for this namespace. */ errorClass?: PtcBindingErrorClass }
    新: export interface PtcBindingNamespace { /** * The global identifier the program sees. Must match `[A-Za-z_$][A-Za-z0-9_$]*` * and exclude ECMAScript keywords and strict-mode names (`RESERVED_BINDING_WORDS`). * Runtime output globals (`console`, `inspect`, `Image` in `RESERVED_BINDING_GLOBALS`) * are also refused. */ global: string /** The callable members, keyed by the exact name the program calls. */ functions: Record<string, PtcBindingFunction> /** Optional program-visible typed rejection contract for this namespace. */ errorClass?: PtcBindingErrorClass }
- **[ast-signature-changed]** `packages/ptc-runtime/ptc-runtime/src/types.ts` — 签名变化: PtcRunRequest
    旧: export interface PtcRunRequest { /** * The program source, in the runtime's {@link ../index.ts | language}. It * follows the provider's programFormat: an async function body supports * top-level `await` and `return`; REPL and Script programs support top-level * declarations, `await`, and a final expression, but not top-level `return`. * The Script provider lowers top-level await; its executionInstructions and * documentation define retained-binding semantics. The completion value * becomes {@link PtcRunResult.value}. */ program: string /** * Object-identity owner for optional in-memory state. Omission requests a fresh * environment. Consumers must await runtime.release(owner) when the owner ends. * Stateless providers ignore this field; retained state is never durable. */ stateOwner?: object /** Host functions exposed to the program, one global object per namespace. */ bindings: PtcBindingNamespace[] /** Working directory in the mounted filesystem and subprocess execution world. */ cwd?: string /** * Elapsed execution budget in milliseconds. Omission uses provider defaults; * null requests no deadline. Providers validate and cap numeric budgets or reject unsupported choices. */ timeoutMs?: number | null /** Resolved authority for this execution. Providers without confinement reject an explicit policy. */ sandboxPolicy?: SandboxExecutionPolicy /** * Abort the run: the runtime stops the program (hard, even mid-loop) and * resolves with a {@link PtcRunFailure} of kind `'abort'`. In-flight * binding calls are the CALLER's to settle — the runtime only stops asking. */ signal?: AbortSignal }
    新: export interface PtcRunRequest { /** * The program source, in the runtime's {@link ../index.ts | language}. It * follows the provider's programFormat: an async function body supports * top-level `await` and `return`; REPL (`repl`, `scoped-repl`) and Script programs support top-level * declarations, `await`, and a final expression, but not top-level `return`. * The Script provider lowers top-level await; its executionInstructions and * documentation define retained-binding semantics. The completion value * becomes {@link PtcRunResult.value}. */ program: string /** Discard the completion without JSON validation when true; omission preserves the completion value. */ discardCompletion?: boolean /** * Object-identity owner for optional in-memory state. Omission requests a fresh * environment. Consumers must await runtime.release(owner) when the owner ends. * Stateless providers ignore this field; retained state is never durable. */ stateOwner?: object /** Host functions exposed to the program, one global object per namespace. */ bindings: PtcBindingNamespace[] /** Working directory in the mounted filesystem and subprocess execution world. */ cwd?: string /** * Elapsed execution budget in milliseconds. Omission uses provider defaults; * null requests no deadline. Providers validate and cap numeric budgets or reject unsupported choices. */ timeoutMs?: number | null /** Resolved authority for this execution. Providers without confinement reject an explicit policy. */ sandboxPolicy?: SandboxExecutionPolicy /** * Abort the run: the runtime stops the program (hard, even mid-loop) and * resolves with a {@link PtcRunFailure} of kind `'abort'`. In-flight * binding calls are the CALLER's to settle — the runtime only stops asking. */ signal?: AbortSignal }
- **[ast-signature-changed]** `packages/ptc-runtime/ptc-runtime/src/types.ts` — 签名变化: PtcRunResult
    旧: export interface PtcRunResult { /** Applied file policy and observed denial, when the provider enforces file policy. */ sandbox?: PtcRunSandbox /** * The program's completion value (a return or final REPL/Script expression), when it ran to * completion and the value crossed the runtime's lossless-JSON boundary. * Invalid or over-limit completions fail the run instead of substituting a * rendered string; a failed or value-less run leaves this absent. */ value?: PtcJsonValue /** * Captured text. Each source channel preserves emission order; interleaving * across independent channels is backend-dependent. Bounded only as part of * the outer result. */ logs: string[] /** Present iff the run failed; see {@link PtcRunFailure} for the taxonomy. */ error?: PtcRunFailure }
    新: export interface PtcRunResult { /** Applied file policy and observed denial, when the provider enforces file policy. */ sandbox?: PtcRunSandbox /** * The program's completion value (a return or final REPL/Script expression), when it ran to * completion and the value crossed the runtime's lossless-JSON boundary. * Invalid or over-limit completions fail the run instead of substituting a * rendered string; a failed or value-less run leaves this absent. */ value?: PtcJsonValue /** * Captured text fragments retain their emitted line breaks. Concatenate adjacent text without separators. * Each source channel preserves emission order; interleaving * across independent channels is backend-dependent. Bounded only as part of * the outer result. */ output: PtcOutput[] /** Captured output or diagnostic text was truncated; execution still follows its normal completion, timeout and cancellation rules. */ outputTruncated?: boolean /** Present iff the run failed; see {@link PtcRunFailure} for the taxonomy. */ error?: PtcRunFailure }
- **[ast-signature-changed]** `packages/sandbox/sandbox/src/escalation.ts` — 签名变化: EscalationRequest
    旧: export interface EscalationRequest { /** The requested target mode (schema-pinned to {@link ESCALATION_TARGETS} when advertised). */ requestedMode: string /** The model's one-sentence reason, shown verbatim to the user inside the audit reason. */ justification: string /** The call's effective mode (session override ?? composition default); repeating it needs no approval. */ effectiveMode: SandboxMode /** The family's noun for the escalated action in user-facing texts (`command` for bash, `operation` for fs). */ subject: string }
    新: export interface EscalationRequest { /** The requested target mode (schema-pinned to {@link ESCALATION_TARGETS} when advertised). */ requestedMode: string /** The model's one-sentence reason, shown verbatim to the user inside the audit reason. */ justification: string /** The call's effective mode (session override ?? composition default); requesting it or a weaker mode needs no approval. */ effectiveMode: SandboxMode /** The family's noun for the escalated action in user-facing texts (`command` for bash, `operation` for fs). */ subject: string }
- **[ast-signature-changed]** `packages/experimental/im-session-commands/src/commands.ts` — 签名变化: receipt
    旧: var
    新: var:StoredCommandReceipt
- **[ast-signature-changed]** `packages/sdk/client/src/api.ts` — 签名变化: RunOptions
    旧: export interface RunOptions { /** Session id to run on; omitted mints a fresh session per call. */ sessionId?: string /** * Observe the input's Session-tree activity in wire order until completion. * The interval can include overlapping work from other inputs. */ onNotification?: (notification: HarnessNotification) => void }
    新: export interface RunOptions { /** Session id to run on; omitted mints a fresh session per call. */ sessionId?: string /** User time zone for a prompt: UTC or IANA Area/Location. Omitted: the runtime samples its process zone. Native commands record none. */ timeZone?: string /** * Observe the input's Session-tree activity in wire order until completion. * The interval can include overlapping work from other inputs. */ onNotification?: (notification: HarnessNotification) => void }
- **[ast-signature-changed]** `packages/experimental/environment` — 签名变化: waiter
    旧: var
    新: var:Waiter
- **[ast-signature-changed]** `packages/sdk/client/src/client.ts` — 签名变化: queryInput
    旧: function(client:HarnessClient,sessionId:string,input:string | SdkPromptContentBlock[])
    新: function(client:HarnessClient,sessionId:string,input:string | SdkPromptContentBlock[],?timeZone:string)
- **[ast-signature-changed]** `packages/sdk/protocol/src/types.ts` — 签名变化: SessionPromptParams
    旧: export interface SessionPromptParams { /** The SDK-side session id; an unknown id lazily creates the agent+session pair. */ sessionId: string /** The prompt content blocks, sent verbatim as the user message. */ contentBlocks: SdkPromptContentBlock[] }
    新: export interface SessionPromptParams { /** The SDK-side session id; an unknown id lazily creates the agent+session pair. */ sessionId: string /** The prompt content blocks, sent verbatim as the user message. */ contentBlocks: SdkPromptContentBlock[] /** User time zone for this prompt: UTC or IANA Area/Location. Omitted: the runtime samples its process zone for this prompt. */ timeZone?: string }
- **[ast-signature-changed]** `packages/sdk/protocol/src/types.ts` — 签名变化: SessionQueryParams
    旧: export interface SessionQueryParams { /** SDK-owned Session identity; an unknown id creates its Agent. */ sessionId: SessionId /** Ordered prompt blocks; a native command occupies its only text block and may accompany encoded images. */ contentBlocks: SdkPromptContentBlock[] }
    新: export interface SessionQueryParams { /** SDK-owned Session identity; an unknown id creates its Agent. */ sessionId: SessionId /** Ordered prompt blocks; a native command occupies its only text block and may accompany encoded images. */ contentBlocks: SdkPromptContentBlock[] /** User time zone for this prompt: UTC or IANA Area/Location. Omitted: the runtime samples its process zone for this prompt. */ timeZone?: string }
- **[ast-signature-changed]** `packages/sdk/protocol/src/types.ts` — 签名变化: SessionResumeParams
    旧: export interface SessionResumeParams { /** Persisted session identity; missing or already owned sessions are rejected. */ sessionId: string }
    新: export interface SessionResumeParams { /** Persisted session identity; missing or already owned sessions are rejected. */ sessionId: string /** Configured permission preset to persist before execution; omission retains saved permissions. */ permissionMode?: string }
- **[ast-signature-changed]** `packages/sdk/server/src/server.ts` — 签名变化: HarnessSdkJsonRpcServerOptions
    旧: export interface HarnessSdkJsonRpcServerOptions { /** Report max-token termination as an accepted result instead of an infrastructure error. */ maxTokensAsSuccess?: boolean }
    新: export interface HarnessSdkJsonRpcServerOptions { /** Report max-token termination as an accepted result instead of an infrastructure error. */ maxTokensAsSuccess?: boolean /** Runtime state that a liveness failure reports; without it the failure makes no statement about the runtime. */ runtime?: RuntimeObservation /** Longest `initialize` wait, in milliseconds, for startup work that finishes after Loader settlement; omission or `0` skips it. */ startupWaitMs?: number }
- **[ast-signature-changed]** `packages/session-query/session-query/src/cold-read.ts` — 签名变化: ColdSessionLog
    旧: export interface ColdSessionLog { /** Aliasing state of the persisted events; synthetic closers are locally owned. */ readonly eventState: SessionSeedEventState /** The stored header, fixed when the read handle opened. */ readonly header: SessionHeader /** Exact fork-inherited event count paired with {@link header}. */ readonly inheritedEventCount: SessionLogOffset /** Stored events plus deterministic in-memory closers for an interrupted final turn; nothing is written back. */ readonly events: SessionEvent[] }
    新: export interface ColdSessionLog { /** Aliasing state of the persisted events; synthetic closers are locally owned. */ readonly eventState: SessionSeedEventState /** The stored header, fixed when the read handle opened. */ readonly header: SessionHeader /** Exact fork-inherited event count paired with {@link header}. */ readonly inheritedEventCount: SessionLogOffset /** How many of {@link events} are stored; the rest are the synthetic interrupted-turn closers appended in memory. */ readonly persistedEventCount: SessionLogOffset /** Stored events plus deterministic in-memory closers for an interrupted final turn; nothing is written back. */ readonly events: SessionEvent[] }
- **[ast-signature-changed]** `packages/session-query/session-query/src/observation.ts` — 签名变化: SessionObservation
    旧: export interface SessionObservation extends Disposable { /** Whether the cut came from an attached Session or a retained preparation. */ readonly source: 'live' | 'prepared' /** Immutable Session identity metadata. */ readonly header: SessionHeader /** Exact fork-inherited event count paired with {@link header}. */ readonly inheritedEventCount: SessionLogOffsetType /** * Immutable contiguous events at {@link cursor}. A live observation * materializes this array on first read, so a consumer that reads only the * header, cursor, or projections never copies the log. */ readonly events: readonly SessionEvent[] /** Last observed event seq, or -1 for an empty log. */ readonly cursor: SessionSeqCursor /** Durable source revision for a cold prepared observation. */ readonly revision?: SessionPersistenceRevision /** Exact projection baseline at {@link cursor}, when the registry is mounted. */ readonly projections?: ProjectionSnapshot /** * Retain the same immutable cut for another Host owner. * @returns an independently disposable lease over this observation. */ retain(): SessionObservation }
    新: export interface SessionObservation extends Disposable { /** Whether the cut came from an attached Session or a retained preparation. */ readonly source: 'live' | 'prepared' /** Immutable Session identity metadata. */ readonly header: SessionHeader /** Exact fork-inherited event count paired with {@link header}. */ readonly inheritedEventCount: SessionLogOffsetType /** * Cold observations only: how many of {@link events} are stored, before the * interrupted-turn repairs the read appended in memory. A live observation * omits it; every live event is stored or drained before a sharing fork. */ readonly persistedEventCount?: SessionLogOffsetType /** * Immutable contiguous events at {@link cursor}. A live observation * materializes this array on first read, so a consumer that reads only the * header, cursor, or projections never copies the log. */ readonly events: readonly SessionEvent[] /** Last observed event seq, or -1 for an empty log. */ readonly cursor: SessionSeqCursor /** Durable source revision for a cold prepared observation. */ readonly revision?: SessionPersistenceRevision /** Exact projection baseline at {@link cursor}, when the registry is mounted. */ readonly projections?: ProjectionSnapshot /** * Retain the same immutable cut for another Host owner. * @returns an independently disposable lease over this observation. */ retain(): SessionObservation }
- **[ast-signature-changed]** `packages/session-query/session-query/src/observation.ts` — 签名变化: PreparedEntry
    旧: interface PreparedEntry { /** Stable service identity whose `stat` produced this revision; proxy references are not instance identities. */ readonly persistenceIdentity: symbol /** Durable revision observed by `stat` immediately before the log read. */ readonly revision: SessionPersistenceRevision /** Unpublished Session restored from the balanced log; never entered into the store. */ readonly session: Session /** Immutable balanced log (stored events plus in-memory interrupted-turn closers). */ readonly events: readonly SessionEvent[] /** Active observation leases; a pinned entry (`refs > 0`) is never evicted. */ refs: number }
    新: interface PreparedEntry { readonly persistedEventCount: SessionLogOffsetType /** Stable service identity whose `stat` produced this revision; proxy references are not instance identities. */ readonly persistenceIdentity: symbol /** Durable revision observed by `stat` immediately before the log read. */ readonly revision: SessionPersistenceRevision /** Unpublished Session restored from the balanced log; never entered into the store. */ readonly session: Session /** Immutable balanced log (stored events plus in-memory interrupted-turn closers). */ readonly events: readonly SessionEvent[] /** Active observation leases; a pinned entry (`refs > 0`) is never evicted. */ refs: number }
- **[ast-signature-changed]** `packages/web/web-deepseek-api` — 签名变化: unresolved
    旧: var
    新: function(capability:Capability,candidate:DeepSeekAuthUnresolved)
- **[ast-signature-changed]** `packages/session/session-format/src/types.ts` — 签名变化: SessionFormatHeader
    旧: export interface SessionFormatHeader extends SessionFormatJsonObject { readonly version: number readonly id: string readonly createdAt: number readonly cwd?: string readonly parentSession?: string readonly isSeeded: boolean readonly origin?: 'subagent' readonly delegationDepth: number readonly agentPreset?: string }
    新: export interface SessionFormatHeader extends SessionFormatJsonObject { readonly version: number readonly id: string readonly createdAt: number readonly cwd?: string readonly parentSession?: string readonly isSeeded: boolean readonly origin?: 'subagent' | 'side' readonly delegationDepth: number readonly agentPreset?: string }
- **[ast-signature-changed]** `packages/session/session-log-deepseek/src/types.ts` — 签名变化: DeepSeekSessionLogWireHeader
    旧: export interface DeepSeekSessionLogWireHeader { readonly version: number readonly id: string readonly createdAt: number readonly cwd?: string readonly parentSession?: string /** Exact inherited prefix length; absent for an unseeded Session. */ readonly seedLength?: number readonly origin?: 'subagent' readonly delegationDepth?: number readonly agentPreset?: string }
    新: export interface DeepSeekSessionLogWireHeader { readonly version: number readonly id: string readonly createdAt: number readonly cwd?: string readonly parentSession?: string /** Exact inherited prefix length; absent for an unseeded Session. */ readonly seedLength?: number readonly origin?: 'subagent' | 'side' readonly delegationDepth?: number readonly agentPreset?: string }
- **[ast-signature-changed]** `packages/session/session-persistence-jsonl/src/format.ts` — 签名变化: HeaderLine
    旧: interface HeaderLine { type: 'session' version: number id: SessionId createdAt: number cwd?: string parentSession?: SessionId isSeeded: boolean origin?: 'subagent' delegationDepth: number agentPreset?: string }
    新: interface HeaderLine { type: 'session' version: number id: SessionId createdAt: number cwd?: string parentSession?: SessionId isSeeded: boolean origin?: SessionOrigin delegationDepth: number agentPreset?: string }
- **[ast-signature-changed]** `packages/mcp/mcp-client/src/diagnostic.ts` — 签名变化: redactSecrets
    旧: function(schema:z<never>,value:unknown)
    新: function(text:string,secrets:Iterable<string>)
- **[ast-signature-changed]** `packages/subagent/subagent/src/types.ts` — 签名变化: SubagentStartRequest
    旧: export interface SubagentStartRequest { /** Initial child directory; relative paths resolve against the parent's current directory. Omitted inherits that directory at start. */ readonly cwd?: string /** * Independent preset id; omission joins the parent's current generation. * Requires a provider with `capabilities.agentPreset` that does not inherit * parent context. */ readonly agentPreset?: string /** Optional short display label persisted with a session-backed child. */ readonly label?: string /** Content delivered as the child's user message. */ readonly prompt: ContentBlock[] /** * The spawning agent. Its effective directory supplies the default cwd; * in-process children retain its origin, lineage, and delegation depth. */ readonly parent: Agent /** * Cancellation signal from the spawning context (the tool's `exec.signal`). * This is the canonical cancellation channel both before and after startup: * a provider rejects `start()` after cleaning partial resources when it * fires before the run is published, and cancels the published run's * remaining turn work when it fires afterward. */ readonly signal: AbortSignal /** * Optional host-Agent provider, model, reasoning-effort, and output-token * overrides. Requires {@link SubagentCapabilities.agentOptions}; in-process * providers merge them over the parent Agent's options when they create the * child, while the DSH SDK provider merges them over its instance defaults * before initializing the separate child runtime. */ readonly agentOptions?: AgentOptions /** * Object-rooted JSON Schema within `assertObjectJsonSchema`'s enforced subset. Start rejects * unsupported schemas or providers without the capability. Data must be plain host-realm JSON; * a successful child returns the matching value as {@link SubagentResult.structured}. */ readonly outputSchema?: ObjectJsonSchema /** * Optional absolute delegation-depth cap for the child being started: its * computed depth must be less than or equal to this non-negative safe * integer. Requires {@link SubagentCapabilities.depthLimit}; rejected at * start otherwise. */ readonly maxDepth?: number }
    新: export interface SubagentStartRequest { /** Initial child directory; relative paths resolve against the parent's current directory. Omitted inherits that directory at start. */ readonly cwd?: string /** * Independent preset id; omission joins the parent's current generation. * Requires a provider with `capabilities.agentPreset` that does not inherit * parent context. */ readonly agentPreset?: string /** Optional short display label persisted with a session-backed child. */ readonly label?: string /** Initial task; local continuable children record it as a message from the parent agent. */ readonly prompt: ContentBlock[] /** * The spawning agent. Its effective directory supplies the default cwd; * in-process children retain its origin, lineage, and delegation depth. */ readonly parent: Agent /** * Cancellation signal from the spawning context (the tool's `exec.signal`). * This is the canonical cancellation channel both before and after startup: * a provider rejects `start()` after cleaning partial resources when it * fires before the run is published, and cancels the published run's * remaining turn work when it fires afterward. */ readonly signal: AbortSignal /** * Optional host-Agent provider, model, reasoning-effort, and output-token * overrides. Requires {@link SubagentCapabilities.agentOptions}; in-process * providers resolve them against the parent's current model choice and * output-token limit, while the DSH SDK provider merges them over its instance defaults * before initializing the separate child runtime. */ readonly agentOptions?: AgentOptions /** * Object-rooted JSON Schema within `assertObjectJsonSchema`'s enforced subset. Start rejects * unsupported schemas or providers without the capability. Data must be plain host-realm JSON; * a successful child returns the matching value as {@link SubagentResult.structured}. */ readonly outputSchema?: ObjectJsonSchema /** * Optional absolute delegation-depth cap for the child being started: its * computed depth must be less than or equal to this non-negative safe * integer. Requires {@link SubagentCapabilities.depthLimit}; rejected at * start otherwise. */ readonly maxDepth?: number }
- **[ast-signature-changed]** `packages/subagent/subagent/src/types.ts` — 签名变化: ContinuableCreateSpec
    旧: export interface ContinuableCreateSpec { /** * Completed-turn prefix of the parent's log to seed the child session with, * or absent for a fresh child. Same durable contract as * `CreateAgentOptions.seed`: contiguous from seq 0, lossless JSON, balanced. */ readonly seed?: readonly SessionEvent[] }
    新: export interface ContinuableCreateSpec { /** * Unmodified completed-turn prefix of the parent's log, contiguous from seq * 0 with lossless JSON and balanced steps and turns; absent for a fresh child. * The manager uses its length as the fork cut and stores the prefix as * supplied, so a transformed prefix would diverge from the parent history. */ readonly seed?: readonly SessionEvent[] }
- **[ast-signature-changed]** `packages/subagent/subagent/src/descriptor.ts` — 签名变化: ContinuableSubagentDescriptorInput
    旧: export type ContinuableSubagentDescriptorInput = Omit<ContinuableSubagentDescriptorData, 'version'>
    新: export type ContinuableSubagentDescriptorInput = Pick<ContinuableSubagentDescriptorData, 'mode' | 'provider' | 'label'>
- **[ast-signature-changed]** `packages/subagent/subagent/src/error.ts` — 签名变化: SubagentError
    旧: class(message:string,code:string,?options:ErrorOptions)
    新: class(message:string,code:SubagentErrorCode,?options:ErrorOptions)
- **[ast-signature-changed]** `packages/mcp/mcp-client/src/oauth.ts` — 签名变化: information
    旧: var
    新: var:StoredOAuthClientInformation | undefined
- **[ast-signature-changed]** `packages/test-support/client-runtime/src/context-menu.ts` — 签名变化: contextMenuHook
    旧: function(open:(target: Target, point: MenuPoint) => void)
    新: function(open:(target: Target, point: MenuPoint, opener?: string) => void)
- **[ast-signature-changed]** `packages/test-support/session-snapshot/src/harness.ts` — 签名变化: HarvestedLog
    旧: export interface HarvestedLog { /** The recorded session id (header `id`). */ id: string /** Session creation time (header `createdAt`) — the child-ordering key. */ createdAt: number /** The parent session id, if this log is a subagent child (header `parentSession`). */ parentSession?: string /** The full `.jsonl` file content. */ content: string }
    新: export interface HarvestedLog { /** The recorded session id (header `id`). */ id: string /** Session creation time (header `createdAt`) — the child-ordering key. */ createdAt: number /** The creating session id, if this log is a subagent child or side conversation (header `parentSession`). */ parentSession?: string /** The full `.jsonl` file content. */ content: string }
- **[ast-signature-changed]** `packages/test-support/session-snapshot/src/normalize.ts` — 签名变化: tokenizeSessionFixtureCwd
    旧: function(rawLog:string)
    新: function(rawLog:string,?workspaceCwd:string)
- **[ast-signature-changed]** `packages/fs/tool-fs` — 签名变化: ParsedConfig
    旧: export interface ParsedConfig { /** Absolute config path. */ readonly path: string /** The TypeScript parse result. */ readonly parsed: ts.ParsedCommandLine }
    新: type ParsedConfig = Required<Omit<Config, 'applyPatch'>> & Pick<Config, 'applyPatch'>
- **[ast-signature-changed]** `packages/mcp/mcp-client/src/oauth.ts` — 签名变化: discovery
    旧: var
    新: var:OAuthDiscoveryState | undefined
- **[ast-signature-changed]** `packages/web/tool-web/src/search.ts` — 签名变化: applyWebSearchTool
    旧: function(ctx:Context,maxResults:number,maxQueries:number,summaryMaxChars:number,timeoutMs:number,fetchEnabled:boolean)
    新: function(ctx:Context,maxResults:number,maxQueries:number,summaryMaxChars:number,timeoutMs:number,fetchOffered:(scope: AssembleContext['scope']) => boolean)
- **[ast-signature-changed]** `packages/web/web-deepseek-api/src/fetch.ts` — 签名变化: DeepSeekFetchApiOptions
    旧: export interface DeepSeekFetchApiOptions { /** Ordered authentication sources of the fetch; `/fetch` is appended to the base of the source sent. */ auth: DeepSeekWebAuth /** Settings that endpoint failures of the fetch name. */ guidance: DeepSeekWebGuidance }
    新: export interface DeepSeekFetchApiOptions { /** Ordered authentication sources of the fetch, each bound to the Fetch endpoint its credential is sent to. */ auth: DeepSeekWebAuth /** Settings that endpoint failures of the fetch name. */ guidance: DeepSeekWebGuidance }
- **[ast-signature-changed]** `packages/web/web-deepseek-api/src/search.ts` — 签名变化: DeepSeekSearchApiOptions
    旧: export interface DeepSeekSearchApiOptions { /** Ordered authentication sources of the search; `/search` is appended to the base of the source sent. */ auth: DeepSeekWebAuth /** Settings that endpoint failures of the search name. */ guidance: DeepSeekWebGuidance /** Results requested per search, from 1 through 50; a smaller request bound wins. */ count: number /** Most Search requests this provider starts in any one-second window. */ requestsPerSecond: number /** Read the user question that triggered the search; undefined or blank sends none. */ originalQuestion?: () => string | undefined }
    新: export interface DeepSeekSearchApiOptions { /** Ordered authentication sources of the search, each bound to the Search endpoint its credential is sent to. */ auth: DeepSeekWebAuth /** Settings that endpoint failures of the search name. */ guidance: DeepSeekWebGuidance /** Results requested per search, from 1 through 50; a smaller request bound wins. */ count: number /** Most Search requests this provider starts in any one-second window. */ requestsPerSecond: number /** Read the user question that triggered the search; undefined or blank sends none. */ originalQuestion?: () => string | undefined }
- **[ast-signature-changed]** `packages/web/web-search-deepseek/src/provider.ts` — 签名变化: DeepSeekSearchProviderOptions
    旧: export interface DeepSeekSearchProviderOptions { /** * Resolve the DeepSeek account token for one search endpoint. A token takes * precedence over every API key and is sent only as `x-dsh-auth-token`; * `undefined` selects API-key authentication. */ resolveAccountToken?: (endpoint: string) => Promise<string | undefined> /** Invalidate the exact account token rejected by HTTP 401; failures must not replace the search error. */ rejectAccountToken?: (token: string) => Promise<void> /** Literal DeepSeek API key; when present it wins over {@link resolveApiKey}. */ apiKey?: string /** Resolve the current DeepSeek API key for one search operation. */ resolveApiKey?: () => Promise<string | undefined> /** Credential reference named by missing-credential diagnostics. */ apiKeyEnv?: CredentialRef /** Endpoint base; `/messages` is appended. */ baseURL: string /** Anthropic-format model name. */ model: string /** `anthropic-version` header value. */ apiVersion: string /** Upper bound on generated tokens for the Messages request. */ maxTokens: number /** Maximum `web_search` server-tool uses per request. */ maxUses: number /** * Record the exact secret-free request immediately before dispatch. A throw * prevents dispatch so model-visible auxiliary input cannot escape logging. */ recordRequest?: (request: DeepSeekSearchLlmRequest) => void }
    新: export interface DeepSeekSearchProviderOptions { /** * Release the credential `ctx.deepseekAuth` binds to one search endpoint: the account sign-in in a * conversation the account bills, otherwise the referenced API key. A released credential takes * precedence over the literal {@link apiKey} and is sent only through its headers. An account * sign-in is invalidated through `reject` after HTTP 401; a failure of that invalidation is * contained, and the search reports the HTTP rejection. Its `revoked` signal ends the search when * the account signs out. `undefined` selects the literal key. */ authorize?: (endpoint: string, signal?: AbortSignal) => Promise<SearchAuth | undefined> /** Literal DeepSeek API key, sent when {@link authorize} releases no credential. */ apiKey?: string /** Credential reference named by missing-credential diagnostics. */ apiKeyEnv?: CredentialRef /** Endpoint base; `/messages` is appended. */ baseURL: string /** Anthropic-format model name. */ model: string /** `anthropic-version` header value. */ apiVersion: string /** Upper bound on generated tokens for the Messages request. */ maxTokens: number /** Maximum `web_search` server-tool uses per request. */ maxUses: number /** * Record the exact secret-free request immediately before dispatch. A throw * prevents dispatch so model-visible auxiliary input cannot escape logging. */ recordRequest?: (request: DeepSeekSearchLlmRequest) => void }
- **[ast-signature-changed]** `packages/web/web-search-deepseek/src/provider.ts` — 签名变化: resolveCredential
    旧: function(resolve:() => Promise<string | undefined>,?signal:AbortSignal)
    新: function(resolve:() => Promise<T>,?signal:AbortSignal)
- **[ast-signature-changed]** `packages/util/values` — 签名变化: hasPlainPrototype
    旧: function(value:object)
    新: function(value:unknown)
- **[ast-signature-changed]** `packages/workflow/workflow/src/types.ts` — 签名变化: WorkflowResult
    旧: export interface WorkflowResult { /** The script's return value (host JSON data; `null` for no return). */ value: unknown /** Why the run settled. */ stopReason: WorkflowStopReason /** The failure message (present iff `stopReason` is not `completed`). */ error?: string /** * How many `agent()` calls the run accepted over its whole lifetime. On a * graceful settlement this is the script-side count (calls still queued for * a concurrency slot included); on a termination path (cancellation or * process failure) it degrades to the host-observed count — calls queued * inside a terminated script are unknowable then. */ agentsStarted: number }
    新: export interface WorkflowResult { /** The script's return value (host JSON data; `null` for no return). */ value: unknown /** Why the run settled. */ stopReason: WorkflowStopReason /** The failure message (present iff `stopReason` is not `completed`). */ error?: string /** * The code of the fatal {@link WorkflowError} that ended an `error` run; * absent when the script's own exception or the engine runtime ended it. */ errorCode?: WorkflowErrorCode /** * How many `agent()` calls the run accepted over its whole lifetime. On a * graceful settlement this is the script-side count (calls still queued for * a concurrency slot included); on a termination path (cancellation or * process failure) it degrades to the host-observed count — calls queued * inside a terminated script are unknowable then. */ agentsStarted: number }
- **[ast-signature-changed]** `packages/workflow/workflow/src/types.ts` — 签名变化: WorkflowResultInfo
    旧: export interface WorkflowResultInfo { /** Why the run settled. */ stopReason: WorkflowStopReason /** The failure message (present iff `stopReason` is not `completed`). */ error?: string /** How many `agent()` calls the run accepted (see {@link WorkflowResult.agentsStarted}). */ agentsStarted: number }
    新: export interface WorkflowResultInfo { /** Why the run settled. */ stopReason: WorkflowStopReason /** The failure message (present iff `stopReason` is not `completed`). */ error?: string /** The fatal code that ended an `error` run (see {@link WorkflowResult.errorCode}). */ errorCode?: WorkflowErrorCode /** How many `agent()` calls the run accepted (see {@link WorkflowResult.agentsStarted}). */ agentsStarted: number }
- **[ast-signature-changed]** `packages/workspace/workspace/src/entity.ts` — 签名变化: WorkspaceEntityHost
    旧: export interface WorkspaceEntityHost { /** * Resolve the open `workspaces` table. * @returns the table; throws while the registry has not started yet. */ table(): KvTable<WorkspaceId, WorkspaceRecord> /** * Validate an already-accounted session, preserving ownership when its fully * qualified cwd cannot resolve because a path component is missing. * @param id - Session already present in this workspace's candidate account. * @param path - Workspace's stored canonical directory. * @returns whether the candidate remains a member. */ candidateMatches(id: SessionId, path: string): boolean /** * Read one stored session header for attach validation. * @param id - The session whose header to read. * @returns the header; rejects when session persistence is absent or holds * no session with this id. */ readSessionHeader(id: SessionId): Promise<SessionHeader> /** * Publish a successfully validated canonical cwd to the projection index. * @param id - Validated session id. * @param path - Canonical existing directory from the immutable header cwd. */ rememberSessionPath(id: SessionId, path: string): void }
    新: export interface WorkspaceEntityHost { /** * Resolve the open `workspaces` table. * @returns the table; throws while the registry has not started yet. */ table(): KvTable<WorkspaceId, WorkspaceRecord> /** * Validate an already-accounted session, preserving ownership when its fully * qualified cwd cannot resolve because a path component is missing. * @param id - Session already present in this workspace's candidate account. * @param path - Workspace's stored canonical directory. * @returns whether the candidate remains a member. */ candidateMatches(id: SessionId, path: string): boolean /** * Read one stored session header for attach validation. * @param id - The session whose header to read. * @returns the header; rejects when session persistence is absent or holds * no session with this id. */ readSessionHeader(id: SessionId): Promise<SessionHeader> /** * Read the indexed header of a session that {@link candidateMatches} accepted. * @param id - Session currently returned by `sessionIds`. * @returns the immutable indexed header. */ sessionHeader(id: SessionId): SessionHeader /** * Publish a successfully validated canonical cwd to the projection index. * @param id - Validated session id. * @param path - Canonical existing directory from the immutable header cwd. */ rememberSessionPath(id: SessionId, path: string): void }
- **[ast-signature-changed]** `packages/workspace/workspace/src/types.ts` — 签名变化: Workspace
    旧: export interface Workspace { /** Stable record id (generated uuid). */ readonly id: WorkspaceId /** * Canonical directory path: the `fs.realpath` of the path given at create * time (trailing slashes, `..`, and symlinks all resolved). Never rewritten * afterwards, even when the directory disappears (see {@link status}). */ readonly path: string /** Display title. Defaults to the final path segment, or a filesystem root's own spelling; duplicates are allowed. */ readonly title: string /** ISO-8601 creation instant, stamped at create and never rewritten. */ readonly createdAt: string /** ISO-8601 instant of the last durable mutation (create counts as one). */ readonly updatedAt: string /** * Header-validated sessions in manually owned order: a new session is * prepended at attach, explicit reordering goes through * `insertSessionBefore`, and activity never reorders. The durable candidate * account is filtered synchronously: missing headers, invalid cwd values, * and canonical cwd mismatches are never returned. A fully qualified cwd * whose realpath or directory stat fails with ENOENT preserves an existing * candidate, including a dangling symlink; other filesystem failures do not. * A subsequent mutation prunes filtered candidates, not missing-directory * candidates. This does not admit new sessions or recreate directories. */ readonly sessionIds: readonly SessionId[] /** * Replace the display title durably. * @param title - New title; any string, duplicates across workspaces allowed. * @returns resolution after durability. */ setTitle(title: string): Promise<void> /** * Prepend a session to this workspace's candidate account. An already * accounted id resolves without writing, aside from the durable * filtered-candidate prune every accepted mutation performs. A new id's * live or persisted * header cwd must resolve to an existing directory equal to {@link path}; * unknown ids, missing or invalid cwd values, and mismatches reject without * writing. * @param sessionId - The session to record. * @returns resolution after durability. */ attachSession(sessionId: SessionId): Promise<void> /** * Move an accounted session within the manual order, DOM-insertBefore-like: * with an anchor the session lands before it, without one it appends to the * end. Only the moved id changes position. A session or anchor absent from * the account rejects without writing; a move to the current position * resolves without writing, aside from the durable filtered-candidate * prune every accepted mutation performs; decided on the domain write * chain. * @param sessionId - The accounted session to move. * @param beforeSessionId - Accounted anchor to insert before; omitted appends. * @returns resolution after durability. */ insertSessionBefore(sessionId: SessionId, beforeSessionId?: SessionId): Promise<void> /** * Remove a session from this workspace's account. Idempotent: an id not on * the account resolves without writing, aside from the durable * filtered-candidate prune every accepted mutation performs; decided on * the domain write chain like attach. Never touches the session's own stored log. * @param sessionId - The session to remove. * @returns resolution after durability. */ detachSession(sessionId: SessionId): Promise<void> /** * Live directory check, uncached: whether {@link path} currently exists and * is a directory. A missing directory never mutates the record — the * directory may only be temporarily moved. * @returns `'ok'` when the directory exists, `'missing-dir'` otherwise. */ status(): Promise<'ok' | 'missing-dir'> }
    新: export interface Workspace { /** Stable record id (generated uuid). */ readonly id: WorkspaceId /** * Canonical directory path: the `fs.realpath` of the path given at create * time (trailing slashes, `..`, and symlinks all resolved). Never rewritten * afterwards, even when the directory disappears (see {@link status}). */ readonly path: string /** Display title. Defaults to the final path segment, or a filesystem root's own spelling; duplicates are allowed. */ readonly title: string /** ISO-8601 creation instant, stamped at create and never rewritten. */ readonly createdAt: string /** ISO-8601 instant of the last durable mutation (create counts as one). */ readonly updatedAt: string /** * Header-validated sessions in manually owned order: a new session is * prepended at attach, explicit reordering goes through * `insertSessionBefore`, and activity never reorders. The durable candidate * account is filtered synchronously: missing headers, invalid cwd values, * and canonical cwd mismatches are never returned. A fully qualified cwd * whose realpath or directory stat fails with ENOENT preserves an existing * candidate, including a dangling symlink; other filesystem failures do not. * A subsequent mutation prunes filtered candidates, not missing-directory * candidates. This does not admit new sessions or recreate directories. */ readonly sessionIds: readonly SessionId[] /** * List the stored headers of the current members. * @returns a new array with one header per entry of {@link sessionIds}, in the same order. */ getSessionHeaders(): readonly SessionHeader[] /** * Replace the display title durably. * @param title - New title; any string, duplicates across workspaces allowed. * @returns resolution after durability. */ setTitle(title: string): Promise<void> /** * Prepend a session to this workspace's candidate account. An already * accounted id resolves without writing, aside from the durable * filtered-candidate prune every accepted mutation performs. A new id's * live or persisted * header cwd must resolve to an existing directory equal to {@link path}; * unknown ids, missing or invalid cwd values, and mismatches reject without * writing. * @param sessionId - The session to record. * @returns resolution after durability. */ attachSession(sessionId: SessionId): Promise<void> /** * Move an accounted session within the manual order, DOM-insertBefore-like: * with an anchor the session lands before it, without one it appends to the * end. Only the moved id changes position. A session or anchor absent from * the account rejects without writing; a move to the current position * resolves without writing, aside from the durable filtered-candidate * prune every accepted mutation performs; decided on the domain write * chain. * @param sessionId - The accounted session to move. * @param beforeSessionId - Accounted anchor to insert before; omitted appends. * @returns resolution after durability. */ insertSessionBefore(sessionId: SessionId, beforeSessionId?: SessionId): Promise<void> /** * Remove a session from this workspace's account. Idempotent: an id not on * the account resolves without writing, aside from the durable * filtered-candidate prune every accepted mutation performs; decided on * the domain write chain like attach. Never touches the session's own stored log. * @param sessionId - The session to remove. * @returns resolution after durability. */ detachSession(sessionId: SessionId): Promise<void> /** * Live directory check, uncached: whether {@link path} currently exists and * is a directory. A missing directory never mutates the record — the * directory may only be temporarily moved. * @returns `'ok'` when the directory exists, `'missing-dir'` otherwise. */ status(): Promise<'ok' | 'missing-dir'> }
- **[ast-signature-changed]** `packages/experimental/cua/src/access-types.ts` — 签名变化: CuaSystemPermissionState
    旧: export type CuaSystemPermissionState = { platform: 'darwin' accessibility: boolean screenRecording: boolean helper: CuaPermissionProcess parent: CuaPermissionProcess /** Application macOS reports as responsible for the helper, captured at startup; absent when it cannot be identified. */ launchApplication?: { name: string; path: string; icon?: string | undefined } | undefined } | { platform: 'win32' sessionLocked: boolean | null captureAvailable: boolean elevated: boolean helper: CuaPermissionProcess }
    新: export type CuaSystemPermissionState = { platform: 'darwin' accessibility: boolean screenRecording: boolean helper: CuaPermissionProcess parent: CuaPermissionProcess /** Application macOS reports as responsible for the helper, captured at startup; absent when it cannot be identified. */ launchApplication?: { name: string; path: string; icon?: string | undefined } | undefined } | { platform: 'windows' sessionLocked: boolean | null captureAvailable: boolean elevated: boolean helper: Omit<CuaPermissionProcess, 'pid'> }
- **[ast-signature-changed]** `packages/experimental/liveshare/src/host/relay-authority.ts` — 签名变化: RelayAuthority
    旧: export interface RelayAuthority { /** * Whether one Relay admission still stands for one viewer. * @param shareId - Share the viewer was admitted to. * @param viewer - Identity the Relay asserted. * @returns True while that identity is still admitted. */ viewerAdmitted(shareId: string, viewer: ShareRpcActor): boolean /** * Forget one share's held authority after the worker reconnected it. * @param shareId - Share the worker reconnected. */ forgetRelayAccess(shareId: string): void /** * Fence off one share's held authority and release the work admitted against it. * @param shareId - Share whose authority ended. */ invalidateRelayAccess(shareId: string): void /** * Adopt one Relay's statement of a share's access. * @param shareId - Share the frame describes. * @param state - Parsed access-state frame. */ applyRelayAccess(shareId: string, state: ShareAccessStateFrame): void /** * Read one share's authority from its Relay and adopt what it states. * @param share - Share to read. * @param signal - Cancellation of the forwarded request. * @returns The snapshot that was adopted, or an unavailable read. */ readRelayAuthority(share: OwnerShare, signal?: AbortSignal): Promise<RelayAuthorityRead> /** * Refresh one share's authority at request ingress, throwing when it cannot be read. * @param shareId - Share to refresh. * @param signal - Cancellation of the forwarded request. */ refreshRelayAccess(shareId: string, signal?: AbortSignal): Promise<void> /** * The tier this host may still drive one share with, or undefined when it may not. * @param shareId - Share the execution arrived through. * @returns The tier, or undefined when the share is gone, past its deadline, or not yet reported. */ drivableModeOf(shareId: string): ViewerSessionMode | undefined }
    新: export interface RelayAuthority { /** * Whether one Relay admission still stands for one viewer. * @param shareId - Share the viewer was admitted to. * @param viewer - Identity the Relay asserted. * @returns True while that identity is still admitted. */ viewerAdmitted(shareId: string, viewer: ShareRpcActor): boolean /** * Forget one share's held authority after the worker reconnected it. * @param shareId - Share the worker reconnected. */ forgetRelayAccess(shareId: string): void /** * Fence off one share's held authority and release the work admitted against it. * @param shareId - Share whose authority ended. * @param stopTurn - Whether the turn this share started is stopped too; a withdrawn share is, a * refused one is not, because the owner's own turn there keeps running. */ invalidateRelayAccess(shareId: string, options?: { readonly stopTurn?: boolean }): void /** * Adopt one Relay's statement of a share's access. * @param shareId - Share the frame describes. * @param state - Parsed access-state frame. */ applyRelayAccess(shareId: string, state: ShareAccessStateFrame): void /** * Read one share's authority from its Relay and adopt what it states. * @param share - Share to read. * @param signal - Cancellation of the forwarded request. * @returns The adopted snapshot, or a read that ended the share's work or changed nothing. */ readRelayAuthority(share: OwnerShare, signal?: AbortSignal): Promise<RelayAuthorityRead> /** * Refresh one share's authority at request ingress, throwing when it cannot be read. * @param shareId - Share to refresh. * @param signal - Cancellation of the forwarded request. */ refreshRelayAccess(shareId: string, signal?: AbortSignal): Promise<void> /** * The tier this host may still drive one share with, or undefined when it may not. * @param shareId - Share the execution arrived through. * @returns The tier, or undefined when the share is gone, past its deadline, or not yet reported. */ drivableModeOf(shareId: string): ViewerSessionMode | undefined }
- **[ast-signature-changed]** `packages/experimental/liveshare/src/host/relay-authority.ts` — 签名变化: invalidateRelayAccess
    旧: function(shareId:string)
    新: function(shareId:string,options:{ readonly stopTurn?: boolean })
- **[ast-signature-changed]** `packages/experimental/liveshare/src/host/tunnel-supervision.ts` — 签名变化: TunnelSupervisionDeps
    旧: export interface TunnelSupervisionDeps { /** Host context, read for the optional title services the reconcile step uses. */ readonly ctx: Context /** Relay transport owned by this share host; absent callers use the module transport. */ readonly relayFetch?: RelayFetch /** Shares this host publishes; registration replay walks them. */ readonly ownerShares: Map<string, OwnerShare> /** Relay rows this host stopped but has not deleted. */ readonly pendingRemovals: Map<string, PendingRelayRemoval> /** This owner instance's id, carried by every registration. */ readonly instanceId: string /** Subjects this deployment admits to every share. */ readonly allowedSubjectIds: readonly string[] /** Owner identity fields every registration carries, when this host has an identity. */ readonly ownerContext: { readonly ownerProviderId?: string; readonly ownerTenantId?: string } /** This host's own identity, used when a credential carries no name. */ readonly ownerIdentity: IdentityActor | undefined /** Relay authority reads and adopted state. */ readonly relay: RelayAuthority /** The viewer reader, answered for forwarded requests. */ readonly viewerRead: () => ViewerReadService /** Tell remote access that reader answers may have changed. */ readonly accessChanged: () => void /** Stop whatever turn one share's Session is running. */ readonly cancelShareTurn: (shareId: string) => void /** Reconcile one Session's sandbox after a share stopped or expired. */ readonly reconcileSourceAccess: (sessionId: string) => void /** Stop child work whose grant is narrowed or removed. */ readonly cancelChildTurns: (shareId: string, viewer?: ShareRpcActor) => void /** Whether this host has been disposed. */ readonly disposed: () => boolean /** Owner credential file, written when a Relay reports a horizon. */ readonly ownerCredentialFile: string /** Credential this host holds now. */ readonly storedCredential: () => StoredOwnerCredential | undefined /** Replace the credential this host holds. */ readonly setStoredCredential: (credential: StoredOwnerCredential) => void /** Persist this host's owner state. */ readonly persistOwnerState: () => Promise<void> }
    新: export interface TunnelSupervisionDeps { /** Host context, read for the optional title services the reconcile step uses. */ readonly ctx: Context /** Relay transport owned by this share host; absent callers use the module transport. */ readonly relayFetch?: RelayFetch /** Shares this host publishes; registration replay walks them. */ readonly ownerShares: Map<string, OwnerShare> /** Relay rows this host stopped but has not deleted. */ readonly pendingRemovals: Map<string, PendingRelayRemoval> /** This owner instance's id, carried by every registration. */ readonly instanceId: string /** Subjects this deployment admits to every share. */ readonly allowedSubjectIds: readonly string[] /** Owner identity fields every registration carries, when this host has an identity. */ readonly ownerContext: { readonly ownerProviderId?: string; readonly ownerTenantId?: string } /** This host's own identity, used when a credential carries no name. */ readonly ownerIdentity: IdentityActor | undefined /** Relay authority reads and adopted state. */ readonly relay: RelayAuthority /** The viewer reader, answered for forwarded requests. */ readonly viewerRead: () => ViewerReadService /** Tell remote access that reader answers may have changed. */ readonly accessChanged: () => void /** Stop the turn that admitted share-viewer input for one share's Session. */ readonly cancelShareTurn: (shareId: string) => void /** Reconcile one Session's sandbox after a share stopped or expired. */ readonly reconcileSourceAccess: (sessionId: string) => void /** Stop child work whose grant is narrowed or removed. */ readonly cancelChildTurns: (shareId: string, viewer?: ShareRpcActor) => void /** Whether this host has been disposed. */ readonly disposed: () => boolean /** Owner credential file, written when a Relay reports a horizon. */ readonly ownerCredentialFile: string /** Credential this host holds now. */ readonly storedCredential: () => StoredOwnerCredential | undefined /** Replace the credential this host holds. */ readonly setStoredCredential: (credential: StoredOwnerCredential) => void /** Persist this host's owner state. */ readonly persistOwnerState: () => Promise<void> }
- **[ast-signature-changed]** `packages/experimental/liveshare/src/host/tunnel-supervision.ts` — 签名变化: TunnelSupervision
    旧: export interface TunnelSupervision { /** * Send one command to the gateway worker, starting it when it is not running. * @param command - Command the worker carries out. */ send(command: TunnelWorkerInput): void /** * Wait for one registration to settle. * @param shareId - Share the registration named. * @param timeoutMs - Longest wait before the registration is reported as timed out. * @returns The worker's settlement for that registration. */ waitForShare(shareId: string, timeoutMs: number): Promise<{ ok: boolean; error?: string }> /** * Build the worker's registration for one owner share. * @param share - Share or throwaway registration to publish. * @param credential - Credential captured by the operation. * @returns The registration payload. */ shareSpec(share: ShareRegistrationSource, credential: StoredOwnerCredential | undefined): TunnelShareSpec /** * Arm the cancellation that stops a share's running turn the moment the share expires. * @param share - Share to arm or re-arm. */ scheduleShareExpiry(share: OwnerShare): void /** * Disarm the deadline of a share that is no longer published. * @param shareId - Share whose deadline is disarmed. */ clearShareExpiry(shareId: string): void /** * Delete the Relay rows this host still owes. */ flushPendingRemovals(): Promise<void> /** Arm the next attempt for the rows still owed, or disarm when none are left. */ armPendingRemovalRetry(): void /** * Delete one share's row from the Relay that carries it. * @param relay - Relay base URL the row belongs to. * @param shareId - Share whose row is deleted. * @param gatewayToken - Management token the Relay authorizes the deletion with. * @returns True when the Relay removed the row, or already carried none. */ deleteRelayRow(relay: string, shareId: string, gatewayToken: string): Promise<boolean> /** * Refresh every share's recorded title from the Session's own title fold. */ reconcileShareTitles(): Promise<void> /** * Per-Relay facts this host has learned. * @param relay - Relay address the facts describe. * @returns The facts for that normalized address. */ factsFor(relay: string): { supportsCredentials?: boolean; claim?: ClaimOutcome } /** * Ask the Relay whether it binds owner identity, and what horizon it grants the credential held. * @param relay - Relay base URL to probe. */ probeRelayCredentialSupport(relay: string): Promise<void> /** * Bind this host's existing shares to its verified identity. * @param relay - Normalized Relay address the credential was issued for. * @param credential - Credential captured by the operation, absent when the host is unverified. * @returns How many shares this pass bound and how many were already bound to this identity. */ claimOwnedShares(relay: string, credential: string | undefined): Promise<ClaimOutcome> /** * Credential currently usable for one Relay address. * @param relay - Relay address the credential was bound to. * @param credential - Credential this host holds. * @returns The credential, or undefined when this host does not judge it usable there. */ credentialForRelay(relay: string, credential: StoredOwnerCredential | undefined): string | undefined /** * Credential stored for one Relay address, whether or not this host still judges it unexpired. * @param relay - Relay address the credential was bound to. * @returns The credential, or undefined when none is stored for that address. */ claimableCredentialForRelay(relay: string): string | undefined /** * Register this host's shares for one Relay address again when they are not connected. * @param relay - Normalized Relay address the credential was issued for. * @param credential - Credential just committed for that address. */ reregisterOfflineShares(relay: string, credential: StoredOwnerCredential): void /** * Check that one Relay answers at all. * @param relay - Relay address to check. * @returns The anonymous connectivity result. */ probeRelayConnectivity(relay: string): Promise<RelayConnectivityView> /** * Register one throwaway share to check whether this host may publish. * @param relay - Relay address to probe. * @param share - Throwaway registration to carry. * @returns The Relay's decision about this host's credential. */ probeRelayPublish(relay: string, share: Omit<TunnelShareSpec, 'shareId'>): Promise<RelayPublishView> /** * Owner identity state for one Relay address, without exposing the credential itself. * @param relay - Relay address to report. * @param extra - Renewal or claim facts to include. * @param credential - Credential this host holds. * @returns The owner identity status. */ ownerIdentityStatus( relay: string, extra: { readonly renewed?: boolean; readonly claim?: ClaimOutcome }, credential: StoredOwnerCredential | undefined, ): OwnerIdentityStatus /** * Stop the worker and release every timer and pending registration this module holds. * @param closeViewer - Releases the viewer reader at its point in the shutdown order. */ dispose(closeViewer: () => void): Promise<void> }
    新: export interface TunnelSupervision { /** * Send one command to the gateway worker, starting it when it is not running. * @param command - Command the worker carries out. */ send(command: TunnelWorkerInput): void /** * Wait for one registration to settle. * @param shareId - Share the registration named. * @param timeoutMs - Longest wait before the registration is reported as timed out. * @returns The worker's settlement for that registration. */ waitForShare(shareId: string, timeoutMs: number): Promise<{ ok: boolean; error?: string }> /** * Build the worker's registration for one owner share. * @param share - Share or probe registration to build. * @param credential - Credential captured by the operation. * @returns The registration payload. */ shareSpec(share: ShareRegistrationSource, credential: StoredOwnerCredential | undefined): TunnelShareSpec /** * Arm the cancellation that stops a share's running turn the moment the share expires. * @param share - Share to arm or re-arm. */ scheduleShareExpiry(share: OwnerShare): void /** * Disarm the deadline of a share that is no longer published. * @param shareId - Share whose deadline is disarmed. */ clearShareExpiry(shareId: string): void /** * Delete the Relay rows this host still owes. */ flushPendingRemovals(): Promise<void> /** Arm the next attempt for the rows still owed, or disarm when none are left. */ armPendingRemovalRetry(): void /** * Delete one share's row from the Relay that carries it. * @param relay - Relay base URL the row belongs to. * @param shareId - Share whose row is deleted. * @param gatewayToken - Management token the Relay authorizes the deletion with. * @returns True when the Relay removed the row, or already carried none. */ deleteRelayRow(relay: string, shareId: string, gatewayToken: string): Promise<boolean> /** * Refresh every share's recorded title from the Session's own title fold. */ reconcileShareTitles(): Promise<void> /** * Per-Relay facts this host has learned. * @param relay - Relay address the facts describe. * @returns The facts for that normalized address. */ factsFor(relay: string): { supportsCredentials?: boolean; claim?: ClaimOutcome } /** * Ask the Relay whether it binds owner identity, and what horizon it grants the credential held. * @param relay - Relay base URL to probe. */ probeRelayCredentialSupport(relay: string): Promise<void> /** * Bind this host's existing shares to its verified identity. * @param relay - Normalized Relay address the credential was issued for. * @param credential - Credential captured by the operation, absent when the host is unverified. * @returns How many shares this pass bound and how many were already bound to this identity. */ claimOwnedShares(relay: string, credential: string | undefined): Promise<ClaimOutcome> /** * Credential currently usable for one Relay address. * @param relay - Relay address the credential was bound to. * @param credential - Credential this host holds. * @returns The credential, or undefined when this host does not judge it usable there. */ credentialForRelay(relay: string, credential: StoredOwnerCredential | undefined): string | undefined /** * Credential stored for one Relay address, whether or not this host still judges it unexpired. * @param relay - Relay address the credential was bound to. * @returns The credential, or undefined when none is stored for that address. */ claimableCredentialForRelay(relay: string): string | undefined /** * Register this host's shares for one Relay address again when they are not connected. * @param relay - Normalized Relay address the credential was issued for. * @param credential - Credential just committed for that address. */ reregisterOfflineShares(relay: string, credential: StoredOwnerCredential): void /** * Check that one Relay answers at all. * @param relay - Relay address to check. * @returns The anonymous connectivity result. */ probeRelayConnectivity(relay: string): Promise<RelayConnectivityView> /** * Ask the Relay whether this host may publish one share, before registering it. * @param relay - Relay address to probe. * @param share - Registration this host would publish. * @returns The Relay's decision about this host's credential and the share's gateway token. */ probeRelayPublish(relay: string, share: Omit<TunnelShareSpec, 'shareId'>): Promise<RelayPublishView> /** * Owner identity state for one Relay address, without exposing the credential itself. * @param relay - Relay address to report. * @param extra - Renewal or claim facts to include. * @param credential - Credential this host holds. * @returns The owner identity status. */ ownerIdentityStatus( relay: string, extra: { readonly renewed?: boolean; readonly claim?: ClaimOutcome }, credential: StoredOwnerCredential | undefined, ): OwnerIdentityStatus /** * Stop the worker and release every timer and pending registration this module holds. * @param closeViewer - Releases the viewer reader at its point in the shutdown order. */ dispose(closeViewer: () => void): Promise<void> }
- **[ast-signature-changed]** `packages/experimental/liveshare/src/host/source-access.ts` — 签名变化: SourceAccessDeps
    旧: export interface SourceAccessDeps { /** Host context carrying the optional Agent, filesystem, tool, and sandbox services. */ readonly ctx: Context /** Shares this host publishes. */ readonly ownerShares: Map<string, OwnerShare> /** Children this host created, whose turns a narrowed grant ends. */ readonly forks: ForkRegistry /** Reads of the Relay's authority over one share. */ readonly relay: RelayAuthority /** Whether this host has been disposed. */ readonly disposed: () => boolean /** Tell remote access that reader answers may have changed. */ readonly accessChanged: () => void /** * Whether one tool execution belongs to a turn a share viewer started. * * The source layer confines those turns and leaves an owner-started one on the deployment's tools, so * this is the per-execution authority both the guard and the replacements read. */ readonly confinedExecution: (execution: ForkToolExecution) => boolean }
    新: export interface SourceAccessDeps { /** Host context carrying the optional Agent, filesystem, tool, and sandbox services. */ readonly ctx: Context /** Shares this host publishes. */ readonly ownerShares: Map<string, OwnerShare> /** Children this host created, whose turns a narrowed grant ends. */ readonly forks: ForkRegistry /** Reads of the Relay's authority over one share. */ readonly relay: RelayAuthority /** Whether this host has been disposed. */ readonly disposed: () => boolean /** Tell remote access that reader answers may have changed. */ readonly accessChanged: () => void /** * Whether one tool execution belongs to a turn a share viewer started. * * The source layer confines those turns and leaves an owner-started one on the deployment's tools, so * this is the per-execution authority both the guard and the replacements read. */ readonly confinedExecution: (execution: ForkToolExecution) => boolean /** * Whether the turn one Session is running was started by a share viewer. * * A grant that ends stops the work it admitted, not the owner's own work: the same recorded turn * origin the sandbox reads decides whether there is anything of the share's to stop. */ readonly turnIsViewerDriven: (sessionId: string) => boolean }
- **[ast-signature-changed]** `packages/experimental/liveshare/src/host/source-access.ts` — 签名变化: SourceAccess
    旧: export interface SourceAccess { /** * Install the access layer one source Session of a share needs. * @param share - Share the layer is being installed for. * @param sessionId - Source Session of that share the layer confines. * @param ready - The announced agent's own scope and session, when the caller has them. * @param trigger - Where this attempt came from, named in the diagnostic a refusal logs. * @returns What this attempt did. */ apply( share: OwnerShare, sessionId: string, ready?: { readonly context: Context; readonly session: Session }, trigger?: WriteAccessTrigger, ): Promise<WriteAccessOutcome> /** * Whether one source Session of a share carries a usable confined access layer right now. * @param shareId - Share the request arrived through. * @param sessionId - Source Session asked about. * @returns True only while the layer is installed and confined. */ confined(shareId: string, sessionId: string): boolean /** * Why one source Session of a share is not confined for driving, or undefined while it is. * @param shareId - Share the question is asked about. * @param sessionId - Source Session asked about. * @returns The refusal code, or undefined while that source Session is confined for this share. */ confinementRefusal(shareId: string, sessionId: string): string | undefined /** * The recorded installation's own refusal code for one source Session. * @param shareId - Share whose source Session is asked about. * @param sessionId - Source Session asked about. * @returns The refusal, or undefined when none was recorded. */ refusalOf(shareId: string, sessionId: string): string | undefined /** * Stop child work whose grant is being narrowed or removed. * @param shareId - Share whose children are stopped. * @param viewer - Only this viewer's children, when one grant ended. */ cancelChildTurns(shareId: string, viewer?: ShareRpcActor): void /** * The recorded child may use only tools its share currently permits. * @param childSessionId - Child whose tool is being judged. * @param tool - Tool name the call names. * @returns True while the child may run that tool. */ childToolAuthorized(childSessionId: string, tool: string): boolean /** * Stop whatever turn one share's Session is running, when the share stops driving it. * * The host records only whether a turn was viewer-started, not which viewer admitted it, so it cannot * tell a revoked viewer's turn from the owner's: a share that ends its grant stops the running turn * itself. * @param shareId - Share whose capability just ended. */ cancelShareTurn(shareId: string): void /** * Make the Session's layer match its shares after one of them stopped, expired, or changed tier. * * A Session whose shares are all inactive loses its layer, which restores the Session's own tools; a * Session whose shares no longer need the bounded write is re-installed read-only. * @param sessionId - Session whose published shares changed. */ reconcileSessionAccess(sessionId: string): void /** * Prepare one share's source Session for driving, waiting only for the activation it needs. * @param sessionId - Session one published share names. * @param trigger - Where this preparation came from. */ prepareSourceSession(sessionId: string, trigger: WriteAccessTrigger): Promise<void> /** * Start preparing one share's source Session, at most once at a time, without waiting for it. * @param shareId - Share one reader just asked about. */ prepareSourceForReader(shareId: string): void /** * The paths one tool call names, as every enforcement installation in this host reads them. * @param execution - The call being judged. * @returns The paths it names, or nothing when they cannot be established. */ forkToolPaths(execution: ForkToolExecution): ForkToolPaths }
    新: export interface SourceAccess { /** * Install the access layer one source Session of a share needs. * @param share - Share the layer is being installed for. * @param sessionId - Source Session of that share the layer confines. * @param ready - The announced agent's own scope and session, when the caller has them. * @param trigger - Where this attempt came from, named in the diagnostic a refusal logs. * @returns What this attempt did. */ apply( share: OwnerShare, sessionId: string, ready?: { readonly context: Context; readonly session: Session }, trigger?: WriteAccessTrigger, ): Promise<WriteAccessOutcome> /** * Whether one source Session of a share carries a usable confined access layer right now. * @param shareId - Share the request arrived through. * @param sessionId - Source Session asked about. * @returns True only while the layer is installed and confined. */ confined(shareId: string, sessionId: string): boolean /** * Why one source Session of a share is not confined for driving, or undefined while it is. * @param shareId - Share the question is asked about. * @param sessionId - Source Session asked about. * @returns The refusal code, or undefined while that source Session is confined for this share. */ confinementRefusal(shareId: string, sessionId: string): string | undefined /** * The recorded installation's own refusal code for one source Session. * @param shareId - Share whose source Session is asked about. * @param sessionId - Source Session asked about. * @returns The refusal, or undefined when none was recorded. */ refusalOf(shareId: string, sessionId: string): string | undefined /** * Stop child work whose grant is being narrowed or removed. * @param shareId - Share whose children are stopped. * @param viewer - Only this viewer's children, when one grant ended. */ cancelChildTurns(shareId: string, viewer?: ShareRpcActor): void /** * The recorded child may use only tools its share currently permits. * @param childSessionId - Child whose tool is being judged. * @param tool - Tool name the call names. * @returns True while the child may run that tool. */ childToolAuthorized(childSessionId: string, tool: string): boolean /** * Stop whatever turns one share's source Sessions are running, when the share stops driving them. * * The host records whether each turn was started by a share viewer, so a turn the owner started keeps * running when a grant ends. A turn this host cannot attribute is stopped, because it may be the work * the ended grant admitted. Each source Session is judged on its own origin record. * @param shareId - Share whose capability just ended. */ cancelShareTurn(shareId: string): void /** * Make the Session's layer match its shares after one of them stopped, expired, or changed tier. * * A Session whose shares are all inactive loses its layer, which restores the Session's own tools; a * Session whose shares no longer need the bounded write is re-installed read-only. * @param sessionId - Session whose published shares changed. */ reconcileSessionAccess(sessionId: string): void /** * Prepare one share's source Session for driving, waiting only for the activation it needs. * @param sessionId - Session one published share names. * @param trigger - Where this preparation came from. */ prepareSourceSession(sessionId: string, trigger: WriteAccessTrigger): Promise<void> /** * Start preparing one share's source Session, at most once at a time, without waiting for it. * @param shareId - Share one reader just asked about. */ prepareSourceForReader(shareId: string): void /** * The paths one tool call names, as every enforcement installation in this host reads them. * @param execution - The call being judged. * @returns The paths it names, or nothing when they cannot be established. */ forkToolPaths(execution: ForkToolExecution): ForkToolPaths }
- **[ast-signature-changed]** `packages/experimental/liveshare/src/host/owner-types.ts` — 签名变化: OwnerShare
    旧: export interface OwnerShare { readonly shareId: string /** * Every source Session this share serves, primary first. * * The first entry is the Session the Relay registers and the viewer page opens first; read it through * `primarySessionIdOf` rather than keeping a second id field. The share's tier, fork switch, lifetime, * ACL, and exposed endpoints apply to all sources, and a viewer sees each source plus its own forks. */ readonly sessionIds: readonly string[] readonly sessionTitle: string readonly accessMode: 'open' | 'selected' readonly link: string /** Relay base URL this share was published to; an owner override never rewrites existing shares. */ readonly relay: string readonly gatewayToken: string readonly allowedSubjectIds: readonly string[] readonly access?: ShareAccessSummary readonly revision: number readonly createdAt: string /** ISO time after which the Relay denies viewers; absent means the share never expires. */ readonly expiresAt?: string /** * Whether an admitted viewer may fork this share; false unless the owner turned it on. * * Independent of the tier: forking is its own switch, so a view-tier share may allow it and a * writable one may refuse it. */ allowsFork: boolean /** * Which of the two tiers this share carries, as the owner chose it. * * `view` reads the source session and drives its loop inside the granted workspace without writing * it; `write` also modifies the files inside that workspace. */ sessionMode: ViewerSessionMode /** * Plugin endpoints this share exposes to its viewers, grouped by declaring plugin. * * Absent means the owner exposed none: the endpoints plugins offer stay refused. A selection grants * nothing on its own — the `share-viewer` policy intersects it with the plugin's live declaration. */ readonly viewerPlugins?: readonly ViewerPluginPolicy[] /** Whether every installed plugin's methods are open; absent reads as none. */ readonly viewerPluginAccess?: ViewerPluginAccess online: boolean }
    新: export interface OwnerShare { readonly shareId: string /** * Every source Session this share serves, primary first. * * The first entry is the Session the Relay registers and the viewer page opens first; read it through * `primarySessionIdOf` rather than keeping a second id field. The share's tier, fork switch, lifetime, * ACL, and exposed endpoints apply to all sources, and a viewer sees each source plus its own forks. */ readonly sessionIds: readonly string[] readonly sessionTitle: string readonly accessMode: 'open' | 'selected' readonly link: string /** Relay base URL this share was published to; an owner override never rewrites existing shares. */ readonly relay: string readonly gatewayToken: string readonly allowedSubjectIds: readonly string[] readonly access?: ShareAccessSummary readonly revision: number readonly createdAt: string /** ISO time after which the Relay denies viewers; absent means the share never expires. */ readonly expiresAt?: string /** * Whether an admitted viewer may fork this share; false unless the owner turned it on. * * Independent of the tier: forking is its own switch, so a view-tier share may allow it and a * writable one may refuse it. */ allowsFork: boolean /** * Which of the two tiers this share carries, as the owner chose it. * * `view` reads the source session and drives its loop inside the granted workspace without writing * it; `write` also modifies the files inside that workspace. */ sessionMode: ViewerSessionMode /** * Plugin endpoints this share exposes to its viewers, grouped by declaring plugin. * * Absent means the owner exposed none: the endpoints plugins offer stay refused. A selection grants * nothing on its own — the `share-viewer` policy intersects it with the plugin's live declaration. */ readonly viewerPlugins?: readonly ViewerPluginPolicy[] /** Whether every installed plugin's methods are open; absent reads as none. */ readonly viewerPluginAccess?: ViewerPluginAccess /** True while the worker has stopped automatically reconnecting this offline share. Not persisted. */ reconnectStopped?: boolean online: boolean }
- **[ast-signature-changed]** `packages/jobs/jobs/src/view.ts` — 签名变化: JobView
    旧: export interface JobView { /** The registry-issued id (`<kind>-<short-uuid>`). */ readonly id: JobId /** * The producer kind the job was registered with: a Host-registered * `JobKind`, carried as an open string because a browser bundle or a Remote * codec sees only the `JobKindMap` merges its own program compiles. */ readonly kind: string /** The producer-supplied one-line label. */ readonly label: string /** Owning session; absent for an unowned job, which every caller can see. */ readonly owner?: SessionId /** Producer-owned cap for complete model-facing notices and reads, in UTF-8 bytes. */ readonly outputLimitBytes?: number /** Current lifecycle state. */ readonly status: JobStatus /** The producer's live progress line (`3/10`, the current phase); cleared at settlement. */ readonly progress?: string /** Terminal reason (`exit code: 3`); a recorded kill reason is merged in. */ readonly detail?: string /** Epoch ms when the job was registered. */ readonly startedAt: number /** Epoch ms when the job settled; absent while live. */ readonly finishedAt?: number /** * The output ring's absolute coordinates and the complete-stream files * behind it. `total` is the offset the next chunk starts at (0 while * nothing was written); `earliest` is the oldest retained byte, greater * than zero exactly when retention dropped the head. `spillPaths` lists the * spill files the job's pull sources currently keep, in source order and * deduplicated, and is absent while no source keeps one: it outlives any * chunk, so a reader below `earliest` can still name where the bytes went. */ readonly output: { readonly total: number; readonly earliest: number; readonly spillPaths?: readonly string[] } }
    新: export interface JobView { /** The registry-issued id (`<kind>-<short-uuid>`). */ readonly id: JobId /** * The producer kind the job was registered with: a Host-registered * `JobKind`, carried as an open string because a browser bundle or a Remote * codec sees only the `JobKindMap` merges its own program compiles. */ readonly kind: string /** The producer-supplied one-line label. */ readonly label: string /** Owning session; absent for an unowned job, which every caller can see. */ readonly owner?: SessionId /** Producer-owned cap for complete model-facing notices and reads, in UTF-8 bytes. */ readonly outputLimitBytes?: number /** Current lifecycle state. */ readonly status: JobStatus /** The producer's live progress line (`3/10`, the current phase); cleared at settlement. */ readonly progress?: string /** Terminal reason (`exit code: 3`); a recorded kill reason is merged in. */ readonly detail?: string /** Exit code of the process the job ran, once settled, for a producer that reports one. */ readonly exitCode?: number /** Epoch ms when the job was registered. */ readonly startedAt: number /** Epoch ms when the job settled; absent while live. */ readonly finishedAt?: number /** * The output ring's absolute coordinates and the complete-stream files * behind it. `total` is the offset the next chunk starts at (0 while * nothing was written); `earliest` is the oldest retained byte, greater * than zero exactly when retention dropped the head. `spillPaths` lists the * spill files the job's pull sources currently keep, in source order and * deduplicated, and is absent while no source keeps one: it outlives any * chunk, so a reader below `earliest` can still name where the bytes went. */ readonly output: { readonly total: number; readonly earliest: number; readonly spillPaths?: readonly string[] } }
- **[ast-signature-changed]** `packages/llm/token-meter/src/projection.ts` — 签名变化: ContextBreakdownProjection
    旧: export interface ContextBreakdownProjection { /** Heuristic tokens of the last nonempty surviving system prompt in surface order; 0 when none exists. */ systemTokens: number /** Heuristic tokens of the newest request envelope's tool schemas; 0 before any request. */ toolsTokens: number /** Heuristic tokens of every other visible surface node, including superseded system prompts. */ messageTokens: number }
    新: export interface ContextBreakdownProjection { /** Heuristic tokens of all nonempty surviving system messages; 0 when none exists. */ systemTokens: number /** Heuristic tokens of the newest request envelope's tool schemas; 0 before any request. */ toolsTokens: number /** Heuristic tokens of every other visible surface node. */ messageTokens: number }
- **[ast-signature-changed]** `packages/schedule/schedule/src/types.ts` — 签名变化: ScheduleDeliveryReceipt
    旧: export interface ScheduleDeliveryReceipt { /** Canonical UTC target of the delivered occurrence. */ readonly scheduledAt: string /** Canonical UTC time sampled after Session persistence acknowledged delivery. */ readonly deliveredAt: string /** Identity of the delivered message, shared by tasks in one recurring batch. */ readonly messageId: MessageId /** Session that durably accepted the delivered message. */ readonly targetSessionId: SessionId }
    新: export interface ScheduleDeliveryReceipt { /** * Canonical UTC occurrence target for timed delivery, or the time sampled after target resolution and before * enqueue for manual and source delivery; those deliveries do not change the task's scheduled occurrence. */ readonly scheduledAt: string /** Canonical UTC time sampled after Session persistence acknowledged delivery. */ readonly deliveredAt: string /** Identity of the delivered message, shared by tasks in one recurring batch. */ readonly messageId: MessageId /** Session that durably accepted the delivered message. */ readonly targetSessionId: SessionId }
- **[ast-signature-changed]** `packages/schedule/schedule/src/types.ts` — 签名变化: ScheduleDeliveryRecord
    旧: export interface ScheduleDeliveryRecord extends ScheduleDeliveryReceipt { /** Prompt sent for this occurrence; unavailable for legacy receipts. */ readonly prompt?: string }
    新: export interface ScheduleDeliveryRecord extends ScheduleDeliveryReceipt { /** * Stored task instruction snapshot for this occurrence, excluding delivery-added framing and source data; * unavailable for legacy receipts. */ readonly prompt?: string }
- **[ast-signature-changed]** `packages/experimental/cua/src/application-types.ts` — 签名变化: CuaApplicationGrant
    旧: export interface CuaApplicationGrant { /** Native identity digest admitted from the helper or validated profile configuration. */ id: CuaApplicationId /** Application label presented when the decision was made. */ name: string /** Canonical executable path for display and icons; absent when the operating system cannot provide it. */ executablePath?: string | undefined }
    新: export interface CuaApplicationGrant { /** Native identity digest admitted from the helper or validated profile configuration. */ id: CuaApplicationId /** Application label presented when the decision was made. */ name: string /** Canonical executable path for display and icons; absent when the operating system cannot provide it. */ executablePath?: string | undefined /** Native icon lookup target; a Windows Shell parsing name or file path. Absent providers use executablePath. */ iconPath?: string | undefined }
- **[config-field-type-changed]** `config:@deepseek-ai/dsh-agent-preset-registry` — 配置字段类型变化: default: string -> ?string
- **[config-field-type-changed]** `config:@deepseek-ai/dsh-client-connection` — 配置字段类型变化: recovery: ?ConnectionRecoveryConfig -> ?Volatile<ConnectionRecoveryConfig>
- **[config-field-type-changed]** `config:@deepseek-ai/dsh-client-shortcuts` — 配置字段类型变化: stopSequenceMs: number -> Volatile<number>
- **[config-field-type-changed]** `config:@deepseek-ai/dsh-client-ui-account-notifications` — 配置字段类型变化: notificationPollIntervalMs: number -> Volatile<number>
- **[config-field-type-changed]** `config:@deepseek-ai/dsh-client-ui-settings-models` — 配置字段类型变化: credentialOnboarding: boolean -> Volatile<boolean>
- **[config-field-type-changed]** `config:@deepseek-ai/dsh-client-ui-sidebar-documentpreview` — 配置字段类型变化: office: { -> Volatile<OfficeLimits>
- **[config-field-type-changed]** `config:@deepseek-ai/dsh-client-ui-sidebar-documentpreview` — 配置字段类型变化: excel: { -> Volatile<ExcelLimits>
- **[config-field-type-changed]** `config:@deepseek-ai/dsh-mcp-manager` — 配置字段类型变化: reconnect: ReconnectConfig -> ?ReconnectConfig

## info

- **[package-added]** `packages/account/deepseek-account` — 新增包
- **[package-added]** `packages/account/deepseek-auth` — 新增包
- **[package-added]** `packages/client/config` — 新增包
- **[package-added]** `packages/client/remote-connection` — 新增包
- **[package-added]** `packages/client/script-realm` — 新增包
- **[package-added]** `packages/client/script-realm-iframe` — 新增包
- **[package-added]** `packages/client/ui-action-cards` — 新增包
- **[package-added]** `packages/client/ui-connector-account` — 新增包
- **[package-added]** `packages/client/ui-creation-recommendations` — 新增包
- **[package-added]** `packages/client/ui-plugin-recommendations` — 新增包
- **[package-added]** `packages/client/ui-responsive` — 新增包
- **[package-added]** `packages/client/ui-session-panel` — 新增包
- **[package-added]** `packages/client/ui-session-status` — 新增包
- **[package-added]** `packages/connector/cli-account` — 新增包
- **[package-added]** `packages/connector/dingtalk` — 新增包
- **[package-added]** `packages/connector/feishu` — 新增包
- **[package-added]** `packages/connector/linear` — 新增包
- **[package-added]** `packages/connector/notion` — 新增包
- **[package-added]** `packages/connector/tencent-docs` — 新增包
- **[package-added]** `packages/connector/tencent-meeting` — 新增包
- **[package-added]** `packages/connector/upstream-skills` — 新增包
- **[package-added]** `packages/connector/wecom` — 新增包
- **[package-added]** `packages/core/tool-registry-native` — 新增包
- **[package-added]** `packages/core/tool-registry-ptc` — 新增包
- **[package-added]** `packages/document/tool-document` — 新增包
- **[package-added]** `packages/experimental/client-ui-connectors` — 新增包
- **[package-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增包
- **[package-added]** `packages/experimental/client-ui-read-aloud` — 新增包
- **[package-added]** `packages/experimental/client-ui-sidechat` — 新增包
- **[package-added]** `packages/experimental/cua-mcp` — 新增包
- **[package-added]** `packages/experimental/cua-windows` — 新增包
- **[package-added]** `packages/experimental/environment` — 新增包
- **[package-added]** `packages/experimental/environment-local` — 新增包
- **[package-added]** `packages/experimental/environment-ssh` — 新增包
- **[package-added]** `packages/experimental/environment-ssh-config` — 新增包
- **[package-added]** `packages/experimental/forge-gitlab` — 新增包
- **[package-added]** `packages/experimental/frame-forwarding` — 新增包
- **[package-added]** `packages/experimental/im` — 新增包
- **[package-added]** `packages/experimental/im-bundle` — 新增包
- **[package-added]** `packages/experimental/im-session-commands` — 新增包
- **[package-added]** `packages/experimental/llm-mock` — 新增包
- **[package-added]** `packages/experimental/office-frame-forwarding-bundle` — 新增包
- **[package-added]** `packages/experimental/read-aloud` — 新增包
- **[package-added]** `packages/experimental/read-aloud-bundle` — 新增包
- **[package-added]** `packages/experimental/sandbox-policy-git` — 新增包
- **[package-added]** `packages/experimental/speech-to-text-deepseek` — 新增包
- **[package-added]** `packages/experimental/text-to-speech` — 新增包
- **[package-added]** `packages/experimental/text-to-speech-deepseek` — 新增包
- **[package-added]** `packages/experimental/timeline` — 新增包
- **[package-added]** `packages/extensions/creation-recommendations` — 新增包
- **[package-added]** `packages/extensions/plugin-recommendations` — 新增包
- **[package-added]** `packages/host/authentication-desktop` — 新增包
- **[package-added]** `packages/host/authentication-token` — 新增包
- **[package-added]** `packages/interaction/action-cards` — 新增包
- **[package-added]** `packages/mcp/mcp-account` — 新增包
- **[package-added]** `packages/session-query/tool-session-list` — 新增包
- **[package-added]** `packages/session/session-persistence-sqlite` — 新增包
- **[package-added]** `packages/session/tool-session-control` — 新增包
- **[package-added]** `packages/shared-texture/shared-texture` — 新增包
- **[package-added]** `packages/util/text-search` — 新增包
- **[doc-added]** `docs/cookbook/contributing-system-messages.md` — 新增文档
- **[doc-added]** `docs/cookbook/contributing-system-messages.zh.md` — 新增文档
- **[doc-added]** `docs/core-guidelines/backend.md` — 新增文档
- **[doc-added]** `docs/core-guidelines/backend.zh.md` — 新增文档
- **[doc-added]** `docs/core-guidelines/data-exchange.md` — 新增文档
- **[doc-added]** `docs/core-guidelines/data-exchange.zh.md` — 新增文档
- **[doc-added]** `docs/core-guidelines/frontend.md` — 新增文档
- **[doc-added]** `docs/core-guidelines/frontend.zh.md` — 新增文档
- **[doc-added]** `docs/core-guidelines/general.md` — 新增文档
- **[doc-added]** `docs/core-guidelines/general.zh.md` — 新增文档
- **[doc-added]** `docs/core-guidelines/prompt.md` — 新增文档
- **[doc-added]** `docs/core-guidelines/prompt.zh.md` — 新增文档
- **[doc-added]** `docs/core-guidelines/README.md` — 新增文档
- **[doc-added]** `docs/core-guidelines/README.zh.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-10-19-plugin-reference-source.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-10-19-plugin-reference-source.zh.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-10-21-system-section-admissions.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-10-21-system-section-admissions.zh.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-10-28-im-message-source.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-10-28-im-message-source.zh.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-05-timeline-priority-notice.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-05-timeline-priority-notice.zh.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-09-sdk-prompt-time-zone.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-09-sdk-prompt-time-zone.zh.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-13-workspace-root-change.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-13-workspace-root-change.zh.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-17-action-card-decision-event.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-17-action-card-decision-event.zh.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-18-cua-activity-context.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-18-cua-activity-context.zh.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-19-cua-input-notices.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-19-cua-input-notices.zh.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-20-side-session-origin.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-20-side-session-origin.zh.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-24-todo-reminder-source.md` — 新增文档
- **[doc-added]** `docs/persistence-changes/2026-11-24-todo-reminder-source.zh.md` — 新增文档
- ★ **[doc-added]** `docs/subsystems/account.md` — 新增文档
- ★ **[doc-added]** `docs/subsystems/account.zh.md` — 新增文档
- ★ **[doc-added]** `docs/subsystems/environment.md` — 新增文档
- ★ **[doc-added]** `docs/subsystems/environment.zh.md` — 新增文档
- ★ **[doc-added]** `docs/subsystems/im.md` — 新增文档
- ★ **[doc-added]** `docs/subsystems/im.zh.md` — 新增文档
- ★ **[doc-added]** `docs/subsystems/read-aloud.md` — 新增文档
- ★ **[doc-added]** `docs/subsystems/read-aloud.zh.md` — 新增文档
- ★ **[doc-added]** `docs/subsystems/shared-texture.md` — 新增文档
- ★ **[doc-added]** `docs/subsystems/shared-texture.zh.md` — 新增文档
- **[doc-added]** `docs/user/session-control.md` — 新增文档
- **[doc-added]** `docs/user/session-control.zh.md` — 新增文档
- **[config-scope-added]** `config:@deepseek-ai/dsh-cli-account` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-client-remote-connection` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-client-ui-context-menu` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-client-ui-office-frame-forwarding` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-cua-macos` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-cua-mcp` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-cua-windows` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-dingtalk` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-environment` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-environment-local` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-environment-ssh` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-environment-ssh-config` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-feishu` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-forge-gitlab` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-frame-forwarding` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-host-authentication-desktop` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-host-authentication-token` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-im` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-im-session-commands` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-linear` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-llm-mock` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-notion` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-read-aloud` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-session-persistence-sqlite` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-speech-to-text-deepseek` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-tencent-docs` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-tencent-meeting` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-text-to-speech` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-text-to-speech-deepseek` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-timeline` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-tool-document` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-tool-registry-ptc` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-upstream-skills` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-wecom` — 新增可配置包
- **[ast-export-added]** `packages/account/deepseek-account` — 新增导出: revoked
- **[ast-export-added]** `packages/account/deepseek-account` — 新增导出: signedOut
- **[ast-export-added]** `packages/account/deepseek-account` — 新增导出: callbackOrigin
- **[ast-export-added]** `packages/account/deepseek-account` — 新增导出: receivedOrigin
- **[ast-export-added]** `packages/account/deepseek-auth` — 新增导出: OFFICIAL_BASE_URL
- **[ast-export-added]** `packages/account/deepseek-auth` — 新增导出: DEEPSEEK_BASE_URL_ENV
- **[ast-export-added]** `packages/account/deepseek-auth` — 新增导出: DeepSeekAuthErrorCode
- **[ast-export-added]** `packages/account/deepseek-auth` — 新增导出: DeepSeekAuthError
- **[ast-export-added]** `packages/account/deepseek-auth` — 新增导出: unusableKey
- **[ast-export-added]** `packages/account/deepseek-auth` — 新增导出: defect
- **[ast-export-added]** `packages/account/deepseek-auth` — 新增导出: DeploymentError
- **[ast-export-added]** `packages/account/deepseek-auth` — 新增导出: DeepSeekAuth
- **[ast-export-added]** `packages/account/deepseek-auth` — 新增导出: authorization
- **[ast-export-added]** `packages/account/deepseek-auth` — 新增导出: deployment
- **[ast-export-added]** `packages/api/gateway` — 新增导出: DEFAULT_STREAM_OUTBOX_BYTES
- **[ast-export-added]** `packages/api/workspace-files` — 新增导出: workspaceFileScopeOf
- **[ast-export-added]** `packages/attachment/attachment-local` — 新增导出: DEFAULT_REQUEST_IMAGE_MIN_SHRINK_FACTOR
- **[ast-export-added]** `packages/attachment/attachment-local` — 新增导出: DEFAULT_REQUEST_IMAGE_BYTE_HEADROOM
- **[ast-export-added]** `packages/attachment/attachment-local` — 新增导出: minShrinkFactor
- **[ast-export-added]** `packages/attachment/attachment-local` — 新增导出: byteHeadroom
- **[ast-export-added]** `packages/boot/app-boot` — 新增导出: ends
- **[ast-export-added]** `packages/boot/app-boot` — 新增导出: identify
- **[ast-export-added]** `packages/boot/app-boot` — 新增导出: activeGroups
- **[ast-export-added]** `packages/boot/app-boot` — 新增导出: rejectedOptions
- **[ast-export-added]** `packages/boot/config-editor` — 新增导出: deleteItem
- **[ast-export-added]** `packages/boot/config-editor` — 新增导出: locked
- **[ast-export-added]** `packages/boot/hmr` — 新增导出: canonicalFiles
- **[ast-export-added]** `packages/boot/plugin-manager` — 新增导出: approved
- **[ast-export-added]** `packages/boot/plugin-manager` — 新增导出: approve
- **[ast-export-added]** `packages/bundle/headless` — 新增导出: requirePresets
- **[ast-export-added]** `packages/bundle/headless` — 新增导出: observedPreset
- **[ast-export-added]** `packages/bundle/headless` — 新增导出: foldFailure
- **[ast-export-added]** `packages/bundle/headless` — 新增导出: stopOutcome
- ★ **[ast-export-added]** `packages/client/modules` — 新增导出: EntryOptions
- ★ **[ast-export-added]** `packages/client/modules` — 新增导出: isolationMode
- ★ **[ast-export-added]** `packages/client/modules` — 新增导出: isolation
- **[ast-export-added]** `packages/client/remote-connection` — 新增导出: RemoteConnection
- **[ast-export-added]** `packages/client/remote-connection` — 新增导出: disconnected
- **[ast-export-added]** `packages/client/remote-connection` — 新增导出: qrLogin
- **[ast-export-added]** `packages/client/remote-connection` — 新增导出: hostname
- **[ast-export-added]** `packages/client/remote-connection` — 新增导出: loginUrlAllowed
- **[ast-export-added]** `packages/client/ui-connector-account` — 新增导出: Registered
- **[ast-export-added]** `packages/client/ui-connector-account` — 新增导出: registeredOf
- **[ast-export-added]** `packages/client/ui-connector-account` — 新增导出: ConnectorAccounts
- **[ast-export-added]** `packages/client/ui-session-status` — 新增导出: emptyRecord
- **[ast-export-added]** `packages/client/ui-session-status` — 新增导出: SessionStatusService
- **[ast-export-added]** `packages/compaction/compaction-basic` — 新增导出: completeRoute
- **[ast-export-added]** `packages/compaction/compaction-basic` — 新增导出: switchedHeader
- **[ast-export-added]** `packages/compaction/compaction-basic` — 新增导出: switched
- **[ast-export-added]** `packages/connector/cli-account` — 新增导出: CliAccounts
- **[ast-export-added]** `packages/connector/cli-account` — 新增导出: display
- **[ast-export-added]** `packages/connector/dingtalk` — 新增导出: parsedUrl
- **[ast-export-added]** `packages/connector/feishu` — 新增导出: ENTRY
- **[ast-export-added]** `packages/connector/linear` — 新增导出: SERVER_NAME
- **[ast-export-added]** `packages/connector/linear` — 新增导出: CREDENTIAL_KEY
- **[ast-export-added]** `packages/connector/tencent-meeting` — 新增导出: guides
- **[ast-export-added]** `packages/connector/upstream-skills` — 新增导出: skillsUrl
- **[ast-export-added]** `packages/connector/upstream-skills` — 新增导出: UpstreamSkills
- **[ast-export-added]** `packages/connector/upstream-skills` — 新增导出: PIN_PREFIX
- **[ast-export-added]** `packages/connector/upstream-skills` — 新增导出: Download
- **[ast-export-added]** `packages/connector/upstream-skills` — 新增导出: UpstreamSkillProvider
- **[ast-export-added]** `packages/connector/upstream-skills` — 新增导出: pin
- **[ast-export-added]** `packages/connector/upstream-skills` — 新增导出: download
- **[ast-export-added]** `packages/connector/upstream-skills` — 新增导出: readEntry
- **[ast-export-added]** `packages/context/session-reference` — 新增导出: LabelledCandidate
- **[ast-export-added]** `packages/context/session-reference` — 新增导出: candidateKeys
- **[ast-export-added]** `packages/core/system-prompt` — 新增导出: SectionRegistration
- **[ast-export-added]** `packages/core/system-prompt` — 新增导出: SystemUpdate
- **[ast-export-added]** `packages/core/system-prompt` — 新增导出: retirementOrder
- **[ast-export-added]** `packages/core/system-prompt` — 新增导出: visibleLayers
- **[ast-export-added]** `packages/core/system-prompt` — 新增导出: visibleRegistrations
- **[ast-export-added]** `packages/core/system-prompt` — 新增导出: admittedNames
- **[ast-export-added]** `packages/core/system-prompt` — 新增导出: retiredDefinition
- **[ast-export-added]** `packages/core/system-prompt` — 新增导出: lastDisposal
- **[ast-export-added]** `packages/core/system-prompt` — 新增导出: disposedAt
- **[ast-export-added]** `packages/core/system-prompt` — 新增导出: presentation
- **[ast-export-added]** `packages/core/system-prompt` — 新增导出: requiredNames
- **[ast-export-added]** `packages/core/system-prompt` — 新增导出: renderedSections
- **[ast-export-added]** `packages/core/tool-registry-ptc` — 新增导出: PtcToolRegistryOptions
- **[ast-export-added]** `packages/core/tool-registry-ptc` — 新增导出: PtcToolRegistry
- **[ast-export-added]** `packages/core/tools` — 新增导出: ToolNames
- **[ast-export-added]** `packages/core/tools` — 新增导出: RootSelection
- **[ast-export-added]** `packages/core/tools` — 新增导出: inheritedLayers
- **[ast-export-added]** `packages/core/tools` — 新增导出: restrictable
- **[ast-export-added]** `packages/core/tools` — 新增导出: select
- **[ast-export-added]** `packages/core/tools` — 新增导出: removeInclusion
- **[ast-export-added]** `packages/core/tools` — 新增导出: callable
- **[ast-export-added]** `packages/core/tools` — 新增导出: inclusionCycle
- **[ast-export-added]** `packages/credentials/credentials` — 新增导出: resolveCredentialRef
- **[ast-export-added]** `packages/credentials/credentials` — 新增导出: credentialRefConfigured
- **[ast-export-added]** `packages/document/office-kit` — 新增导出: OfficeEditorRequest
- **[ast-export-added]** `packages/document/office-kit` — 新增导出: RENDERER
- **[ast-export-added]** `packages/document/office-kit` — 新增导出: KitEditorModule
- **[ast-export-added]** `packages/document/office-kit` — 新增导出: checkActive
- **[ast-export-added]** `packages/document/tool-document` — 新增导出: RENDERERS
- **[ast-export-added]** `packages/document/tool-document` — 新增导出: DOCUMENT_TOOL_NAMES
- **[ast-export-added]** `packages/document/tool-document` — 新增导出: DECLARED_TOOL_NAMES
- **[ast-export-added]** `packages/experimental/browser-use-runtime` — 新增导出: operationCanceled
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: SERVER_ROW
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: Row
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: RowConfig
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: ServerRow
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: Services
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: Change
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: editable
- **[ast-export-added]** `packages/experimental/read-aloud` — 新增导出: stateOf
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: readRow
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: readRows
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: revisionOf
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: Connectors
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: foreign
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: ending
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: oauth
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: rowOf
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: grantKey
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: dropGrant
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: foreignRefs
- **[ast-export-added]** `packages/experimental/client-ui-connectors` — 新增导出: switchRefusal
- **[ast-export-added]** `packages/experimental/client-ui-forge` — 新增导出: LocalTarget
- **[ast-export-added]** `packages/experimental/client-ui-forge` — 新增导出: ChangeRequestTarget
- **[ast-export-added]** `packages/experimental/client-ui-forge` — 新增导出: viewerLists
- **[ast-export-added]** `packages/experimental/client-ui-forge` — 新增导出: reviewChanges
- **[ast-export-added]** `packages/experimental/client-ui-forge` — 新增导出: ownTarget
- **[ast-export-added]** `packages/experimental/client-ui-forge` — 新增导出: tip
- **[ast-export-added]** `packages/experimental/client-ui-forge` — 新增导出: against
- **[ast-export-added]** `packages/experimental/client-ui-forge` — 新增导出: newCommit
- **[ast-export-added]** `packages/experimental/client-ui-forge` — 新增导出: oldCommit
- **[ast-export-added]** `packages/experimental/client-ui-forge` — 新增导出: idle
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: DocumentRecord
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: TrackedOpenOptions
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: SELECTION_COMMANDS
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: NAVIGATION_KEYS
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: integer
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: rectangle
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: documentInfo
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: OfficePreview
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: workspaceOnHost
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: playback
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: renderBackend
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: openingFailure
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: initialInfo
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: trackedOpen
- **[ast-export-added]** `packages/experimental/cua-macos` — 新增导出: createChannel
- **[ast-export-added]** `packages/experimental/cua-mcp` — 新增导出: prepareWorkspace
- **[ast-export-added]** `packages/experimental/cua-mcp` — 新增导出: commandName
- **[ast-export-added]** `packages/experimental/cua-mcp` — 新增导出: stopReady
- **[ast-export-added]** `packages/experimental/cua` — 新增导出: requestViolation
- **[ast-export-added]** `packages/experimental/cua` — 新增导出: forms
- **[ast-export-added]** `packages/experimental/cua` — 新增导出: callerCancelled
- **[ast-export-added]** `packages/experimental/cua` — 新增导出: nativeDiscoveryRows
- **[ast-export-added]** `packages/experimental/cua` — 新增导出: CuaWindowRead
- **[ast-export-added]** `packages/experimental/cua` — 新增导出: heldInputs
- **[ast-export-added]** `packages/experimental/cua` — 新增导出: systemInput
- **[ast-export-added]** `packages/experimental/cua` — 新增导出: systemInputControl
- **[ast-export-added]** `packages/experimental/cua` — 新增导出: formatGuidance
- **[ast-export-added]** `packages/experimental/cua` — 新增导出: inputGuidance
- **[ast-export-added]** `packages/experimental/cua` — 新增导出: programGuidance
- **[ast-export-added]** `packages/experimental/cua` — 新增导出: confirmRead
- **[ast-export-added]** `packages/experimental/cua` — 新增导出: inputOwner
- **[ast-export-added]** `packages/experimental/environment-local` — 新增导出: configSchema
- **[ast-export-added]** `packages/experimental/environment-local` — 新增导出: daemon
- **[ast-export-added]** `packages/experimental/environment-local` — 新增导出: graceMs
- **[ast-export-added]** `packages/experimental/environment-ssh-config` — 新增导出: sharedSshFields
- **[ast-export-added]** `packages/experimental/environment-ssh-config` — 新增导出: sharedSshConfig
- **[ast-export-added]** `packages/experimental/environment-ssh-config` — 新增导出: rewatched
- **[ast-export-added]** `packages/experimental/environment-ssh-config` — 新增导出: watches
- **[ast-export-added]** `packages/experimental/environment-ssh` — 新增导出: SshHostKeyUntrustedError
- **[ast-export-added]** `packages/experimental/environment-ssh` — 新增导出: knownHostsFile
- **[ast-export-added]** `packages/experimental/environment-ssh` — 新增导出: knownHostsFiles
- **[ast-export-added]** `packages/experimental/environment-ssh` — 新增导出: daemonPath
- **[ast-export-added]** `packages/experimental/environment-ssh` — 新增导出: trust
- **[ast-export-added]** `packages/experimental/environment-ssh` — 新增导出: scratch
- **[ast-export-added]** `packages/experimental/environment-ssh` — 新增导出: connectionArgs
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: authResponseSchema
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: callSchema
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: EnvironmentDefineOptions
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: EnvironmentRunner
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: CallOptions
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: Connection
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: Waiter
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: ActiveRun
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: EnvironmentRegistry
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: handlers
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: confirm
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: serve
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: channels
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: MECHANISMS
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: ConnectionLostError
- **[ast-export-added]** `packages/experimental/environment` — 新增导出: withEnd
- **[ast-export-added]** `packages/experimental/forge-github` — 新增导出: SEARCH_PAGE
- **[ast-export-added]** `packages/experimental/forge-github` — 新增导出: gh
- **[ast-export-added]** `packages/experimental/forge-gitlab` — 新增导出: glab
- **[ast-export-added]** `packages/experimental/forge-session` — 新增导出: since
- **[ast-export-added]** `packages/experimental/forge-session` — 新增导出: maxAgeMs
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: StatusLevel
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: Reading
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: Outcome
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: retired
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: outdated
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: lanes
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: lane
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: brief
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: WatchTiming
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: waitOf
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: partsOf
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: levelOf
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: laneOf
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: outcomeOf
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: UNSUPPORTED_VIEWER
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: ViewerReads
- **[ast-export-added]** `packages/experimental/forge` — 新增导出: viewerReads
- **[ast-export-added]** `packages/experimental/frame-forwarding` — 新增导出: closures
- **[ast-export-added]** `packages/experimental/frame-forwarding` — 新增导出: forgotten
- **[ast-export-added]** `packages/experimental/frame-forwarding` — 新增导出: FrameForwarding
- **[ast-export-added]** `packages/experimental/frame-forwarding` — 新增导出: physicalMemory
- **[ast-export-added]** `packages/experimental/frame-forwarding` — 新增导出: forwarder
- **[ast-export-added]** `packages/experimental/frame-forwarding` — 新增导出: subscriber
- **[ast-export-added]** `packages/experimental/im` — 新增导出: Composition
- **[ast-export-added]** `packages/experimental/im` — 新增导出: ImService
- **[ast-export-added]** `packages/experimental/im` — 新增导出: openReceive
- **[ast-export-added]** `packages/experimental/im` — 新增导出: failReceive
- **[ast-export-added]** `packages/experimental/im` — 新增导出: receiveReady
- **[ast-export-added]** `packages/experimental/im` — 新增导出: offReceive
- **[ast-export-added]** `packages/experimental/im` — 新增导出: releaseTimer
- **[ast-export-added]** `packages/experimental/im` — 新增导出: warnTimer
- **[ast-export-added]** `packages/experimental/im` — 新增导出: offSend
- **[ast-export-added]** `packages/experimental/im` — 新增导出: teardownTask
- **[ast-export-added]** `packages/experimental/im` — 新增导出: bot
- **[ast-export-added]** `packages/experimental/im` — 新增导出: draft
- **[ast-export-added]** `packages/experimental/im` — 新增导出: chat
- **[ast-export-added]** `packages/experimental/im` — 新增导出: readPlatform
- **[ast-export-added]** `packages/experimental/im` — 新增导出: classified
- **[ast-export-added]** `packages/experimental/llm-mock` — 新增导出: MOCK_PROVIDER
- **[ast-export-added]** `packages/experimental/llm-mock` — 新增导出: MOCK_MODEL
- **[ast-export-added]** `packages/experimental/llm-mock` — 新增导出: MockAdapter
- **[ast-export-added]** `packages/experimental/read-aloud` — 新增导出: FRAME_MS
- **[ast-export-added]** `packages/experimental/read-aloud` — 新增导出: SAMPLE_BYTES
- **[ast-export-added]** `packages/experimental/read-aloud` — 新增导出: SAMPLE_TEXT
- **[ast-export-added]** `packages/experimental/read-aloud` — 新增导出: FALLBACK_SAMPLE
- **[ast-export-added]** `packages/experimental/read-aloud` — 新增导出: statusOf
- **[ast-export-added]** `packages/experimental/read-aloud` — 新增导出: ReadAloudController
- **[ast-export-added]** `packages/experimental/read-aloud` — 新增导出: frameBytes
- **[ast-export-added]** `packages/experimental/read-aloud` — 新增导出: synthesisFailure
- **[ast-export-added]** `packages/experimental/sandbox-policy-git` — 新增导出: Grant
- **[ast-export-added]** `packages/experimental/sandbox-policy-git` — 新增导出: warned
- **[ast-export-added]** `packages/experimental/sandbox-policy-git` — 新增导出: forgeable
- **[ast-export-added]** `packages/experimental/speech-to-text-deepseek` — 新增导出: ASR_PATH
- **[ast-export-added]** `packages/experimental/speech-to-text-deepseek` — 新增导出: ACCEPTS
- **[ast-export-added]** `packages/experimental/speech-to-text-deepseek` — 新增导出: ORDER
- **[ast-export-added]** `packages/experimental/text-to-speech-deepseek` — 新增导出: inspect
- **[ast-export-added]** `packages/experimental/text-to-speech-deepseek` — 新增导出: unresolvedMessage
- **[ast-export-added]** `packages/experimental/text-to-speech-deepseek` — 新增导出: authorize
- **[ast-export-added]** `packages/experimental/speech-to-text-deepseek` — 新增导出: transcribe
- **[ast-export-added]** `packages/experimental/speech-to-text-deepseek` — 新增导出: audioSeconds
- **[ast-export-added]** `packages/experimental/speech-to-text` — 新增导出: AUTO
- **[ast-export-added]** `packages/experimental/speech-to-text` — 新增导出: RECORDABLE
- **[ast-export-added]** `packages/experimental/speech-to-text` — 新增导出: REFUSING
- **[ast-export-added]** `packages/experimental/speech-to-text` — 新增导出: choice
- **[ast-export-added]** `packages/experimental/text-to-speech-deepseek` — 新增导出: TTS_PATH
- **[ast-export-added]** `packages/experimental/text-to-speech-deepseek` — 新增导出: MAX_CHARACTERS
- **[ast-export-added]** `packages/experimental/text-to-speech-deepseek` — 新增导出: SAMPLE_RATE
- **[ast-export-added]** `packages/experimental/text-to-speech-deepseek` — 新增导出: VOICES
- **[ast-export-added]** `packages/experimental/text-to-speech-deepseek` — 新增导出: IDLE
- **[ast-export-added]** `packages/experimental/text-to-speech-deepseek` — 新增导出: synthesize
- **[ast-export-added]** `packages/experimental/text-to-speech` — 新增导出: TextToSpeech
- **[ast-export-added]** `packages/experimental/text-to-speech` — 新增导出: voice
- **[ast-export-added]** `packages/experimental/timeline` — 新增导出: standalone
- **[ast-export-added]** `packages/experimental/timeline` — 新增导出: browserLanguage
- **[ast-export-added]** `packages/experimental/timeline` — 新增导出: locale
- **[ast-export-added]** `packages/experimental/timeline` — 新增导出: owns
- **[ast-export-added]** `packages/experimental/tool-ralph` — 新增导出: ralphAborted
- **[ast-export-added]** `packages/experimental/tool-terminal` — 新增导出: sendAborted
- **[ast-export-added]** `packages/experimental/tool-worktree` — 新增导出: ENTERED_SCHEMA
- **[ast-export-added]** `packages/experimental/tool-worktree` — 新增导出: EXITED_SCHEMA
- **[ast-export-added]** `packages/experimental/worktree` — 新增导出: REMOTE_REFS
- **[ast-export-added]** `packages/experimental/worktree` — 新增导出: fetch
- **[ast-export-added]** `packages/experimental/worktree` — 新增导出: assertBranchName
- **[ast-export-added]** `packages/experimental/worktree` — 新增导出: fetchRemoteBranch
- **[ast-export-added]** `packages/experimental/worktree` — 新增导出: retainedFailure
- **[ast-export-added]** `packages/extensions/plugin-recommendations` — 新增导出: buildsSchema
- **[ast-export-added]** `packages/extensions/plugin-recommendations` — 新增导出: Recorder
- **[ast-export-added]** `packages/extensions/plugin-recommendations` — 新增导出: recordedBuilds
- **[ast-export-added]** `packages/extensions/plugin-recommendations` — 新增导出: builds
- **[ast-export-added]** `packages/extensions/plugin-recommendations` — 新增导出: phaseOf
- **[ast-export-added]** `packages/extensions/plugin-recommendations` — 新增导出: blockedBuilds
- **[ast-export-added]** `packages/extensions/plugin-recommendations` — 新增导出: approvedBuilds
- **[ast-export-added]** `packages/guard/repeat-tool-reminder` — 新增导出: restartPatterns
- **[ast-export-added]** `packages/host/authentication-desktop` — 新增导出: cookie
- **[ast-export-added]** `packages/host/authentication-desktop` — 新增导出: equals
- **[ast-export-added]** `packages/host/authentication-token` — 新增导出: apiPeers
- **[ast-export-added]** `packages/host/authentication-token` — 新增导出: apiPeer
- **[ast-export-added]** `packages/host/authentication-token` — 新增导出: disposeSocket
- **[ast-export-added]** `packages/host/frontend-static` — 新增导出: pagePeer
- **[ast-export-added]** `packages/host/webserver` — 新增导出: WebEntryUrl
- **[ast-export-added]** `packages/host/webserver` — 新增导出: WebAuthPolicy
- **[ast-export-added]** `packages/host/webserver` — 新增导出: WebAuthRequest
- **[ast-export-added]** `packages/host/webserver` — 新增导出: WebAuthenticationRule
- **[ast-export-added]** `packages/host/webserver` — 新增导出: WebAdmission
- **[ast-export-added]** `packages/host/webserver` — 新增导出: WebFallback
- **[ast-export-added]** `packages/llm/deepseek-llm-api-extensions` — 新增导出: ErasedHeaderProvider
- **[ast-export-added]** `packages/llm/deepseek-llm-api-extensions` — 新增导出: HEADER_NAME
- **[ast-export-added]** `packages/llm/deepseek-llm-api-extensions` — 新增导出: ADAPTER_HEADERS
- **[ast-export-added]** `packages/llm/deepseek-llm-api-extensions` — 新增导出: HEADER_VALUE
- **[ast-export-added]** `packages/llm/deepseek-llm-api-extensions` — 新增导出: headerName
- **[ast-export-added]** `packages/llm/llm-deepseek-account` — 新增导出: requestCredential
- **[ast-export-added]** `packages/llm/llm-deepseek-account` — 新增导出: signedOutMidRequest
- **[ast-export-added]** `packages/llm/llm-deepseek-account` — 新增导出: missingCredential
- **[ast-export-added]** `packages/llm/llm-pi-ai` — 新增导出: laid
- **[ast-export-added]** `packages/llm/llm-pi-ai` — 新增导出: dict
- **[ast-export-added]** `packages/mcp/mcp-account` — 新增导出: McpAccounts
- **[ast-export-added]** `packages/mcp/mcp-manager` — 新增导出: firstAttempts
- **[ast-export-added]** `packages/mcp/mcp-manager` — 新增导出: oauthKeys
- **[ast-export-added]** `packages/ptc-runtime/ptc-runtime-node` — 新增导出: InitializerRegistration
- **[ast-export-added]** `packages/ptc-runtime/ptc-runtime-node` — 新增导出: initialization
- **[ast-export-added]** `packages/ptc-runtime/ptc-runtime` — 新增导出: RESERVED_BINDING_WORDS
- **[ast-export-added]** `packages/ptc-runtime/ptc-runtime` — 新增导出: PTC_RUNTIME_ERROR_CODES
- **[ast-export-added]** `packages/ptc-runtime/ptc-runtime` — 新增导出: PtcRuntimeErrorCode
- **[ast-export-added]** `packages/ptc-runtime/ptc-runtime` — 新增导出: PtcRuntimeError
- **[ast-export-added]** `packages/schedule/schedule` — 新增导出: controllerChild
- **[ast-export-added]** `packages/sdk/server` — 新增导出: processEvents
- **[ast-export-added]** `packages/session-query/tool-session-list` — 新增导出: pagination
- **[ast-export-added]** `packages/session/session-persistence-jsonl` — 新增导出: LegacySessionSnapshot
- **[ast-export-added]** `packages/session/session-persistence-jsonl` — 新增导出: PreparedLegacySession
- **[ast-export-added]** `packages/session/session-persistence-jsonl` — 新增导出: ListedHeader
- **[ast-export-added]** `packages/session/session-persistence-jsonl` — 新增导出: corpusDigest
- **[ast-export-added]** `packages/session/session-persistence-jsonl` — 新增导出: revisions
- **[ast-export-added]** `packages/session/session-telemetry-otel` — 新增导出: MAX_REQUEST_BYTES
- **[ast-export-added]** `packages/session/session-telemetry-otel` — 新增导出: BATCH_BODY_ESCAPE_FACTOR
- **[ast-export-added]** `packages/session/session-telemetry-otel` — 新增导出: BATCH_ENVELOPE_MARGIN_BYTES
- **[ast-export-added]** `packages/session/session-telemetry-otel` — 新增导出: formatVersionOf
- **[ast-export-added]** `packages/session/session-telemetry-otel` — 新增导出: sessionDimensionsOf
- **[ast-export-added]** `packages/session/session-telemetry-otel` — 新增导出: parentSessionId
- **[ast-export-added]** `packages/session/session-telemetry-otel` — 新增导出: resolveRecordFormat
- **[ast-export-added]** `packages/session/session-telemetry-otel` — 新增导出: resolveBatchOptions
- **[ast-export-added]** `packages/session/session-telemetry-otel` — 新增导出: maxBatchEvents
- **[ast-export-added]** `packages/session/session-telemetry-otel` — 新增导出: maxBatchBytes
- **[ast-export-added]** `packages/session/session-telemetry-otel` — 新增导出: batchDelayMillis
- **[ast-export-added]** `packages/session/session-telemetry-otel` — 新增导出: maxRequestBytes
- **[ast-export-added]** `packages/session/session-telemetry-otel` — 新增导出: recordFormat
- **[ast-export-added]** `packages/session/session-telemetry-otel` — 新增导出: batchOptions
- **[ast-export-added]** `packages/session/session-telemetry-otel` — 新增导出: batcher
- **[ast-export-added]** `packages/session/tool-session-control` — 新增导出: SessionMessageErrorCode
- **[ast-export-added]** `packages/session/tool-session-control` — 新增导出: SessionMessageError
- **[ast-export-added]** `packages/session/tool-session-control` — 新增导出: untilAborted
- **[ast-export-added]** `packages/session/tool-session-control` — 新增导出: assertUnarchived
- **[ast-export-added]** `packages/shared-texture/shared-texture` — 新增导出: SharedTextureCapabilities
- **[ast-export-added]** `packages/shared-texture/shared-texture` — 新增导出: SharedTextureNativeSink
- **[ast-export-added]** `packages/shared-texture/shared-texture` — 新增导出: SharedTextureService
- **[ast-export-added]** `packages/shared-texture/shared-texture` — 新增导出: SharedTextureClaim
- **[ast-export-added]** `packages/shared-texture/shared-texture` — 新增导出: SharedTexture
- **[ast-export-added]** `packages/shell/tool-pwsh` — 新增导出: AdvertisedArgs
- **[ast-export-added]** `packages/shell/tool-pwsh` — 新增导出: rejectUnadvertisedArgs
- **[ast-export-added]** `packages/skill/tool-skill` — 新增导出: excludedSkills
- **[ast-export-added]** `packages/skill/tool-workspace-dependencies` — 新增导出: invalidPayload
- ★ **[ast-export-added]** `packages/subagent/tool-subagent` — 新增导出: DELEGATION_SECTION
- ★ **[ast-export-added]** `packages/subagent/tool-subagent` — 新增导出: settingsDefaultRoute
- ★ **[ast-export-added]** `packages/subagent/tool-subagent` — 新增导出: providerSource
- ★ **[ast-export-added]** `packages/subagent/tool-subagent` — 新增导出: settingsRoute
- **[ast-export-added]** `packages/subprocess/subprocess-local` — 新增导出: isExecutableFile
- **[ast-export-added]** `packages/team/tool-agent-team` — 新增导出: TEAM_TOOL_NAMES
- **[ast-export-added]** `packages/team/tool-agent-team` — 新增导出: syncAll
- **[ast-export-added]** `packages/test-support/client-runtime` — 新增导出: responsive
- **[ast-export-added]** `packages/test-support/client-runtime` — 新增导出: idleReadingStream
- **[ast-export-added]** `packages/test-support/tool-testkit` — 新增导出: executeDefinitionFixture
- **[ast-export-added]** `packages/test-support/tool-testkit` — 新增导出: runStages
- **[ast-export-added]** `packages/test-support/tool-testkit` — 新增导出: StepToolAssembly
- **[ast-export-added]** `packages/test-support/tool-testkit` — 新增导出: stepToolNames
- **[ast-export-added]** `packages/test-support/tool-testkit` — 新增导出: sdk
- **[ast-export-added]** `packages/todo/tool-todo` — 新增导出: ReminderConfig
- **[ast-export-added]** `packages/util/atomic-write` — 新增导出: FileLockError
- **[ast-export-added]** `packages/util/home-paths` — 新增导出: DshHomeCategory
- **[ast-export-added]** `packages/util/home-paths` — 新增导出: DshPathLocation
- **[ast-export-added]** `packages/util/home-paths` — 新增导出: dshPath
- **[ast-export-added]** `packages/util/text-search` — 新增导出: SearchKeys
- **[ast-export-added]** `packages/util/text-search` — 新增导出: FUZZY_PREFIX
- **[ast-export-added]** `packages/util/text-search` — 新增导出: FUZZY_SUBSTRING
- **[ast-export-added]** `packages/util/text-search` — 新增导出: FUZZY_SUBSEQUENCE
- **[ast-export-added]** `packages/util/text-search` — 新增导出: SUBSTRING
- **[ast-export-added]** `packages/util/text-search` — 新增导出: localizedValues
- **[ast-export-added]** `packages/util/text-search` — 新增导出: WORD_CHAR
- **[ast-export-added]** `packages/util/text-search` — 新增导出: UPPER
- **[ast-export-added]** `packages/util/text-search` — 新增导出: LOWER
- **[ast-export-added]** `packages/util/text-search` — 新增导出: UNSPACED
- **[ast-export-added]** `packages/util/text-search` — 新增导出: codePointAt
- **[ast-export-added]** `packages/util/text-search` — 新增导出: codePointBefore
- **[ast-export-added]** `packages/util/text-search` — 新增导出: wordStart
- **[ast-export-added]** `packages/util/text-search` — 新增导出: PRINTABLE_ASCII
- **[ast-export-added]** `packages/util/text-search` — 新增导出: DIACRITIC
- **[ast-export-added]** `packages/util/text-search` — 新增导出: STROKED
- **[ast-export-added]** `packages/util/text-search` — 新增导出: STROKED_CHAR
- **[ast-export-added]** `packages/util/text-search` — 新增导出: PreparedName
- **[ast-export-added]** `packages/util/text-search` — 新增导出: PreparedKeys
- **[ast-export-added]** `packages/util/text-search` — 新增导出: Term
- **[ast-export-added]** `packages/util/text-search` — 新增导出: Preparations
- **[ast-export-added]** `packages/util/text-search` — 新增导出: prepareKeys
- **[ast-export-added]** `packages/util/text-search` — 新增导出: fuzzy
- **[ast-export-added]** `packages/util/text-search` — 新增导出: substring
- **[ast-export-added]** `packages/util/text-search` — 新增导出: build
- **[ast-export-added]** `packages/util/text-search` — 新增导出: preparations
- **[ast-export-added]** `packages/util/text-search` — 新增导出: inOrder
- **[ast-export-added]** `packages/util/text-search` — 新增导出: fuzzyNameScore
- **[ast-export-added]** `packages/util/text-search` — 新增导出: termScore
- **[ast-export-added]** `packages/util/text-search` — 新增导出: TextSearchIndex
- **[ast-export-added]** `packages/util/text-search` — 新增导出: built
- **[ast-export-added]** `packages/util/text-search` — 新增导出: terms
- **[ast-export-added]** `packages/web/tool-web` — 新增导出: fetchTools
- **[ast-export-added]** `packages/web/web-deepseek-api` — 新增导出: CONVERSATION_RULE
- **[ast-export-added]** `packages/web/web-deepseek-api` — 新增导出: isCandidate
- **[ast-export-added]** `packages/web/web-deepseek-api` — 新增导出: misconfiguredDeployment
- **[ast-export-added]** `packages/web/web-deepseek-api` — 新增导出: unresolvedSource
- **[ast-export-added]** `packages/web/web-search-deepseek` — 新增导出: authRequest
- **[ast-export-added]** `packages/web/web-search-deepseek` — 新增导出: accountConversation
- **[ast-export-added]** `packages/account/deepseek-account/src/types.ts` — 新增导出: AccountRequestCredential
- **[ast-export-added]** `packages/account/deepseek-auth/src/types.ts` — 新增导出: DeepSeekAuthKind
- **[ast-export-added]** `packages/account/deepseek-auth/src/types.ts` — 新增导出: DeepSeekAuthBilling
- **[ast-export-added]** `packages/account/deepseek-auth/src/types.ts` — 新增导出: DeepSeekApiKeyHeader
- **[ast-export-added]** `packages/account/deepseek-auth/src/types.ts` — 新增导出: DeepSeekAuthConnection
- **[ast-export-added]** `packages/account/deepseek-auth/src/types.ts` — 新增导出: DeepSeekAuthDestination
- **[ast-export-added]** `packages/account/deepseek-auth/src/types.ts` — 新增导出: DeepSeekAuthRequest
- **[ast-export-added]** `packages/account/deepseek-auth/src/types.ts` — 新增导出: DeepSeekAuthorization
- **[ast-export-added]** `packages/account/deepseek-auth/src/types.ts` — 新增导出: DeepSeekAuthCandidate
- **[ast-export-added]** `packages/account/deepseek-auth/src/types.ts` — 新增导出: DeepSeekAuthUnresolved
- **[ast-export-added]** `packages/attachment/attachment-local/src/request-image.ts` — 新增导出: RequestImageResizePolicy
- **[ast-export-added]** `packages/attachment/attachment-local/src/request-image.ts` — 新增导出: divisor
- **[ast-export-added]** `packages/attachment/attachment-local/src/request-image.ts` — 新增导出: nextEdge
- **[ast-export-added]** `packages/boot/app-boot/src/profile.ts` — 新增导出: reportBundlePluginWarnings
- **[ast-export-added]** `packages/boot/app-boot/src/profile.ts` — 新增导出: BundlePlugin
- **[ast-export-added]** `packages/boot/app-boot/src/profile.ts` — 新增导出: bundlePlugins
- **[ast-export-added]** `packages/boot/app-boot/src/profile.ts` — 新增导出: insertedPackageNames
- **[ast-export-added]** `packages/boot/app-boot/src/profile.ts` — 新增导出: mergeBundlePlugins
- **[ast-export-added]** `packages/boot/app-boot/src/profile.ts` — 新增导出: bundlePluginConflict
- **[ast-export-added]** `packages/boot/app-boot/src/profile-resolution/resolver.ts` — 新增导出: bundleDir
- **[ast-export-added]** `packages/boot/plugin-manager/src/error.ts` — 新增导出: PLUGIN_MANAGER_ERROR_CODES
- **[ast-export-added]** `packages/boot/plugin-manager/src/error.ts` — 新增导出: PluginManagerErrorCode
- **[ast-export-added]** `packages/boot/plugin-manager/src/error.ts` — 新增导出: PluginManagerError
- **[ast-export-added]** `packages/boot/plugin-manager/src/error.ts` — 新增导出: readProfileState
- **[ast-export-added]** `packages/boot/plugin-market/src/error.ts` — 新增导出: PLUGIN_MARKET_ERROR_CODES
- **[ast-export-added]** `packages/boot/plugin-market/src/error.ts` — 新增导出: PluginMarketErrorCode
- **[ast-export-added]** `packages/boot/plugin-market/src/error.ts` — 新增导出: PluginMarketError
- **[ast-export-added]** `packages/boot/plugin-market/src/error.ts` — 新增导出: ToolRemoteCode
- **[ast-export-added]** `packages/boot/plugin-market/src/error.ts` — 新增导出: REMOTE_CODES
- **[ast-export-added]** `packages/boot/plugin-market/src/error.ts` — 新增导出: pluginMarketToolError
- **[ast-export-added]** `packages/client/config/src/types.ts` — 新增导出: SyncedConfigValues
- **[ast-export-added]** `packages/client/config/src/types.ts` — 新增导出: SyncedConfigRef
- **[ast-export-added]** `packages/client/config/src/types.ts` — 新增导出: SyncedConfig
- **[ast-export-added]** `packages/client/config/src/types.ts` — 新增导出: SyncedConfigService
- **[ast-export-added]** `packages/client/connection/src/rpc.ts` — 新增导出: AuthenticationProvider
- **[ast-export-added]** `packages/client/connection/src/authentication.ts` — 新增导出: ConnectionAuthentication
- **[ast-export-added]** `packages/client/hmr/src/types.ts` — 新增导出: PluginsEventBaseline
- **[ast-export-added]** `packages/client/hmr/src/types.ts` — 新增导出: PluginsEventIncrement
- ★ **[ast-export-added]** `packages/client/modules/src/client/manifest.ts` — 新增导出: ClientIsolation
- ★ **[ast-export-added]** `packages/client/modules/src/client/manifest.ts` — 新增导出: ClientIsolationFlags
- ★ **[ast-export-added]** `packages/client/modules/src/client/manifest.ts` — 新增导出: NO_ISOLATION
- ★ **[ast-export-added]** `packages/client/modules/src/client/manifest.ts` — 新增导出: ISOLATION_FLAGS
- ★ **[ast-export-added]** `packages/client/modules/src/client/manifest.ts` — 新增导出: isClientIsolation
- ★ **[ast-export-added]** `packages/client/modules/src/client/manifest.ts` — 新增导出: parseClientIsolation
- ★ **[ast-export-added]** `packages/client/modules/src/client/manifest.ts` — 新增导出: scriptIsolated
- **[ast-export-added]** `packages/client/remote-connection/src/types.ts` — 新增导出: RemoteLoginId
- **[ast-export-added]** `packages/client/remote-connection/src/types.ts` — 新增导出: RemoteConnectionUnavailable
- **[ast-export-added]** `packages/client/remote-connection/src/types.ts` — 新增导出: RemoteLoginState
- **[ast-export-added]** `packages/client/remote-connection/src/types.ts` — 新增导出: RemoteConnectionStatus
- **[ast-export-added]** `packages/client/remote-connection/src/types.ts` — 新增导出: RemoteLoginTicket
- **[ast-export-added]** `packages/client/store/src/client/index.ts` — 新增导出: mapsEqual
- **[ast-export-added]** `packages/client/store/src/client/index.ts` — 新增导出: setsEqual
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorOperationId
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorOperation
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorOperationResult
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorAccountView
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: AnyConnectorAccountView
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorOperationKindOf
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorAccountPhase
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorAccountCommand
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorAccountConfirmation
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorAccountButton
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorAccountNote
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorAccountFailure
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorAccountDisplay
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorAccountCopy
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorAccountEntry
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorAccountsView
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorAccountSource
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorAccountOperation
- **[ast-export-added]** `packages/client/ui-connector-account/src/types.ts` — 新增导出: ConnectorAccountRegistration
- **[ast-export-added]** `packages/client/ui-session-status/src/types.ts` — 新增导出: SessionReadState
- **[ast-export-added]** `packages/client/ui-session-status/src/types.ts` — 新增导出: SessionReadAction
- **[ast-export-added]** `packages/client/ui-session-status/src/types.ts` — 新增导出: SessionReadFrame
- **[ast-export-added]** `packages/client/web/src/seed.ts` — 新增导出: compiledModule
- **[ast-export-added]** `packages/client/web/src/platform.ts` — 新增导出: STATIC_MODULE_MANIFEST_EXPORT
- **[ast-export-added]** `packages/connector/cli-account/src/context.ts` — 新增导出: CliPathContext
- **[ast-export-added]** `packages/connector/cli-account/src/context.ts` — 新增导出: cliPathContextText
- **[ast-export-added]** `packages/connector/cli-account/src/context.ts` — 新增导出: pwshLiteral
- **[ast-export-added]** `packages/connector/cli-account/src/context.ts` — 新增导出: registerCliPathContext
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: STDERR_TAIL_BYTES
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: MAX_OUTPUT_BYTES
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: AUTHORIZATION_TIMEOUT_MS
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: TERMINATE_GRACE_MS
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: DRAIN_AFTER_EXIT_MS
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: CliCommandExecutorOptions
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: CliCommandResult
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: CliRunOptions
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: StreamText
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: LineSplitter
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: splitLines
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: skipping
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: afterCarriageReturn
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: utf8Tail
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: readStream
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: headBytes
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: CliCommandExecutor
- **[ast-export-added]** `packages/connector/cli-account/src/executor.ts` — 新增导出: drain
- **[ast-export-added]** `packages/connector/cli-account/src/types.ts` — 新增导出: CliCommandFailure
- **[ast-export-added]** `packages/connector/cli-account/src/types.ts` — 新增导出: CliAccountView
- **[ast-export-added]** `packages/connector/cli-account/src/types.ts` — 新增导出: CliAccountDictionaries
- **[ast-export-added]** `packages/connector/cli-account/src/types.ts` — 新增导出: CliAccountText
- **[ast-export-added]** `packages/connector/cli-account/src/types.ts` — 新增导出: CliOperationControl
- **[ast-export-added]** `packages/connector/cli-account/src/types.ts` — 新增导出: CliAccountPreparation
- **[ast-export-added]** `packages/connector/cli-account/src/types.ts` — 新增导出: CliAccountRegistration
- **[ast-export-added]** `packages/connector/cli-account/src/types.ts` — 新增导出: CliAccountHandle
- **[ast-export-added]** `packages/connector/upstream-skills/src/types.ts` — 新增导出: UpstreamSkillSelection
- **[ast-export-added]** `packages/connector/upstream-skills/src/types.ts` — 新增导出: UpstreamSkillSet
- **[ast-export-added]** `packages/connector/upstream-skills/src/types.ts` — 新增导出: UpstreamSkillsRegistration
- **[ast-export-added]** `packages/connector/upstream-skills/src/types.ts` — 新增导出: UpstreamSkillsHandle
- **[ast-export-added]** `packages/core/agent/src/consumed-work.ts` — 新增导出: ConsumedWorkFoldState
- **[ast-export-added]** `packages/core/agent/src/consumed-work.ts` — 新增导出: foldConsumedWorkForEvent
- **[ast-export-added]** `packages/core/agent/src/consumed-work.ts` — 新增导出: hadStep
- **[ast-export-added]** `packages/core/agent/src/consumed-work.ts` — 新增导出: hadClaim
- **[ast-export-added]** `packages/core/session/src/types.ts` — 新增导出: SessionOrigin
- **[ast-export-added]** `packages/core/session/src/types.ts` — 新增导出: SessionHeaderMeta
- **[ast-export-added]** `packages/core/session/src/surface.ts` — 新增导出: SystemSurfaceNode
- **[ast-export-added]** `packages/core/session/src/surface.ts` — 新增导出: systems
- **[ast-export-added]** `packages/core/session/src/validation.ts` — 新增导出: assertSystemSectionMetadata
- **[ast-export-added]** `packages/core/session/src/validation.ts` — 新增导出: contentIndex
- **[ast-export-added]** `packages/core/session/src/validation.ts` — 新增导出: noticeIndex
- **[ast-export-added]** `packages/core/session/src/validation.ts` — 新增导出: SessionSeedMode
- **[ast-export-added]** `packages/core/session/src/validation.ts` — 新增导出: validateSeedEvent
- **[ast-export-added]** `packages/core/session/src/validation.ts` — 新增导出: replaySurfaceEvent
- **[ast-export-added]** `packages/core/session/src/validation.ts` — 新增导出: acceptSeedEvents
- **[ast-export-added]** `packages/core/session/src/validation.ts` — 新增导出: isInheritedSeedMarker
- **[ast-export-added]** `packages/core/session/src/validation.ts` — 新增导出: validateInheritedCut
- **[ast-export-added]** `packages/core/session/src/validation.ts` — 新增导出: needsInheritedSeedMarker
- **[ast-export-added]** `packages/core/session/src/validation.ts` — 新增导出: CheckSessionLogResult
- **[ast-export-added]** `packages/core/session/src/validation.ts` — 新增导出: checkSessionLog
- **[ast-export-added]** `packages/core/session/src/validation.ts` — 新增导出: checkedHeader
- **[ast-export-added]** `packages/core/session/src/validation.ts` — 新增导出: validateSessionLog
- **[ast-export-added]** `packages/core/session/src/validation.ts` — 新增导出: buildSessionHeader
- **[ast-export-added]** `packages/core/tool-registry-ptc/src/errors.ts` — 新增导出: CODE_RUN_ERROR_CODES
- **[ast-export-added]** `packages/core/tool-registry-ptc/src/errors.ts` — 新增导出: CodeRunErrorCode
- **[ast-export-added]** `packages/core/tools/src/contracts.ts` — 新增导出: ToolGuidance
- **[ast-export-added]** `packages/core/tools/src/contracts.ts` — 新增导出: ToolCompositionError
- **[ast-export-added]** `packages/core/tools/src/registry.ts` — 新增导出: ToolRegistry
- **[ast-export-added]** `packages/core/tools/src/registry.ts` — 新增导出: ToolRegistryUnavailableError
- **[ast-export-added]** `packages/core/tools/src/step.ts` — 新增导出: ToolStep
- **[ast-export-added]** `packages/core/tools/src/agent-tools.ts` — 新增导出: AgentToolRegistry
- **[ast-export-added]** `packages/core/tools/src/native-registry.ts` — 新增导出: NativeToolRegistry
- **[ast-export-added]** `packages/document/office-kit/src/types.ts` — 新增导出: DocumentRenderer
- **[ast-export-added]** `packages/document/tool-document/src/error.ts` — 新增导出: OFFICE_TOOL_ERROR_CODES
- **[ast-export-added]** `packages/document/tool-document/src/error.ts` — 新增导出: OfficeToolErrorCode
- **[ast-export-added]** `packages/document/tool-document/src/error.ts` — 新增导出: OFFICE_KIT_FAILURE_CODES
- **[ast-export-added]** `packages/document/tool-document/src/error.ts` — 新增导出: OfficeToolError
- **[ast-export-added]** `packages/experimental/browser-use-runtime/src/error.ts` — 新增导出: BROWSER_SESSION_ERROR_CODES
- **[ast-export-added]** `packages/experimental/browser-use-runtime/src/error.ts` — 新增导出: BrowserSessionErrorCode
- **[ast-export-added]** `packages/experimental/browser-use-runtime/src/error.ts` — 新增导出: BrowserSessionError
- **[ast-export-added]** `packages/experimental/browser-use-stagehand-native/src/error.ts` — 新增导出: STAGEHAND_ERROR_CODES
- **[ast-export-added]** `packages/experimental/browser-use-stagehand-native/src/error.ts` — 新增导出: StagehandErrorCode
- **[ast-export-added]** `packages/experimental/browser-use-stagehand-native/src/error.ts` — 新增导出: isStagehandErrorCode
- **[ast-export-added]** `packages/experimental/browser-use-stagehand-native/src/error.ts` — 新增导出: StagehandError
- **[ast-export-added]** `packages/experimental/browser-use-stagehand-native/src/error.ts` — 新增导出: StagehandDrainError
- **[ast-export-added]** `packages/experimental/claude-code-mods/src/host-ops.ts` — 新增导出: ModUnansweredError
- **[ast-export-added]** `packages/experimental/client-ui-connectors/src/types.ts` — 新增导出: Transport
- **[ast-export-added]** `packages/experimental/client-ui-connectors/src/types.ts` — 新增导出: AuthKind
- **[ast-export-added]** `packages/experimental/client-ui-connectors/src/types.ts` — 新增导出: DraftRow
- **[ast-export-added]** `packages/experimental/client-ui-connectors/src/types.ts` — 新增导出: ServerDraft
- **[ast-export-added]** `packages/experimental/client-ui-connectors/src/types.ts` — 新增导出: DraftProblem
- **[ast-export-added]** `packages/experimental/client-ui-connectors/src/types.ts` — 新增导出: DraftEntry
- **[ast-export-added]** `packages/experimental/client-ui-connectors/src/types.ts` — 新增导出: CustomServerStatus
- **[ast-export-added]** `packages/experimental/client-ui-connectors/src/types.ts` — 新增导出: CustomServerView
- **[ast-export-added]** `packages/experimental/client-ui-connectors/src/types.ts` — 新增导出: CustomServersList
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeReviewList
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeReviewRepository
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeReviewHost
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeReviewFrame
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeReviewCountFrame
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeReviewChangeRequest
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeWorktreeBases
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeRemoteDefault
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeRemoteBranches
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeLocalWriteFile
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeLocalWrite
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeLocalWriteResult
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeLensId
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeLensFile
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeLineRange
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeLensKeep
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeLensResult
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeLensSource
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeLensInput
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeLens
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeLensRequest
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeLensFrame
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeRegisteredLens
- **[ast-export-added]** `packages/experimental/client-ui-forge/src/types.ts` — 新增导出: ForgeExtensionState
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeDocumentId
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeClientId
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeRenderBackend
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeLoadingStage
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeOpenRequest
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeViewport
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeDocumentInfo
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeNativeView
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficePreviewAvailability
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeDocumentStatus
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeDocumentGeometry
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeReconnectTrigger
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeReconnectResult
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeOpenedDocument
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeOpenProgress
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeFrameRequest
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficePaintRequest
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeFrameReply
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficePagePreviewRequest
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficePagePreviewReply
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeHeaderQuery
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeQueryResult
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficePresentationControl
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeSelectionFormat
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeSelectionText
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeSelectionCommand
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeSelectionInput
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeEngineEvent
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeDocumentEvent
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 新增导出: OfficeRetentionFrame
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding/src/config.ts` — 新增导出: fraction
- **[ast-export-added]** `packages/experimental/computer-use-cua-driver-native/src/error.ts` — 新增导出: CUA_DRIVER_ERROR_CODES
- **[ast-export-added]** `packages/experimental/computer-use-cua-driver-native/src/error.ts` — 新增导出: CuaDriverErrorCode
- **[ast-export-added]** `packages/experimental/computer-use-cua-driver-native/src/error.ts` — 新增导出: CuaDriverError
- **[ast-export-added]** `packages/experimental/cua-macos/src/guidance.ts` — 新增导出: operationGuidance
- **[ast-export-added]** `packages/experimental/cua-macos/src/guidance.ts` — 新增导出: mouseGuidance
- **[ast-export-added]** `packages/experimental/cua-macos/src/guidance.ts` — 新增导出: activityGuidance
- **[ast-export-added]** `packages/experimental/cua-macos/src/guidance.ts` — 新增导出: macosGuidance
- **[ast-export-added]** `packages/experimental/cua-macos/src/guidance.ts` — 新增导出: PROGRAM_GUIDANCE
- **[ast-export-added]** `packages/experimental/cua/src/access.ts` — 新增导出: macPermissionProcess
- **[ast-export-added]** `packages/experimental/cua/src/types.ts` — 新增导出: CuaProgramImage
- **[ast-export-added]** `packages/experimental/cua/src/types.ts` — 新增导出: CuaAccessibilityOptions
- **[ast-export-added]** `packages/experimental/cua/src/types.ts` — 新增导出: CuaActionSchema
- **[ast-export-added]** `packages/experimental/cua/src/types.ts` — 新增导出: CuaSystemInputOptions
- **[ast-export-added]** `packages/experimental/cua/src/tool-registration.ts` — 新增导出: CuaPrograms
- **[ast-export-added]** `packages/experimental/cua/src/tool-registration.ts` — 新增导出: fixedScreenshotTarget
- **[ast-export-added]** `packages/experimental/cua/src/tool-registration.ts` — 新增导出: installCuaTools
- **[ast-export-added]** `packages/experimental/cua/src/tool-registration.ts` — 新增导出: ptcBridgeUrl
- **[ast-export-added]** `packages/experimental/cua/src/tool-registration.ts` — 新增导出: programBridgeUrl
- **[ast-export-added]** `packages/experimental/cua/src/tool-registration.ts` — 新增导出: rawPrompt
- **[ast-export-added]** `packages/experimental/cua/src/tool-registration.ts` — 新增导出: removeTool
- **[ast-export-added]** `packages/experimental/cua/src/tool-registration.ts` — 新增导出: removePrompt
- **[ast-export-added]** `packages/experimental/cua/src/tool-registration.ts` — 新增导出: programs
- **[ast-export-added]** `packages/experimental/cua/src/tool-registration.ts` — 新增导出: modeOf
- **[ast-export-added]** `packages/experimental/cua/src/tool-registration.ts` — 新增导出: resync
- **[ast-export-added]** `packages/experimental/cua/src/tool-registration.ts` — 新增导出: resyncAll
- **[ast-export-added]** `packages/experimental/cua/src/tool-registration.ts` — 新增导出: runtimeCtx
- **[ast-export-added]** `packages/experimental/environment-ssh/src/bootstrap.ts` — 新增导出: metadataPrefix
- **[ast-export-added]** `packages/experimental/environment-ssh/src/bootstrap.ts` — 新增导出: metadataSchema
- **[ast-export-added]** `packages/experimental/environment-ssh/src/bootstrap.ts` — 新增导出: DaemonBundle
- **[ast-export-added]** `packages/experimental/environment-ssh/src/bootstrap.ts` — 新增导出: loadDaemon
- **[ast-export-added]** `packages/experimental/environment-ssh/src/bootstrap.ts` — 新增导出: responseSchema
- **[ast-export-added]** `packages/experimental/environment-ssh/src/bootstrap.ts` — 新增导出: remoteScript
- **[ast-export-added]** `packages/experimental/environment-ssh/src/bootstrap.ts` — 新增导出: bootstrapDaemon
- **[ast-export-added]** `packages/experimental/environment/src/errors.ts` — 新增导出: EnvironmentErrorCode
- **[ast-export-added]** `packages/experimental/environment/src/errors.ts` — 新增导出: EnvironmentError
- **[ast-export-added]** `packages/experimental/environment/src/handle.ts` — 新增导出: EnvironmentHandle
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentValue
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentLimits
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentRemoteFailure
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentInfo
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentExecResult
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: OriginCallResult
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: OriginParams
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentHandlers
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentContext
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentFunction
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentHostHandler
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentAuthMechanism
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentChannelSecurity
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentChannel
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentHostKey
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentConfirmation
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentOpenContext
- **[ast-export-added]** `packages/experimental/environment/src/types.ts` — 新增导出: EnvironmentTransport
- **[ast-export-added]** `packages/experimental/forge-session/src/types.ts` — 新增导出: ForgeCommandRule
- **[ast-export-added]** `packages/experimental/forge-session/src/types.ts` — 新增导出: ForgeCommandGroup
- **[ast-export-added]** `packages/experimental/forge-session/src/types.ts` — 新增导出: ForgeCommandArguments
- **[ast-export-added]** `packages/experimental/forge-session/src/types.ts` — 新增导出: ForgeCommandSelection
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ChangeRequestBrief
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ChangeRequestBriefUpdate
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ChangeRequestAutoMerge
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: AutoMergeRequest
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ForgeReviewChange
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ForgeViewerFilter
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ForgeViewerCapability
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ForgeViewerSource
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ForgeViewerQuery
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ChangeRequestViewerReview
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ChangeRequestSummary
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ForgeViewerList
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ChangeRequestDescription
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ChangeRequestLabel
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ChangeRequestActivityItem
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ChangeRequestActivity
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ChangeRequestNoun
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ForgeDescription
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ForgeRegistrationHandle
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ChangeRequestBriefListener
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ChangeRequestWatchOptions
- **[ast-export-added]** `packages/experimental/forge/src/types.ts` — 新增导出: ChangeRequestKnownState
- **[ast-export-added]** `packages/experimental/frame-forwarding/src/types.ts` — 新增导出: FrameRxId
- **[ast-export-added]** `packages/experimental/frame-forwarding/src/types.ts` — 新增导出: FrameConnectionId
- **[ast-export-added]** `packages/experimental/frame-forwarding/src/types.ts` — 新增导出: FrameForwardingViewport
- **[ast-export-added]** `packages/experimental/frame-forwarding/src/types.ts` — 新增导出: FrameForwardingFrameMetadata
- **[ast-export-added]** `packages/experimental/frame-forwarding/src/types.ts` — 新增导出: FrameForwardingCapabilities
- **[ast-export-added]** `packages/experimental/frame-forwarding/src/types.ts` — 新增导出: FrameChannelCloseCause
- **[ast-export-added]** `packages/experimental/frame-forwarding/src/types.ts` — 新增导出: FrameChannelState
- **[ast-export-added]** `packages/experimental/frame-forwarding/src/types.ts` — 新增导出: FrameFailureSource
- **[ast-export-added]** `packages/experimental/frame-forwarding/src/types.ts` — 新增导出: FrameChannelSnapshot
- **[ast-export-added]** `packages/experimental/frame-forwarding/src/types.ts` — 新增导出: FrameForwardingEvent
- **[ast-export-added]** `packages/experimental/frame-forwarding/src/types.ts` — 新增导出: FrameViewportResult
- **[ast-export-added]** `packages/experimental/frame-forwarding/src/config.ts` — 新增导出: windowBudget
- **[ast-export-added]** `packages/experimental/frame-forwarding/src/host/service.ts` — 新增导出: FrameTx
- **[ast-export-added]** `packages/experimental/frame-forwarding/src/host/service.ts` — 新增导出: FrameChannel
- **[ast-export-added]** `packages/experimental/frame-forwarding/src/host/service.ts` — 新增导出: FrameForwardingService
- **[ast-export-added]** `packages/experimental/hook-protocol/src/errors.ts` — 新增导出: HOOK_ERROR_NAME
- **[ast-export-added]** `packages/experimental/hook-protocol/src/errors.ts` — 新增导出: HOOK_DENIED
- **[ast-export-added]** `packages/experimental/hook-protocol/src/errors.ts` — 新增导出: HOOK_BLOCKED
- **[ast-export-added]** `packages/experimental/im-session-commands/src/config.ts` — 新增导出: SessionCommandAllow
- **[ast-export-added]** `packages/experimental/im-session-commands/src/config.ts` — 新增导出: SessionCommandsConfig
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: BUILTIN_ORDER
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: BY
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: BUILTINS
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: StoredCommandReceipt
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: DecidedCommand
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: storedSessionId
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: commandReceiptSchema
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: imSessionCommandsDomain
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: ImSessionCommandsDomain
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: homeOf
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: inThread
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: SessionCommands
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: builtin
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: persistPending
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: privileged
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: operationId
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: cutoff
- **[ast-export-added]** `packages/experimental/im-session-commands/src/commands.ts` — 新增导出: thread
- **[ast-export-added]** `packages/experimental/im-session-commands/src/locale.ts` — 新增导出: SessionCommandsLocale
- **[ast-export-added]** `packages/experimental/im-session-commands/src/locale.ts` — 新增导出: BuiltinCommandName
- **[ast-export-added]** `packages/experimental/im-session-commands/src/locale.ts` — 新增导出: SessionCommandStrings
- **[ast-export-added]** `packages/experimental/im-session-commands/src/locale.ts` — 新增导出: zh
- **[ast-export-added]** `packages/experimental/im-session-commands/src/locale.ts` — 新增导出: stringsOf
- **[ast-export-added]** `packages/experimental/im-session-commands/src/locale.ts` — 新增导出: fill
- **[ast-export-added]** `packages/experimental/im-session-commands/src/locale.ts` — 新增导出: describeAge
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImSourceId
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImChatKey
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImMessageKey
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: splitKey
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImChat
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImMessage
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImCommand
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImOutcome
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImMessageEvent
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImEventDelivery
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImButtonEvent
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImSelectEvent
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImCheckEvent
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImReactionEvent
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImSourceConfig
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImConfig
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImDispatcherConfig
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImComposition
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImBinding
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImSessionSpec
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImSessionRecord
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImDeliveryMode
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImDelivery
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImSessionFilter
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImResetOptions
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImSessions
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImSendOptions
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImSendResult
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImOutgoing
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImHistory
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImFormatOptions
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImOutputs
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImApi
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImStatus
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImSegment
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImActivity
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImActivityChange
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImOutputRenderer
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImOutputIO
- **[ast-export-added]** `packages/experimental/im/src/api.ts` — 新增导出: ImTurnOutput
- **[ast-export-added]** `packages/experimental/im/src/error.ts` — 新增导出: ImErrorOptions
- **[ast-export-added]** `packages/experimental/im/src/error.ts` — 新增导出: ImError
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: ImMediaKind
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: ImMediaRef
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: ImMediaItem
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: ImMediaFileItem
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: MEDIA_KINDS
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: KIND_LABELS
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: attrsOf
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: imageAttachmentSchema
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: mediaRefs
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: mediaKindOf
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: mediaRefAt
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: attrs
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: cleanName
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: mediaLabel
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: MEDIA_ID
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: parseMediaId
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: PNG
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: JPEG
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: matchesBytes
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: matchesAscii
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: sniffImageMediaType
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: ImMediaStoreOptions
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: ImMediaStore
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: im
- **[ast-export-added]** `packages/experimental/im/src/media.ts` — 新增导出: fetched
- **[ast-export-added]** `packages/experimental/liveshare-protocol/src/tunnel-protocol.ts` — 新增导出: LIVESHARE_OWNER_PLATFORMS
- **[ast-export-added]** `packages/experimental/liveshare-protocol/src/tunnel-protocol.ts` — 新增导出: LiveshareOwnerPlatform
- **[ast-export-added]** `packages/experimental/liveshare-protocol/src/tunnel-protocol.ts` — 新增导出: isOwnerPlatform
- **[ast-export-added]** `packages/experimental/liveshare/src/host/share-host.ts` — 新增导出: ownerHostClaim
- **[ast-export-added]** `packages/experimental/liveshare/src/host/share-host.ts` — 新增导出: ownsOwnerState
- **[ast-export-added]** `packages/experimental/liveshare/src/host/share-host.ts` — 新增导出: claimReleasedByTeardown
- **[ast-export-added]** `packages/experimental/liveshare/src/host/share-host.ts` — 新增导出: takeOwnerStateClaim
- **[ast-export-added]** `packages/experimental/read-aloud/src/types.ts` — 新增导出: ReadAloudStatus
- **[ast-export-added]** `packages/experimental/read-aloud/src/types.ts` — 新增导出: SynthesisFacts
- **[ast-export-added]** `packages/experimental/read-aloud/src/types.ts` — 新增导出: VoiceSelection
- **[ast-export-added]** `packages/experimental/read-aloud/src/types.ts` — 新增导出: SampleRequest
- **[ast-export-added]** `packages/experimental/read-aloud/src/types.ts` — 新增导出: ReadingTarget
- **[ast-export-added]** `packages/experimental/read-aloud/src/types.ts` — 新增导出: ReadingSegment
- **[ast-export-added]** `packages/experimental/read-aloud/src/types.ts` — 新增导出: ReadingPlan
- **[ast-export-added]** `packages/experimental/read-aloud/src/types.ts` — 新增导出: SegmentRequest
- **[ast-export-added]** `packages/experimental/read-aloud/src/types.ts` — 新增导出: AudioFrame
- **[ast-export-added]** `packages/experimental/speech-to-text/src/types.ts` — 新增导出: SpeechUnavailableReason
- **[ast-export-added]** `packages/experimental/speech-to-text/src/types.ts` — 新增导出: SpeechAutomaticChoice
- **[ast-export-added]** `packages/experimental/speech-to-text/src/types.ts` — 新增导出: SpeechFailureCode
- **[ast-export-added]** `packages/experimental/speech-to-text/src/failure.ts` — 新增导出: SpeechTranscriptionError
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: OarRunSpec
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: FailureStage
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: FailureCategory
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: failureAdvice
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: OAR_FAILURE_CODES
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: OarFailureCode
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: stageCodes
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: OarFailure
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: stageFailure
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: reportFailure
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: textTask
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: cancellationFailure
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: disposeSession
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: completedTurn
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: publishRun
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: streamedText
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: collectOutput
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: runTurn
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: inputId
- **[ast-export-added]** `packages/experimental/subagent-oar/src/run.ts` — 新增导出: startOarRun
- **[ast-export-added]** `packages/experimental/text-to-speech/src/types.ts` — 新增导出: SynthesisProviderId
- **[ast-export-added]** `packages/experimental/text-to-speech/src/types.ts` — 新增导出: SynthesisAudioFormat
- **[ast-export-added]** `packages/experimental/text-to-speech/src/types.ts` — 新增导出: SynthesisProviderInfo
- **[ast-export-added]** `packages/experimental/text-to-speech/src/types.ts` — 新增导出: SynthesisUnavailableReason
- **[ast-export-added]** `packages/experimental/text-to-speech/src/types.ts` — 新增导出: SynthesisAvailability
- **[ast-export-added]** `packages/experimental/text-to-speech/src/types.ts` — 新增导出: SynthesisAvailabilitySource
- **[ast-export-added]** `packages/experimental/text-to-speech/src/types.ts` — 新增导出: SynthesisProviderView
- **[ast-export-added]** `packages/experimental/text-to-speech/src/types.ts` — 新增导出: SynthesisSnapshot
- **[ast-export-added]** `packages/experimental/text-to-speech/src/types.ts` — 新增导出: SynthesisSelectionPatch
- **[ast-export-added]** `packages/experimental/text-to-speech/src/types.ts` — 新增导出: SynthesisFailureCode
- **[ast-export-added]** `packages/experimental/text-to-speech/src/types.ts` — 新增导出: SynthesisInput
- **[ast-export-added]** `packages/experimental/text-to-speech/src/types.ts` — 新增导出: SynthesisProvider
- **[ast-export-added]** `packages/experimental/text-to-speech/src/types.ts` — 新增导出: SynthesisRequest
- **[ast-export-added]** `packages/experimental/text-to-speech/src/types.ts` — 新增导出: SynthesisSpec
- **[ast-export-added]** `packages/experimental/text-to-speech/src/failure.ts` — 新增导出: SpeechSynthesisError
- **[ast-export-added]** `packages/experimental/tool-ralph/src/error.ts` — 新增导出: RALPH_ERROR_CODES
- **[ast-export-added]** `packages/experimental/tool-ralph/src/error.ts` — 新增导出: RalphErrorCode
- **[ast-export-added]** `packages/experimental/tool-ralph/src/error.ts` — 新增导出: RalphError
- **[ast-export-added]** `packages/experimental/webworker-packer/src/pack.ts` — 新增导出: profilePatchPath
- **[ast-export-added]** `packages/experimental/webworker-packer/src/pack.ts` — 新增导出: RELATIVE_LITERAL
- **[ast-export-added]** `packages/experimental/webworker-packer/src/pack.ts` — 新增导出: hinted
- **[ast-export-added]** `packages/experimental/webworker-packer/src/repository.ts` — 新增导出: PREVIEW_MOCK_ROW
- **[ast-export-added]** `packages/experimental/webworker-packer/src/repository.ts` — 新增导出: PREVIEW_ENTRY_CONFIG
- **[ast-export-added]** `packages/experimental/webworker-packer/src/repository.ts` — 新增导出: previewProfilePatch
- **[ast-export-added]** `packages/experimental/webworker-packer/src/repository.ts` — 新增导出: overrideRows
- **[ast-export-added]** `packages/experimental/webworker-packer/src/repository.ts` — 新增导出: composedRows
- **[ast-export-added]** `packages/experimental/webworker-packer/src/repository.ts` — 新增导出: configOf
- **[ast-export-added]** `packages/experimental/webworker-runtime/src/fixture-manifest.ts` — 新增导出: PreviewLink
- **[ast-export-added]** `packages/experimental/webworker-runtime/src/fixture-manifest.ts` — 新增导出: SAME_ORIGIN_PROBE
- **[ast-export-added]** `packages/experimental/webworker-runtime/src/fixture-manifest.ts` — 新增导出: parseLinks
- **[ast-export-added]** `packages/experimental/worktree/src/types.ts` — 新增导出: EnterWorktreeRequest
- **[ast-export-added]** `packages/experimental/worktree/src/types.ts` — 新增导出: EnteredWorktree
- **[ast-export-added]** `packages/experimental/worktree/src/projection.ts` — 新增导出: ENTERED_RECORD
- **[ast-export-added]** `packages/experimental/worktree/src/projection.ts` — 新增导出: enteredWorktreeSchema
- **[ast-export-added]** `packages/experimental/worktree/src/error.ts` — 新增导出: WORKTREE_ERROR_CODES
- **[ast-export-added]** `packages/experimental/worktree/src/error.ts` — 新增导出: WorktreeErrorCode
- **[ast-export-added]** `packages/experimental/worktree/src/error.ts` — 新增导出: WorktreeError
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/inspect-registry.ts` — 新增导出: INSPECT_ERROR_CODES
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/inspect-registry.ts` — 新增导出: InspectErrorCode
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/inspect-registry.ts` — 新增导出: InspectError
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/inspect-registry.ts` — 新增导出: isCancellation
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: DYNAMIC_TOOL
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: VALID_TYPES
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: DynamicToolDefinition
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: DynamicToolMarker
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: isDensePlainArray
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: assertSchemaContainerKeys
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: CloneDestination
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: CloneTask
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: cloneJson
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: assertSchemaKeys
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: normalizeParameterSchemaSpec
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: rootAnnotations
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: normalizeRequiredNames
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: NormalizeRoot
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: NormalizeValueDestination
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: NormalizeMapDestination
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: NormalizeTask
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: assignNormalizedValue
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: assignNormalizedMap
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: normalizePropertyMap
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: mapEntries
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: requiredKey
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: prop
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: nestedRequired
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: markDynamicTool
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: assertDynamicTool
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: isContentBlockShape
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: RETURN_PREVIEW_LIMIT
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: describeReturn
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: assertRenderedContent
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: PLUGIN_TOOL_ERROR_CODES
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: PluginToolErrorCode
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: PluginToolError
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: keepsIdentity
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: pluginToolFailure
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: sandboxDefineTool
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: rawExecute
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: rawRender
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: rawPresentationMeta
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: erasedDefineTool
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: normalizeHandler
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: rawHandler
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: sandboxRegisterTool
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: CTX_VERBS
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: TIMER_VERBS
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: sandboxTools
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: denyContext
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: guardedService
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: declaredInjects
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: sandboxContext
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: denyRead
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: readService
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: isPlugin
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: guardedPlugin
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: functionPlugin
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: objectPlugin
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: rejectGuard
- **[ast-export-added]** `packages/extensions/cordis-host-runner/src/guard.ts` — 新增导出: pluginName
- **[ast-export-added]** `packages/fs/fs/src/types.ts` — 新增导出: FsWriteBytesOutcome
- **[ast-export-added]** `packages/interaction/action-cards/src/types.ts` — 新增导出: ActionCardId
- **[ast-export-added]** `packages/interaction/action-cards/src/types.ts` — 新增导出: ActionCardFence
- **[ast-export-added]** `packages/interaction/permission-presets/src/types.ts` — 新增导出: PermissionPresetSetRequest
- **[ast-export-added]** `packages/llm/deepseek-llm-api-extensions/src/types.ts` — 新增导出: DeepSeekLlmApiHeaderMap
- **[ast-export-added]** `packages/llm/deepseek-llm-api-extensions/src/types.ts` — 新增导出: DeepSeekLlmApiHeaderRequest
- **[ast-export-added]** `packages/llm/deepseek-llm-api-extensions/src/types.ts` — 新增导出: DeepSeekLlmApiHeaderProvider
- **[ast-export-added]** `packages/llm/llm-deepseek/src/config.ts` — 新增导出: fileUploadConcurrency
- **[ast-export-added]** `packages/llm/llm-deepseek/src/config.ts` — 新增导出: fileUploadMaxRetries
- **[ast-export-added]** `packages/llm/llm-deepseek/src/config.ts` — 新增导出: fileUploadRetryDelayMs
- **[ast-export-added]** `packages/llm/llm-deepseek/src/defaults.ts` — 新增导出: MAX_FILE_UPLOAD_CONCURRENCY
- **[ast-export-added]** `packages/llm/llm-deepseek/src/defaults.ts` — 新增导出: MAX_FILE_UPLOAD_RETRIES
- **[ast-export-added]** `packages/llm/llm-deepseek/src/defaults.ts` — 新增导出: DEFAULT_FILE_UPLOAD_RETRY_DELAY_MS
- **[ast-export-added]** `packages/llm/llm-deepseek/src/request-pricing.ts` — 新增导出: DEFAULT_REQUEST_IMAGE_TARGET_BYTES
- **[ast-export-added]** `packages/llm/llm-deepseek/src/request-pricing.ts` — 新增导出: resolveRequestImageTargetBytes
- **[ast-export-added]** `packages/llm/llm-deepseek/src/file-store.ts` — 新增导出: FILES_API_TIMEOUT
- **[ast-export-added]** `packages/llm/llm-deepseek/src/file-store.ts` — 新增导出: UploadBackoff
- **[ast-export-added]** `packages/llm/llm-deepseek/src/file-store.ts` — 新增导出: FileRequestBackoff
- **[ast-export-added]** `packages/llm/llm-deepseek/src/file-store.ts` — 新增导出: reclaimed
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/config.ts` — 新增导出: DEFAULT_REQUEST_IMAGE_BUDGET_COUNT
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/config.ts` — 新增导出: ProviderRowConfig
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/config.ts` — 新增导出: profileFields
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/config.ts` — 新增导出: ProviderConfig
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/config.ts` — 新增导出: rowProfile
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/config.ts` — 新增导出: requestImageBudgetCount
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/registry.ts` — 新增导出: PiAiProviderRegistration
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/registry.ts` — 新增导出: PiAiProviders
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/registry.ts` — 新增导出: PiAiRowRoute
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/registry.ts` — 新增导出: PiAiRowRoutes
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/registry.ts` — 新增导出: comparePositions
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/registry.ts` — 新增导出: sameRoutes
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/registry.ts` — 新增导出: routesInEffect
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/registry.ts` — 新增导出: lay
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/registry.ts` — 新增导出: PiAiProviderRegistry
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/registry.ts` — 新增导出: routeOf
- **[ast-export-added]** `packages/llm/llm-pi-ai/src/registry.ts` — 新增导出: side
- **[ast-export-added]** `packages/llm/llm/src/message.ts` — 新增导出: SystemPromptSectionState
- **[ast-export-added]** `packages/llm/llm/src/message.ts` — 新增导出: extractTextContent
- **[ast-export-added]** `packages/mcp/mcp-account/src/types.ts` — 新增导出: McpAccountCopy
- **[ast-export-added]** `packages/mcp/mcp-account/src/types.ts` — 新增导出: McpAccountRegistration
- **[ast-export-added]** `packages/mcp/mcp-client/src/tools.ts` — 新增导出: McpToolSend
- **[ast-export-added]** `packages/mcp/mcp-client/src/tools.ts` — 新增导出: SESSION_EXPIRED_NOT_RUN
- **[ast-export-added]** `packages/mcp/mcp-client/src/tools.ts` — 新增导出: McpSessionRefused
- **[ast-export-added]** `packages/mcp/mcp-client/src/tools.ts` — 新增导出: McpCallRecovery
- **[ast-export-added]** `packages/mcp/mcp-client/src/tools.ts` — 新增导出: sends
- **[ast-export-added]** `packages/mcp/mcp-client/src/tools.ts` — 新增导出: outputValidators
- **[ast-export-added]** `packages/mcp/mcp-client/src/tools.ts` — 新增导出: outputCheck
- **[ast-export-added]** `packages/mcp/mcp-client/src/tools.ts` — 新增导出: invalidResult
- **[ast-export-added]** `packages/mcp/mcp-client/src/tools.ts` — 新增导出: sendAgain
- **[ast-export-added]** `packages/mcp/mcp-client/src/tools.ts` — 新增导出: waited
- **[ast-export-added]** `packages/mcp/mcp-client/src/tools.ts` — 新增导出: OutputCheck
- **[ast-export-added]** `packages/mcp/mcp-client/src/tools.ts` — 新增导出: compileOutputCheck
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: MCP_LOCAL_ERROR_CODES
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: McpLocalErrorCode
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: McpLocalError
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: MCP_TOOL_ERROR_CODES
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: McpToolErrorCode
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: McpToolError
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: SDK_ERROR_CODES
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: mcpRequestError
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: McpAuthorizationRequired
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: oauthFailure
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: reauthorizationCodes
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: SESSION_REJECTION
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: sessionRejected
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: eventStreamRefused
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: REDACTED
- **[ast-export-added]** `packages/mcp/mcp-client/src/diagnostic.ts` — 新增导出: segmentOf
- **[ast-export-added]** `packages/mcp/mcp-client/src/connection.ts` — 新增导出: SESSION_EXPIRED
- **[ast-export-added]** `packages/mcp/mcp-client/src/connection.ts` — 新增导出: resolveBinding
- **[ast-export-added]** `packages/mcp/mcp-client/src/connection.ts` — 新增导出: authorizationFailed
- **[ast-export-added]** `packages/mcp/mcp-client/src/connection.ts` — 新增导出: attempted
- **[ast-export-added]** `packages/mcp/mcp-client/src/connection.ts` — 新增导出: nextValue
- **[ast-export-added]** `packages/mcp/mcp-client/src/config.ts` — 新增导出: StdioSchema
- **[ast-export-added]** `packages/mcp/mcp-client/src/config.ts` — 新增导出: StreamableHttpSchema
- **[ast-export-added]** `packages/mcp/mcp-client/src/config.ts` — 新增导出: hasOAuthWithAuthorizationHeader
- **[ast-export-added]** `packages/mcp/mcp-client/src/host.ts` — 新增导出: McpServerInstance
- **[ast-export-added]** `packages/mcp/mcp-client/src/host.ts` — 新增导出: McpClientHost
- **[ast-export-added]** `packages/mcp/mcp-client/src/status.ts` — 新增导出: McpToolRegistrar
- **[ast-export-added]** `packages/mcp/mcp-client/src/types.ts` — 新增导出: McpAuthorizationReason
- **[ast-export-added]** `packages/mcp/mcp-client/src/types.ts` — 新增导出: McpOAuthAttemptId
- **[ast-export-added]** `packages/mcp/mcp-client/src/types.ts` — 新增导出: McpOAuthAttemptView
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth.ts` — 新增导出: CLEANUP_FAILED
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth.ts` — 新增导出: CLEANUP_UNSETTLED
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth.ts` — 新增导出: CALLBACK_PAGE
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth.ts` — 新增导出: CALLBACK_PAGES
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth.ts` — 新增导出: McpOAuthAuthorization
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth.ts` — 新增导出: safe
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth.ts` — 新增导出: clientKey
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth.ts` — 新增导出: redirect
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth.ts` — 新增导出: authorizationCode
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth.ts` — 新增导出: serverUrl
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth.ts` — 新增导出: challengeResponse
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth.ts` — 新增导出: issuerKey
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth.ts` — 新增导出: callback
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth-options.ts` — 新增导出: McpOAuthConfig
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth-options.ts` — 新增导出: McpOAuthConfigInput
- **[ast-export-added]** `packages/mcp/mcp-client/src/oauth-options.ts` — 新增导出: OAuthSchema
- **[ast-export-added]** `packages/mcp/mcp-client/src/probe.ts` — 新增导出: authorizationFailure
- **[ast-export-added]** `packages/mcp/mcp-client/src/probe.ts` — 新增导出: oauthConfig
- **[ast-export-added]** `packages/mcp/mcp-manager/src/entry.ts` — 新增导出: DefaultedField
- **[ast-export-added]** `packages/plan/plan-mode/src/error.ts` — 新增导出: PlanModeErrorCode
- **[ast-export-added]** `packages/plan/plan-mode/src/error.ts` — 新增导出: PlanModeError
- **[ast-export-added]** `packages/ptc-runtime/ptc-runtime-node/src/config.ts` — 新增导出: resolveReplScoped
- **[ast-export-added]** `packages/ptc-runtime/ptc-runtime/src/image.ts` — 新增导出: PtcImage
- **[ast-export-added]** `packages/ptc-runtime/ptc-runtime/src/inspectable-value.ts` — 新增导出: PtcInspectableValue
- **[ast-export-added]** `packages/ptc-runtime/ptc-runtime/src/types.ts` — 新增导出: PtcOutput
- **[ast-export-added]** `packages/schedule/schedule/src/source-error.ts` — 新增导出: SourceError
- **[ast-export-added]** `packages/schedule/schedule/src/source-types.ts` — 新增导出: AutomationCandidate
- **[ast-export-added]** `packages/schedule/schedule/src/source-types.ts` — 新增导出: SourceErrorCode
- **[ast-export-added]** `packages/sdk/server/src/server.ts` — 新增导出: RuntimeProcessEvent
- **[ast-export-added]** `packages/sdk/server/src/server.ts` — 新增导出: RuntimeObservation
- **[ast-export-added]** `packages/sdk/server/src/server.ts` — 新增导出: promptTimeZone
- **[ast-export-added]** `packages/sdk/server/src/server.ts` — 新增导出: sampled
- **[ast-export-added]** `packages/sdk/server/src/server.ts` — 新增导出: unknownKey
- **[ast-export-added]** `packages/session/session-format-v3-to-v4/src/codec.ts` — 新增导出: splitSideOrigin
- **[ast-export-added]** `packages/skill/skill/src/error.ts` — 新增导出: SKILL_ERROR_CODES
- **[ast-export-added]** `packages/skill/skill/src/error.ts` — 新增导出: SkillErrorCode
- **[ast-export-added]** `packages/skill/skill/src/error.ts` — 新增导出: SkillError
- **[ast-export-added]** `packages/skill/tool-workspace-dependencies/src/error.ts` — 新增导出: WORKSPACE_DEPENDENCY_ERROR_CODES
- **[ast-export-added]** `packages/skill/tool-workspace-dependencies/src/error.ts` — 新增导出: WorkspaceDependencyErrorCode
- **[ast-export-added]** `packages/skill/tool-workspace-dependencies/src/error.ts` — 新增导出: WorkspaceDependencyError
- **[ast-export-added]** `packages/subagent/subagent/src/types.ts` — 新增导出: SubagentCapacity
- **[ast-export-added]** `packages/subagent/subagent/src/error.ts` — 新增导出: SubagentErrorCode
- **[ast-export-added]** `packages/subagent/subagent/src/control-types.ts` — 新增导出: SubagentSelectModelRequest
- **[ast-export-added]** `packages/subagent/subagent/src/control-types.ts` — 新增导出: SubagentSelectModelReceipt
- **[ast-export-added]** `packages/telemetry/otel/src/session-log-batch.ts` — 新增导出: SessionLogBatchEvent
- **[ast-export-added]** `packages/telemetry/otel/src/session-log-batch.ts` — 新增导出: SessionLogBatch
- **[ast-export-added]** `packages/test-support/client-runtime/src/sessions.ts` — 新增导出: DEFAULT_TEST_RETAIN
- **[ast-export-added]** `packages/test-support/client-runtime/src/sessions.ts` — 新增导出: use
- **[ast-export-added]** `packages/test-support/client-runtime/src/synced-config.ts` — 新增导出: syncedConfig
- **[ast-export-added]** `packages/test-support/client-runtime/src/responsive.ts` — 新增导出: ResponsiveStandardProps
- **[ast-export-added]** `packages/test-support/client-runtime/src/responsive.ts` — 新增导出: PortalComponent
- **[ast-export-added]** `packages/test-support/client-runtime/src/responsive.ts` — 新增导出: InlinePortal
- **[ast-export-added]** `packages/test-support/client-runtime/src/responsive.ts` — 新增导出: ResponsiveHookOptions
- **[ast-export-added]** `packages/test-support/client-runtime/src/responsive.ts` — 新增导出: responsiveHooks
- **[ast-export-added]** `packages/test-support/client-runtime/src/responsive.ts` — 新增导出: StaticUiResponsive
- **[ast-export-added]** `packages/test-support/client-runtime/src/theme.ts` — 新增导出: ThemeStandardProps
- **[ast-export-added]** `packages/test-support/client-runtime/src/theme.ts` — 新增导出: ThemeHookOptions
- **[ast-export-added]** `packages/test-support/client-runtime/src/theme.ts` — 新增导出: LIGHT
- **[ast-export-added]** `packages/test-support/client-runtime/src/theme.ts` — 新增导出: DARK
- **[ast-export-added]** `packages/test-support/client-runtime/src/theme.ts` — 新增导出: themeSnapshot
- **[ast-export-added]** `packages/test-support/client-runtime/src/theme.ts` — 新增导出: colorScheme
- **[ast-export-added]** `packages/test-support/client-runtime/src/theme.ts` — 新增导出: themeHooks
- **[ast-export-added]** `packages/test-support/session-snapshot/src/normalize.ts` — 新增导出: normalizeTimelineClocks
- **[ast-export-added]** `packages/test-support/session-snapshot/src/normalize.ts` — 新增导出: zero
- **[ast-export-added]** `packages/test-support/session-snapshot/src/normalize.ts` — 新增导出: scrubSystemPrompt
- **[ast-export-added]** `packages/util/official-bundles/src/bundles.ts` — 新增导出: CONNECTOR_BUNDLES
- **[ast-export-added]** `packages/util/official-bundles/src/plugin-manager.ts` — 新增导出: DESKTOP_ONLY_BUNDLES
- **[ast-export-added]** `packages/util/official-bundles/src/catalog.generated.ts` — 新增导出: OFFICIAL_CONNECTOR_CATALOG
- **[ast-export-added]** `packages/util/package-manifest/src/client-module.ts` — 新增导出: ClientModuleMeta
- **[ast-export-added]** `packages/util/package-manifest/src/client-module.ts` — 新增导出: ClientModuleStylesheetDescriptor
- **[ast-export-added]** `packages/util/package-manifest/src/client-module.ts` — 新增导出: ClientModuleStyleContext
- **[ast-export-added]** `packages/util/package-manifest/src/client-module.ts` — 新增导出: ClientModuleMetaFactory
- **[ast-export-added]** `packages/util/package-manifest/src/client-module.ts` — 新增导出: ClientAsyncRequireOptions
- **[ast-export-added]** `packages/util/package-manifest/src/client-module.ts` — 新增导出: ClientModuleFactory
- **[ast-export-added]** `packages/util/package-manifest/src/client-module.ts` — 新增导出: DshClientModuleManifest
- **[ast-export-added]** `packages/web/web-search-deepseek/src/provider.ts` — 新增导出: requestSignal
- **[ast-export-added]** `packages/web/web-search-deepseek/src/provider.ts` — 新增导出: accountSignedOutError
- **[ast-export-added]** `packages/web/web-search-deepseek/src/provider.ts` — 新增导出: dispatchable
- **[ast-export-added]** `packages/client/remote-connection/src/pairing-types.ts` — 新增导出: PairingRequestId
- **[ast-export-added]** `packages/client/remote-connection/src/pairing-types.ts` — 新增导出: PairingCredential
- **[ast-export-added]** `packages/client/remote-connection/src/pairing-types.ts` — 新增导出: PendingPairingRequest
- **[ast-export-added]** `packages/client/remote-connection/src/pairing-types.ts` — 新增导出: PairingTicket
- **[ast-export-added]** `packages/client/remote-connection/src/pairing-types.ts` — 新增导出: PairingDecision
- **[ast-export-added]** `packages/client/remote-connection/src/pairing-types.ts` — 新增导出: PairingDecisionResult
- **[ast-export-added]** `packages/client/remote-connection/src/pairing-types.ts` — 新增导出: PairingRequestsValue
- **[ast-export-added]** `packages/client/remote-connection/src/pairing-types.ts` — 新增导出: PairingStatus
- **[ast-export-added]** `packages/experimental/cua/src/application-access.ts` — 新增导出: PendingSelection
- **[ast-export-added]** `packages/experimental/cua/src/application-access.ts` — 新增导出: persistable
- **[ast-export-added]** `packages/experimental/environment-ssh/src/errors.ts` — 新增导出: SshEnvironmentErrorCode
- **[ast-export-added]** `packages/experimental/environment-ssh/src/errors.ts` — 新增导出: SshEnvironmentError
- **[ast-export-added]** `packages/experimental/liveshare/src/host/relay-authority.ts` — 新增导出: RelayAuthorityAnswer
- **[ast-export-added]** `packages/experimental/liveshare/src/host/tunnel-supervision.ts` — 新增导出: REGISTRATION_CHECK_TIMEOUT_MS
- **[ast-export-added]** `packages/experimental/liveshare/src/host/tunnel-supervision.ts` — 新增导出: RegistrationCheckAnswer
- **[ast-export-added]** `packages/experimental/liveshare/src/host/tunnel-supervision.ts` — 新增导出: CREDENTIAL_REFUSAL_CODES
- **[ast-export-added]** `packages/experimental/liveshare/src/host/tunnel-supervision.ts` — 新增导出: GATEWAY_REFUSAL_CODE
- **[ast-export-added]** `packages/experimental/liveshare/src/host/tunnel-supervision.ts` — 新增导出: refusalText
- **[ast-export-added]** `packages/experimental/liveshare/src/host/tunnel-supervision.ts` — 新增导出: ownerPlatform
- **[ast-export-added]** `packages/experimental/liveshare/src/host/tunnel-supervision.ts` — 新增导出: registrationCheck
- **[ast-export-added]** `packages/llm/llm/src/request-images.ts` — 新增导出: retainedImageBlocks
- **[ast-export-added]** `packages/llm/llm/src/request-images.ts` — 新增导出: uniqueRequestImageRefs
- **[ast-export-added]** `packages/llm/llm/src/request-images.ts` — 新增导出: requestImageBudgetFailure
- **[ast-export-added]** `packages/llm/llm/src/request-images.ts` — 新增导出: offloadImages
- **[config-field-added]** `config:@deepseek-ai/dsh-action-cards` — 新增配置字段: enabled
- **[config-field-added]** `config:@deepseek-ai/dsh-attachment-local` — 新增配置字段: requestImageMinShrinkFactor
- **[config-field-added]** `config:@deepseek-ai/dsh-attachment-local` — 新增配置字段: requestImageByteHeadroom
- **[config-field-added]** `config:@deepseek-ai/dsh-cli-account` — 新增配置字段: commandTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-client-remote-connection` — 新增配置字段: cookieMaxAgeDays
- **[config-field-added]** `config:@deepseek-ai/dsh-client-remote-connection` — 新增配置字段: ticketLifetimeMs
- **[config-field-added]** `config:@deepseek-ai/dsh-client-remote-connection` — 新增配置字段: pollIntervalMs
- **[config-field-added]** `config:@deepseek-ai/dsh-client-remote-connection` — 新增配置字段: pairing
- **[config-field-added]** `config:@deepseek-ai/dsh-client-remote-connection` — 新增配置字段: requestTtlMs
- **[config-field-added]** `config:@deepseek-ai/dsh-client-remote-connection` — 新增配置字段: maxRequests
- **[config-field-added]** `config:@deepseek-ai/dsh-client-remote-connection` — 新增配置字段: requestIntervalMs
- **[config-field-added]** `config:@deepseek-ai/dsh-client-remote-connection` — 新增配置字段: requestTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-client-remote-connection` — 新增配置字段: maxRetries
- **[config-field-added]** `config:@deepseek-ai/dsh-client-remote-connection` — 新增配置字段: retryMaxDelayMs
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-context-menu` — 新增配置字段: resolutionTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-office-frame-forwarding` — 新增配置字段: overscanViewports
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-office-frame-forwarding` — 新增配置字段: reanchorHysteresis
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-office-frame-forwarding` — 新增配置字段: zoomSettleMs
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-office-frame-forwarding` — 新增配置字段: creditRetryLimit
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-office-frame-forwarding` — 新增配置字段: maxPagePreviewBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-office-frame-forwarding` — 新增配置字段: renderBackend
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-office-frame-forwarding` — 新增配置字段: presentationFrameRate
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-office-frame-forwarding` — 新增配置字段: maxDocumentBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-office-frame-forwarding` — 新增配置字段: orphanRetentionMs
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-office-frame-forwarding` — 新增配置字段: operationTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-office-frame-forwarding` — 新增配置字段: channelConnectTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-office-frame-forwarding` — 新增配置字段: frameTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-office-frame-forwarding` — 新增配置字段: automaticReconnects
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-office-frame-forwarding` — 新增配置字段: automaticReconnectWindowMs
- **[config-field-added]** `config:@deepseek-ai/dsh-cua-macos` — 新增配置字段: recentActivityWindowMs
- **[config-field-added]** `config:@deepseek-ai/dsh-cua-macos` — 新增配置字段: permissionPollIntervalMs
- **[config-field-added]** `config:@deepseek-ai/dsh-cua-macos` — 新增配置字段: sourceSigning
- **[config-field-added]** `config:@deepseek-ai/dsh-cua-macos` — 新增配置字段: identity
- **[config-field-added]** `config:@deepseek-ai/dsh-cua-macos` — 新增配置字段: keychain
- **[config-field-added]** `config:@deepseek-ai/dsh-cua-mcp` — 新增配置字段: consent
- **[config-field-added]** `config:@deepseek-ai/dsh-cua-mcp` — 新增配置字段: workspace
- **[config-field-added]** `config:@deepseek-ai/dsh-cua-windows` — 新增配置字段: windowsPowerShellPath
- **[config-field-added]** `config:@deepseek-ai/dsh-cua-windows` — 新增配置字段: pollIntervalMs
- **[config-field-added]** `config:@deepseek-ai/dsh-cua-windows` — 新增配置字段: maxDiffNotifications
- **[config-field-added]** `config:@deepseek-ai/dsh-dingtalk` — 新增配置字段: binDir
- **[config-field-added]** `config:@deepseek-ai/dsh-dingtalk` — 新增配置字段: skillsDir
- **[config-field-added]** `config:@deepseek-ai/dsh-dingtalk` — 新增配置字段: releaseUrls
- **[config-field-added]** `config:@deepseek-ai/dsh-dingtalk` — 新增配置字段: releaseTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-environment` — 新增配置字段: maxFrameBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-environment` — 新增配置字段: maxMessageBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-environment` — 新增配置字段: maxPending
- **[config-field-added]** `config:@deepseek-ai/dsh-environment` — 新增配置字段: cancelGraceMs
- **[config-field-added]** `config:@deepseek-ai/dsh-environment` — 新增配置字段: killGraceMs
- **[config-field-added]** `config:@deepseek-ai/dsh-environment` — 新增配置字段: connectTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-local` — 新增配置字段: handle
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-local` — 新增配置字段: displayName
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-local` — 新增配置字段: cwd
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-local` — 新增配置字段: node
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-local` — 新增配置字段: daemon
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-local` — 新增配置字段: killGraceMs
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-local` — 新增配置字段: maxStderrBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh` — 新增配置字段: handle
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh` — 新增配置字段: displayName
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh` — 新增配置字段: configFile
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh` — 新增配置字段: host
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh` — 新增配置字段: daemonPath
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh` — 新增配置字段: node
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh` — 新增配置字段: hostKeys
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh` — 新增配置字段: knownHostsFile
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh` — 新增配置字段: ssh
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh` — 新增配置字段: sshKeygen
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh` — 新增配置字段: killGraceMs
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh` — 新增配置字段: maxOutputBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh-config` — 新增配置字段: file
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh-config` — 新增配置字段: handlePrefix
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh-config` — 新增配置字段: hosts
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh-config` — 新增配置字段: debounceMs
- **[config-field-added]** `config:@deepseek-ai/dsh-environment-ssh-config` — 新增配置字段: ssh
- **[config-field-added]** `config:@deepseek-ai/dsh-experimental-client-ui-forge` — 新增配置字段: statusMaxAgeMs
- **[config-field-added]** `config:@deepseek-ai/dsh-experimental-client-ui-forge` — 新增配置字段: lensTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-experimental-client-ui-forge` — 新增配置字段: maxLensReadBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-experimental-client-ui-forge` — 新增配置字段: maxCachedLensBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-experimental-client-ui-forge` — 新增配置字段: maxAnnotationsPerFile
- **[config-field-added]** `config:@deepseek-ai/dsh-experimental-client-ui-forge` — 新增配置字段: reviewListIntervalMs
- **[config-field-added]** `config:@deepseek-ai/dsh-experimental-client-ui-forge` — 新增配置字段: reviewCountIntervalMs
- **[config-field-added]** `config:@deepseek-ai/dsh-experimental-client-ui-forge` — 新增配置字段: reviewMaxBackoffMs
- **[config-field-added]** `config:@deepseek-ai/dsh-experimental-client-ui-forge` — 新增配置字段: reviewPageSize
- **[config-field-added]** `config:@deepseek-ai/dsh-experimental-forge-github` — 新增配置字段: snapshotBatchSize
- **[config-field-added]** `config:@deepseek-ai/dsh-experimental-forge-github` — 新增配置字段: briefBatchSize
- **[config-field-added]** `config:@deepseek-ai/dsh-experimental-forge-github` — 新增配置字段: maxViewerItems
- **[config-field-added]** `config:@deepseek-ai/dsh-experimental-speech-to-text` — 新增配置字段: autoOrder
- **[config-field-added]** `config:@deepseek-ai/dsh-feishu` — 新增配置字段: binDir
- **[config-field-added]** `config:@deepseek-ai/dsh-forge-gitlab` — 新增配置字段: glabCommand
- **[config-field-added]** `config:@deepseek-ai/dsh-forge-gitlab` — 新增配置字段: hosts
- **[config-field-added]** `config:@deepseek-ai/dsh-forge-gitlab` — 新增配置字段: timeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-forge-gitlab` — 新增配置字段: maxOutputBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-forge-gitlab` — 新增配置字段: maxReviewThreads
- **[config-field-added]** `config:@deepseek-ai/dsh-forge-gitlab` — 新增配置字段: maxCommits
- **[config-field-added]** `config:@deepseek-ai/dsh-forge-gitlab` — 新增配置字段: statusBatchSize
- **[config-field-added]** `config:@deepseek-ai/dsh-forge-gitlab` — 新增配置字段: maxConcurrentRequests
- **[config-field-added]** `config:@deepseek-ai/dsh-forge-gitlab` — 新增配置字段: maxCachedVersionBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-frame-forwarding` — 新增配置字段: maxFrames
- **[config-field-added]** `config:@deepseek-ai/dsh-frame-forwarding` — 新增配置字段: maxBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-frame-forwarding` — 新增配置字段: requestTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-frame-forwarding` — 新增配置字段: maxPendingRequests
- **[config-field-added]** `config:@deepseek-ai/dsh-frame-forwarding` — 新增配置字段: maxQueuedEvents
- **[config-field-added]** `config:@deepseek-ai/dsh-host-authentication-desktop` — 新增配置字段: readSecret
- **[config-field-added]** `config:@deepseek-ai/dsh-host-authentication-token` — 新增配置字段: cookieMaxAgeDays
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: sources
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: retentionMs
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: maxRecords
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: maxInputBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: retryIntervalMs
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: platformTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: compositionWarnMs
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: media
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: download
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: maxBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: maxItems
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: timeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: source
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: file
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: internal
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: send
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: maxMediaBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: operationTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: tools
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: readOnly
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: maxReadBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: maxHistoryItems
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: maxMembers
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: maxMemberPages
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: fileDir
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: defaultDispatch
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: id
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: bot
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: chats
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: users
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: writable
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: store
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: agentPreset
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: provider
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: model
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: cwd
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: output
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: delivery
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: restrict
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: allow
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: deny
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: prompt
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: name
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: order
- **[config-field-added]** `config:@deepseek-ai/dsh-im` — 新增配置字段: text
- **[config-field-added]** `config:@deepseek-ai/dsh-im-session-commands` — 新增配置字段: allow
- **[config-field-added]** `config:@deepseek-ai/dsh-im-session-commands` — 新增配置字段: admins
- **[config-field-added]** `config:@deepseek-ai/dsh-im-session-commands` — 新增配置字段: passthrough
- **[config-field-added]** `config:@deepseek-ai/dsh-im-session-commands` — 新增配置字段: resettable
- **[config-field-added]** `config:@deepseek-ai/dsh-im-session-commands` — 新增配置字段: locale
- **[config-field-added]** `config:@deepseek-ai/dsh-im-session-commands` — 新增配置字段: retentionMs
- **[config-field-added]** `config:@deepseek-ai/dsh-linear` — 新增配置字段: url
- **[config-field-added]** `config:@deepseek-ai/dsh-linear` — 新增配置字段: toolLoading
- **[config-field-added]** `config:@deepseek-ai/dsh-llm-mock` — 新增配置字段: reply
- **[config-field-added]** `config:@deepseek-ai/dsh-llm-pi-ai` — 新增配置字段: requestImageBudgetCount
- **[config-field-added]** `config:@deepseek-ai/dsh-llm-pi-ai` — 新增配置字段: requestImageMaxDimension
- **[config-field-added]** `config:@deepseek-ai/dsh-mcp-client` — 新增配置字段: toolLoading
- **[config-field-added]** `config:@deepseek-ai/dsh-mcp-client` — 新增配置字段: catalogDescriptionMaxLength
- **[config-field-added]** `config:@deepseek-ai/dsh-mcp-client` — 新增配置字段: oauth
- **[config-field-added]** `config:@deepseek-ai/dsh-mcp-client` — 新增配置字段: credentialKey
- **[config-field-added]** `config:@deepseek-ai/dsh-mcp-client` — 新增配置字段: clientId
- **[config-field-added]** `config:@deepseek-ai/dsh-mcp-client` — 新增配置字段: scope
- **[config-field-added]** `config:@deepseek-ai/dsh-mcp-client` — 新增配置字段: requestTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-mcp-client` — 新增配置字段: authorizationTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-mcp-manager` — 新增配置字段: oauth
- **[config-field-added]** `config:@deepseek-ai/dsh-mcp-manager` — 新增配置字段: toolLoading
- **[config-field-added]** `config:@deepseek-ai/dsh-notion` — 新增配置字段: url
- **[config-field-added]** `config:@deepseek-ai/dsh-notion` — 新增配置字段: toolLoading
- **[config-field-added]** `config:@deepseek-ai/dsh-office-kit` — 新增配置字段: renderers
- **[config-field-added]** `config:@deepseek-ai/dsh-office-kit` — 新增配置字段: office
- **[config-field-added]** `config:@deepseek-ai/dsh-office-kit` — 新增配置字段: pdf
- **[config-field-added]** `config:@deepseek-ai/dsh-office-kit` — 新增配置字段: poppler
- **[config-field-added]** `config:@deepseek-ai/dsh-office-kit` — 新增配置字段: pdftoppm
- **[config-field-added]** `config:@deepseek-ai/dsh-office-kit` — 新增配置字段: pdfinfo
- **[config-field-added]** `config:@deepseek-ai/dsh-ptc-runtime-node` — 新增配置字段: replScoped
- **[config-field-added]** `config:@deepseek-ai/dsh-read-aloud` — 新增配置字段: segmentSeconds
- **[config-field-added]** `config:@deepseek-ai/dsh-read-aloud` — 新增配置字段: dispatchBelowSeconds
- **[config-field-added]** `config:@deepseek-ai/dsh-repeat-tool-reminder` — 新增配置字段: restartCountAfter
- **[config-field-added]** `config:@deepseek-ai/dsh-sdk-jsonrpc-server` — 新增配置字段: startupWaitMs
- **[config-field-added]** `config:@deepseek-ai/dsh-sdk-jsonrpc-server` — 新增配置字段: processEvents
- **[config-field-added]** `config:@deepseek-ai/dsh-session-persistence-sqlite` — 新增配置字段: recovery
- **[config-field-added]** `config:@deepseek-ai/dsh-session-persistence-sqlite` — 新增配置字段: coldAfterDays
- **[config-field-added]** `config:@deepseek-ai/dsh-session-telemetry-otel` — 新增配置字段: recordFormat
- **[config-field-added]** `config:@deepseek-ai/dsh-session-telemetry-otel` — 新增配置字段: maxBatchEvents
- **[config-field-added]** `config:@deepseek-ai/dsh-session-telemetry-otel` — 新增配置字段: maxBatchBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-session-telemetry-otel` — 新增配置字段: batchDelayMillis
- **[config-field-added]** `config:@deepseek-ai/dsh-speech-to-text-deepseek` — 新增配置字段: providerId
- **[config-field-added]** `config:@deepseek-ai/dsh-speech-to-text-deepseek` — 新增配置字段: timeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-speech-to-text-deepseek` — 新增配置字段: maxRequestBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-speech-to-text-deepseek` — 新增配置字段: maxDurationSeconds
- **[config-field-added]** `config:@deepseek-ai/dsh-speech-to-text-deepseek` — 新增配置字段: maxResponseBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-tencent-docs` — 新增配置字段: url
- **[config-field-added]** `config:@deepseek-ai/dsh-tencent-docs` — 新增配置字段: toolLoading
- **[config-field-added]** `config:@deepseek-ai/dsh-tencent-meeting` — 新增配置字段: binDir
- **[config-field-added]** `config:@deepseek-ai/dsh-tencent-meeting` — 新增配置字段: skillsDir
- **[config-field-added]** `config:@deepseek-ai/dsh-text-to-speech` — 新增配置字段: defaultProvider
- **[config-field-added]** `config:@deepseek-ai/dsh-text-to-speech` — 新增配置字段: voice
- **[config-field-added]** `config:@deepseek-ai/dsh-text-to-speech-deepseek` — 新增配置字段: providerId
- **[config-field-added]** `config:@deepseek-ai/dsh-text-to-speech-deepseek` — 新增配置字段: idleTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: reportsEnabled
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: intervalMs
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: rollupFactors
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: language
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: progressDecimals
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: segmentedProgress
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: allowTodo
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: autoOpenSidebar
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: reminderIterations
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: taskPrompt
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: summaryPrompt
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: levelPrompts
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: uiLanguage
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: maxTasks
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: maxTrees
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: maxConcurrent
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: timeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: maxResponseBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: reportMaxTokens
- **[config-field-added]** `config:@deepseek-ai/dsh-timeline` — 新增配置字段: reportReasoningEffort
- **[config-field-added]** `config:@deepseek-ai/dsh-tool-document` — 新增配置字段: activationSkills
- **[config-field-added]** `config:@deepseek-ai/dsh-tool-document` — 新增配置字段: maxImages
- **[config-field-added]** `config:@deepseek-ai/dsh-tool-document` — 新增配置字段: maxImagePixels
- **[config-field-added]** `config:@deepseek-ai/dsh-tool-document` — 新增配置字段: maxImageDimension
- **[config-field-added]** `config:@deepseek-ai/dsh-tool-document` — 新增配置字段: maxImageBytes
- **[config-field-added]** `config:@deepseek-ai/dsh-tool-registry-ptc` — 新增配置字段: maxSubCallsPerMinute
- **[config-field-added]** `config:@deepseek-ai/dsh-tool-registry-ptc` — 新增配置字段: maxParallelSubCalls
- **[config-field-added]** `config:@deepseek-ai/dsh-tool-skill` — 新增配置字段: excludedSkills
- **[config-field-added]** `config:@deepseek-ai/dsh-tool-todo` — 新增配置字段: reminder
- **[config-field-added]** `config:@deepseek-ai/dsh-tool-todo` — 新增配置字段: enabled
- **[config-field-added]** `config:@deepseek-ai/dsh-tool-todo` — 新增配置字段: intervalSteps
- **[config-field-added]** `config:@deepseek-ai/dsh-tool-todo` — 新增配置字段: maxReminderChars
- **[config-field-added]** `config:@deepseek-ai/dsh-upstream-skills` — 新增配置字段: skillsUrls
- **[config-field-added]** `config:@deepseek-ai/dsh-upstream-skills` — 新增配置字段: skillsTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-wecom` — 新增配置字段: binDir
- **[config-field-added]** `config:@deepseek-ai/dsh-wecom` — 新增配置字段: skillsDir
