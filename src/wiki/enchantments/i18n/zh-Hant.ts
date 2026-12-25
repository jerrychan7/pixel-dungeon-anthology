import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '附魔在武器上，你命中時可能發動；刻印在護甲上，你被命中時可能發動。一件裝備同時只能有一個。',
  sources:
    '來源：閱讀{scroll}可以給近戰武器、{boomerang}或護甲附上一個，原本有的會換成另一種；同時解除詛咒，修復全部耐久。撿到的近戰武器和護甲可能自帶（武器：{weapon}，護甲：{armor}）。{statue}拿的武器一定帶附魔。',
  price: '帶附魔的近戰武器，以及帶刻印的護甲（職業護甲除外），價值高出 {percent}。',
  broken: '計算機率和效果時，負等級按零級算，損壞的物品也按零級算。',
  blockTitle: '帶刻印的護甲減傷更高',
  block:
    '不論是哪種刻印，帶刻印的護甲能抵擋的傷害上限都比較高。職業護甲能抵擋的傷害在做成時就固定了：之後加上的刻印不會提高它。',
  classGold: '職業護甲每次被命中花費 {gold} 金幣。',
  extraBlock: '額外抵擋的傷害（上限）',
  weaponList: '武器附魔',
  glyphList: '護甲刻印',
  glow: '發光顏色',
  share: '隨機抽中的佔比',
  harmsYou: '對穿戴者有代價或風險',
  yes: '有',
  fast: '（閃爍較快）',
  statuses: '相關狀態：',
  immune: '對這些無效：',
  partly: '對這些只有部分效果：',
  extraDamage: '追加傷害',
  setOnFire: '點燃機率',
  poisonTotal: '中毒總傷害',
  healUpTo: '最多恢復生命（佔造成的傷害）',
  hitDamage: '這一擊的傷害',
  picked: '當作',
  averageExtra: '平均追加傷害',
  rooted: '{roots}（回合）',
  shield: '可吸收傷害',
  attackerCharmed: '攻擊者：{charm}持續時間',
  youCharmed: '你：{charm}持續時間',
  attackerFrozen: '攻擊者：{freeze}持續時間',
  youBurn: '你：{burn}持續時間',
  upTo: '最多 {turns}',
  armorColumn: '護甲',
  goldPerHit: '每次被命中花費的金幣',
  onAttacker: '在攻擊者身上',
  onWearer: '在穿戴者身上',
  whenHeroHit: '{statue}用它打你時',
  fire: '追加火焰傷害，還可能讓目標陷入{burn}狀態。',
  poison: '讓目標陷入{poison}狀態，之後每回合受到傷害。再次附加時重新計時，不累加。',
  death:
    '嘗試立即殺死目標。有抗性的敵人改為受到隨機傷害（從零到它目前的生命值），免疫的敵人不受傷害。{statue}用它打你時，也可能直接殺死你。',
  paralysis: '讓目標陷入{paralysis}狀態。受到傷害可能讓它提前解除。',
  slowness: '讓目標陷入{slow}狀態。剩餘時間越長，目標越慢。',
  leech: '每次命中隨機恢復你的生命值，從零到下表的比例。不能超過生命上限。',
  shock:
    '閃電對目標追加傷害，不到這一擊的一半（至少一點），再跳到相鄰的角色身上，不分敵我。每一跳至少是上一跳的一半，但比上一跳小，所以連鎖終會停止。閃電不會跳回攻擊者身上。在水中傷害加倍。',
  instability: '每次命中當作另一種隨機抽出的附魔。下表是抽中的附魔發動的機率。',
  horror:
    '讓目標陷入{fear}狀態而逃跑；每次發動增加 {terror} 回合。剩餘時間不到 {terror} 回合時傷害它，一定解除；剩餘 {terror} 回合或更多時不解除。{statue}用它打你時，改為附加{dizzy}狀態，每次 {vertigo} 回合。',
  luck: '重新擲你的傷害，次數是強化等級加一。每次重擲要扣掉它的序號（第一次扣一，第二次扣二，依此類推），取最好的結果。重擲的傷害不扣目標的護甲，所以打有護甲的目標收益更大，武器越好收益也越大。',
  tempering:
    '每次命中都恢復耐久（{restored} 點），所以還沒損壞的武器不會因磨損而損壞。已經損壞的不會修復。',
  affection:
    '相鄰的攻擊者可能陷入{charm}狀態，你也會因它陷入{charm}狀態。狀態持續期間你不能用近戰攻擊那個敵人，投擲武器和法杖照常使用。再次發動時，時間累加到剩餘時間上。機率到 {level} 後不再提高。',
  antiEntropy:
    '可能讓相鄰的攻擊者陷入{freeze}狀態，同時讓你陷入{burn}狀態。傷害凍住的攻擊者會讓它解凍。',
  autoRepair:
    '你每次被命中都花費金幣恢復一點耐久；同一擊之後照常磨損護甲，所以實際效果是護甲不再繼續磨損。已經損壞的不會修復。護甲完好無損時照樣花錢；從未升級或負等級的護甲本來就不磨損，也照樣花錢。金幣不足時什麼都不發生。',
  bounce:
    '可能把相鄰的攻擊者推開一格，前提是它身後的格子沒被佔住。陷阱和深淵也算空格，所以攻擊者可能觸發陷阱或掉下去（會飛的不會掉）。',
  displacement:
    '可能把你傳送到視野內隨機一個空格子。看得見的空地越多，越可能成功。在首領層不起作用。',
  entanglement:
    '可能讓你陷入{roots}狀態，並給你{shield}，在你移動之前吸收普通攻擊的傷害。它擋不住毒氣、火和魔法，也擋不住觸發它的那一擊。等級越高，束縛時間越短。飄浮時不會被束縛。',
  metabolism:
    '可能把飽足感轉成生命值：恢復量不到生命上限的 {share}，消耗相當於 {turns} 回合的飢餓度。極度飢餓或生命值全滿時不發動。',
  multiplicity:
    '身邊有空位時，可能在你旁邊造出一個{image}，代價是最多 {share} 的生命上限。這可能害死你。',
  potential:
    '相鄰的敵人命中你時，閃電可能同時擊中你們兩個。它受到最多等於這一擊的傷害，你受到最多等於它所受的傷害。',
  stench: '可能在相鄰的攻擊者腳下放出毒氣。毒氣會擴散，也可能傷到你。',
  viscosity: '可能把這一擊的傷害延後，之後再讓你受到，每回合 {n} 點。可以累加。',
  orange: '橙色',
  indigo: '深紫色',
  black: '黑色',
  gold: '黃色',
  darkRed: '暗紅色',
  blue: '藍色',
  darkGrey: '深灰色',
  brightGreen: '亮綠色',
  dustyPink: '灰粉色',
  white: '白色',
  pink: '粉紅色',
  deepBlue: '深藍色',
  beige: '米色',
  skyBlue: '天藍色',
  red: '紅色',
  green: '綠色',
  purple: '紫色',
  lightBlue: '淺藍色',
  darkGreen: '暗綠色',
  rulesTitle: '通用規則',
  higher: '{level} 時：',
  glyphTrigger:
    '只有敵人命中你的普通攻擊能觸發刻印。陷阱、毒氣、火，以及飛彈、射線之類的魔法都不會觸發。',
  weaponSelf: '你自己武器上的附魔不會直接傷害你。但目標在可燃物上被點燃時，仍可能引發燒到你的火。',
  instabilityScene:
    '計算條件：力量剛好夠用的{sword}、沒有護甲的目標、生命值未滿的你。有些抽中的附魔發動頻率取決於{sword}打出的傷害，而生命值全滿時抽中吸血附魔絕不發動。',
  luckStrength: '下面的表按力量剛好符合武器需求計算。',
  luckBare: '{sword}打沒有護甲的目標：',
  luckArmored: '{sword}打護甲和{foe}相同的目標（最多減傷 {n} 點）：',
  frozenElemental: '凍住{elemental}時，它還會受到 {damage} 點傷害。',
  openCells: '{cells} 格空地',
  transmutation: '嬗化之井把帶附魔的近戰武器（{sword}除外）變成另一種武器，並隨機換上新的附魔。',
  classLevel:
    '職業護甲不保留原護甲的強化等級，也不能升級，所以它的刻印一律按 {level} 欄的數值生效。',
  glyphShare: '隨機挑選時，每種刻印的佔比相同：{share}。',
  immuneAttacker: '對這些攻擊者無效（你仍可能受影響）：',
  durationTurns: '持續回合數',
  loss: '升級可能讓附魔或刻印消失，機率見{page}頁。',
  ignoresCharm: '這些敵人即使被魅惑也照樣攻擊你：',
  always: '任何等級的機率都是 {chance}。',
  sameExtra: '每個等級的平均追加傷害都是 {n}。',
  pumped: '正在蓄力的{goo}也不受魅惑限制。',
} satisfies WikiTranslation<typeof en>;
