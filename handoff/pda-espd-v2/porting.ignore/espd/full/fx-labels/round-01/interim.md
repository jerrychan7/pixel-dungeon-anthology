labels-r01，快照 88063a0251fc8dcb930771703afec32aaba5c08f418ebd371aaeebef32666338，05:23:58 接收中期原文：

tree-d786b6d5fe7665da / run2,inventory,drafts,baseline,handoff / task-79 / task-173 / task-244：05:17:03+08 领审，已通读稿件及十主类并核对直接调用；有必改，暂勿验收。L15/77：Mob:147–154、282–285 调用 this.sprite() 新造未 link 的临时精灵再 showSleep，并非已绑定 sprite；EmoIcon:20–25 会挂入图标组，随后真精灵每帧另处理。L77/79/81 必须区分 Java 与网页版：logic-core:196、245–250、300、315–319、350–359、471–472 要用 CharRef 纯数据及画面独立随机数，不共享逻辑实例。L86 隐身只改透明度，不使 visible=false（CharSprite:254–256，PotionOfInvisibility:60–65）。继续检查继承、帧和调用分支，终报会统一列证。
