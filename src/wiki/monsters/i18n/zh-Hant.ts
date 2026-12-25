import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer: '打死的怪會慢慢補上，夜裡更快。見{page}。',
  introHit: '命中率按沒有任何裝備、等級等於所寫層數的戰士計算。還沒發現你的怪物無法閃避。',
  introResist:
    '帶有抗性的傷害來源，造成的傷害在零到原本全額之間隨機決定。對某來源免疫的怪物不受它的傷害，也不會陷入它附帶的狀態。',
  introLevel:
    '經驗值後面所寫的等級，是還能拿到經驗值的最高英雄等級。英雄比它高出超過 {n} 級後，通常的掉落物也不再掉落。',
  monster: '怪物',
  variantTag: '稀有變種',
  rangedTag: '遠程',
  byWeapon: '依武器而定',
  notSpawned: '不在各樓層平常出現的怪物之列。遇到方法見各條目。',
  hitAgainst:
    '命中率按沒有任何裝備的戰士計算，其等級等於該怪物開始常見的層數。各條目寫明是哪一層。',
  meleeDamage: '近戰傷害',
  attackTime: '每次攻擊回合數',
  speed: '移動速度',
  speedValue: '英雄的 {n} 倍',
  flying: '飛行',
  yes: '是',
  resists: '抗性',
  immune: '免疫',
  experienceValue: '{n}（英雄 {level} 級以內）',
  none: '無',
  byDepth: '各層數值',
  weapon: '武器',
  accuracy: '命中值',
  anyScroll: '隨機一種卷軸',
  anyPotion: '隨機一種藥劑',
  anyWeapon: '隨機一把武器',
  gold: '{n} 金幣',
  variant:
    '{base}的稀有變種。只出現在進入樓層後陸續出現的怪物當中：每隻本來要出現的{base}，有 {chance} 的機率換成它。',
  hasVariant: '稀有變種：{variant}。',
  bleed: '每次命中有 {chance} 的機率附加{effect}狀態，強度等於該次命中的傷害。',
  steal:
    '它身上沒有東西時，命中你會偷走一樣你沒裝備的東西並逃跑。整疊物品會一起拿走，也可能拿走整個袋子和裡面所有東西。殺死它時掉出贓物。',
  fleeGold: '它逃跑時，每受到一次武器命中就掉落 {n} 金幣。',
  blind: '偷竊成功時，還會讓你陷入{effect}狀態，持續 {turns} 回合。',
  batHeal: '造成多少傷害，就恢復多少生命值，最多到生命上限。',
  enraged: '生命值低於 {health} 時陷入激怒，傷害變為 {damage}。激怒時會耗掉它一回合。',
  poison:
    '每次命中有 {chance} 的機率附加{effect}狀態，持續 {turns} 回合。之後它往後退，邊退邊在身後結網，直到狀態結束或無路可退。',
  burn: '每次命中有 {chance} 的機率附加{effect}狀態，最多持續 {burn} 回合。可能提前熄滅，你的生命值越少越容易熄滅；水能撲滅它。',
  frost: '被凍結時受到 {damage} 傷害。',
  disarm: '每次命中有 {chance} 的機率把你的武器打落在腳下。{knuckles}和受詛咒的武器不會脫手。',
  paralyse: '每次命中有 {chance} 的機率附加{effect}狀態，持續 {turns} 回合。',
  charm:
    '每次命中有 {chance} 的機率附加{effect}狀態，持續 {turns} 回合。狀態結束前，你不能用近戰攻擊這隻怪物；投擲武器和法杖照常使用。',
  blink:
    '當它看得見要去的地方，而且距離超過 {n} 格時，它直接傳送過去，不用走的。傳送不花時間，所以能馬上攻擊。之後要走 {steps} 步才能再次傳送。',
  keepAway: '它無法攻擊相鄰的格子：只從遠處射擊，並遠離你。',
  cripple: '每次命中有 {chance} 的機率附加{effect}狀態，持續 {turns} 回合。',
  splash: '用武器命中它時，酸液會反濺到你身上，傷害在零到你該次命中的全額傷害之間。',
  gas: '每次受到武器命中，它都會放出麻痺氣體。',
  explosion: '死亡時爆開，對相鄰的所有角色（包括你）造成 {damage} 傷害。護甲能抵銷一部分。',
  split:
    '用武器命中它後，如果沒打死、也沒讓它瀕臨死亡，而且旁邊有空格，它就分裂成兩隻，平分剩下的生命值。{burning}和{poison}狀態會一併帶過去。',
  shamanZap:
    '從遠處施放閃電，造成 {damage} 傷害（你站在水裡時為 {wet}），無視護甲，每次施放花 {time} 回合，命中你的機率為 {hit}。與你相鄰時不施放閃電，只用近戰攻擊。',
  warlockZap:
    '從遠處發射暗影箭，造成 {damage} 傷害，無視護甲，每次施放花 {time} 回合，命中你的機率為 {hit}。與你相鄰時只用近戰攻擊。',
  weaken: '暗影箭命中時有 {chance} 的機率附加{effect}狀態，持續 {turns} 回合。',
  gaze: '死亡凝視是它唯一的攻擊：造成 {damage} 傷害，無視護甲，每次花 {time} 回合，命中你的機率為 {hit}。光束可能打中沿線的所有目標，包括其他怪物和角色。',
  curse:
    '它每次行動恢復 {n} 點生命：攻擊或站著不動時每回合行動一次，走動時每 {turns} 回合才一次。它命中時，如果你身後的格子空著，會把你推後一格。它死後，{ghost}會在原地回來。',
  mimicGold: '每次命中有 {chance} 的機率把你身上 {share} 的金幣打落在地。',
  statueHit:
    '在受到傷害、陷入{terror}或{amok}狀態、或被{lullaby}催眠之前，它一直不動。它的傷害、攻擊速度和命中值取決於手裡那把帶附魔的武器。',
  whereStatue: '立在{room}裡。',
  wherePiranha: '生活在{room}的水中，離開水就會死。',
  whereWraith: '打開墳墓時，你上下左右的每個空格各冒出一隻。裝有受詛咒物品的遺骸會在原處放出一隻。',
  whereMimic:
    '有些寶箱其實是寶箱怪：第 {from} 層起的一般寶箱、{treasury}裡的部分寶箱（連第 {first} 層也有），以及第 {king} 層{ratKing}裡的一個。它會掉出寶箱原本裝的東西。',
  whereFetid: '接受{ghost}尋找{skull}的任務後，下次在那一層殺死{rat}、{gnoll}或{crab}時出現。',
  whereCurse: '你答應幫忙解除詛咒時，它取代{ghost}出現。',
  ifLevel: '英雄 {level} 級以內',
  ifSkeletonWeapon: '英雄 {level} 級以內',
  ifStatueWeapon: '就是它手裡那把武器',
  ifRose: '只在{ghost}要你找{rose}的任務期間；所列是第一次擊殺的機率，之後逐次提高，直到必定掉落',
  ifImp: '只在為{imp}獵殺這種怪物的任務期間',
  onHit: '命中時',
  source: {
    Electricity: '電擊（{wand}、{shock}、{potential}和{trap}）',
    ToxicGas: '毒氣',
    Sleep: '催眠',
  },
  aboutFigures: '數值說明',
  introDuration: '持續時間按沒有{ring}計算，戴著它時有些狀態會縮短。',
  statueDrop: '掉落它手裡的那把武器（機率見上表）。',
  ifSkull: '只在{ghost}要你找{skull}的任務期間，它也只在這時出現',
  statueTable:
    '表中是沒有強化等級的武器；石像有 {chance} 的機率拿著升級過的武器，傷害更高。數值按目前已出現過 {count} 瓶{potion}計算。',
  betweenRows: '只列出部分層數，其餘層數與相鄰列相近。',
  healthStep: '每深一層，生命值增加 {n}。',
  pieces: '{n} 個',
  enchantEffect: '{name}附魔的效果',
  hitRow: '命中率',
  hitValue: '第 {depth} 層：它命中你 {hitsYou}，你命中它 {youHit}',
  floors: '出現層數',
  sameAsBase: '此處沒列出的部分都和{base}相同。',
  sameDrops: '掉落物和{base}相同。',
  skeletonWeapon:
    '從多次抽選中取升級次數最少的一把，力量需求接近你力量的武器較常出現。數值按目前已出現過 {count} 瓶{potion}計算。',
  splitChance: '分裂過 {times} 次的飛蠅群掉落{potion}的機率依序為：{list}。',
} satisfies WikiTranslation<typeof en>;
