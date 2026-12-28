**复审通过，无必改项。** tree-d786b6d5fe7665da / run2,gate2 / task-41 / task-66（已完成）。

两份快照摘要均与指定值一致；重新生成的相邻差异与交付差异摘要一致，共 113 行，新增 52 行、删除 7 行。仅复审差异及相关证据，未重审全文。

初审五项必改均已解决，以下为[第二轮快照](</C:/Users/mao-sta/Documents/git/pda-espd-v2/porting.ignore/espd/pilot/pet-experience/round-02/pet-experience.md>)行号：

1. **L94–100、123**：钢蜂第三次警告后空血条抛错，投掷回调中断及无画面实现均已覆盖。证据：`SteelBeeSprite:39–55`、`bee:51–54`、`PET:118–127`、`Hero:298–306`、`Item:541–548`。
2. **L39–41、124**：信标与楼梯区别、等待跟随限制、房间 8 实际传送入口及坠落回退均正确。证据：`WndOtiluke:568–574`、`InterlevelScene:215–217,508–562`、`RegularLevel:237–261,371–380`、`Dungeon:767`。
3. **L88–90、98–102**：免疫入口、随机顺序、毒液继承及两类负伤害均与源码一致。证据：`CorruptGas:34–50`、`ToxicGas:29–35`、`NeptuneShock:52–73`、`AresLeech:45–80`、`Char:256–299`。
4. **L68、138–142**：空精灵、失去父容器及正常推移已区分，调度等待和假画面处理正确。证据：`Pushing:23–45,55–87`、`Group:145–154`、`Actor:148–156,272–283`。
5. **L125–126**：集合重载、稳定编号、别名兼容及漏登记异常符合约定。证据：`Random:101–115`、`Bundle:85–107,337–348`、[逻辑约定](</C:/Users/mao-sta/Documents/git/pda-espd-v2/docs/architecture/logic-core.md#L79-L98>)。

初审建议也已实质补入。**非阻断建议**：L55 的 `Actor#id` 可写成 `#id:71-77`，避免与第 24 行同名字段混淆；L84 可明确狂乱首次附着才触发改追猎，已有狂乱时 `Buff:75–81,91–95` 只续时，不重新触发 `Mob:273–281`；L113 可补 `WndBag:225–230` 作为取消传空的直接证据。

源码均在 ESPD 上游目录用 CodeGraph 核查，相关调用查询无截断。未修改文件、未提交。
