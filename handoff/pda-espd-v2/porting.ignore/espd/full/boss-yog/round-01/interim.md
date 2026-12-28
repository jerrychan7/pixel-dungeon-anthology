05:22 初审中途意见（espd-v2/boss-yog/yog-r01 原文）

tree-d786b6d5fe7665da / task-79→114→226，已领取核实，第一稿暂不通过。已确认两处必改：① 稿61/87缺两段可见攻击：BurningFistSprite.java:34–57、PinningFistSprite.java:34–57 先存 posToShoot，攻击动画完只发 shadow/force（相邻也发），MagicMissile.java:145–150,162–179 到达回调才 ch.onAttackComplete→Mob.java:445–447 按当时 enemy 结算、next；按 logic-core.md:216–241 用 waitFor/finish，不可动画结束即结算。② 稿87“名称、说明和喊话交 src/content/”违背 boundaries.md:61、logic-core.md:749–751、i18n.md:188,359,378；改为逻辑同目录 i18n/、按需取词、GLog/yell；静态数可补 logic-core:499–510 的仅测试 onReset。仍在核查特殊调用和陷阱、死亡链，稍后给完整意见。
