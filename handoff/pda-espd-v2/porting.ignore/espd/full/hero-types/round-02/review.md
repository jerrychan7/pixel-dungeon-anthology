**通过差异复审，无必改项。** tree-d786b6d5fe7665da / drafts / task-79 → task-91 → task-91-r02。仅核对相邻版本差异及必要上下文，原七组必改均已解决，未发现新增阻断问题。

- [差异 L96–108、118–119](<C:/Users/mao-sta/Documents/git/pda-espd-v2/porting.ignore/espd/full/hero-types/round-02/full.diff#L96-L119>)：移动与攻击回调、中断、交互、开堆和采集提前 `next` 已区分。核对 `CharSprite:398–443`、`Hero:711–757,1805–1840`、`Item:91–105,194–236`、`Heap:139–181`。
- [差异 L45–72](<C:/Users/mao-sta/Documents/git/pda-espd-v2/porting.ignore/espd/full/hero-types/round-02/full.diff#L45-L72>)：疾行、钥匙、充能条件、随机扣物、换装失败、找袋和复活分支已补正。核对 `EquipableItem:74–99`、`FleecingTrap:48–87`、`WndResurrect:48–85` 等。
- [差异 L108、127](<C:/Users/mao-sta/Documents/git/pda-espd-v2/porting.ignore/espd/full/hero-types/round-02/full.diff#L108-L127>)：33 层整堆移除、34/41 层特殊上行及下行建层、读档和异常处理符合 `Chasm:78–140`、`InterlevelScene:307–396`。
- [差异 L134–137](<C:/Users/mao-sta/Documents/git/pda-espd-v2/porting.ignore/espd/full/hero-types/round-02/full.diff#L134-L137>)：初始化依赖、异常穿透、输入、选择编号及等待交还符合[逻辑约定](<C:/Users/mao-sta/Documents/git/pda-espd-v2/docs/architecture/logic-core.md#L194-L241>)。

**非阻断建议：** L72 可明确写 `NormalIntRange` 使用两次随机小数，即使上下限相同也消费两次随机数（`Random:37–39`），避免移植时误用均匀整数抽取。

北京时间 2026-12-27 06:49:49–06:52:43。只读完成，未改文件、未操作共享板、未重复自检。