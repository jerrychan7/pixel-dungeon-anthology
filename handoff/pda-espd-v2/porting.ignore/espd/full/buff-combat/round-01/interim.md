espd-v2/buff-combat/combat-r1 原文：

tree-d786b6d5fe7665da / run2,inventory,drafts,baseline,handoff / task-79 / task-98 / task-216 已领取；北京 05:12:57 核时，稿件 SHA256 与上游 HEAD 均吻合，开始只读核对。

task-216 初审中，已核完 12 类及类级调用（-l 300，无截断），确认至少两处必改：稿 L53–60 漏英雄非攻击掷伤害与同次攻击多次掷伤害：MirrorImage.java:57–70 ← ScrollOfMirrorImage.java:35–69、Multiplicity.java:28–52；Char 形参动态派发 Luck.java:24–53、CromLuck.java:29–42、BuzzSaw.java:35–70、Slashing.java:50–95；会取 Fury、消耗 Strength/满月，武器可在连击前杀敌。稿 L71–72 把 miss 当通用随机落地，Boomerang.java:58–92 与 JupitersWraith.java:153–199 对他人射失/命中走 circleBack，不抽此数；EquipableItem.java:51–61 已装备单枚卸下失败甚至不进 cast、不消标。完成全审后补充其余证据。

task-216 又确认必改：稿 L33 流血死亡→普通十字架并非留窗等选择：Hero:1694–1706 打开 WndResurrect（:29–34 设置 instance），Bleeding:60–65 马上调用 Dungeon.fail:1244–1253 再 saveAll:1027–1043，死亡且窗非空会 hide 并 Hero.reallyDie，非写活人档。稿 L84 ToxicGas:18–35 调 super 后迭代的是旧 cur，Blob:125–175 写 off，Blob:89–105 返回后才交换；新扩散邻格不是本拍受伤。稿 L92 音高设计与 docs/architecture/logic-core.md:359,471–472 相反（Java 抽音高是事实，网页必须发范围让画面独立取），L93 状态名/说明不能放 content，见 boundaries:61、logic-core:192、i18n:17–24；L88 补稳定 ID stored vs classOf、NotRegisteredError 透传（logic-core:79–98,688–714）。另 Slashing 调用方为 0，不当成常规触发，Luck 在 Weapon:320–327 确有权重；投射另有 IncendiaryDart:38–45、IncendiaryShuriken:38–46 覆盖落点，空格/自己且可燃直接播火不走 miss。
