原审 espd-v2/wells/wells-r1 阶段原文，2026-12-27 北京05:23:49收到，06:33:17恢复后保存：

tree-d786b6d5fe7665da / task-79、107、219：05:13 已领，校验指定 SHA256 和 ESPD HEAD 一致。九主文件全读，直接入口核实为井/锅各10、借水植物2、祭坛1，Portal 未见直接创建。初步确定有必改：稿50、71漏 Generator.java:227–242 的 POTION 可抽 Egg（Egg.java:31 继承 Item），转化水 WaterOfTransmutation.java:279 强转立即抛错，锅 Heap.java:629,639 按 Item 接可正常出蛋；稿29–31漏 GameScene.java:345–360 掉层种子直接 Level.plant、WandOfTransfusion.java:122–128 也可绕开 checkWater 移动已有水；稿67、101未区分点锅选物和投掷等待与落地同步结算；稿83漏菜单与执行边界。仍在逐项复核，将统一回报。
