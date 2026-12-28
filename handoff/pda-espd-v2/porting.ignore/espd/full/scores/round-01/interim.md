2026-12-27 北京 05:21:36 espd-v2/scores/check-one 原文：

tree-d786b6d5fe7665da / task-79 / task-100 / task-213 初审中，已发现必改：稿 L39、57、81、84 漏救援自动拾取先保存后写标志。OtilukeNPC:106–125 首次无信标先授 OTILUKE、first=false，再 Item.autocollect(Amulet)，最后才 orbObtained=true；Item:194–201 → Amulet:34–63 成功拾取 showAmuletScene(true) 先 Dungeon.saveAll（IOException 跳过切场）再 noText=false 切场；主动使用传 false，noText=true。保存时本局徽章已真、orb 仍假，GameScene.destroy:370–398 只存全局，AmuletScene:98–101 留下走 CONTINUE → InterlevelScene:188–189,423–434 读档，无另存时再次对话走已救但 orb 假分支，仍会掉护符。移植不可把保存推迟到 interact 返回后；可作为回归用例。另 L9、14 漏 GamesInProgress.check:13–34 → Dungeon.preview:1235–1241 深度 -1 时直接读根键 maxDepth（Statistics:54,74），不经 restore；建议补上。继续核对其余分支。

05:21:45 写者经 CodeGraph node Amulet.showAmuletScene、Amulet.doPickUp、Amulet.execute、GamesInProgress.check、Dungeon.preview、AmuletScene.onBackPressed、InterlevelScene:188–190 复核成立。待终审结果。
