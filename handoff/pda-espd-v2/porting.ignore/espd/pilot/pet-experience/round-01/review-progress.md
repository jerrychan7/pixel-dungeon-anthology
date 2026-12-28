tree-d786b6d5fe7665da / run2,gate2 / task-41 / task-52。review-pet-01 初审 04:29 阶段性意见，尚待最终结论：

1. L73、84：SteelHoneypot:95–109 造 pets/bee，bee:17–25,51–54 用 SteelBeeSprite，后者:7,14,39–55 只给另一类 actors.mobs.SteelBee 建 hpBar。英雄第三次打宠物钢蜂先计数警告，再在 bee.flee 访问空血条抛错，不进 PET.flee 和父类伤害，不能用画面无操作吞掉；建议用逻辑标志或种类分支保留失败。
2. L72：StenchGas:24–26 跳过麻痹；CorruptGas:34–50 先查 ConfusionGas（不免）仍抽 Int(3)，Vertigo 附着失败，再因免腐化跳过后续，ToxicGas:29–35 先随机、进 damage，Mob:519–529 先恢复恐惧、唤醒、置 alerted 才由 Char:256–273 归零。
3. L73：NeptuneShock:52–73 对 HP=1、damage≥1 的非被动宠物传 HP−2=−1，武器来源不计数，Char:284–299 无盾也会 SHLD 加一。
4. L85：依约定选择集合重载 elementOfCollection，正式存档用稳定编号并区分未登记抛错和未知旧编号。
