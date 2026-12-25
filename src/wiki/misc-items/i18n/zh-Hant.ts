import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    '飢餓在開局時結算一次，之後每 {interval} 回合結算一次（{rogue}每 {rogueInterval} 回合），每次增加 {step}。到 {hungry} 時陷入飢餓，到 {starving} 時陷入極度飢餓。極度飢餓時，每次結算有 {chance} 的機率失去 {damage} 點生命。',
  eating: '吃任何食物都花 {eat} 回合。',
  seeds: {
    title: '種子和植物',
    use: '把種子扔出去，或花 {turns} 回合種在腳下，就會長出植物。剛長出的植物不會立刻觸發，即使正位於某個生物或你自己腳下也一樣：之後要有東西踩上或落到那一格才行。植物只在地面行走的生物或物品碰到時觸發一次，然後枯萎。飄浮和飛行的生物從上面經過不會觸發。',
    alchemy:
      '往{pot}放入至少三顆種子可以煉出藥劑。得到隨機藥劑的機率是種子總數分之一（三顆時為 {random}）；否則按各種種子投入數量的比例決定種類。',
    grass:
      '沒戴{ring}時，踩倒{grass}有 {chance} 的機率掉落一顆隨機種子。升級過的戒指提高這個機率；戴著負等級的戒指時，種子和露珠都不掉落。開啟「{noHerbalism}」挑戰時什麼都不掉落。',
    warden:
      '{warden}踩到植物時獲得{barkskin}狀態，強度為生命上限的三分之一（無條件捨去）；植物枯萎時可能留下種子（{seed}）或露珠（{dew}）。踩倒{grass}也會獲得同樣強度的{barkskin}狀態。',
    common:
      '每顆種子可賣 {price} 金幣。隨機出現的種子是其中某一種的機率為 {chance}（不會是{rotberry}）；在普通樓層，每層找到指定一種的機率約 {found}。',
    shop: '{shopkeeper}被植物的火焰、寒氣或氣體波及就會離開，貨物消失。',
  },
  restores: '減少飢餓',
  points: '{points} 點',
  warriorMage:
    '吃這裡列出的任何食物時，{warrior}還會恢復 {heal} 點生命，{mage}的法杖各恢復一次充能。',
  perFloor:
    '每個普通樓層會放一份食物，這一份是這種食物的機率為 {chance}。上面的找到機率是從生成的大量遊戲中統計出來的，兩者可能略有出入。開啟「{noFood}」挑戰時，食物會換成金幣。',
  alchemy: '三顆這種種子放入{pot}，有 {chance} 的機率得到{potion}。',
  alchemyRotberry:
    '一顆這種種子配兩顆其他種子放入{pot}，有 {chance} 的機率得到{potion}。它是任務物品：拿去煉藥，任務就無法完成。',
  startsWith: '每個英雄開局都帶一個。',
  unsellable: '無法出售：{list}。',
  kept: '用{ankh}復活時保留：{list}。',
  poisonByDepth: '中毒傷害隨樓層而定：',
  poisonByHealth: '中毒傷害隨你的生命上限而定：',
  head: {
    effect: '效果',
    maxHealth: '生命上限',
    pile: '一堆金幣的數量',
    healed: '恢復生命',
    drops: '瓶中露珠數',
    healedShare: '恢復量（佔生命上限）',
    class: '職業',
    ways: '二選一',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: '沒有其他效果',
    upTo: '{buff}，最多 {turns}',
    heal: '恢復生命上限的 {percent}',
    cure: '解除{list}',
    barkskin: '{buff}（強度為生命上限的 {percent}，每回合減弱）',
  },
  rules: '通用規則',
  found: {
    normal: '普通樓層',
    depth: '第 {list} 層',
    depths: '第 {list} 層',
    others: '其他樓層',
    about: '{where}約 {chance}',
    sure: '{where}一定有',
  },
  bagSlot: '袋子本身佔背包一格。',
  slots: '格數',
  holds: '可收納：{list}。',
  byHealthPoison: '生命上限越高，持續越久',
  byHealthBarkskin: '強度隨生命上限而定',
  byDepth: '樓層越深，持續越久',
  bombSurvivor: '沒被炸死時',
  tomeFury: '生命值很低時選擇狂戰士',
  untilMoved: '站著不動期間',
  wardenAnyPlant: '守望者踩到任何植物',
  ChargrilledMeat: {
    '1': '由{meat}烤成：落在火中的肉一定烤熟。你陷入{burning}狀態時，每回合從背包裡（不含袋子裡的物品）隨機挑一件，挑中肉時肉才會烤熟。',
  },
  OverpricedRation: {
    '1': '開啟「{noFood}」挑戰時，商店把它換成金幣。',
  },
  FrozenCarpaccio: {
    '1': '由{meat}凍成：落在寒氣中的肉一定凍住。你陷入{frost}狀態時，從背包裡（不含袋子裡的物品）隨機挑一件，挑中肉時肉才會凍住。',
  },
  MysteryMeat: {
    '1': '生吃可能有害。烤過變成{grilled}，冷凍後變成{carpaccio}，這兩種都無害。',
  },
  Firebloom: {
    Seed: {
      '1': '讓所在的格子起火，格子上的生物陷入{burning}狀態，最多持續 {burnTurns} 回合。火會蔓延到可燃的東西上。',
    },
  },
  Icecap: {
    Seed: {
      '1': '冰凍所在的格子和周圍不擋視線的格子（最多 {cells} 格）：那裡的生物陷入{frost}狀態 {frostTurns} 回合，受到傷害就提前解除。還能滅火，並把地上的{meat}變成{carpaccio}。',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': '踩到它的生物陷入{poisoned}狀態。物品碰到它只會讓它枯萎。',
    },
  },
  Dreamweed: {
    Seed: {
      '1': '生物踩到時，釋放一團會擴散的氣體；身在其中的生物陷入{vertigo}狀態 {vertigoTurns} 回合。物品不會觸發這團氣體。',
    },
  },
  Sungrass: {
    Seed: {
      '1': '踩到它的生物獲得{herbal}狀態：每 {every} 回合恢復生命上限的 {healPercent}，直到移動或生命值全滿。',
    },
  },
  Earthroot: {
    Seed: {
      '1': '踩到它的生物獲得{herbalArmor}，只要不移動就持續存在。在英雄身上它能擋下攻擊傷害，總量最多為生命上限的 {blockPercent}；擋不住中毒和火焰，對怪物沒有作用。',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': '把踩到它的生物傳送到同一層的隨機位置，對怪物也有效。',
      '2': '在{floor5}、{floor10}、{floor15}、{floor20}、{floor21}、{floor25}和最後一層不會傳送任何東西。',
    },
  },
  Rotberry: {
    Seed: {
      '1': '{wandmaker}的任務物品：把種子帶回去可換一根法杖。撿起它會讓本層所有怪物朝你走來。',
      '2': '長成的植物被碰到時釋放毒氣，並再次掉出種子，碰到它的生物陷入{roots}狀態 {rootsTurns} 回合。',
    },
  },
  IronKey: {
    '1': '打開撿到它那一層的一扇鎖著的門。通往{vault}、{library}、{laboratory}、{crypt}、{treasury}、{statue}或{armory}的門，鑰匙都在同一層；{pit}的那把在遺骸裡，用來離開那裡。',
    '2': '{floor10}首領戰場的門也是鎖著的，鑰匙在戰場前那個房間的寶箱裡。',
  },
  GoldenKey: {
    '1': '打開同一層的一個上鎖的寶箱或水晶寶箱。只有{vault}裡放著上鎖的寶箱或水晶寶箱時才有這把鑰匙；有些珍品室只是把獎品直接放在基座上。有兩個水晶寶箱時鑰匙仍只有一把，所以只能拿到其中一個。',
  },
  SkeletonKey: {
    '1': '首領掉落；打開首領層鎖著的樓層出口。',
  },
  Keyring: {
    '1': '鑰匙會自動放進去。',
    '2': '用{ankh}復活時，鑰匙環和裡面的所有鑰匙都會遺失。',
  },
  ScrollHolder: {
    '1': '你著火時，裡面的卷軸不會被燒毀。',
    '2': '開啟「{noScrolls}」挑戰時，商店把它換成金幣。',
  },
  SeedPouch: {
    '1': '買下時，身上已有的種子會移進去，之後拿到的也自動放進去。',
    '2': '開啟「{noHerbalism}」挑戰時，商店把它換成金幣。',
  },
  WandHolster: {
    '1': '裡面的法杖照常充能。',
  },
  CorpseDust: {
    '1': '{wandmaker}想要的東西，帶回去可從兩根法杖中選一根。它在本層的遺骸裡。',
    '2': '它受到詛咒：打開裝著它的遺骸會放出一隻{wraith}。如果沒有空位讓它出現，你會失去目前生命值的 {curseDamage}。',
  },
  PhantomFish: {
    '1': '{wandmaker}想要的東西，帶回去可從兩根法杖中選一根。它藏在本層的水裡。',
    '2': '你也可以吃掉它，獲得 {invisibilityTurns} 回合的{invisibility}狀態，但它就沒了。',
  },
  DriedRose: {
    '1': '{ghost}想要的東西，帶回去可換一把武器或一件護甲。接下任務後，在那一層擊殺{rat}、{gnoll}或{crab}時，其中一隻會掉出它，最遲在第 {maxKills} 隻掉出。',
  },
  RatSkull: {
    '1': '{ghost}想要的東西，帶回去可換一把武器或一件護甲。接下任務後，在那一層擊殺{rat}、{gnoll}或{crab}會引出{fetidRat}，由它掉落這個頭骨。',
  },
  Pickaxe: {
    '1': '{blacksmith}交代任務時借給你，之後收回。可用它從洞穴牆壁的礦脈挖出暗金礦；每次挖掘花 {mineTurns} 回合（含撿起），並增加 {mineHunger} 點飢餓值。',
    '2': '當武器裝備時，傷害為 {damage}，力量需求為 {strength}。另一種版本的任務要你用它殺死一隻{bat}，讓它沾上血。',
  },
  DarkGold: {
    '1': '{blacksmith}要暗金礦時，帶著 {wanted} 塊和{pickaxe}去找他。暗金礦會全部收走，多出的也一樣。作為回報，{blacksmith}會重鑄一次：你選兩件同一種物品，強化等級較高的那件升級，另一件消失。兩件都必須已鑑定、未受詛咒，且不是負等級。',
  },
  DwarfToken: {
    '1': '接下{imp}的任務後，他指定的{golem}或{monk}會掉落它。{golem}任務要帶 {golems} 個，{monk}任務要帶 {monks} 個。',
    '2': '獎賞是一枚受詛咒的 +{rewardLow} 或 +{rewardHigh} 戒指。只會收走一個徽記，其餘留在你身上。',
  },
  Amulet: {
    '1': '它在{lastFloor}。撿起後，可以直接使用它結束遊戲，也可以爬回第一層從樓梯離開。',
  },
  Ankh: {
    '1': '你即將死亡時，裝滿的{vial}會先被喝掉；否則會詢問你是否使用{ankh}。復活後生命值全滿、飢餓值歸零，保留已裝備的物品、任務物品和其他特殊物品（但{rotberry}除外）。其他一切都會遺失：所有金幣、升下一級的經驗進度，以及袋子和裡面的所有東西，所以{keyring}裡的鑰匙也沒了。已裝備物品上的詛咒會解除。',
    '2': '在普通樓層，你在本層入口復活，怪物重置。隨{keyring}遺失的鑰匙不會再出現，所以本層需要這些鑰匙的門和寶箱再也打不開。在首領層，整層重新生成，你從入口開始。',
  },
  ArmorKit: {
    '1': '{king}掉落。使用它花 {useTurns} 回合。做成的職業護甲保留舊護甲的力量需求、減傷和刻印，並可使用你的職業技能。',
    '2': '減傷照使用當下的數值固定下來：用在損壞的護甲上，做成的職業護甲會一直維持降低後的減傷。先修好護甲再用。',
  },
  Bomb: {
    '1': '在落點爆炸，傷害那一格和周圍格子上的生物（包括你），並毀掉可燃物。受傷但沒死的生物陷入{paralysis}狀態 {paralysisTurns} 回合。護甲會減傷，傷害全部擋下時也不會陷入{paralysis}狀態。{shopkeeper}被波及就會離開，貨物消失。',
    '2': '每次找到 {quantity} 個。',
    '3': '可在{armory}找到，也會出現在普通樓層的隨機物品中（地上或寶箱裡）。下面的傷害是對沒有護甲的生物而言。',
  },
  Dewdrop: {
    '1': '走過去就會撿起並立即使用：恢復生命。如果生命值全滿，且帶著還裝得下的{vial}，就改為收進瓶中。',
  },
  DewVial: {
    '1': '每局正好出現一個，放在{firstFloor}到{vialFloor}其中一層的地上。最多裝 {size} 顆露珠；喝一次花 {useTurns} 回合並倒空瓶子，露珠越多，平均每顆恢復得越多。裝滿時，會在你即將死亡時自動喝掉。',
    '2': '恢復量無條件進位。',
  },
  Gold: {
    '1': '撿起後直接計入你的金幣。在商店花用。',
  },
  Honeypot: {
    '1': '扔出或打碎它，放出一隻替你打怪物的{bee}。它每行動一次失去一點生命，所以撐不久。',
    '2': '{garden}有 {inGarden} 的機率放著一個。它也會出現在普通樓層的隨機物品中（地上或寶箱裡）。',
  },
  LloydsBeacon: {
    '1': '先花 {useTurns} 回合設定，標記你站的位置；之後可回到該處，就算從別的樓層也行。返回後標記清除，可以重新設定。',
    '2': '在首領層，或身旁有生物時無法使用。',
  },
  TomeOfMastery: {
    '1': '閱讀它讓英雄獲得一個專精，花 {turns} 回合；失明時無法閱讀。第二本可讓你改選另一個專精。',
    '2': '已取得該職業精通徽章的英雄，開局帶一本。{tengu}也會掉落一本；但已有徽章而尚未選專精時除外。',
    '3': '生命值不高於 {furyBelow} 時選擇{berserker}，會立刻陷入暴怒狀態。',
  },
  Torch: {
    '1': '點燃它花 {useTurns} 回合，獲得{light}狀態 {lightTurns} 回合：視野至少 {viewDistance} 格。它在惡魔大廳很重要，那裡越往下看得越近。惡魔大廳除商店層和首領層外，每層都放著一支。',
  },
  Weightstone: {
    '1': '用在近戰武器或迴力鏢上，花 {useTurns} 回合，二選一：命中值提高 {accuracy}，或攻擊耗時減少 {delay}。同時恢復武器的耐久；新的選擇會取代舊的。',
  },
  grassDew:
    '沒戴{ring}時，踩倒{grass}有 {chance} 的機率掉落一顆露珠。升級過的戒指提高這個機率；戴著負等級的戒指則什麼都不掉落。開啟「{noHerbalism}」挑戰時也什麼都不掉落。',
} satisfies WikiTranslation<typeof en>;
