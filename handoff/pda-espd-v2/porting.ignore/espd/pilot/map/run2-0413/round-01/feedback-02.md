tree-d786b6d5fe7665da / run2,gate2 / task-38→57，initial-map 第二批必改（04:33 北京时间收到）。

5. L48、154、162、237：RegularLevel.java:41–42,73–76,238–261,382–407 读档未重绑入口/出口房间；SewerBossLevel.java:34–36,91–98,130–140、TenguDenLevel:97–102、ThiefCatchLevel:104–109 重生可能空引用。ImpShopRoom.java:87–102,58–65 恢复回调会补商品和店主。
6. L160、198：ScrollOfTeleportation.java:67–70,99–101,121–123 及 LloydsBeacon.java:154–158 同层先出现再显式踩格，跨层返回只在出现内踩格。
7. L204：SummoningTrap.java:63–68 出现会调用 Mob.java:416–422，原陷阱未失效时可连锁。
