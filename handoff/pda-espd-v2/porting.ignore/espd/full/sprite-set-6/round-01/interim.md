05:23:23 初审中间反馈，task-245：

tree-d786b6d5fe7665da / task-79 → task-203 → task-245，05:17:05 +08 开始，已认领并核对 SHA-256 一致。初审确认两项必改：稿20、70把 Yog 连续20次 -1 当真实失败，但 HallsBossLevel:149–152 只覆盖 randomRespawnCell，Level.randomRespawnCellMob:793–799 会无限抽到可通行、不可见且无人占格才返回。稿47、53的普通 Ankh 不能止于开窗：Dungeon.fail:1244–1252 不论剩余 Ankh 都试 saveAll，后者:1037–1041 对死者有复活窗时 hide 并 Hero.reallyDie，含额外 observe；具体证据及其余接口/调用项稍后汇总。

05:23:49 写者复核：此目录 Level.randomRespawnCellMob.log、HallsBossLevel.randomRespawnCell.log、Dungeon.fail.log、Dungeon.saveAll.log、Hero.reallyDie.log。等待完整审结，不动快照。
