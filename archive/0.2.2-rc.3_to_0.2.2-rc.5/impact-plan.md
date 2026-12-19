# DSH 升级预告：dsh-v0.2.2-rc.3 → dsh-v0.2.2-rc.5

生成时间：2026-11-19T01:09:11.619Z

- 报告：`archive\0.2.2-rc.3_to_0.2.2-rc.5\report.json`
- registry: 5 个插件

## 一句话结论

没有必须处理的 breaking；有 2 条相关条目待复核。

报告总计数：relevant=0，info=5，breaking=0，warning=8

## 符号级 / 待复核（用 scan-plugin.ps1 扫源码确认）

声明型插件（kind=declaration）不直接引用内部导出，ast-* 类变更多为噪声；源码型插件需要逐条看源码扫描结果。

- [warning] `ast-signature-changed` packages/web/tool-web/src/search.ts — 签名变化: runSearchQueries
    旧: function(ctx:Context,queries:string[],maxResults:number,signal:AbortSignal)
    新: function(ctx:Context,queries:string[],maxResults:number,llmProvider:string | undefined,signal:AbortSignal)
- [info] `ast-export-added` packages/web/tool-web/src/search.ts — 新增导出: llmProvider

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
