# 简单发芽的故事、选项、分页与传送窗口

窗口消失、玩家作出选择和规则生效是三件事。比如[选项按钮](windows/WndOptions#L36-L48)先关再答，[宠物加速](windows/WndPetHaste#L45-L62)先写状态再关，而[章节](windows/WndStory#showChapter)还没显出文字就已记为读过。移植要保留各自的时序。

## 打开、返回与销毁

[GameScene.show](scenes/GameScene#L676-L679)先[取消非默认且非空的选格监听](scenes/GameScene#L744-L752)，再把窗口加入场景；[开始画面的选择](scenes/StartScene#L95-L108)、[故事章节](windows/WndStory#L125-L135)直接加入，不应统一加上取消选格的副作用。

[Window](ui/Window#L43-L88)创建全屏拦截区、阴影、边框、居中相机并注册按键；窗口仍挂在父节点且点击在边框外才走返回。[返回键也走同一方法，菜单键另派，按键事件被截断](ui/Window#L127-L148)；默认返回调用 `hide`，[从父节点擦除（若有），销毁并移除相机和按键监听](ui/Window#L112-L125)。因此既要支持覆盖返回，也要支持覆盖关闭，不能把外点一律解释成选择最后一项。

## 故事何时算读过

[新游戏](scenes/StartScene#L225-L236)清英雄并指定下行；若开场设置打开，先关该设置，再去序幕。[序幕](scenes/IntroScene#L12-L25)直接传文本，没设延迟、不查章节；关闭时先由父类销毁，再请求换层。另有独立分支：[下行初始化英雄后若 `noStory` 为真](scenes/InterlevelScene#L335-L344)，把下水道预先记入并复位开关；这里不能从是否显示序幕反推它的值。

[WndStory 的章节编号与静态文字表](windows/WndStory#L16-L39)按编号而非深度保存；[类初始化](windows/WndStory#L41-L82)把前五个区域和四个推箱子章节、安全层、城镇、Zot 的本地化结果放入稀疏表，都市用 `city`，后七项用 `s1` 至 `s7`。实际[进入游戏场景](scenes/GameScene#L301-L341)时，`PALANTIR` 单独选 Zot；`DESCEND` 在 1、6、11、16 层分别选前四章，没有大厅调用，且外层没有 `break`，还会进入 `JOURNAL` 对 50、51–54、55 层的判断，分别对应安全层、四个谜题和城镇。

[showChapter](windows/WndStory#L119-L135)先查已读集合；重复或查不到文字就不建窗也不补记。否则设 0.6 秒延迟，隐藏阴影、卷轴边框和文字，加入当前场景后立即记编号。[新局重建集合](Dungeon#L211-L211)，[存成整数数组](Dungeon#L970-L977)，[完整加载时重建并逐项加入](Dungeon#L1097-L1106)。保存发生在显字前也不应重播。

[正文和倒计时](windows/WndStory#L84-L86)属于单个窗口。[构造](windows/WndStory#L88-L108)按横竖屏上限减两侧留白换行，反色文字靠上，按实宽加留白、实高最多 180 截为整数；[三个背景颜色常量](windows/WndStory#L22-L24)未用于这里的反色。点击卷轴关闭，没有滚动代码。[逐帧更新](windows/WndStory#L110-L117)先更新父类，仅正延迟减 `Game.elapsed` 跨到非正时一起显出三件物件；[触区](../watabou/noosa/TouchArea#L18-L23,L34-L63)按命中和活动状态、同一次按下释放判断，不检查目标的 `visible`，延迟并不是禁止提前关闭。

## 能否用同一种消息框

- [WndMessage](windows/WndMessage#L9-L13)的[单段消息](windows/WndMessage#L15-L27)在横竖屏各自限宽内换行，四面留边，以实际文字宽高截整加双倍边距收紧。来源有[升层受阻](actors/hero/Hero#L994-L1004)、[检查未知对象](ui/Toolbar#L270-L270,L336-L336)、[帮助详情](windows/help/WndHlpCatIntro#L31-L31)和[恢复失败](windows/help/WndRecoverSave#L42-L42)的消息，也有[关于](scenes/AboutScene#L172-L175,L191-L193,L205-L207,L219-L221)、[捐赠](ui/DonateButton#L51-L53)带换行、下划线的直接文本；[两位](windows/WndBlacksmith#L91-L96)[铁匠](windows/WndBlacksmith2#L99-L104)仅在校验结果非空引用时弹出，不把空引用转成字面文字。[多行组件](ui/RenderedTextMultiline#L40-L60)对空串或空引用跳过构建，有汉字按字符切分，否则按空格、换行边界切分。
- [WndTitledMessage](windows/WndTitledMessage#L11-L15)不收窄。[图像、标题、正文](windows/WndTitledMessage#L17-L21)先包装成 `IconTitle`，供[警告](windows/WndError#L7-L13)、[植物](windows/WndInfoPlant#L7-L12)、[任务发布者](windows/WndQuest#L7-L11)使用；[怪物](windows/WndInfoMob#L13-L18)直接传 `MobTitle`。[组件重载](windows/WndTitledMessage#L23-L38)把原组件设为满宽、初始高零，按其布局后的左边与底部加间隔放满宽正文，窗高取正文底部整数。
- [WndList](windows/WndList#L9-L15)在索引中没有找到外部使用者。[构造器](windows/WndList#L17-L55)接收字符串数组，不是选择列表：逐项用位图字体画 `U+007F`，缓存点宽（为零才测），扣除点和左右留白后量多行正文；仅项间插空，按最大正文宽加点宽和双边、各项高度加间隔和双边确定尺寸。空数组不造点，宽高都只剩双边，空引用则不能读长度。

## 点击哪个选项才继续

[WndOptions](windows/WndOptions#L10-L16)按方向取固定宽度；[标题着色、说明换行，下面按传入顺序排等高满内宽按钮](windows/WndOptions#L18-L52)，每个捕获自己的零基下标，先关闭再调用[默认空的 onSelect](windows/WndOptions#L54-L55)。可变参数没有选项时循环零次，窗高仍含说明后的边距；未见实际调用依靠空数组。调用者决定是否恢复行动：

- [工具栏](ui/Toolbar#L286-L318)并行收集对象和名称；空时看地格，单个直接检查，多个才传字符串数组，按原下标找对象，不能按译文反查。[饰品四槽全占时](items/KindofMisc#L16-L54)捕获四件对象，先返回失败，等选定旧件且卸下成功才重新执行装备。
- [炼金](levels/features/AlchemyPot#L40-L61)找到未调味果实时可投果或转选种子，否则直接选种子；[沙漏](items/artifacts/TimekeepersHourglass#L70-L90)按选项提示、闪光、播音并附加对应的静滞或冻结；[法书](items/artifacts/UnstableSpellbook#L141-L155)执行已取出的两张卷轴之一，不应点后重抽。
- [危险饮用和有益药水投掷](items/potions/Potion#L130-L143,L164-L177)、[高伤害圣杯](items/artifacts/ChaliceOfBlood#L59-L72)、[投掷武器装备](items/weapon/missiles/MissileWeapon#L105-L115)和[开始新局确认](scenes/StartScene#L95-L109)都只让首项执行相应动作。[跳崖](levels/features/Chasm#L42-L75)在第 33 层首项还要再问一次，最终确认才写 `jumpConfirmed` 并恢复英雄；[卷轴取消确认](items/scrolls/InventoryScroll#L35-L54)反而屏蔽返回和外点，首项耗时交还回合并清使用鉴定标志，次项重开选物。日记另有下述领取分支。

## 露珠、宠物和矿洞的按钮

[修理者的第三个按钮](windows/WndTinkerer#L56-L63)不关原窗就传物品；[WndDewDrawInfo 的四段文字和确定标签](windows/WndDewDrawInfo#L13-L30)在类初始化取好，[构造器](windows/WndDewDrawInfo#L32-L77)不读实参，而以新露珠瓶图标和窗口标题起头，四段逐段限宽、接上段底部留间隔，再接等宽定高按钮，按按钮底部截整，点击只关说明。[矿洞首次由英雄踩格](levels/MinesBossLevel#L68-L85)先置进入和锁定，再弹提示，随后仍检查坑；[WndOtilukeMessage](windows/WndOtilukeMessage#L13-L20)用[新 Palantir 的图和首字母大写的名字](windows/WndOtilukeMessage#L22-L51)，正文下留间隔放满宽确定按钮并按其底部定高，名为奖励的按钮只关闭，不发物、不解锁。

[长按快捷格](ui/QuickSlotButton#L194-L203)仅在当前物品是露珠瓶时传新瓶和原格号，否则直接选物。[WndDewVial 的说明和六个按钮](windows/WndDewVial#L19-L34)依次[在图标、首字母大写的物名和说明下按固定宽高及间隔排列](windows/WndDewVial#L36-L128)。前五项各写模式后关窗，写的是[全局偏好，读取默认零](ShatteredPixelDungeon#L226-L232)，不是该瓶状态；到[快捷执行](ui/QuickSlotButton#L78-L90)触发[瓶的默认动作](items/DewVial#L77-L77)才[分派](items/DewVial#L297-L321)：零开物品窗，一饮用，二在 `dewWater` 开启时须超过 50 才浇水，否则在该功能未开时有露就小饮；三超过 29 才泼洒，四超过 99 才祝福，门槛不足警告，未知模式不走上述动作。

[其他](windows/WndDewVial#L117-L128)先关闭再以 `QUICKSLOT` 走[选物](scenes/GameScene#L754-L769)，使用上一背包路径，筛选[默认动作非空](windows/WndBag#L401-L407)的物品。[返回先回传空值](windows/WndBag#L225-L231)，[选中先关再传物品](windows/WndBag#L440-L444)；[监听器](windows/WndDewVial#L40-L48)忽略空值，否则[清除此物原有快捷位置再写捕获的格号](QuickSlot#L26-L30)，最后刷新，不改模式。

[疾速戒指](items/rings/RingOfHaste#L26-L33,L46-L57)取本层遍历到的第一只宠物，英雄有宠物、实际找到且戒指已知才问；弹窗后立即继续父类装备，并不等回答或要求装备成功。[WndPetHaste](windows/WndPetHaste#L15-L27)在[宠物精灵和首字母大写的名字下排列说明、是和否](windows/WndPetHaste#L29-L69)，以末按钮底部定高；是读取所传戒指此时的等级写全局值，用宠物名记日志才关，否只关。[速度](actors/mobs/pets/PET#L153-L168)取副本仅截上限 10，非零按 1.2 的等级次幂相乘；[卸下前](items/rings/RingOfHaste#L59-L69)还须有宠物、找到宠物且值为正才清零并提示。[新局清零、存取原值](Dungeon#L237-L237,L944-L944,L1136-L1136)，[英雄页](windows/WndHero#L505-L505)也读原值。
