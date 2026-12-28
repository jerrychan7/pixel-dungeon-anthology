tree-d786b6d5fe7665da / run2,gate2 / task-38→57，initial-map 初审首批必改（04:31 北京时间收到）。

1. L140、246：Pushing.java:30–45 无论 sprite 是否空均先移除再查同刻其他推移；Actor.java:148–152,272–283 移除不清 current，最后一个无效果才可能卡住。
2. L110、231、245：GameScene.java:290–299 → WandOfBlink.java:63–76 → Char.java:504–529、Hero.java:1771–1788，复活和返回同格仍会执行移动规则，在保存后、掉落物前交给 enterLevel。
3. L152–154：PrisonBossLevel.java:124–134 在 [2W,8W] 抽到不可走才返回，Mob.java:891–897,926–937 游荡或追击失败使用。
4. L229、238：logic-core.md:481–483 的固定数组与写权限须明确和 ESPD 换数组、特殊写入的区别。
