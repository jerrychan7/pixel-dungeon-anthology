05:24 quests-r01 / round-01/window-quests.md SHA256 841d19e2190b8d3a5b0ccc8dcc0bdf27863c6118c913e8a41a4cc617058bb57c，原文：

tree-d786b6d5fe7665da / run2,inventory,drafts,baseline,handoff / task-79/task-192 / task-192-r01 初审检查点：已核九窗全文、构造调用及相关 NPC。已确认两项必改：稿 L59 幽灵处理实际只写 ARTIFACT.probs[10]，为 RingOfDisintegration，不是干玫瑰（Ghost:338–346，Generator:190,297–306,523–552；initArtifacts 才根据 completed() 开 [12]）。稿 L87–94 不可跨层给界面传函数/Item 对象或直接调用规则；按 boundaries:112–114 与 logic-core:196–204,404–451 改写为逻辑 ask 保存后续，UI 经 GameInput.answer 送编号与 null/option/items，物品 ItemRef、只读校验 GameQueries，区分首谈 null 与 withdraw，文字日志仍走 GLog。仍在查特殊分支，稍后完整结论。

05:24:58 写者复核 Generator.src、架构约定；原审 PI_AI_ERROR 中断，06:55 仅联系原审续余项，未有完整结论。