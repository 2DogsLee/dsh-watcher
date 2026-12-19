# DSH 插件 API 面比对：`dsh-v0.2.2-rc.3` → `dsh-v0.2.2-rc.5`

> 生成于 2026-11-19T01:09:06.0739427Z · 工具 dsh-api-watch v1（启发式， breaking 结论建议复核 diff）

| 级别 | 数量 |
|---|---|
| breaking | 0 |
| warning | 8 |
| info | 5 |
| ★ 与我相关 | 0 |

## warning

- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/deepseek-refusal-code/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.3/deepseek-refusal-code/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.4/web-search-deepseek-model-default/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.2.2-rc.4/web-search-deepseek-model-default/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[ast-signature-changed]** `packages/web/web` — 签名变化: Selection
    旧: interface Selection<P> { /** The configured provider id for this capability, if any. */ readonly configuredId?: string /** Providers registered for this capability kind. */ readonly providers: ReadonlyMap<string, P> }
    新: interface Selection<P> { /** The configured provider id for this capability, if any. */ readonly configuredId?: string /** Providers registered for this capability kind. */ readonly providers: ReadonlyMap<string, P> /** The provider that wins among the usable ones while none is configured, if it is usable. */ readonly preferredId?: string }
- **[ast-signature-changed]** `packages/web/web` — 签名变化: WebRuntimeConfig
    旧: export interface WebRuntimeConfig { /** Explicit search provider id. Omitted = auto-select when exactly one usable. */ readonly searchProvider: Volatile<string | undefined> /** Explicit fetch provider id. Omitted = auto-select when exactly one usable. */ readonly fetchProvider: Volatile<string | undefined> }
    新: export interface WebRuntimeConfig { /** * Explicit search provider id. Omitted = the usable DeepSeek provider assigned to the route of the model * request, and otherwise auto-select when exactly one usable. */ readonly searchProvider: Volatile<string | undefined> /** Explicit fetch provider id. Omitted = auto-select when exactly one usable. */ readonly fetchProvider: Volatile<string | undefined> }
- **[ast-signature-changed]** `packages/web/tool-web/src/search.ts` — 签名变化: runSearchQueries
    旧: function(ctx:Context,queries:string[],maxResults:number,signal:AbortSignal)
    新: function(ctx:Context,queries:string[],maxResults:number,llmProvider:string | undefined,signal:AbortSignal)
- **[ast-signature-changed]** `packages/web/web/src/types.ts` — 签名变化: WebSearchRequest
    旧: export interface WebSearchRequest { readonly query: string /** * Upper bound on returned sources; the seam truncates to it. Omitted = no * bound. `dsh-tool-web` always sets it. A provider whose API supports a * result-count control (the DeepSeek Search API's `count`) should apply it * at the request layer as a cost/latency optimization; the seam enforces the * bound regardless. */ readonly maxResults?: number }
    新: export interface WebSearchRequest { readonly query: string /** * Upper bound on returned sources; the seam truncates to it. Omitted = no * bound. `dsh-tool-web` always sets it. A provider whose API supports a * result-count control (the DeepSeek Search API's `count`) should apply it * at the request layer as a cost/latency optimization; the seam enforces the * bound regardless. */ readonly maxResults?: number /** * Provider route id of the model request this search serves. While no search * provider is configured, the seam selects with it, as `searchReady()` selects * with its argument. Omitted = the search serves no model request. */ readonly llmProvider?: string }

## info

- **[ast-export-added]** `packages/web/web` — 新增导出: DEEPSEEK_MODEL_ROUTES
- **[ast-export-added]** `packages/web/web` — 新增导出: DEEPSEEK_ROUTE_SEARCH_PROVIDER
- **[ast-export-added]** `packages/web/web` — 新增导出: OTHER_ROUTE_SEARCH_PROVIDER
- **[ast-export-added]** `packages/web/web` — 新增导出: preferredId
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: llmProvider
