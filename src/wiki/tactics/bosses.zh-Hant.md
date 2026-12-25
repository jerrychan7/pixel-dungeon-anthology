<!-- en: 32f80fce0698 -->
## 什麼對首領有效 {#what-works}

下表只比較麻痺、恐懼、催眠、中毒、燃燒和毒氣；某一行沒列出的就是有效。

{table.works}

恐懼能讓{actors.mobs.Goo}、{actors.mobs.Tengu}和{actors.mobs.King}一段時間不攻擊，可以趁機喝藥劑。催眠幫助不大：你在旁邊，它們很快就醒。

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- 它一移動，上樓的樓梯就被水淹沒，直到它死亡。它在水中每回合恢復 {goo.heal} 點生命。
- 階段：攻擊前可能蓄力 {goo.pumpTurns} 回合（出現「!!!」）；蓄力攻擊可打到 {goo.reach} 格遠。
- 它的攻擊可能讓你沾上[腐蝕淤泥](entry:actors.buffs.Ooze)。

{advice}

- 它睡著時，先從遠處投擲：[它發現你之前不會閃避](page:mechanics/combat#surprise)。除非戴著{items.rings.RingOfShadows}、正在飄浮或隱形，否則走過去一定會吵醒它。
- 出現「!!!」時，退到至少 {goo.away} 格外：[它一旦非移步不可，蓄力就作廢](entry:actors.mobs.Goo)。退不到那麼遠就留在原地繼續打。
- 把它引到乾燥的地面上：[水會讓它恢復生命](entry:actors.mobs.Goo)。
- 淤泥不會自己消失：踩進水裡[把它洗掉](entry:actors.buffs.Ooze)，再把它引開。
- {items.potions.PotionOfLiquidFlame}有效：[它不免疫火](entry:actors.mobs.Goo)，但[水能滅火](entry:actors.buffs.Burning)。

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- 只要直線上沒有阻擋，任何距離它都能打中你；看得見你卻打不到時會瞬移。
- 階段：從第 {tengu.attacks} 次攻擊起，如果與你相鄰，它改為瞬移離開，然後重新計數。每次瞬移都可能把競技場的地板變成看得見的毒鏢陷阱。沿牆的格子永遠不變。
- 競技場的門是鎖著的；{items.keys.IronKey}在門外房間的寶箱裡。

{advice}

- 先拿鑰匙：[裝鑰匙的寶箱在門外的房間](entry:items.keys.IronKey)。
- 不用繞路躲陷阱：[新陷阱看得見](entry:actors.mobs.Tengu)，點遠處的格子時英雄會繞開走；每多走一步就多挨它一擊。
- 只有近戰時直接貼上去：[距離擋不住它打你](entry:actors.mobs.Tengu)。

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- 它每回合在所在位置放出毒氣。
- 階段：只有它走動時才會落石（可能讓旁邊的角色麻痺），踩到失效的陷阱會修復自己。
- 入口在你身後關閉，直到它死亡。

{advice}

- 貼著它打，不要後退：[相鄰時它不走動](entry:actors.mobs.DM300)；你一走開它就跟上來，一路落石和修復。
- 帶上治療手段，就地喝下，不要走開休養：[它每回合都放出更多毒氣](entry:actors.mobs.DM300)。
- 它走過來時用遠程攻擊，之後近戰。[麻痺有效](page:tactics/bosses#what-works)：從遠處扔{items.potions.PotionOfParalyticGas}，趁它被定住時用遠程攻擊，自己別進氣體裡。
- 不要對它用恐懼：它會走開，踩到失效的陷阱就[修復自己](entry:actors.mobs.DM300)。
- 喝{items.potions.PotionOfPurity}可在 {purity.turns} 回合內[不受毒氣和麻痺影響](entry:actors.buffs.GasesImmunity)，適合用來貼身決勝。

## {actors.mobs.King} {#king}

{table.king}

{rules}

- 他的護甲很厚。手下不足時，他不攻擊，而是走到基座上召喚{actors.mobs.King.Undead}；兩個基座輪流使用。
- 階段：他的生命值越低，能同時存在的手下越多（[數量表](entry:actors.mobs.King)）。

{advice}

- 他走向基座時不會攻擊，所以追上去打他：[手下不足時他會去召喚](entry:actors.mobs.King)。
- 不要先清手下：[那只會讓他召喚更多](entry:actors.mobs.King)。
- 有法杖就用：[法杖不用判定命中，護甲也不會減少它的傷害](page:mechanics/combat#attack-order)。
- 別讓手下包圍你：它們命中時可能讓你[麻痺](entry:actors.mobs.King.Undead)。
- 他死後手下仍在並繼續攻擊：可以直接離開，因為打死它們[沒有經驗](entry:actors.mobs.King.Undead)。

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- 你離開樓梯後，它和兩隻拳頭一起出現，樓梯消失。它本身不移動也不攻擊。
- 階段：拳頭還活著時，它受到的傷害少得多（[比例](entry:actors.mobs.Yog)）。殺死它，拳頭也隨之死亡。
- 它每被近戰或投擲武器命中一次，身旁就生出{actors.mobs.Yog.Larva}。
- {actors.mobs.Yog.RottingFist}在水中恢復生命；{actors.mobs.Yog.BurningFist}會從遠處攻擊，並點燃周圍。

{advice}

- 先殺拳頭再打本體：[拳頭活著時打本體大多是白費](entry:actors.mobs.Yog)。
- 用法杖打本體：[只有近戰和投擲命中才會生出幼蟲](entry:actors.mobs.Yog.Larva)。
- 把{actors.mobs.Yog.RottingFist}引到乾燥的地面上：[水會讓它恢復生命](entry:actors.mobs.Yog.RottingFist)。
- 有法杖或投擲武器時，隔著距離打{actors.mobs.Yog.BurningFist}：[它的遠程攻擊耗時是兩倍](entry:actors.mobs.Yog.BurningFist)。只有護甲很厚時，貼身打才划算。
- 站在這個拳頭旁邊時，水幫不上忙，因為拳頭每回合都重新點燃地板：先走開，再[踩進水裡](entry:actors.buffs.Burning)。
- 戰鬥中不要退回標題畫面再讀檔：[沿襲自原版的一個錯誤會讓本體更難打](entry:actors.mobs.Yog)。非中斷不可時，關掉整個頁面再重新打開。
