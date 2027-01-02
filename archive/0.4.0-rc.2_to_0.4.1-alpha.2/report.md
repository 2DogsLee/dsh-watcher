# DSH 插件 API 面比对：`dsh-v0.4.0-rc.2` → `dsh-v0.4.1-alpha.2`

> 生成于 2027-01-02T05:37:03.4781802Z · 工具 dsh-api-watch v1（启发式， breaking 结论建议复核 diff）

| 级别 | 数量 |
|---|---|
| breaking | 118 |
| warning | 148 |
| info | 221 |
| ★ 与我相关 | 8 |

## ★ 优先关注：与你插件相关的 breaking / warning

- **[doc-major-rewrite]** `docs/cordis-api/fiber.md` — 行数 348 -> 471（35%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/cordis-api/fiber.zh.md` — 行数 349 -> 472（35%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/web.md` — 行数 221 -> 290（31%），可能存在行为级变更，建议人工复核
- **[doc-major-rewrite]** `docs/subsystems/web.zh.md` — 行数 221 -> 290（31%），可能存在行为级变更，建议人工复核
- **[ast-signature-changed]** `packages/preset/agent-preset-registry/src/definition.ts` — 签名变化: PresetDefinition
    旧: export interface PresetDefinition { readonly id: string readonly name?: string readonly description?: string readonly order?: number readonly plugins: readonly (Omit<EntryOptions, 'id' | 'disabled'> & { id?: string; disabled?: EntryOptions['disabled'] | JsExpr })[] }
    新: export interface PresetDefinition { readonly id: string readonly name?: string readonly description?: string readonly order?: number /** Hidden presets can still run by id. Legacy presets join the picker when enabled in Settings. */ readonly availability?: typeof PRESET_AVAILABILITIES[number] readonly plugins: readonly (Omit<EntryOptions, 'id' | 'disabled'> & { id?: string; disabled?: EntryOptions['disabled'] | JsExpr })[] }

## breaking

- **[ast-export-removed]** `packages/api/workspace-files` — 导出（含 re-export）删除: ReadOnlyFileOperations（原声明于 packages/api/workspace-files/src/index.ts）
- **[ast-export-removed]** `packages/boot/app-boot` — 导出（含 re-export）删除: FIBER_DISPOSED（原声明于 packages/boot/app-boot/src/index.ts）
- **[ast-export-removed]** `packages/boot/hmr` — 导出（含 re-export）删除: wrapper（原声明于 packages/boot/hmr/src/index.ts）
- **[ast-export-removed]** `packages/bundle/headless` — 导出（含 re-export）删除: defaultModel（原声明于 packages/bundle/headless/src/index.ts）
- **[ast-export-removed]** `packages/core/agent-loop` — 导出（含 re-export）删除: INACTIVE_STATES（原声明于 packages/core/agent-loop/src/index.ts）
- **[ast-export-removed]** `packages/core/agent-loop` — 导出（含 re-export）删除: onFactoryTeardown（原声明于 packages/core/agent-loop/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: AUTO_REVIEW_DENIED_ERROR_NAME（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: AUTO_REVIEW_DENIED_CODE（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: AUTO_REVIEW_FAILED_ERROR_NAME（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: AUTO_REVIEW_FAILED_CODE（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: REVIEW_POLICY（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: AutoReviewDecision（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: ReviewSourceRole（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: HistoricalUserMessage（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: CallMode（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: HistoricalToolCall（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: HistoricalToolSchema（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: HistoricalEntry（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: ShownSchemas（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: ReviewSnapshot（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: NativeCallEvent（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: PtcStartEvent（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: StepIdentity（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: ScopedPtcStart（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: parseLoggedArguments（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: sameJson（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: loggedSchema（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: isBrowserPrompt（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: isProjectInstruction（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: isCheckpoint（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: isDirectParentInstruction（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: CreationPrompts（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: creationPrompts（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: passedCreationBoundary（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: textRole（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: filteredUserEntries（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: stepIdentity（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: scopedCallKey（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: scopePtcStarts（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: toolSchemaEntry（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: nativeAction（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: ptcAction（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: shownSchemaKey（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: snapshotAutoReview（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: nativeCalls（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: nativeByScopedId（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: startsByParent（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: startsBySubCall（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: subCallKey（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: parentKey（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: currentRootCalls（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: currentRootCall（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: currentPtcStart（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: emittedSchemas（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: pushCall（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: visibleParentKeys（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: passedCurrentRoot（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: messageStep（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: isCurrentMessage（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: sawUnstartedSibling（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: isCurrentRoot（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: startsForCall（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: reviewMessages（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: topLevelMemberCount（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: parseDecision（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: risk（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: readDecision（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: classifyRisk（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: askUser（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: permissionPresets（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: shownBySession（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: stopListener（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/auto-review` — 导出（含 re-export）删除: stopContribution（原声明于 packages/experimental/auto-review/src/index.ts）
- **[ast-export-removed]** `packages/experimental/client-ui-office-frame-forwarding` — 导出（含 re-export）删除: TrackedOpenOptions（原声明于 packages/experimental/client-ui-office-frame-forwarding/src/index.ts）
- **[ast-export-removed]** `packages/experimental/client-ui-office-frame-forwarding` — 导出（含 re-export）删除: workspaceOnHost（原声明于 packages/experimental/client-ui-office-frame-forwarding/src/index.ts）
- **[ast-export-removed]** `packages/experimental/client-ui-office-frame-forwarding` — 导出（含 re-export）删除: notLocal（原声明于 packages/experimental/client-ui-office-frame-forwarding/src/index.ts）
- **[ast-export-removed]** `packages/experimental/client-ui-office-frame-forwarding` — 导出（含 re-export）删除: trackedOpen（原声明于 packages/experimental/client-ui-office-frame-forwarding/src/index.ts）
- **[ast-export-removed]** `packages/experimental/client-ui-sidechat` — 导出（含 re-export）删除: sourceChains（原声明于 packages/experimental/client-ui-sidechat/src/index.ts）
- **[ast-export-removed]** `packages/experimental/client-ui-sidechat` — 导出（含 re-export）删除: onSessionEvent（原声明于 packages/experimental/client-ui-sidechat/src/index.ts）
- **[ast-export-removed]** `packages/lsp/lsp-stdio` — 导出（含 re-export）删除: stopSetupCancellation（原声明于 packages/lsp/lsp-stdio/src/index.ts）
- **[ast-export-removed]** `packages/schedule/schedule` — 导出（含 re-export）删除: controllerChild（原声明于 packages/schedule/schedule/src/index.ts）
- **[ast-export-removed]** `packages/shell/bash-local` — 导出（含 re-export）删除: assertServiceableBashConfig（原声明于 packages/shell/bash-local/src/index.ts）
- **[ast-export-removed]** `packages/shell/bash-local` — 导出（含 re-export）删除: preparationTimedOut（原声明于 packages/shell/bash-local/src/index.ts）
- **[ast-export-removed]** `packages/shell/bash-local` — 导出（含 re-export）删除: syncSpawnError（原声明于 packages/shell/bash-local/src/index.ts）
- **[ast-export-removed]** `packages/shell/bash-local` — 导出（含 re-export）删除: spawnThrow（原声明于 packages/shell/bash-local/src/index.ts）
- **[ast-export-removed]** `packages/shell/pwsh-local` — 导出（含 re-export）删除: assertServiceablePwshConfig（原声明于 packages/shell/pwsh-local/src/index.ts）
- **[ast-export-removed]** `packages/util/file-operations` — 导出（含 re-export）删除: newText（原声明于 packages/util/file-operations/src/index.ts）
- **[ast-export-removed]** `packages/util/file-operations` — 导出（含 re-export）删除: createMode（原声明于 packages/util/file-operations/src/index.ts）
- **[ast-export-removed]** `packages/web/web` — 导出（含 re-export）删除: DEEPSEEK_MODEL_ROUTES（原声明于 packages/web/web/src/index.ts）
- **[ast-export-removed]** `packages/web/web` — 导出（含 re-export）删除: DEEPSEEK_ROUTE_SEARCH_PROVIDER（原声明于 packages/web/web/src/index.ts）
- **[ast-export-removed]** `packages/web/web` — 导出（含 re-export）删除: OTHER_ROUTE_SEARCH_PROVIDER（原声明于 packages/web/web/src/index.ts）
- **[ast-export-removed]** `packages/web/web` — 导出（含 re-export）删除: preferredId（原声明于 packages/web/web/src/index.ts）
- **[ast-export-removed]** `packages/account/deepseek-account/src/types.ts` — 导出（含 re-export）删除: AccountRequestCredential（原声明于 packages/account/deepseek-account/src/types.ts）
- **[ast-export-removed]** `packages/account/deepseek-account/src/types.ts` — 导出（含 re-export）删除: ChatHistoryExportAccess（原声明于 packages/account/deepseek-account/src/types.ts）
- **[ast-export-removed]** `packages/computer-use/cua/src/tool-registration.ts` — 导出（含 re-export）删除: removeTool（原声明于 packages/computer-use/cua/src/tool-registration.ts）
- **[ast-export-removed]** `packages/computer-use/cua/src/tool-registration.ts` — 导出（含 re-export）删除: removePrompt（原声明于 packages/computer-use/cua/src/tool-registration.ts）
- **[ast-export-removed]** `packages/computer-use/cua/src/tool-registration.ts` — 导出（含 re-export）删除: skillFiber（原声明于 packages/computer-use/cua/src/tool-registration.ts）
- **[ast-export-removed]** `packages/computer-use/cua/src/tool-registration.ts` — 导出（含 re-export）删除: modeOf（原声明于 packages/computer-use/cua/src/tool-registration.ts）
- **[ast-export-removed]** `packages/computer-use/cua/src/tool-registration.ts` — 导出（含 re-export）删除: skillContent（原声明于 packages/computer-use/cua/src/tool-registration.ts）
- **[ast-export-removed]** `packages/computer-use/cua/src/tool-registration.ts` — 导出（含 re-export）删除: resync（原声明于 packages/computer-use/cua/src/tool-registration.ts）
- **[ast-export-removed]** `packages/computer-use/cua/src/tool-registration.ts` — 导出（含 re-export）删除: resyncAll（原声明于 packages/computer-use/cua/src/tool-registration.ts）
- **[ast-export-removed]** `packages/experimental/client-ui-sidechat/src/types.ts` — 导出（含 re-export）删除: SidechatArchiveUnusedRequest（原声明于 packages/experimental/client-ui-sidechat/src/types.ts）
- **[ast-export-removed]** `packages/experimental/client-ui-sidechat/src/types.ts` — 导出（含 re-export）删除: SidechatArchiveUnusedValue（原声明于 packages/experimental/client-ui-sidechat/src/types.ts）
- **[ast-export-removed]** `packages/test-support/agent-loop-testkit/src/session-fixtures.ts` — 导出（含 re-export）删除: assertCallerActive（原声明于 packages/test-support/agent-loop-testkit/src/session-fixtures.ts）
- **[ast-export-removed]** `packages/web/tool-web/src/search.ts` — 导出（含 re-export）删除: searches（原声明于 packages/web/tool-web/src/search.ts）
- **[ast-export-removed]** `packages/web/tool-web/src/search.ts` — 导出（含 re-export）删除: llmProvider（原声明于 packages/web/tool-web/src/search.ts）
- **[config-field-removed]** `config:@deepseek-ai/dsh-bash-local` — 配置字段被删除: cwd（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-bash-local` — 配置字段被删除: timeoutMs（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-bash-local` — 配置字段被删除: maxTimeoutMs（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-bash-local` — 配置字段被删除: maxOutputBytes（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-bash-local` — 配置字段被删除: maxSpillBytes（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-bash-local` — 配置字段被删除: graceMs（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-pwsh-local` — 配置字段被删除: cwd（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-pwsh-local` — 配置字段被删除: timeoutMs（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-pwsh-local` — 配置字段被删除: maxTimeoutMs（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-pwsh-local` — 配置字段被删除: maxOutputBytes（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-pwsh-local` — 配置字段被删除: maxSpillBytes（cordis.yml 里写这些字段将失效）
- **[config-field-removed]** `config:@deepseek-ai/dsh-pwsh-local` — 配置字段被删除: graceMs（cordis.yml 里写这些字段将失效）

## warning

- **[exports-map-changed]** `packages/experimental/auto-review/package.json` — package.json exports 字段变化，请人工确认入口路径
- ★ **[doc-major-rewrite]** `docs/cordis-api/fiber.md` — 行数 348 -> 471（35%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/cordis-api/fiber.zh.md` — 行数 349 -> 472（35%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/web.md` — 行数 221 -> 290（31%），可能存在行为级变更，建议人工复核
- ★ **[doc-major-rewrite]** `docs/subsystems/web.zh.md` — 行数 221 -> 290（31%），可能存在行为级变更，建议人工复核
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/agent-preset-select/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/agent-preset-select/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/api-session-removed-event/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/api-session-removed-event/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/auto-review-response-review/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/auto-review-response-review/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/browser-binary-results/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/browser-binary-results/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-bail-result/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-bail-result/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-class-dispatch/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-class-dispatch/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-component-type/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-component-type/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-fiber-error/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-fiber-error/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-fiber-failure/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-fiber-failure/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-fiber-liveness/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-fiber-liveness/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-fiber-settle/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-fiber-settle/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-fiber-signal/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-fiber-signal/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-get-visibility/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-get-visibility/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-listener-disposer/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-listener-disposer/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-symbol-hosts/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cordis-symbol-hosts/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cua-preset-tools/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/cua-preset-tools/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/deepseek-credential-sources/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/deepseek-credential-sources/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/file-creation-mode/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/file-creation-mode/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/inbox-admitting-projection/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/inbox-admitting-projection/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/local-shell-providers/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/local-shell-providers/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/mcp-oversized-instructions/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/mcp-oversized-instructions/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/pi-ai-1-12-model-catalog/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/pi-ai-1-12-model-catalog/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/schedule-cleanup/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/schedule-cleanup/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/session-modes/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/session-modes/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/sidebar-text-preview/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/sidebar-text-preview/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/web-search-default-search-api/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/web-search-default-search-api/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/workspace-installation-directory/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/workspace-installation-directory/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/workspace-session-delete-client/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.1/workspace-session-delete-client/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.2/cordis-fiber-inject/guide.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[upgrade-guide-added]** `docs/upgrade-guide/v0.4.1-alpha.2/cordis-fiber-inject/guide.zh.md` — 官方新增升级指南 = 上游承认存在需要迁移的变更，务必人工阅读
- **[ast-signature-changed]** `packages/account/deepseek-account` — 签名变化: Attempt
    旧: interface Attempt { locale: 'en_US' | 'zh_CN' clientHeaders: Record<string, string> view: SignInAttemptView controller: AbortController done: Promise<void> running: Promise<void> origin: string loginSource: 'web' | 'desktop' disposeCallback?: () => boolean callback?: ServerResponse initialProfile?: { token: string; value: AccountDetails['profile'] } completionUrl?: string }
    新: interface Attempt { locale: 'en_US' | 'zh_CN' clientHeaders: Record<string, string> view: SignInAttemptView controller: AbortController done: Promise<void> running: Promise<void> origin: string loginSource: 'web' | 'desktop' disposeCallback?: Disposable<void> callback?: ServerResponse initialProfile?: { token: string; value: AccountDetails['profile'] } completionUrl?: string }
- **[ast-signature-changed]** `packages/account/deepseek-auth` — 签名变化: headers
    旧: var
    新: var:Record<string, string>
- **[ast-signature-changed]** `packages/boot/app-boot` — 签名变化: content
    旧: var
    新: var:string
- **[ast-signature-changed]** `packages/account/deepseek-account-notifications` — 签名变化: init
    旧: var
    新: var:RequestInit
- **[ast-signature-changed]** `packages/account/deepseek-auth` — 签名变化: DeepSeekAuthErrorCode
    旧: export type DeepSeekAuthErrorCode = /** A second connection of one kind; one model route plugin owns each kind's deployment. */ | 'DUPLICATE_CONNECTION' /** The configured API key is blank or cannot travel in an HTTP header. */ | 'INVALID_CREDENTIAL' /** The connection of the kind an operation reached does not resolve. */ | 'UNRESOLVED_CONNECTION'
    新: export type DeepSeekAuthErrorCode = /** A second connection of one kind; one model route plugin owns each kind's deployment. */ | 'DUPLICATE_CONNECTION' /** A second source of one kind; the API-key source is built in, so `api-key` is always taken. */ | 'DUPLICATE_SOURCE' /** The configured API key is blank or cannot travel in an HTTP header. */ | 'INVALID_CREDENTIAL' /** The connection of the kind an operation reached does not resolve. */ | 'UNRESOLVED_CONNECTION'
- **[ast-signature-changed]** `packages/api/workspace-files` — 签名变化: HostAccess
    旧: interface HostAccess { readonly fs: ReadOnlyFileOperations /** The execution host's message limit and listing runner; absent for the local filesystem. */ readonly remote?: { readonly maxMessageBytes: number; readonly search: RunRemoteListing } }
    新: interface HostAccess { readonly fs: WorkspaceFileOperations /** The execution host's file operations, message limit, and listing runner; absent for the local filesystem. */ readonly remote?: { readonly files: ExecHostFileOperations readonly maxMessageBytes: number readonly search: RunRemoteListing } }
- **[ast-signature-changed]** `packages/boot/app-boot` — 签名变化: stopped
    旧: var:StoppedRow[]
    新: var
- **[ast-signature-changed]** `packages/boot/app-boot` — 签名变化: resume
    旧: function(ctx:Context,invalidated:readonly Entry[])
    新: function(composing:Composition,invalidated:readonly Entry[])
- **[ast-signature-changed]** `packages/boot/app-boot` — 签名变化: inactiveEntries
    旧: function(ctx:Context,importNow:any)
    新: function(ctx:Context,importNow:any,?signal:AbortSignal)
- **[ast-signature-changed]** `packages/boot/hmr` — 签名变化: ReloadModule
    旧: type ReloadModule = { filename: string; moduleNamespace: unknown; plugin: Plugin }
    新: type ReloadModule = { filename: string; moduleNamespace: unknown; plugin: Component }
- **[ast-signature-changed]** `packages/boot/hmr` — 签名变化: ReloadAttempt
    旧: type ReloadAttempt = (typeof generations)[number] & { replacement: Plugin replacements: ReloadModules activated: Fiber[] }
    新: type ReloadAttempt = (typeof generations)[number] & { replacement: Component replacements: ReloadModules activated: Fiber[] }
- **[ast-signature-changed]** `packages/boot/hmr` — 签名变化: ReplacementPlan
    旧: interface ReplacementPlan { pending: PendingModule[] evicted: Set<string> manifests: Set<string> plugins: Set<Plugin> fibers: Set<Fiber> }
    新: interface ReplacementPlan { pending: PendingModule[] evicted: Set<string> manifests: Set<string> plugins: Set<Component> fibers: Set<Fiber> }
- **[ast-signature-changed]** `packages/api/workspace-files` — 签名变化: after
    旧: var
    新: var:{ target: FsTarget; info: FsInfo }
- **[ast-signature-changed]** `packages/account/deepseek-account-notifications` — 签名变化: response
    旧: var:Response
    新: var
- **[ast-signature-changed]** `packages/bundle/headless` — 签名变化: resolveAgent
    旧: function(ctx:Context,agents:Context['agents'],sessionId:SessionId,agentOptions:AgentOptions,setup:(agentCtx: Context, agent: Agent) => void | Promise<void>,cwd:string)
    新: function(ctx:Context,stopped:() => boolean,sessionId:SessionId,agentOptions:AgentOptions,setup:(agentCtx: Context, agent: Agent) => void | Promise<void>,cwd:string)
- **[ast-signature-changed]** `packages/computer-use/cua` — 签名变化: CuaConfig
    旧: export interface CuaConfig { /** Count actions from every Agent using this provider as external input for other connections. Off by default. */ simulateUserInput: boolean /** Override the profile preference. By default, the agent can request system input. */ blockSystemInput?: boolean | undefined /** Ask once per live Session before explicitly requested system keyboard or mouse input. */ requireSystemInputApproval: boolean /** * Timeout in milliseconds for application and system-input approval prompts and the first-use notice; * `false` disables expiry and waits indefinitely. Only profiles that mount `ui-cua` apply it; * other compositions wait indefinitely. */ approvalTimeoutMs: number | false /** * Preset receiving raw cua; every other Agent, with or without a preset, receives cua_run_code while its * program services are available. False registers raw cua globally. */ agentPreset: string | false /** * Register the `computer-use` skill by default while this provider runs and a skill registry is mounted. * Set this field in Cordis configuration files. It is absent from settings forms and changes reload the provider. */ offerSkill: boolean /** Disclose full CUA API guidance through the `computer-use` runtime skill when `offerSkill`, `skills`, and `skill` are available. */ progressiveDisclosure: boolean /** Dedicated persistent program limits, independent of the profile's PTC runtime. */ standaloneRunCode: CuaStandaloneRunCodeConfig /** * Fixed request-image target for screenshots. Omission resolves the target from the Agent's model * route and refuses capture when that route declares no image input. */ screenshotTarget?: CuaScreenshotTargetConfig | undefined /** Legacy grants imported once into profile-scoped storage; later edits are ignored. */ allowedApps: Array<Omit<CuaApplicationGrant, 'id'> & { /** Unbranded digest at the profile configuration boundary; admitted by the Config schema. */ id: string }> /** Absolute helper executable, inside the signed application on macOS. Omit to use the prebuilt helper. */ helperPath?: string /** Retained for existing profiles. The provider starts a prebuilt helper and ignores this timeout. */ buildTimeoutMs: number /** Deadline for one native operation, including capture and AX traversal. */ timeoutMs: number /** Maximum time to connect to or start the shared native helper. */ connectTimeoutMs: number /** Screenshot deadline including time queued behind other native operations. */ screenshotTimeoutMs: number /** Deadline for each individual Accessibility system call. */ axTimeoutMs: number /** Maximum bytes retained for one helper response frame. */ maxResponseBytes: number /** Maximum matches when a search query is provided. */ maxAppMatches: number /** Provider-specific clipboard byte limit for paste. */ maxClipboardBytes: number /** Provider-specific paste wait budget in milliseconds. */ pasteReadTimeoutMs: number /** Maximum UTF-8 bytes admitted for one helper request frame. */ maxRequestBytes: number /** Duration in milliseconds of one same-window drag. */ dragDurationMs: number /** Maximum explicitly requested mouse-button hold in milliseconds; zero allows immediate release only. */ maxClickHoldMs: number /** Number of movement segments dispatched during a drag. */ dragSteps: number /** Delay in milliseconds after each Unicode key-down or key-up event. */ textEventIntervalMs: number /** Native connection cleanup, socket-write and launcher termination budget in milliseconds. */ graceMs: number /** Default node limit when an accessibility read omits maxElements. */ maxElements: number /** Default depth limit when an accessibility read omits maxDepth. */ maxDepth: number }
    新: export interface CuaConfig { /** Count actions from every Agent using this provider as external input for other connections. Off by default. */ simulateUserInput: boolean /** Override the profile preference. By default, the agent can request system input. */ blockSystemInput?: boolean | undefined /** Ask once per live Session before explicitly requested system keyboard or mouse input. */ requireSystemInputApproval: boolean /** * Timeout in milliseconds for application and system-input approval prompts and the first-use notice; * `false` disables expiry and waits indefinitely. Only profiles that mount `ui-cua` apply it; * other compositions wait indefinitely. */ approvalTimeoutMs: number | false /** * False limits the provider to raw cua. Preset rows choose their tool form. Legacy string IDs * enable the standalone runtime for program rows and Agents without a preset. */ agentPreset: string | false /** * Offer the `computer-use` skill in scopes with a CUA tool and a skill registry. * Set this field in Cordis configuration files. It is absent from settings forms and changes reload the provider. */ offerSkill: boolean /** Disclose full CUA API guidance through the `computer-use` runtime skill when `offerSkill`, `skills`, and `skill` are available. */ progressiveDisclosure: boolean /** Dedicated persistent program limits, independent of the profile's PTC runtime. */ standaloneRunCode: CuaStandaloneRunCodeConfig /** * Fixed request-image target for screenshots. Omission resolves the target from the Agent's model * route and refuses capture when that route declares no image input. */ screenshotTarget?: CuaScreenshotTargetConfig | undefined /** Legacy grants imported once into profile-scoped storage; later edits are ignored. */ allowedApps: Array<Omit<CuaApplicationGrant, 'id'> & { /** Unbranded digest at the profile configuration boundary; admitted by the Config schema. */ id: string }> /** Absolute helper executable, inside the signed application on macOS. Omit to use the prebuilt helper. */ helperPath?: string /** Retained for existing profiles. The provider starts a prebuilt helper and ignores this timeout. */ buildTimeoutMs: number /** Deadline for one native operation, including capture and AX traversal. */ timeoutMs: number /** Maximum time to connect to or start the shared native helper. */ connectTimeoutMs: number /** Screenshot deadline including time queued behind other native operations. */ screenshotTimeoutMs: number /** Deadline for each individual Accessibility system call. */ axTimeoutMs: number /** Maximum bytes retained for one helper response frame. */ maxResponseBytes: number /** Maximum matches when a search query is provided. */ maxAppMatches: number /** Provider-specific clipboard byte limit for paste. */ maxClipboardBytes: number /** Provider-specific paste wait budget in milliseconds. */ pasteReadTimeoutMs: number /** Maximum UTF-8 bytes admitted for one helper request frame. */ maxRequestBytes: number /** Duration in milliseconds of one same-window drag. */ dragDurationMs: number /** Maximum explicitly requested mouse-button hold in milliseconds; zero allows immediate release only. */ maxClickHoldMs: number /** Number of movement segments dispatched during a drag. */ dragSteps: number /** Delay in milliseconds after each Unicode key-down or key-up event. */ textEventIntervalMs: number /** Native connection cleanup, socket-write and launcher termination budget in milliseconds. */ graceMs: number /** Default node limit when an accessibility read omits maxElements. */ maxElements: number /** Default depth limit when an accessibility read omits maxDepth. */ maxDepth: number }
- **[ast-signature-changed]** `packages/account/deepseek-account-notifications` — 签名变化: withdrawn
    旧: var:Promise<void> | undefined
    新: var
- **[ast-signature-changed]** `packages/computer-use/cua/src/application-access.ts` — 签名变化: authorized
    旧: var
    新: var:Pick<Selection, 'revoked' | 'revision'>
- **[ast-signature-changed]** `packages/util/error` — 签名变化: json
    旧: function(value:unknown)
    新: var:unknown
- **[ast-signature-changed]** `packages/api/session-controller/src/fork-cut.ts` — 签名变化: sameStep
    旧: function(left:StepIdentity,right:StepIdentity)
    新: var
- **[ast-signature-changed]** `packages/util/text-search` — 签名变化: starts
    旧: var:ScopedPtcStart[]
    新: var:number[]
- **[ast-signature-changed]** `packages/core/session/src/repair.ts` — 签名变化: openStep
    旧: var:StepIdentity | undefined
    新: var:number | null
- **[ast-signature-changed]** `packages/experimental/claude-code-mods` — 签名变化: blocks
    旧: var
    新: var:ContentBlock[]
- **[ast-signature-changed]** `packages/experimental/auto-review` — 签名变化: denied
    旧: function(exec:ToolExecution,?reason:string)
    新: var
- **[ast-signature-changed]** `packages/bundle/web-app` — 签名变化: services
    旧: var
    新: var:Partial<Context>
- **[ast-signature-changed]** `packages/boot/app-boot` — 签名变化: settle
    旧: var
    新: function(composing:Composition)
- **[ast-signature-changed]** `packages/experimental/client-ui-office-frame-forwarding` — 签名变化: DocumentRecord
    旧: interface DocumentRecord { readonly id: OfficeDocumentId readonly viewKey: string readonly revision: number clientId?: OfficeClientId lease?: AsyncChannel<OfficeRetentionFrame> orphanTimer?: NodeJS.Timeout readonly sessionId: SessionId readonly target: FsTarget readonly version: string readonly format: OfficeOpenedDocument['format'] readonly document: EditorDocument /** Frame-forwarding channel owned by this document view. */ channel?: FrameChannel /** Whether the current engine holds the channel's producer connection. */ attached: boolean /** `performance.now()` of each automatic reconnect inside the current window. */ automaticReconnects: number[] /** Latest slide, including a natural end until the renderer acknowledges it with stop. */ presentation: Extract<OfficeDocumentEvent['event'], { kind: 'presentation' }> | undefined failed?: string unsubscribe: () => void }
    新: interface DocumentRecord { readonly id: OfficeDocumentId readonly viewKey: string readonly revision: number clientId?: OfficeClientId lease?: AsyncChannel<OfficeRetentionFrame> orphanTimer?: NodeJS.Timeout readonly sessionId: SessionId /** Execution-host identity (`null` for local host, or the remote execution-host id) the document was opened on. */ readonly hostKey: string | null /** Absolute path of the opened file on that host. */ readonly absolutePath: string readonly version: string readonly format: OfficeOpenedDocument['format'] readonly document: EditorDocument /** Frame-forwarding channel owned by this document view. */ channel?: FrameChannel /** Whether the current engine holds the channel's producer connection. */ attached: boolean /** `performance.now()` of each automatic reconnect inside the current window. */ automaticReconnects: number[] /** Latest slide, including a natural end until the renderer acknowledges it with stop. */ presentation: Extract<OfficeDocumentEvent['event'], { kind: 'presentation' }> | undefined failed?: string unsubscribe: () => void }
- **[ast-signature-changed]** `packages/interaction/action-cards` — 签名变化: PluginFiber
    旧: export interface PluginFiber { readonly uid: number | null readonly state: FiberState readonly parent: { readonly fiber: PluginFiber } }
    新: export interface PluginFiber { readonly isLive: boolean readonly parent: { readonly fiber: PluginFiber } }
- **[ast-signature-changed]** `packages/experimental/claude-code-mods/src/host-ops.ts` — 签名变化: track
    旧: function(operation:Promise<RequestFinishAction>)
    新: function(dispose:() => void,agent:Agent | undefined)
- **[ast-signature-changed]** `packages/mcp/mcp-client` — 签名变化: StdioConfig
    旧: export interface StdioConfig { /** Selects child-process stdio transport. */ transport: 'stdio' /** * Stable local namespace for this server's model-facing tool names * (`mcp__<serverName>__<rawName>`). Must match `[A-Za-z0-9_-]{1,32}` and be * unique among live mcp-client instances in the same registration scope. */ serverName: string /** Executable used to start the server. */ command: string /** Arguments passed directly, without shell interpolation. */ args: string[] /** Extra env vars merged on top of scrubbed ambient env. */ env: Record<string, string> /** Working directory for the child process. */ cwd: string /** Timeout per tool call or resource request in milliseconds. */ toolCallTimeoutMs: number /** Optional budget for one connection attempt plus its initial tool sync, in milliseconds. */ startupTimeoutMs?: number /** Budget for transport closure and local cleanup, in milliseconds (default 5000). */ closeTimeoutMs: number /** Resolve `${credential:…}` in transport strings at runtime and redact resolved values from diagnostics (default false). */ expandTemplates: boolean /** Fail plugin activation when the initial connection or tool synchronization fails. */ failOnStartupError: boolean /** Maximum UTF-8 bytes of attributed server instructions (default 32768). */ maxInstructionBytes?: number /** Automatic reconnect policy after a lost connection; omission uses the defaults. */ reconnect?: ReconnectConfig /** `on-demand` lists the server's tools for agents to load instead of registering them (default `eager`). */ toolLoading: 'eager' | 'on-demand' /** Maximum characters of each tool's summary in an on-demand server's prompt catalog (default 160). */ catalogDescriptionMaxLength: number }
    新: export interface StdioConfig { /** Selects child-process stdio transport. */ transport: 'stdio' /** * Stable local namespace for this server's model-facing tool names * (`mcp__<serverName>__<rawName>`). Must match `[A-Za-z0-9_-]{1,32}` and be * unique among live mcp-client instances in the same registration scope. */ serverName: string /** Executable used to start the server. */ command: string /** Arguments passed directly, without shell interpolation. */ args: string[] /** Extra env vars merged on top of scrubbed ambient env. */ env: Record<string, string> /** Working directory for the child process. */ cwd: string /** Timeout per tool call or resource request in milliseconds. */ toolCallTimeoutMs: number /** Optional budget for one connection attempt plus its initial tool sync, in milliseconds. */ startupTimeoutMs?: number /** Budget for transport closure and local cleanup, in milliseconds (default 5000). */ closeTimeoutMs: number /** Resolve `${credential:…}` in transport strings at runtime and redact resolved values from diagnostics (default false). */ expandTemplates: boolean /** Fail plugin activation when the initial connection or tool synchronization fails. */ failOnStartupError: boolean /** Maximum UTF-8 bytes of attributed server instructions; longer instructions are cut to fit (default 32768). */ maxInstructionBytes?: number /** Automatic reconnect policy after a lost connection; omission uses the defaults. */ reconnect?: ReconnectConfig /** `on-demand` lists the server's tools for agents to load instead of registering them (default `eager`). */ toolLoading: 'eager' | 'on-demand' /** Maximum characters of each tool's summary in an on-demand server's prompt catalog (default 160). */ catalogDescriptionMaxLength: number }
- **[ast-signature-changed]** `packages/mcp/mcp-client` — 签名变化: StreamableHttpConfig
    旧: export interface StreamableHttpConfig { /** Optional per-entry OAuth identity; passive connections never start browser authorization. */ oauth?: McpOAuthConfig /** Selects Streamable HTTP transport. */ transport: 'streamable-http' /** * Stable local namespace for this server's model-facing tool names * (`mcp__<serverName>__<rawName>`). Must match `[A-Za-z0-9_-]{1,32}` and be * unique among live mcp-client instances in the same registration scope. */ serverName: string /** MCP endpoint URL. */ url: string /** Additional headers attached to MCP requests. */ headers: Record<string, string> /** Timeout per tool call or resource request in milliseconds. */ toolCallTimeoutMs: number /** Optional budget for one connection attempt plus its initial tool sync, in milliseconds. */ startupTimeoutMs?: number /** Budget for transport closure and local cleanup, in milliseconds (default 5000). */ closeTimeoutMs: number /** Resolve `${credential:…}` in transport strings at runtime and redact resolved values from diagnostics (default false). */ expandTemplates: boolean /** Fail plugin activation when the initial connection or tool synchronization fails. */ failOnStartupError: boolean /** Maximum UTF-8 bytes of attributed server instructions (default 32768). */ maxInstructionBytes?: number /** Automatic reconnect policy after a lost connection; omission uses the defaults. */ reconnect?: ReconnectConfig /** `on-demand` lists the server's tools for agents to load instead of registering them (default `eager`). */ toolLoading: 'eager' | 'on-demand' /** Maximum characters of each tool's summary in an on-demand server's prompt catalog (default 160). */ catalogDescriptionMaxLength: number }
    新: export interface StreamableHttpConfig { /** Optional per-entry OAuth identity; passive connections never start browser authorization. */ oauth?: McpOAuthConfig /** Selects Streamable HTTP transport. */ transport: 'streamable-http' /** * Stable local namespace for this server's model-facing tool names * (`mcp__<serverName>__<rawName>`). Must match `[A-Za-z0-9_-]{1,32}` and be * unique among live mcp-client instances in the same registration scope. */ serverName: string /** MCP endpoint URL. */ url: string /** Additional headers attached to MCP requests. */ headers: Record<string, string> /** Timeout per tool call or resource request in milliseconds. */ toolCallTimeoutMs: number /** Optional budget for one connection attempt plus its initial tool sync, in milliseconds. */ startupTimeoutMs?: number /** Budget for transport closure and local cleanup, in milliseconds (default 5000). */ closeTimeoutMs: number /** Resolve `${credential:…}` in transport strings at runtime and redact resolved values from diagnostics (default false). */ expandTemplates: boolean /** Fail plugin activation when the initial connection or tool synchronization fails. */ failOnStartupError: boolean /** Maximum UTF-8 bytes of attributed server instructions; longer instructions are cut to fit (default 32768). */ maxInstructionBytes?: number /** Automatic reconnect policy after a lost connection; omission uses the defaults. */ reconnect?: ReconnectConfig /** `on-demand` lists the server's tools for agents to load instead of registering them (default `eager`). */ toolLoading: 'eager' | 'on-demand' /** Maximum characters of each tool's summary in an on-demand server's prompt catalog (default 160). */ catalogDescriptionMaxLength: number }
- **[ast-signature-changed]** `packages/bundle/web-app` — 签名变化: stopping
    旧: var:Promise<void> | undefined
    新: var
- **[ast-signature-changed]** `packages/shell/shell-local` — 签名变化: spawnSignal
    旧: var:AbortSignal | undefined
    新: var
- **[ast-signature-changed]** `packages/util/file-operations` — 签名变化: classify
    旧: var:() => { timedOut: boolean; aborted: boolean }
    新: var
- **[ast-signature-changed]** `packages/shell/shell-local` — 签名变化: spawned
    旧: var
    新: var:SubprocessHandle['done']
- **[ast-signature-changed]** `packages/util/file-operations` — 签名变化: FileOperationRequest
    旧: export type FileOperationRequest = | { readonly op: 'resolve'; readonly path: string; readonly cwd: string | undefined } | { readonly op: 'stat'; readonly path: string } | { readonly op: 'list'; readonly path: string; readonly display: string } | { readonly op: 'lstat'; readonly path: string; readonly cwd: string | undefined } | { readonly op: 'read'; readonly path: string; readonly display: string } | { readonly op: 'readRegular'; readonly path: string; readonly cwd: string | undefined; readonly streamMinSize?: number } | { readonly op: 'text' readonly bytes: Uint8Array /** Bytes of a character split across steps, carried from the previous step. */ readonly tail: Uint8Array /** Bytes of the stream before this step, so the NUL sample stays the one a whole-file read inspects. */ readonly offset: number /** Whether the stream ends after this step, so a character still split at its end is incomplete text. */ readonly final: boolean readonly display: string } | { readonly op: 'bytes'; readonly path: string; readonly display: string; readonly maxBytes: number } | { readonly op: 'byteRange' readonly path: string readonly display: string readonly offset: number readonly length: number } | { readonly op: 'write' readonly path: string readonly display: string readonly content: string | Uint8Array readonly expected: FsWriteIntent | undefined readonly basisMaxBytes: number } | { readonly op: 'edit'; readonly path: string; readonly display: string; readonly edit: FsEditRequest; readonly expected: string | undefined } | { readonly op: 'load' readonly path: string readonly display: string readonly verb: string readonly expected: string | undefined /** A move destination, checked like a write target before the source is read. */ readonly destination?: { readonly path: string; readonly display: string; readonly expected: FsWriteIntent | undefined } } | { readonly op: 'store' readonly path: string readonly display: string readonly verb: string readonly content: string readonly crlf: boolean readonly version: string } | { readonly op: 'delete'; readonly path: string; readonly display: string; readonly expected: string | undefined; readonly basisMaxBytes: number } | { readonly op: 'move' readonly source: string readonly sourceDisplay: string readonly sourceVersion: string readonly destination: string readonly destinationDisplay: string readonly content: string readonly crlf: boolean readonly expected: FsWriteIntent | undefined readonly basisMaxBytes: number }
    新: export type FileOperationRequest = | { readonly op: 'resolve'; readonly path: string; readonly cwd: string | undefined } | { readonly op: 'stat'; readonly path: string } | { readonly op: 'list'; readonly path: string; readonly display: string } | { readonly op: 'lstat'; readonly path: string; readonly cwd: string | undefined } | { readonly op: 'read'; readonly path: string; readonly display: string } | { readonly op: 'readRegular'; readonly path: string; readonly cwd: string | undefined; readonly streamMinSize?: number } | { readonly op: 'text' readonly bytes: Uint8Array /** Bytes of a character split across steps, carried from the previous step. */ readonly tail: Uint8Array /** Bytes of the stream before this step, so the NUL sample stays the one a whole-file read inspects. */ readonly offset: number /** Whether the stream ends after this step, so a character still split at its end is incomplete text. */ readonly final: boolean readonly display: string } | { readonly op: 'bytes'; readonly path: string; readonly display: string; readonly maxBytes: number } | { readonly op: 'byteRange' readonly path: string readonly display: string readonly offset: number readonly length: number } | { readonly op: 'write' readonly path: string readonly display: string readonly content: string | Uint8Array readonly options: FsWriteOptions /** Write guards belong in options.expected, including on requests assembled with object spread. */ readonly expected?: never readonly basisMaxBytes: number } | { readonly op: 'edit'; readonly path: string; readonly display: string; readonly edit: FsEditRequest; readonly expected: string | undefined } | { readonly op: 'load' readonly path: string readonly display: string readonly verb: string readonly expected: string | undefined /** A move destination, checked like a write target before the source is read. */ readonly destination?: { readonly path: string; readonly display: string; readonly expected: FsWriteIntent | undefined } } | { readonly op: 'store' readonly path: string readonly display: string readonly verb: string readonly content: string readonly crlf: boolean readonly version: string } | { readonly op: 'delete'; readonly path: string; readonly display: string; readonly expected: string | undefined; readonly basisMaxBytes: number } | { readonly op: 'move' readonly source: string readonly sourceDisplay: string readonly sourceVersion: string readonly destination: string readonly destinationDisplay: string readonly content: string readonly crlf: boolean readonly expected: FsWriteIntent | undefined readonly basisMaxBytes: number }
- **[ast-signature-changed]** `packages/util/file-operations` — 签名变化: finalMode
    旧: var
    新: var:number | undefined
- **[ast-signature-changed]** `packages/util/workspace-path` — 签名变化: fileMediaUrl
    旧: function(base:string,path:string)
    新: function(base:string,path:string,?target:FileMediaTarget)
- **[ast-signature-changed]** `packages/web/web` — 签名变化: WebRuntimeConfig
    旧: export interface WebRuntimeConfig { /** * Explicit search provider id. Omitted = the usable DeepSeek provider assigned to the route of the model * request, and otherwise auto-select when exactly one usable. */ readonly searchProvider: Volatile<string | undefined> /** Explicit fetch provider id. Omitted = auto-select when exactly one usable. */ readonly fetchProvider: Volatile<string | undefined> }
    新: export interface WebRuntimeConfig { /** * Explicit search provider id. Omitted = the usable DeepSeek Search API provider, and otherwise * auto-select when exactly one usable. */ readonly searchProvider: Volatile<string | undefined> /** Explicit fetch provider id. Omitted = auto-select when exactly one usable. */ readonly fetchProvider: Volatile<string | undefined> }
- **[ast-signature-changed]** `packages/web/web` — 签名变化: capSources
    旧: function(result:WebSearchResult,maxResults:number | undefined)
    新: function(result:R,maxResults:number | undefined)
- **[ast-signature-changed]** `packages/account/deepseek-chat-import/src/export-requests.ts` — 签名变化: ChatHistoryExport
    旧: export type ChatHistoryExport = /** The account has never used DeepSeek chat. */ | { readonly status: 'no-chat-user' } /** No export was ever requested. */ | { readonly status: 'none' } /** The latest export's result is past its retention. */ | { readonly status: 'expired' } /** The latest export waits for a worker, is being written, or failed. */ | { readonly status: 'queued' | 'running' | 'failed' } | { readonly status: 'finished' /** Signed link to the export ZIP; fetching it needs no credential. HTTPS, or loopback HTTP under `allowLoopbackHttp`. */ readonly downloadUrl: string /** When the server finished the export, in Unix milliseconds. */ readonly exportedAt: number }
    新: export type ChatHistoryExport = /** The account has never used DeepSeek chat. */ | { readonly status: 'no-chat-user' } /** No export was ever requested. */ | { readonly status: 'none' } /** The latest export's result is past its retention. */ | { readonly status: 'expired' } /** The latest export waits for a worker, is being written, or failed. */ | { readonly status: 'queued' | 'running' | 'failed' } | { readonly status: 'finished' /** Signed link to the export ZIP; fetching it needs no credential. HTTPS, or loopback HTTP beside a loopback HTTP Harness API. */ readonly downloadUrl: string /** When the server finished the export, in Unix milliseconds. */ readonly exportedAt: number }
- **[ast-signature-changed]** `packages/account/deepseek-chat-import/src/export-requests.ts` — 签名变化: AccountExportSource
    旧: export type AccountExportSource = Pick<DeepSeekAccount, 'openChatHistoryExport'>
    新: export interface AccountExportSource { /** * Open the export requests of the account signed in now. * @param client - identity of the requesting UI, sent with each request. * @returns the requests. */ open(client: AccountClientMetadata): AccountExportAccess }
- **[ast-signature-changed]** `packages/account/deepseek-chat-import/src/account-export.ts` — 签名变化: AccountExportRequest
    旧: export interface AccountExportRequest { /** Identity of the requesting UI, which the account service sends with each request. */ readonly client: AccountClientMetadata /** Wait between two reads of the export task, in milliseconds. */ readonly pollIntervalMs: number /** Longest wait for the server to finish the export, in milliseconds. */ readonly waitTimeoutMs: number /** Largest accepted export, in bytes. */ readonly maxBytes: number /** Directory the download is staged in. */ readonly stagingDirectory: string /** Reports that the export was requested, then each wait for the server. */ readonly onState: (state: 'requesting' | 'waiting') => void /** Reports the bytes downloaded so far and the declared size, or null when the download declared none. */ readonly onDownload: (received: number, total: number | null) => void }
    新: export interface AccountExportRequest { /** Identity of the requesting UI, sent with each export request. */ readonly client: AccountClientMetadata /** Wait between two reads of the export task, in milliseconds. */ readonly pollIntervalMs: number /** Longest wait for the server to finish the export, in milliseconds. */ readonly waitTimeoutMs: number /** Largest accepted export, in bytes. */ readonly maxBytes: number /** Directory the download is staged in. */ readonly stagingDirectory: string /** Reports that the export was requested, then each wait for the server. */ readonly onState: (state: 'requesting' | 'waiting') => void /** Reports the bytes downloaded so far and the declared size, or null when the download declared none. */ readonly onDownload: (received: number, total: number | null) => void }
- **[ast-signature-changed]** `packages/account/deepseek-chat-import/src/upload.ts` — 签名变化: AccountRouteHandler
    旧: export interface AccountRouteHandler extends UploadRouteHandler { /** * Read the account service mounted now. * @returns its export operations, or undefined when the composition has no account service. */ account(): AccountExportSource | undefined /** Wait between two reads of the export task, in milliseconds. */ readonly pollIntervalMs: number /** Longest wait for the server to finish the export, in milliseconds. */ readonly waitTimeoutMs: number }
    新: export interface AccountRouteHandler extends UploadRouteHandler { /** * Read the account service mounted now. * @returns its export requests, or undefined when the composition has no account service. */ account(): AccountExportSource | undefined /** Wait between two reads of the export task, in milliseconds. */ readonly pollIntervalMs: number /** Longest wait for the server to finish the export, in milliseconds. */ readonly waitTimeoutMs: number }
- **[ast-signature-changed]** `packages/api/session-controller/src/types.ts` — 签名变化: SessionPromptValue
    旧: export interface SessionPromptValue { readonly accepted: true }
    新: export interface SessionPromptValue { readonly accepted: true /** True when the prompt bypassed the pending queue directly into step admission. */ readonly admitted?: boolean }
- **[ast-signature-changed]** `packages/api/workspace-controller/src/types.ts` — 签名变化: WorkspaceCreateRequest
    旧: export interface WorkspaceCreateRequest { readonly path: string }
    新: export interface WorkspaceCreateRequest { readonly path: string /** * Create the Workspace although its directory is inside the Host's configured installation directory, instead of * refusing the request as `workspace/installation-directory`. */ readonly acceptInstallationDirectory?: boolean }
- **[ast-signature-changed]** `packages/api/workspace-controller/src/types.ts` — 签名变化: EnvironmentUpdateRequest
    旧: export interface EnvironmentUpdateRequest { readonly environmentId: EnvironmentId /** * The complete new list of resources, at least one, the main directory first. A directory's `path` is any * fully qualified spelling of it; the stored record holds the physical path. */ readonly resources: readonly EnvironmentResource[] }
    新: export interface EnvironmentUpdateRequest { readonly environmentId: EnvironmentId /** * The complete new list of resources, at least one, the main directory first. A directory's `path` is any * fully qualified spelling of it; the stored record holds the physical path. */ readonly resources: readonly EnvironmentResource[] /** * Store the list although it adds a directory inside the Host's configured installation directory, instead of * refusing the request as `workspace/installation-directory`. */ readonly acceptInstallationDirectory?: boolean }
- **[ast-signature-changed]** `packages/api/workspace-controller/src/types.ts` — 签名变化: EnvironmentResourcesCheckValue
    旧: export interface EnvironmentResourcesCheckValue { /** The checked resources that are unavailable now, in the order they were given. */ readonly unavailable: readonly EnvironmentResource[] }
    新: export interface EnvironmentResourcesCheckValue { /** The checked resources that are unavailable now, in the order they were given. */ readonly unavailable: readonly EnvironmentResource[] /** * The checked directories that are the Host's configured installation directory or below it, in the order they * were given; omitted while the Host has no installation directory configured. */ readonly insideInstallationDirectory?: readonly EnvironmentResource[] }
- **[ast-signature-changed]** `packages/api/workspace-controller/src/types.ts` — 签名变化: WorkspaceBaseline
    旧: export interface WorkspaceBaseline { readonly items: readonly WorkspaceView[] /** The default environment of each Workspace in `items`, in the same order. */ readonly environments: readonly EnvironmentView[] readonly archivedSessionIds: readonly SessionId[] /** Registry-global pin set, most recently pinned first. */ readonly pinnedSessionIds: readonly SessionId[] }
    新: export interface WorkspaceBaseline { readonly items: readonly WorkspaceView[] /** The default environment of each Workspace in `items`, in the same order. */ readonly environments: readonly EnvironmentView[] readonly archivedSessionIds: readonly SessionId[] /** Registry-global pin set, most recently pinned first. */ readonly pinnedSessionIds: readonly SessionId[] /** Workspace operations the Host supports. */ readonly capabilities: WorkspaceCapabilities }
- **[ast-signature-changed]** `packages/boot/app-boot/src/profile.ts` — 签名变化: bundlePluginConflict
    旧: function(name:string,first:ProfileLayer,later:ProfileLayer)
    新: function(row:string,first:{ layer: ProfileLayer; name: string },later:{ layer: ProfileLayer; name: string })
- **[ast-signature-changed]** `packages/boot/app-boot/src/profile-resolution/resolver.ts` — 签名变化: ResolutionRoute
    旧: type ResolutionRoute = | { readonly kind: 'interception'; readonly entry: RuntimeResolutionEntry; readonly after: string } | { readonly kind: 'native-after-interception'; readonly parent: string } | { readonly kind: 'native'; readonly packageDir?: string }
    新: type ResolutionRoute = | { readonly kind: 'interception' readonly entry: RuntimeResolutionEntry readonly after: string readonly request?: string } | { readonly kind: 'native-after-interception'; readonly parent: string; readonly request?: string } | { readonly kind: 'native'; readonly packageDir?: string }
- **[ast-signature-changed]** `packages/boot/app-boot/src/profile-resolution/resolver.ts` — 签名变化: CommonJsLookup
    旧: interface CommonJsLookup { readonly cacheable: boolean resolveNative(searchPaths: readonly string[]): string resolveEntry(entry: RuntimeResolutionEntry, after: string): string }
    新: interface CommonJsLookup { readonly cacheable: boolean resolveNative(searchPaths: readonly string[]): string resolveEntry(entry: RuntimeResolutionEntry, after: string, request: string): string }
- **[ast-signature-changed]** `packages/util/file-operations` — 签名变化: invalid
    旧: function(spec:string,reason:string)
    新: var
- **[ast-signature-changed]** `packages/client/ui-conversation/src/submission-settings.ts` — 签名变化: ConversationSettings
    旧: export interface ConversationSettings { /** Delivery mode for plain Enter while the addressed agent is busy. */ busyEnter: BusyEnterBehavior }
    新: export interface ConversationSettings { /** Delivery mode for Send and collapsed-composer Enter while the addressed agent is busy. */ busyEnter: BusyEnterBehavior }
- **[ast-signature-changed]** `packages/computer-use/cua/src/tool-registration.ts` — 签名变化: registerComputerUseProvider
    旧: function(ctx:Context,rules:string | undefined,getApiGuidance:() => string,isDisclosing:() => boolean,fallbackToRules:boolean)
    新: function(ctx:Context,rules:string | undefined,getApiGuidance:() => string,isDisclosing:() => boolean)
- **[ast-signature-changed]** `packages/core/tool-registry-ptc/src/ts-types.ts` — 签名变化: TypeDocument
    旧: interface TypeDocument { readonly parts: readonly (string | TypeDocument)[] readonly containsUnionOrIntersection: boolean }
    新: interface TypeDocument { readonly parts: readonly (string | TypeDocument)[] readonly containsUnionOrIntersection: boolean /** Complete members of a named union's object variant, including optionality and documentation. */ readonly fields?: ReadonlySet<string> }
- **[ast-signature-changed]** `packages/core/tool-registry-ptc/src/ts-types.ts` — 签名变化: SchemaRenderFrame
    旧: interface SchemaRenderFrame { readonly node: JsonSchemaNode readonly indent: number phase: 'start' | 'children' kind?: 'oneOf' | 'array' | 'object' children: { node: JsonSchemaNode; indent: number }[] childIndex: number childDocuments: TypeDocument[] entries: [string, JsonSchemaNode][] }
    新: interface SchemaRenderFrame { readonly node: JsonSchemaNode readonly indent: number phase: 'start' | 'children' kind?: 'oneOf' | 'array' | 'object' unionTitle?: string children: { node: JsonSchemaNode; indent: number }[] childIndex: number childDocuments: TypeDocument[] entries: [string, JsonSchemaNode][] }
- **[ast-signature-changed]** `packages/core/tool-registry-ptc/src/ts-types.ts` — 签名变化: renderSupportedSchema
    旧: function(schema:JsonSchemaNode,indent:number)
    新: function(schema:JsonSchemaNode,indent:number,?aliases:Map<string, string>)
- **[ast-signature-changed]** `packages/core/tools/src/presentation.ts` — 签名变化: WebSource
    旧: export interface WebSource { /** The source URL. */ url: string /** The source title, when the provider returned one. */ title?: string /** A short excerpt or summary, when the provider returned one. */ snippet?: string /** Publication/crawl timestamp as a provider-supplied ISO-8601 string, when present. */ publishedAt?: string }
    新: export interface WebSource { /** The source URL. */ url: string /** The source title, when the provider returned one. */ title?: string /** A short excerpt or summary, when the provider returned one. */ snippet?: string /** Publication/crawl timestamp as a provider-supplied ISO-8601 string, when present. */ publishedAt?: string /** The image an image search matched on the page at `url`; absent on a web-page source. */ image?: WebSourceImage }
- **[ast-signature-changed]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 签名变化: OfficeOpenRequest
    旧: export interface OfficeOpenRequest { /** Document address retained as view identity, never interpreted as a Host path. */ readonly address: string /** Stable tab occurrence, independent of its document revision. */ readonly owner: Branded<'TabId'> /** Nonnegative safe integer. A different revision replaces the document at this tab and address. */ readonly revision: number /** Absolute path or path relative to the Session workspace root. */ readonly path: string }
    新: export interface OfficeOpenRequest { /** Document address retained as view identity, never interpreted as a Host path. */ readonly address: string /** Stable tab occurrence, independent of its document revision. */ readonly owner: Branded<'TabId'> /** Nonnegative safe integer. A different revision replaces the document at this tab and address. */ readonly revision: number /** Non-local execution host identifier; omit for the local filesystem. */ readonly hostId?: string /** Absolute file path on the addressed execution host (or the local filesystem). */ readonly path: string }
- **[ast-signature-changed]** `packages/experimental/client-ui-office-frame-forwarding/src/types.ts` — 签名变化: OfficePreviewAvailability
    旧: export interface OfficePreviewAvailability { /** True when a native Kit runtime, Desktop frame forwarding, and the workspace files share this Host. */ readonly local: boolean }
    新: export interface OfficePreviewAvailability { /** True when the Host supports native Kit preview and frame forwarding for local or remote files. */ readonly local: boolean }
- **[ast-signature-changed]** `packages/experimental/im-connector/src/types.ts` — 签名变化: ImConnectorPlatform
    旧: export interface ImConnectorPlatform<O = unknown> { /** Platform id stored on its bots; unique among active registrations. */ id: string /** Resolves and validates a bot's stored options. */ options: z<Record<string, unknown>, O> /** The Satori adapter plugin one bot runs. */ adapter: Plugin /** * Satori bot id the adapter registers for one application. * @param appId - the platform application id. * @returns the id the adapter's bot carries, e.g. `lark:<appId>`. */ satoriId(appId: string): string /** * Configuration of the adapter instance of one bot. * @param bot - the stored bot. * @param options - its options as the `options` schema resolved them. * @param secret - its application secret. * @returns the configuration passed to `adapter`. */ adapterConfig(bot: ImBot, options: O, secret: string): unknown /** * Create a platform application through a conversation with the human, e.g. a QR code the human scans to create * the application on the platform. Absent, bots of the platform are created only from credentials the human * supplies. * @param session - the requested options, label, cancellation and the interaction callbacks. * @returns the new application's credentials. * @throws when the platform refuses or the human declines; aborting `session.signal` rejects it. */ provision?(session: ImProvisionSession<O>): Promise<ImProvisioned> /** * Inspect whether the platform application of one bot is set up to run it: published, granted the permissions and * subscribed to the events its adapter needs. Absent, the readiness of the platform's bots is `unknown`. * @param bot - the stored bot. * @param options - its options as the `options` schema resolved them. * @param secret - its application secret. * @param signal - aborts the inspection. * @returns the readiness of the application. */ check?(bot: ImBot, options: O, secret: string, signal: AbortSignal): Promise<ImBotReadiness> /** * Avatar of one platform user as a bot's application sees them, derived without a request. Absent, or answering * undefined, the platform offers no such image. * @param bot - the stored bot. * @param userId - the user's platform id, e.g. the bot's `owner`. * @returns the image URL. */ userAvatar?(bot: ImBot, userId: string): string | undefined }
    新: export interface ImConnectorPlatform<O = unknown> { /** Platform id stored on its bots; unique among active registrations. */ id: string /** Resolves and validates a bot's stored options. */ options: z<Record<string, unknown>, O> /** The Satori adapter plugin one bot runs. */ adapter: Component /** * Satori bot id the adapter registers for one application. * @param appId - the platform application id. * @returns the id the adapter's bot carries, e.g. `lark:<appId>`. */ satoriId(appId: string): string /** * Configuration of the adapter instance of one bot. * @param bot - the stored bot. * @param options - its options as the `options` schema resolved them. * @param secret - its application secret. * @returns the configuration passed to `adapter`. */ adapterConfig(bot: ImBot, options: O, secret: string): unknown /** * Create a platform application through a conversation with the human, e.g. a QR code the human scans to create * the application on the platform. Absent, bots of the platform are created only from credentials the human * supplies. * @param session - the requested options, label, cancellation and the interaction callbacks. * @returns the new application's credentials. * @throws when the platform refuses or the human declines; aborting `session.signal` rejects it. */ provision?(session: ImProvisionSession<O>): Promise<ImProvisioned> /** * Inspect whether the platform application of one bot is set up to run it: published, granted the permissions and * subscribed to the events its adapter needs. Absent, the readiness of the platform's bots is `unknown`. * @param bot - the stored bot. * @param options - its options as the `options` schema resolved them. * @param secret - its application secret. * @param signal - aborts the inspection. * @returns the readiness of the application. */ check?(bot: ImBot, options: O, secret: string, signal: AbortSignal): Promise<ImBotReadiness> /** * Avatar of one platform user as a bot's application sees them, derived without a request. Absent, or answering * undefined, the platform offers no such image. * @param bot - the stored bot. * @param userId - the user's platform id, e.g. the bot's `owner`. * @returns the image URL. */ userAvatar?(bot: ImBot, userId: string): string | undefined }
- **[ast-signature-changed]** `packages/account/deepseek-chat-import/src/export-requests.ts` — 签名变化: Answer
    旧: type Answer = { readonly status: number; readonly body: unknown }
    新: interface Answer { readonly bizCode: number readonly bizData: unknown }
- **[ast-signature-changed]** `packages/experimental/webworker-runtime/src/worker-host.ts` — 签名变化: HostContext
    旧: export interface HostContext { logger: { exporter(exporter: LogExporter): unknown } get(service: string): unknown provide(name: string, value: unknown): void plugin(plugin: unknown, config?: unknown): Promise<unknown> fiber: { dispose(): Promise<void> } }
    新: export interface HostContext { logger: { exporter(exporter: LogExporter): unknown } get(service: string): unknown provide(name: string, value: unknown): void use(plugin: unknown, config?: unknown): Promise<unknown> fiber: { dispose(): Promise<void> } }
- **[ast-signature-changed]** `packages/extensions/cordis-host-runner/src/guard.ts` — 签名变化: guardedPlugin
    旧: function(plugin:Plugin,reportFailure:(error: Error) => void)
    新: function(plugin:Component,reportFailure:(error: Error) => void)
- **[ast-signature-changed]** `packages/extensions/cordis-host-runner/src/guard.ts` — 签名变化: pluginName
    旧: function(plugin:Plugin)
    新: function(plugin:Component)
- **[ast-signature-changed]** `packages/interaction/permission-presets/src/types.ts` — 签名变化: PresetOption
    旧: export interface PresetOption { /** Stable option value: a configured preset key, live `auto`, or derived `custom`. */ value: string /** The display label. */ name: string /** One user-facing sentence on what the value means; omitted when not configured. */ description?: string }
    新: export interface PresetOption { /** Stable option value: a configured preset key, live `auto`, or derived `custom`. */ value: string /** The display label. */ name: string /** One user-facing sentence on what the value means; omitted when not configured. */ description?: string /** * Present on a preset that a user may select only after acknowledging its * risk. A client without a warning to show for it does not offer the preset. */ requiresConfirmation?: true }
- **[ast-signature-changed]** `packages/interaction/permission-presets/src/types.ts` — 签名变化: PermissionCatalog
    旧: export interface PermissionCatalog { /** Every currently selectable preset, in contribution order. */ options: PresetOption[] /** Configured presets eligible as defaults for future sessions. */ defaultOptions: PresetOption[] /** Effective default when the Config field is omitted. */ defaultPreset: string }
    新: export interface PermissionCatalog { /** Every currently selectable preset, in contribution order. */ options: PresetOption[] /** Currently available presets eligible as defaults for future sessions. */ defaultOptions: PresetOption[] /** Effective default when the Config field is omitted. */ defaultPreset: string }
- ★ **[ast-signature-changed]** `packages/preset/agent-preset-registry/src/definition.ts` — 签名变化: PresetDefinition
    旧: export interface PresetDefinition { readonly id: string readonly name?: string readonly description?: string readonly order?: number readonly plugins: readonly (Omit<EntryOptions, 'id' | 'disabled'> & { id?: string; disabled?: EntryOptions['disabled'] | JsExpr })[] }
    新: export interface PresetDefinition { readonly id: string readonly name?: string readonly description?: string readonly order?: number /** Hidden presets can still run by id. Legacy presets join the picker when enabled in Settings. */ readonly availability?: typeof PRESET_AVAILABILITIES[number] readonly plugins: readonly (Omit<EntryOptions, 'id' | 'disabled'> & { id?: string; disabled?: EntryOptions['disabled'] | JsExpr })[] }
- **[ast-signature-changed]** `packages/schedule/schedule/src/source-types.ts` — 签名变化: SourceErrorCode
    旧: export type SourceErrorCode = | 'SOURCE_CLOSED' | 'SOURCE_DISPOSAL_FAILED' | 'SOURCE_INPUT_TOO_LARGE' | 'SOURCE_TASK_RECEIVER_UNAVAILABLE' | 'SOURCE_TASK_UNAVAILABLE' | 'SOURCE_TASK_BUSY' | 'SOURCE_TASK_INACTIVE'
    新: export type SourceErrorCode = | 'SOURCE_CLOSED' | 'SOURCE_INPUT_TOO_LARGE' | 'SOURCE_TASK_RECEIVER_UNAVAILABLE' | 'SOURCE_TASK_UNAVAILABLE' | 'SOURCE_TASK_BUSY' | 'SOURCE_TASK_INACTIVE'
- **[ast-signature-changed]** `packages/typert/generator/src/emit/emitter.ts` — 签名变化: SchemaArtifact
    旧: interface SchemaArtifact { readonly definitions: readonly string[] readonly exports: readonly SchemaExport[] boundary(key: string): string encoder(key: string): string | undefined }
    新: interface SchemaArtifact { readonly definitions: readonly string[] readonly exports: readonly SchemaExport[] boundary(key: string): string encoder(key: string): string | undefined clientResult?(key: string): string | undefined }
- **[ast-signature-changed]** `packages/typert/generator/src/emit/emitter.ts` — 签名变化: BoundarySchemaRoot
    旧: interface BoundarySchemaRoot { readonly key: string readonly type: TypeNodeId /** Reject unknown fields in declared objects reached from this root. */ readonly closedObjects?: true }
    新: interface BoundarySchemaRoot { readonly key: string readonly type: TypeNodeId /** Reject unknown fields in declared objects reached from this root. */ readonly closedObjects?: true /** Only unary results can carry attachments. */ readonly result?: true }
- **[ast-signature-changed]** `packages/typert/generator/src/emit/emitter.ts` — 签名变化: invocationSchemas
    旧: function(renderer:TypeGraphRenderer,schemas:readonly SchemaModel[],roots:readonly BoundarySchemaRoot[])
    新: function(renderer:TypeGraphRenderer,schemas:readonly SchemaModel[],roots:readonly BoundarySchemaRoot[],target:'host' | 'client')
- **[ast-signature-changed]** `packages/typert/generator/src/emit/emitter.ts` — 签名变化: SchemaEmitter
    旧: class(renderer:TypeGraphRenderer,schemas:readonly SchemaModel[],boundaries:readonly BoundarySchemaRoot[],options:{ readonly closedObjects?: boolean },identifiers:any)
    新: class(renderer:TypeGraphRenderer,schemas:readonly SchemaModel[],boundaries:readonly BoundarySchemaRoot[],options:{ readonly closedObjects?: boolean; readonly blob?: boolean },identifiers:any)
- **[ast-signature-changed]** `packages/typert/generator/src/emit/emitter.ts` — 签名变化: strictCodec
    旧: function(boundary:RemoteBoundaryModel,schema:string,?encoder:string,?projection:string,?description:string)
    新: function(boundary:RemoteBoundaryModel,schema:string,?encoder:string,?projection:string,?description:string,?decoded:string)
- **[ast-signature-changed]** `packages/typert/protocol/src/types.ts` — 签名变化: RemoteDecoded
    旧: export type RemoteDecoded<Value> = Value extends Uint8Array ? Uint8Array<ArrayBuffer> : Value extends string | number | boolean | bigint | symbol ? Value : Value extends object ? { [Key in keyof Value]: RemoteDecoded<Value[Key]> } : Value
    新: export type RemoteDecoded<Value> = Value extends Uint8Array ? Blob : Value extends string | number | boolean | bigint | symbol ? Value : Value extends object ? { [Key in keyof Value]: RemoteDecoded<Value[Key]> } : Value
- **[ast-signature-changed]** `packages/typert/protocol/src/types.ts` — 签名变化: TypertCodec
    旧: export type TypertCodec<Value = unknown> = | TypertRemoteValue<Value> & { readonly mode: 'strict' readonly typeSymbol: string /** * Decode a unary result whose fields require type-specific handling. * @param value - result reconstructed by the RPC carrier. * @returns the validated result, retaining native byte views. */ readonly decode?: ((value: unknown) => unknown) | undefined /** * Project typed binary fields into RPC result attachments. * @param value - native unary result. * @param writeBytes - records a byte view at its result-relative path and returns its JSON placeholder. * @returns JSON metadata with untouched JSON subtrees retained. */ readonly encode?: ((value: unknown, writeBytes: (bytes: Uint8Array, path: readonly (string | number)[]) => null) => unknown) | undefined } | { readonly mode: 'src-json' }
    新: export type TypertCodec<Value = unknown> = | TypertRemoteValue<Value> & { readonly mode: 'strict' readonly typeSymbol: string /** * Decode a unary result whose fields require type-specific handling. * @param value - result reconstructed by the RPC carrier. * @returns the validated result, retaining browser Blob attachments. */ readonly decode?: ((value: unknown) => unknown) | undefined /** * Project typed binary fields into RPC result attachments. * @param value - native unary result. * @param writeBytes - records a byte view at its result-relative path and returns its JSON placeholder. * @returns JSON metadata with untouched JSON subtrees retained. */ readonly encode?: ((value: unknown, writeBytes: (bytes: Uint8Array, path: readonly (string | number)[]) => null) => unknown) | undefined } | { readonly mode: 'src-json' }
- **[ast-signature-changed]** `packages/util/package-manifest/src/types.ts` — 签名变化: DshBundleManifest
    旧: export interface DshBundleManifest { /** Supported Node Host platform names; omission allows every operating system. */ platforms?: string[] /** One patch file path, or an ordered list applied in sequence, each relative to the declaring package root. */ patch: string | string[] /** Show the bundle in GUI lists before the profile enables or installs it; omission means true. */ listedByDefault?: boolean }
    新: export interface DshBundleManifest { /** Supported Node Host platform names; omission allows every operating system. */ platforms?: string[] /** One patch file path, or an ordered list applied in sequence, each relative to the declaring package root. */ patch: string | string[] /** Allow listing in Plugins and recommendation catalogs before the profile enables or installs the bundle. Defaults to true. */ listedByDefault?: boolean }
- **[ast-signature-changed]** `packages/web/tool-web/src/search.ts` — 签名变化: WebSearchArgs
    旧: interface WebSearchArgs { queries: string[] }
    新: interface WebSearchArgs { queries?: string[] type?: string image?: { source: string region?: { x_min?: number; y_min?: number; x_max?: number; y_max?: number } } }
- **[ast-signature-changed]** `packages/web/tool-web/src/search.ts` — 签名变化: runSearchQueries
    旧: function(ctx:Context,queries:string[],maxResults:number,llmProvider:string | undefined,signal:AbortSignal)
    新: function(ctx:Context,queries:readonly string[],maxResults:number,signal:AbortSignal)
- **[ast-signature-changed]** `packages/web/tool-web/src/search.ts` — 签名变化: mergeSearchResults
    旧: function(queries:string[],results:WebSearchResult[],maxResults:number)
    新: function(queries:readonly string[],results:readonly { readonly content?: string; readonly sources: readonly S[]; readonly truncated: boolean }[],maxResults:number,keyOf:(source: S) => string)
- **[ast-signature-changed]** `packages/web/web/src/types.ts` — 签名变化: WebSearchRequest
    旧: export interface WebSearchRequest { readonly query: string /** * Upper bound on returned sources; the seam truncates to it. Omitted = no * bound. `dsh-tool-web` always sets it. A provider whose API supports a * result-count control (the DeepSeek Search API's `count`) should apply it * at the request layer as a cost/latency optimization; the seam enforces the * bound regardless. */ readonly maxResults?: number /** * Provider route id of the model request this search serves. While no search * provider is configured, the seam selects with it, as `searchReady()` selects * with its argument. Omitted = the search serves no model request. */ readonly llmProvider?: string }
    新: export interface WebSearchRequest { readonly query: string /** * Upper bound on returned sources; the seam truncates to it. Omitted = no * bound. `dsh-tool-web` always sets it. A provider whose API supports a * result-count control (the DeepSeek Search API's `count`) should apply it * at the request layer as a cost/latency optimization; the seam enforces the * bound regardless. */ readonly maxResults?: number }
- **[ast-signature-changed]** `packages/web/web/src/types.ts` — 签名变化: WebSearchSource
    旧: export interface WebSearchSource { readonly url: string readonly title?: string /** Short excerpt suited to display. */ readonly snippet?: string /** Longer excerpt suited to model reading; consumers bound its length. */ readonly summary?: string /** Publication/crawl timestamp as a provider-supplied ISO-8601 string. */ readonly publishedAt?: string }
    新: export interface WebSearchSource { readonly url: string readonly title?: string /** Short excerpt suited to display. */ readonly snippet?: string /** Longer excerpt suited to model reading; consumers bound its length. */ readonly summary?: string /** Publication/crawl timestamp as a provider-supplied ISO-8601 string. */ readonly publishedAt?: string /** The matched image on the page at `url`; present on every source of an image search. */ readonly image?: WebSearchSourceImage }
- **[ast-signature-changed]** `packages/web/web/src/types.ts` — 签名变化: WebSearchProvider
    旧: export interface WebSearchProvider { readonly id: string /** Display name of this provider; consumers display `id` when it is omitted. */ readonly title?: string /** * What a provider picker shows under this provider when it is selected: what the provider * is suited for and what it costs or cannot do. Translations are keyed by lowercase language * id with a required English entry; consumers show nothing when it is omitted. */ readonly description?: LocalizedText /** Cheap local usability check; must not make network calls. */ available(): boolean /** * Whether a search made for a model request on the `llmProvider` chat route has a * credential to send. Checks configuration only and must not make network calls. * Omitted = ready. * @param llmProvider - the provider route id of the model request, when known. * @returns false when that request's searches could not authenticate. */ ready?(llmProvider: string | undefined): Promise<boolean> /** Run one search; honor `signal` for cancellation. */ search(request: WebSearchRequest, signal?: AbortSignal): Promise<WebSearchResult> }
    新: export interface WebSearchProvider { readonly id: string /** Display name of this provider; consumers display `id` when it is omitted. */ readonly title?: string /** * What a provider picker shows under this provider when it is selected: what the provider * is suited for and what it costs or cannot do. Translations are keyed by lowercase language * id with a required English entry; consumers show nothing when it is omitted. */ readonly description?: LocalizedText /** Cheap local usability check; must not make network calls. */ available(): boolean /** * Whether a search made for a model request on the `llmProvider` chat route has a * credential to send. Checks configuration only and must not make network calls. * Omitted = ready. * @param llmProvider - the provider route id of the model request, when known. * @returns false when that request's searches could not authenticate. */ ready?(llmProvider: string | undefined): Promise<boolean> /** Run one search; honor `signal` for cancellation. */ search(request: WebSearchRequest, signal?: AbortSignal): Promise<WebSearchResult> /** * Run one image search; honor `signal` for cancellation. Omitted = the * provider has no image search, and the seam fails an image search that * selects it with `WEB_IMAGE_SEARCH_UNSUPPORTED`. */ searchImages?(request: WebImageSearchRequest, signal?: AbortSignal): Promise<WebImageSearchResult> }
- **[ast-signature-changed]** `packages/workspace/workspace/src/types.ts` — 签名变化: SessionActivityItem
    旧: export interface SessionActivityItem { /** Family-specific identity: a session id, a job id, or a schedule id. */ readonly id: string /** Display label when the family carries one (a job label, a subagent label). */ readonly label?: string }
    新: export interface SessionActivityItem { /** Family-specific identity: a session id, a job id, or a schedule id. */ readonly id: string /** Display label when the family carries one (a job's description or label, a subagent label). */ readonly label?: string }

## info

- **[package-added]** `packages/account/deepseek-account-notifications` — 新增包
- **[package-added]** `packages/computer-use/tool-cua` — 新增包
- **[package-added]** `packages/shell/shell-local` — 新增包
- **[package-added]** `packages/util/file-lock` — 新增包
- **[config-scope-added]** `config:@deepseek-ai/dsh-client-ui-agent-preset` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-deepseek-account-notifications` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-experimental-auto-review` — 新增可配置包
- **[config-scope-added]** `config:@deepseek-ai/dsh-tool-cua` — 新增可配置包
- **[ast-export-added]** `packages/account/deepseek-account-notifications` — 新增导出: LIST_PATH
- **[ast-export-added]** `packages/account/deepseek-account-notifications` — 新增导出: CONTENT_PATH
- **[ast-export-added]** `packages/account/deepseek-account-notifications` — 新增导出: EVENTS_PATH
- **[ast-export-added]** `packages/account/deepseek-account-notifications` — 新增导出: DeepSeekAccountNotifications
- **[ast-export-added]** `packages/api/workspace-files` — 新增导出: WorkspaceFileOperations
- **[ast-export-added]** `packages/api/workspace-files` — 新增导出: refuseTooLarge
- **[ast-export-added]** `packages/api/workspace-files` — 新增导出: writeIntentOf
- **[ast-export-added]** `packages/boot/app-boot` — 新增导出: shuttingDown
- **[ast-export-added]** `packages/boot/app-boot` — 新增导出: assertNotShuttingDown
- **[ast-export-added]** `packages/boot/app-boot` — 新增导出: assertComposing
- **[ast-export-added]** `packages/boot/app-boot` — 新增导出: unlessShuttingDown
- **[ast-export-added]** `packages/boot/app-boot` — 新增导出: composing
- **[ast-export-added]** `packages/boot/hmr` — 新增导出: profileInject
- **[ast-export-added]** `packages/boot/hmr` — 新增导出: profileSettled
- **[ast-export-added]** `packages/boot/hmr` — 新增导出: ProfileScope
- **[ast-export-added]** `packages/boot/hmr` — 新增导出: disposedError
- **[ast-export-added]** `packages/boot/plugin-manager` — 新增导出: isProtectedPlugin
- **[ast-export-added]** `packages/client/ui-agent-preset` — 新增导出: saving
- **[ast-export-added]** `packages/client/ui-agent-preset` — 新增导出: reveal
- **[ast-export-added]** `packages/core/session-store` — 新增导出: rejection
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: REMOVAL_PRESET
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: FALLBACK_PRESET
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: ResponseDecision
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: ReviewOutcome
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: responseOf
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: priorRejections
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: streak
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: eventCache
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: catchUpCompactions
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: sessionFacts
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: prevSummary
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: prevCompactionId
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: needed
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: span
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: compacted
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: onFailure
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: decideResponse
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: allSafe
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: judgingRules
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: caughtUp
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: positioned
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: verdicts
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: settleResponse
- **[ast-export-added]** `packages/experimental/auto-review` — 新增导出: migrate
- **[ast-export-added]** `packages/experimental/client-ui-forge` — 新增导出: refreshWorktrees
- **[ast-export-added]** `packages/experimental/client-ui-forge` — 新增导出: worktreeService
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: OpenDeadline
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: hostKey
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: opener
- **[ast-export-added]** `packages/experimental/client-ui-office-frame-forwarding` — 新增导出: remainingMs
- **[ast-export-added]** `packages/fs/tool-str-replace-editor` — 新增导出: replacementOptions
- **[ast-export-added]** `packages/interaction/permission-presets` — 新增导出: AUTO_PRESET_UNAVAILABLE
- **[ast-export-added]** `packages/interaction/permission-presets` — 新增导出: configuredDefault
- ★ **[ast-export-added]** `packages/preset/agent-preset-registry` — 新增导出: deployed
- ★ **[ast-export-added]** `packages/preset/agent-preset-registry` — 新增导出: legacyIds
- ★ **[ast-export-added]** `packages/preset/agent-preset-registry` — 新增导出: creatorTarget
- **[ast-export-added]** `packages/schedule/schedule` — 新增导出: unreserved
- **[ast-export-added]** `packages/shell/shell-local` — 新增导出: LocalShellConfigFields
- **[ast-export-added]** `packages/shell/shell-local` — 新增导出: LocalShellConfig
- **[ast-export-added]** `packages/shell/shell-local` — 新增导出: LocalShellErrorCode
- **[ast-export-added]** `packages/shell/shell-local` — 新增导出: LocalShellError
- **[ast-export-added]** `packages/shell/shell-local` — 新增导出: assertServiceableShellConfig
- **[ast-export-added]** `packages/shell/shell-local` — 新增导出: collectedStreams
- **[ast-export-added]** `packages/shell/shell-local` — 新增导出: LocalShellExecutor
- **[ast-export-added]** `packages/shell/shell-local` — 新增导出: defaultTimeout
- **[ast-export-added]** `packages/shell/shell-local` — 新增导出: maxTimeout
- **[ast-export-added]** `packages/shell/shell-local` — 新增导出: stopCause
- **[ast-export-added]** `packages/util/crypto` — 新增导出: NativeBase64Encoder
- **[ast-export-added]** `packages/util/crypto` — 新增导出: hasNativeBase64Encoder
- **[ast-export-added]** `packages/util/file-lock` — 新增导出: LOCK_PATH_PASSES
- **[ast-export-added]** `packages/util/file-lock` — 新增导出: Held
- **[ast-export-added]** `packages/util/file-lock` — 新增导出: LockAttempt
- **[ast-export-added]** `packages/util/file-lock` — 新增导出: lockOpenedFile
- **[ast-export-added]** `packages/util/file-lock` — 新增导出: FileLock
- **[ast-export-added]** `packages/util/file-operations` — 新增导出: isCreateMode
- **[ast-export-added]** `packages/util/file-operations` — 新增导出: requireWriteOptions
- **[ast-export-added]** `packages/util/file-operations` — 新增导出: Publication
- **[ast-export-added]** `packages/util/workspace-path` — 新增导出: FileMediaTarget
- **[ast-export-added]** `packages/web/web` — 新增导出: PREFERRED_SEARCH_PROVIDER
- **[ast-export-added]** `packages/workspace/workspace` — 新增导出: DeleteSessionOptions
- **[ast-export-added]** `packages/account/deepseek-account-notifications/src/error.ts` — 新增导出: AccountNotificationErrorCode
- **[ast-export-added]** `packages/account/deepseek-account-notifications/src/error.ts` — 新增导出: AccountNotificationError
- **[ast-export-added]** `packages/account/deepseek-account/src/types.ts` — 新增导出: AccountBizApiDomain
- **[ast-export-added]** `packages/account/deepseek-account/src/types.ts` — 新增导出: AccountBizApiAuthorization
- **[ast-export-added]** `packages/account/deepseek-account/src/types.ts` — 新增导出: AccountApiResponse
- **[ast-export-added]** `packages/account/deepseek-auth/src/types.ts` — 新增导出: DeepSeekAuthCredential
- **[ast-export-added]** `packages/account/deepseek-auth/src/types.ts` — 新增导出: DeepSeekAuthSource
- **[ast-export-added]** `packages/account/deepseek-chat-import/src/export-requests.ts` — 新增导出: EXPORT_PATH
- **[ast-export-added]** `packages/account/deepseek-chat-import/src/export-requests.ts` — 新增导出: DOWNLOAD_PATH
- **[ast-export-added]** `packages/account/deepseek-chat-import/src/export-requests.ts` — 新增导出: AccountExportAccess
- **[ast-export-added]** `packages/account/deepseek-chat-import/src/export-requests.ts` — 新增导出: EXPORT_OUTCOMES
- **[ast-export-added]** `packages/account/deepseek-chat-import/src/export-requests.ts` — 新增导出: DOWNLOAD_OUTCOMES
- **[ast-export-added]** `packages/account/deepseek-chat-import/src/export-requests.ts` — 新增导出: UNFINISHED
- **[ast-export-added]** `packages/account/deepseek-chat-import/src/export-requests.ts` — 新增导出: undocumented
- **[ast-export-added]** `packages/account/deepseek-chat-import/src/export-requests.ts` — 新增导出: fetchable
- **[ast-export-added]** `packages/account/deepseek-chat-import/src/export-requests.ts` — 新增导出: loopback
- **[ast-export-added]** `packages/account/deepseek-chat-import/src/export-requests.ts` — 新增导出: exportOutcome
- **[ast-export-added]** `packages/account/deepseek-chat-import/src/export-requests.ts` — 新增导出: exportTask
- **[ast-export-added]** `packages/account/deepseek-chat-import/src/export-requests.ts` — 新增导出: harnessExportSource
- **[ast-export-added]** `packages/api/workspace-controller/src/types.ts` — 新增导出: WorkspaceDeleteSessionRequest
- **[ast-export-added]** `packages/api/workspace-controller/src/types.ts` — 新增导出: WorkspaceDeleteSessionValue
- **[ast-export-added]** `packages/api/workspace-controller/src/types.ts` — 新增导出: WorkspaceCapabilities
- **[ast-export-added]** `packages/api/workspace-files/src/types.ts` — 新增导出: WorkspaceByteCreateOptions
- **[ast-export-added]** `packages/api/workspace-files/src/types.ts` — 新增导出: WorkspaceByteReplaceOptions
- **[ast-export-added]** `packages/api/workspace-files/src/types.ts` — 新增导出: WorkspaceByteWriteOptions
- **[ast-export-added]** `packages/boot/app-boot/src/profile-resolution/resolver.ts` — 新增导出: findEntry
- **[ast-export-added]** `packages/boot/app-boot/src/profile-resolution/resolver.ts` — 新增导出: aliasedLocalCandidate
- **[ast-export-added]** `packages/boot/app-boot/src/profile-resolution/resolver.ts` — 新增导出: aliased
- **[ast-export-added]** `packages/boot/app-boot/src/profile-resolution/resolver.ts` — 新增导出: entryRequest
- **[ast-export-added]** `packages/boot/app-boot/src/profile-resolution/resolver.ts` — 新增导出: bundleRequest
- **[ast-export-added]** `packages/boot/app-boot/src/profile-resolution/resolver.ts` — 新增导出: routedRequest
- **[ast-export-added]** `packages/computer-use/cua/src/tool-registration.ts` — 新增导出: CuaTools
- **[ast-export-added]** `packages/computer-use/cua/src/tool-registration.ts` — 新增导出: programEnabled
- **[ast-export-added]** `packages/computer-use/cua/src/tool-registration.ts` — 新增导出: defaultName
- **[ast-export-added]** `packages/computer-use/cua/src/tool-registration.ts` — 新增导出: uncomposed
- **[ast-export-added]** `packages/computer-use/cua/src/tool-registration.ts` — 新增导出: mountProgram
- **[ast-export-added]** `packages/computer-use/cua/src/tool-registration.ts` — 新增导出: attachUncomposed
- **[ast-export-added]** `packages/core/agent/src/types.ts` — 新增导出: InboxSettlement
- **[ast-export-added]** `packages/core/agent/src/types.ts` — 新增导出: AdmittingState
- **[ast-export-added]** `packages/core/agent/src/types.ts` — 新增导出: AdmittingWireState
- **[ast-export-added]** `packages/core/tool-registry-ptc/src/ts-types.ts` — 新增导出: unionBody
- **[ast-export-added]** `packages/core/tool-registry-ptc/src/ts-types.ts` — 新增导出: alternatives
- **[ast-export-added]** `packages/core/tool-registry-ptc/src/ts-types.ts` — 新增导出: declareUnion
- **[ast-export-added]** `packages/core/tool-registry-ptc/src/ts-types.ts` — 新增导出: branchIndent
- **[ast-export-added]** `packages/core/tool-registry-ptc/src/ts-types.ts` — 新增导出: renderType
- **[ast-export-added]** `packages/core/tool-registry-ptc/src/ts-types.ts` — 新增导出: renderSdkOutput
- **[ast-export-added]** `packages/core/tools/src/presentation.ts` — 新增导出: WebSourceImage
- **[ast-export-added]** `packages/experimental/auto-review/src/types.ts` — 新增导出: AutoReviewRisk
- **[ast-export-added]** `packages/experimental/auto-review/src/types.ts` — 新增导出: AutoReviewUserApproval
- **[ast-export-added]** `packages/experimental/auto-review/src/types.ts` — 新增导出: AutoReviewOutcome
- **[ast-export-added]** `packages/experimental/auto-review/src/types.ts` — 新增导出: AutoReviewCallRef
- **[ast-export-added]** `packages/experimental/auto-review/src/types.ts` — 新增导出: AutoReviewCallVerdict
- **[ast-export-added]** `packages/experimental/auto-review/src/types.ts` — 新增导出: AutoReviewRoute
- **[ast-export-added]** `packages/experimental/auto-review/src/types.ts` — 新增导出: AutoReviewFailure
- **[ast-export-added]** `packages/experimental/auto-review/src/types.ts` — 新增导出: AutoReviewUserDecision
- **[ast-export-added]** `packages/experimental/auto-review/src/types.ts` — 新增导出: AutoReviewRecord
- **[ast-export-added]** `packages/experimental/auto-review/src/types.ts` — 新增导出: AutoReviewResponseView
- **[ast-export-added]** `packages/experimental/auto-review/src/types.ts` — 新增导出: AutoReviewView
- **[ast-export-added]** `packages/experimental/auto-review/src/types.ts` — 新增导出: AutoReviewCompactionRecord
- **[ast-export-added]** `packages/experimental/client-ui-sidechat/src/types.ts` — 新增导出: SidechatDeleteUnusedRequest
- **[ast-export-added]** `packages/experimental/client-ui-sidechat/src/types.ts` — 新增导出: SidechatDeleteUnusedValue
- **[ast-export-added]** `packages/experimental/exec-host/src/protocol.ts` — 新增导出: V8_VERSION_TAG
- **[ast-export-added]** `packages/experimental/exec-host/src/protocol.ts` — 新增导出: v8FormatVersion
- **[ast-export-added]** `packages/experimental/exec-host/src/protocol.ts` — 新增导出: shift
- **[ast-export-added]** `packages/experimental/exec-host/src/protocol.ts` — 新增导出: localFormatVersion
- **[ast-export-added]** `packages/experimental/exec-host/src/protocol.ts` — 新增导出: supportedFormatVersion
- **[ast-export-added]** `packages/experimental/exec-host/src/protocol.ts` — 新增导出: probed
- **[ast-export-added]** `packages/experimental/exec-host/src/protocol.ts` — 新增导出: peerVersion
- **[ast-export-added]** `packages/experimental/exec-host/src/protocol.ts` — 新增导出: localVersion
- **[ast-export-added]** `packages/fs/fs/src/create-mode.ts` — 新增导出: FsCreateMode
- **[ast-export-added]** `packages/fs/fs/src/write-options.ts` — 新增导出: isFsCreateMode
- **[ast-export-added]** `packages/fs/fs/src/write-options.ts` — 新增导出: FsWriteOptions
- **[ast-export-added]** `packages/mcp/mcp-client/src/connection.ts` — 新增导出: INSTRUCTIONS_CUT
- **[ast-export-added]** `packages/mcp/mcp-client/src/connection.ts` — 新增导出: cutInstructions
- **[ast-export-added]** `packages/mcp/mcp-client/src/connection.ts` — 新增导出: instructionBytes
- **[ast-export-added]** `packages/session/session-format-v0-to-v1/src/migration.ts` — 新增导出: normalizeLegacyPermissionPreset
- **[ast-export-added]** `packages/test-support/agent-loop-testkit/src/session-fixtures.ts` — 新增导出: assertCallerLive
- **[ast-export-added]** `packages/typert/generator/src/compiler/analyzer.ts` — 新增导出: CORDIS_MODULE_NAMES
- **[ast-export-added]** `packages/typert/generator/src/emit/emitter.ts` — 新增导出: blobKeys
- **[ast-export-added]** `packages/util/official-bundles/src/cordis-aliases.ts` — 新增导出: CORDIS_PACKAGE_ALIASES
- **[ast-export-added]** `packages/util/official-bundles/src/cordis-aliases.ts` — 新增导出: PARTNERS
- **[ast-export-added]** `packages/util/official-bundles/src/cordis-aliases.ts` — 新增导出: cordisPackageAlias
- **[ast-export-added]** `packages/util/official-bundles/src/cordis-aliases.ts` — 新增导出: aliasCordisRequest
- **[ast-export-added]** `packages/util/official-bundles/src/cordis-aliases.ts` — 新增导出: sameCordisPackage
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: QUERY_IMAGE_MAX_BYTES
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: BY_TEXT_HINT
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: IMAGE_SOURCE_RULE
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: QueryImageSource
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: PlannedQueryImage
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: SearchPlan
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: given
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: region
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: parseImageSource
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: parseRegion
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: bounds
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: imageLine
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: alt
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: queryImageLabel
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: searchTitle
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: projectImage
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: isOptionalString
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: isWebSourceImage
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: runEach
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: runs
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: runImageSearches
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: runSearchByImage
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: runSearch
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: withUnreachableAdvice
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: loadQueryImage
- **[ast-export-added]** `packages/web/tool-web/src/search.ts` — 新增导出: readConversationImage
- **[ast-export-added]** `packages/web/web-deepseek-api/src/search.ts` — 新增导出: IMAGE_UNREACHABLE_PATTERN
- **[ast-export-added]** `packages/web/web-deepseek-api/src/search.ts` — 新增导出: mapImageSearchResponse
- **[ast-export-added]** `packages/web/web-deepseek-api/src/search.ts` — 新增导出: resultRecord
- **[ast-export-added]** `packages/web/web-deepseek-api/src/search.ts` — 新增导出: pageSource
- **[ast-export-added]** `packages/web/web-deepseek-api/src/search.ts` — 新增导出: sourceImage
- **[ast-export-added]** `packages/web/web-deepseek-api/src/search.ts` — 新增导出: optionalText
- **[ast-export-added]** `packages/web/web-deepseek-api/src/search.ts` — 新增导出: imageSearchInput
- **[ast-export-added]** `packages/web/web-deepseek-api/src/search.ts` — 新增导出: queryImage
- **[ast-export-added]** `packages/web/web-deepseek-api/src/search.ts` — 新增导出: unreachableImage
- **[ast-export-added]** `packages/web/web/src/types.ts` — 新增导出: WebSearchSourceImage
- **[ast-export-added]** `packages/web/web/src/types.ts` — 新增导出: WebSearchImageRegion
- **[ast-export-added]** `packages/web/web/src/types.ts` — 新增导出: WebSearchQueryImage
- **[ast-export-added]** `packages/web/web/src/types.ts` — 新增导出: WebImageSearchRequest
- **[ast-export-added]** `packages/web/web/src/types.ts` — 新增导出: WebImageSearchResult
- **[config-field-added]** `config:@deepseek-ai/dsh-agent-preset-registry` — 新增配置字段: legacyEnabled
- **[config-field-added]** `config:@deepseek-ai/dsh-api-workspace-controller` — 新增配置字段: installationDirectory
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-agent-preset` — 新增配置字段: chatEnabled
- **[config-field-added]** `config:@deepseek-ai/dsh-client-ui-sidebar-documentpreview` — 新增配置字段: remoteReadTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-deepseek-account-notifications` — 新增配置字段: requestTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-deepseek-chat-import` — 新增配置字段: exportRequestTimeoutMs
- **[config-field-added]** `config:@deepseek-ai/dsh-experimental-auto-review` — 新增配置字段: safeCalls
- **[config-field-added]** `config:@deepseek-ai/dsh-permission-presets` — 新增配置字段: skipConfirmations
- **[config-field-added]** `config:@deepseek-ai/dsh-tool-cua` — 新增配置字段: exposedTool
