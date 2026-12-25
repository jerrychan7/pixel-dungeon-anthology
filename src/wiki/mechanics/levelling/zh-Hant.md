<!-- en: 845a82434625 -->
## 經驗和英雄等級 {#hero-levels}

從 L 級升到下一級需要 {xp.base} + {xp.step} × L 點經驗：開局時是 {xp.first}。多出的經驗會保留到下一級。{experiencePotion}給的經驗正好是升到下一級所缺的量。靠{ankh}復活時，為升下一級累積的經驗會清空。表中只列出部分等級，其餘按公式計算。

{table.xp}

每升一級，生命上限 +{gain.health}（並恢復同樣多的生命），命中值 +{gain.attack}，閃避值 +{gain.defense}。英雄開局時命中值為 {start.attack}，閃避值為 {start.defense}。升級不會增加力量。

開局的生命值依職業而定，見[英雄](page:heroes#compare)。

## 發現隱藏的東西 {#noticing}

行走時，英雄可能發現附近的隱藏門或陷阱。每個隱藏格子被發現的機率隨等級提高，到 {awareness.last} 級後不再增加。主動搜尋一定能找出身邊隱藏的東西。

讀檔後，這個機率按英雄為 {awareness.first} 級來計算。只有之後升級、且升到的等級不超過 {awareness.last} 級時才會修正，所以在 {awareness.last} 級或更高時，它會一直停在開局的數值。

{table.awareness}

## 怪物給的經驗 {#monster-experience}

只有在英雄等級不超過怪物的等級上限時，怪物才給經驗。不論怪物是你殺的還是被別的東西殺死，你都能拿到。英雄等級高出該上限不超過 {loot.margin} 級時，仍會有隨機掉落，再高就沒有了；比較時用的是拿到這隻怪物的經驗之後的等級。

{table.mobs}

{mimic}隨層數變強，給的經驗也更多：

{table.mimic}

不給經驗的：{none}。

## 專精 {#subclasses}

閱讀{tomeItem}可以獲得專精；它由第 {tome.depth} 層的{tengu}掉落。如何取得此書以及八種專精各有什麼效果，見[英雄](page:heroes#subclasses)。

## 物品升級 {#upgrading}

{upgradeScroll}可用於武器、護甲、法杖和戒指。以下物品不能升級：{notUpgradable}，以及迴力鏢以外的投擲武器。升級同時會解除詛咒、恢復耐久，並顯示物品沒有受詛咒。它不會顯示未鑑定物品的等級。用在損壞的物品上，卷軸只會修復並解除詛咒，不加等級。

{table.upgrade}

其他增加等級的方法：

- 完成任務後，{blacksmith}會重鑄一次：交出兩件同一種物品，兩件都已鑑定、沒有受詛咒且等級不低於零。等級較高的那件獲得一次升級，另一件銷毀。
- 升級過的{shortSword}可以重鑄掉：它被用掉，另一把近戰武器（{boomerang}除外）升一級。花 {reforge.turns} 回合。
- 身上帶著不只一根同種法杖時，可以合併。不需要任務或鑑定。用來發起合併的法杖消失；你選中的那根留下，等級比兩者中較高的再高一級。花 {merge.turns} 回合。只有兩根的等級原本都已知時，才顯示合併後的等級。
- 升級過的{magicMissile}可以解除附魔：它消失，你另選的一根法杖升一級。花 {disenchant.turns} 回合。

## 附魔消失 {#enchantment-loss}

升級帶附魔的武器或帶刻印的護甲，可能讓附魔或刻印消失。升級前為 L 級時，機率是（L − {loss.one}）/ L。在 {loss.one} 級及以下絕不會發生。高於表中的等級按同樣的規則計算。用{shortSword}重鑄一定保留附魔；{blacksmith}的重鑄和其他升級一樣可能失去附魔。{enchantScroll}只能用於近戰武器、{boomerang}和護甲：它給予新的附魔或刻印，不改變等級。

{table.loss}

## 耐久 {#durability}

只有升級過的物品會磨損。武器每命中一次、護甲每被命中一次、法杖每施放一次、戒指每戴一回合，消耗一次耐久。知道物品等級時，快損壞和損壞時都會有提醒；等級未知的物品完全不會提醒。在修復之前，損壞的武器、護甲或法杖效果等同沒升級過的，但力量需求和法杖的充能上限仍維持升級後的數值；損壞的戒指按一級戒指生效。{upgradeScroll}能修復以上任何一種。{enchantScroll}能修復近戰武器、{boomerang}和護甲。{weightstone}能修復近戰武器或{boomerang}，但必須選一種與目前不同的打磨方式。每高一級，損壞前可用的次數就再少相同的量，到 +{durability.floor} 級時降到最低。損壞前可用的次數：

{table.durability}

## 詛咒：如何脫下受詛咒的裝備 {#curses}

受詛咒的武器、護甲或戒指裝備後就無法脫下。解除詛咒的方法：

- 閱讀{removeCurse}。它對你裝備的所有物品和背包裡的物品生效，但對其他袋子裡的物品無效。
- 升級該物品。任何升級都會解除它的詛咒：{upgradeScroll}、{shortSword}重鑄、合併，或對{magicMissile}解除附魔。
- 對近戰武器、{boomerang}或護甲使用{enchantScroll}。
- 喝{wellOfHealth}的水，或靠{ankh}復活：兩者都會解除你身上所有裝備的詛咒。
