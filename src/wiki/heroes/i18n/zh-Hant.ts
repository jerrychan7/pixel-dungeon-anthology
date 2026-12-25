import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: '四個職業比較',
  classColumn: '職業',
  health: '生命值',
  strength: '力量',
  weapon: '手持武器',
  carried: '另外攜帶',
  quickslot: '快捷欄',
  known: '開局已鑑定',
  unlock: '解鎖',
  none: '無',
  always: '可選',
  unlockShort: '擊敗{boss}後',
  quantity: '{item} × {n}',
  common: '每個職業開局還帶有{armor}（已裝備）、{food}和{keyring}。開局的裝備全部已鑑定。',
  unlockHuntress:
    '{huntress}在{boss}（第 {depth} 層）被擊敗過一次之前無法選用；任何一局、任何職業擊敗都算。',
  traits: '職業特性',
  quoted: '「{text}」',
  warrior1: '力量是 {str}；其他職業開局是 {base}。',
  warrior2: '{sword}可以重鑄，見{upgrading}。',
  warrior3: '投擲時，命中值按武器的力量需求高 {points} 點來計算。傷害和投擲耗時不受影響。',
  warrior4: '吃任何食物還會恢復最多 {heal} 點生命。',
  warrior5: '{potion}開局已鑑定。',
  mage1: '{wand}可以解除附魔，見{upgrading}。',
  mage2:
    '法師只有升級過的法杖充能更快：充能一次的時間是 {base} 回合除以「法杖等級加一」的平方根。沒升級過的法杖（包括開局那根）充能速度和其他職業完全一樣，儘管遊戲的文字沒有說明。損壞的法杖算作沒升級過。',
  chargeLevel: '法杖等級',
  chargeMage: '法師：每次充能回合數',
  chargeOther: '其他職業',
  mage3: '吃任何食物，你攜帶的每根法杖（裝備中的和背包裡的）都恢復 {charge} 點充能。',
  mage4: '只有法師能把法杖裝備成武器。它沒有力量需求；近戰傷害見{wands}。',
  mage5: '{scroll}開局已鑑定。',
  rogue1: '開局的戒指是 +{level} 的{ring}，已經戴上。',
  rogue2: '戴上種類未知的戒指，會得知它的種類，但不知道等級。',
  rogue3:
    '力量每超出身上護甲的力量需求一點，閃避值增加 {bonus}。任何護甲都適用，輕的護甲只是讓多出的力量更多。遊戲的文字只提到輕型護甲。',
  rogue4:
    '走路時發現隱藏格子的機率較高：{first} 級時 {low}，{last} 級起 {high}；其他職業是 {otherLow} 和 {otherHigh}。讀檔後按 {first} 級計算，見{noticing}。',
  rogue5: '飢餓值每 {rogue} 回合增加一次，而不是每 {other} 回合。見{hunger}。',
  rogue6: '{scroll}開局已鑑定。',
  huntress1: '開局生命值是 {health}，而不是 {base}。',
  huntress2: '{boomerang}投出後會飛回來，而且和其他投擲武器不同，它可以升級。',
  huntress3:
    '多出的力量會增加投擲武器的傷害，不增加近戰武器的傷害，和其他職業正好相反。投擲時，命中值和速度還按武器的力量需求低 {points} 點來計算。',
  huntress4:
    '每顆露珠多恢復 {extra} 點生命：第 {first} 到 {every} 層恢復 {near} 點，第 {from} 層起恢復 {far} 點；其他職業是 {otherNear} 點和 {otherFar} 點。',
  huntress5: '距離你正好 {distance} 格的怪物，隔著牆也看得見。',
  throwEquip: '{rogue}和{huntress}還可以把投擲武器裝備在武器欄，其他職業不行。',
  armorTitle: '職業護甲技能',
  armorFrom: '這個技能來自{armor}。',
  subclassTitle: '專精和精通之書',
  tomeWhere:
    '閱讀{tome}獲得專精，每個職業有兩種可選。第 {depth} 層的首領{tengu}會掉落它，例外見下文。',
  tomeBadge: '第一次撿起精通之書，會獲得該職業的精通徽章。',
  choices: '專精：{first}、{second}。',
  gladiator:
    '只有近戰武器的命中才計入（空手、法杖和投擲武器不算）。從連擊的第 {from} 下起，每次命中追加扣除護甲後傷害的一部分：起初 {bonus}，之後每多一下再加 {step}。下一次命中來得太晚，連擊就中斷。見{combo}。',
  berserkerFury:
    '失去生命值後，如果剩下的不超過上限的 {share}，就陷入{fury}狀態：傷害 ×{factor}，近戰武器、空手和投擲武器都適用，直到生命值回到 {share} 以上。在生命值不高於 {share} 時選擇這個專精，或英勇跳躍消耗生命後只剩這麼多，也會陷入該狀態。',
  berserkerSpeed:
    '周圍的格子裡至少有 {from} 個角色（友方也算；遊戲的文字說的是敵人）時，近戰攻擊更快：有 {from} 個時耗時減少 {two}，每多一個再減少 {each}，八格全滿時減少 {eight}。投擲不受影響。見{speed}。',
  warlock:
    '每次獲得經驗時觸發，從{experience}獲得的經驗也算。遊戲的文字說是殺死敵人後，但不給經驗的擊殺沒有任何效果。第 {first} 到 {every} 層恢復 {min} 點生命，之後每 {every} 層多 {step} 點，第 {from} 層起為 {max} 點；同時讓飢餓值倒退 {hunger} 回合。',
  battlemage:
    '需要在武器欄裝備法杖。造成傷害的命中會先為它恢復 {charge} 點充能，再把它目前的充能數加到傷害上：空的法杖加 {empty}，最多加到法杖的充能上限（開局法杖是 {cap}，升級後最多 {most}）。充能已滿的法杖不再獲得充能；如果升級過，還會損失一點耐久。',
  battlemageMark: '投擲命中還會像{sniper}一樣標記目標。',
  assassin:
    '用近戰（包括空手）或投擲武器攻擊尚未發現你的怪物時會追加傷害，這一擊越重，可能追加的越多：例如原本會造成 {damage} 點傷害時，追加 {min} 到 {max} 點。法杖施放沒有加成；{exempt}不受這份追加傷害。見{surprise}。',
  freerunnerSpeed: '沒有陷入極度飢餓，且力量達到護甲的力量需求時，移動速度是平時的 {speed} 倍。',
  freerunnerEvasion:
    '在相同條件下，趕往某處途中（包括走過去攻擊或撿東西）閃避值 ×{evasion}。被命中會打斷行走，直到你再次行走之前都沒有加成。原地站著或原地攻擊沒有加成。',
  sniper:
    '投擲武器無視目標的護甲。投擲命中會標記目標，持續時間是該武器平時攻擊耗時的 {mark} 倍；如果下一次投擲瞄準被標記的目標，只花平時 {half} 的時間。下一次向任何角色投擲都會用掉舊標記。近戰攻擊（包括靈能之刃）沒有任何加成。',
  wardenBark:
    '踩進高草或踩到植物上會獲得{barkskin}，數值是生命上限的三分之一（無條件捨去）；它加在護甲上，每回合減一。',
  wardenLoot:
    '植物被觸發時，不論由誰或什麼觸發，都可能留下一顆種子（{seed}）和一顆露珠（{dew}）。高草不會多掉東西。',
  allTitle: '所有英雄通用的規則',
  growth:
    '每次升級提高生命上限、命中值和閃避值，不提高力量。提高多少、每級需要多少經驗，見{levels}。',
  cap: '沒有等級上限。等級超過 {limit} 級後，任何怪物都不再給經驗；{experience}仍然能讓你升級。',
  searching:
    '搜尋會檢查距離 {distance} 格以內的格子，藏在那裡的東西一定能找到。什麼都沒找到時耗時 {turns} 回合；有找到東西時可能耗時 {long} 回合：機率在 {first} 級時是 {low}，{last} 級起是 {high}（{rogue}是 {rogueLow} 和 {rogueHigh}）。{ring}會改變搜尋距離。走路時自行發現的情況見{noticing}。',
  regeneration: '沒有陷入極度飢餓時，每 {turns} 回合恢復 {health} 點生命。見{regen}。',
  strengthLinks: '力量：用{potion}提高；另見{short}和{damage}。',
  lowStrength: '力量不足',
  spareStrength: '你的傷害',
  comboLink: '連擊表',
  armorShared: '所有職業護甲技能的共同規則',
  armorKit: '職業護甲用{king}（第 {depth} 層）掉落的{kit}製成。',
  upgradingSection: '「升級物品」',
  noticingSection: '「發現隱藏的東西」',
  levelsSection: '「經驗和英雄等級」',
  wandsLink: '法杖頁',
} satisfies WikiTranslation<typeof en>;
