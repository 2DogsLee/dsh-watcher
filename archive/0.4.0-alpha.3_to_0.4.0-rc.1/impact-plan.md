# DSH 升级预告：dsh-v0.4.0-alpha.3 → dsh-v0.4.0-rc.1

生成时间：2026-12-28T05:33:28.307Z

- 报告：`archive/0.4.0-alpha.3_to_0.4.0-rc.1/report.json`
- registry: 2 个插件

## 一句话结论

registry 视角未命中任何改动。仍需按下方"升级演练"跑一遍运行时体检——静态报告看不到挂载链路问题。

报告总计数：breaking=0，relevant=0，warning=0，info=0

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
