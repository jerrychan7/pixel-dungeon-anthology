import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: '四个职业对比',
  classColumn: '项目',
  health: '生命',
  strength: '力量',
  weapon: '手里的武器',
  carried: '另带',
  quickslot: '快捷栏',
  known: '开局就认得',
  unlock: '解锁',
  none: '无',
  always: '可选',
  unlockShort: '打败{boss}后',
  quantity: '{item} × {n}',
  common: '每个职业还带着{armor}（已穿上）、一份{food}和{keyring}。开局的装备都是鉴定好的。',
  unlockHuntress:
    '{huntress}要先打败过一次{boss}（第 {depth} 层）才能选，用哪个职业、哪一局打败的都行。',
  traits: '职业特性',
  quoted: '「{text}」',
  warrior1: '力量是 {str}，其他职业是 {base}。',
  warrior2: '{sword}可以重铸，见{upgrading}。',
  warrior3: '投掷时，命中值按武器的力量需求高了 {points} 点来算。伤害和出手时间不受影响。',
  warrior4: '吃任何食物都顺带回复最多 {heal} 点生命。',
  warrior5: '开局就认得{potion}。',
  mage1: '{wand}可以分解，见{upgrading}。',
  mage2:
    '法师只有升级过的法杖充能更快：充能一次的时间是 {base} 回合除以“法杖等级加一”的平方根。没升级过的法杖（包括开局那根）和别的职业一样快，游戏的文字没有提这个条件。损坏的法杖按没升级过算。',
  chargeLevel: '法杖等级',
  chargeMage: '法师充能一次（回合）',
  chargeOther: '其他职业',
  mage3: '吃任何食物，身上的每根法杖（装备着的和背包里的）都回复 {charge} 点充能。',
  mage4: '只有法师能把法杖装备到武器栏。当武器用没有力量需求，近战伤害见{wands}。',
  mage5: '开局就认得{scroll}。',
  rogue1: '开局的戒指是 +{level} 的{ring}，已经戴上。',
  rogue2: '戴上还不认得的戒指，马上认出是哪种戒指，但不知道几级。',
  rogue3:
    '每有一点多出的力量（超出身上护甲要求的部分），闪避值加 {bonus}。什么护甲都算，轻甲只是多出的力量更多；游戏的文字只说轻甲。',
  rogue4:
    '走路时发现隐藏格子的概率更高：{first} 级 {low}，{last} 级起 {high}；其他职业是 {otherLow} 和 {otherHigh}。读档以后按 {first} 级算，见{noticing}。',
  rogue5: '饥饿值每 {rogue} 回合涨一次，其他职业每 {other} 回合。见{hunger}。',
  rogue6: '开局就认得{scroll}。',
  huntress1: '开局生命是 {health}，其他职业是 {base}。',
  huntress2: '{boomerang}扔出去会飞回来；和别的投掷武器不同，它能升级。',
  huntress3:
    '多出的力量只加在投掷伤害上，近战武器没有这份加成（其他职业正好相反；游戏的文字没提近战）。投掷的命中和速度还按力量需求低了 {points} 点来算。',
  huntress4:
    '每颗露珠多回复 {extra} 点：第 {first}–{every} 层 {near} 点，第 {from} 层起 {far} 点；其他职业是 {otherNear} 点和 {otherFar} 点。',
  huntress5: '离你正好 {distance} 格的怪物，隔着墙也看得见。',
  throwEquip: '{rogue}和{huntress}还能把投掷武器装备到武器栏，别的职业不能（游戏的特性里没写）。',
  armorTitle: '职业护甲技能',
  armorFrom: '技能在{armor}上。',
  subclassTitle: '专精和精通之书',
  tomeWhere: '读{tome}获得专精，每个职业有两种可选。书由第 {depth} 层的首领{tengu}掉落，例外见下。',
  tomeBadge: '第一次捡起它，就拿到这个职业的精通徽章。',
  choices: '专精：{first}、{second}。',
  gladiator:
    '只有近战武器的命中算数（空手、法杖、投掷都不算）。连到第 {from} 下起，每下按减掉护甲后的伤害追加：起先 {bonus}，之后每多一下再多 {step}。下一下来得太晚就断。时限见{combo}。',
  berserkerFury:
    '掉血后，剩下的生命不超过上限的 {share} 就进入{fury}：伤害 ×{factor}，近战、空手和投掷都算，生命回到 {share} 以上时结束。生命已经不超过 {share} 时读精通之书选狂战士专精，或者英勇之跃消耗生命后不超过 {share}，也会进入。',
  berserkerSpeed:
    '身边一圈格子里的角色达到 {from} 个时近战出手更快（敌我都算，游戏的文字只说敌人）：{from} 个时耗时少 {two}，每多一个再少 {each}，站满时少 {eight}。投掷不受影响。见{speed}。',
  warlock:
    '每次得到经验时触发，喝{experience}也算。游戏的文字说杀敌后，实际上杀掉不给经验的怪物没有效果。第 {first}–{every} 层回复 {min} 点生命，以后每 {every} 层多 {step} 点，第 {from} 层起 {max} 点；饥饿值同时退回 {hunger} 回合的量。',
  battlemage:
    '要把法杖装在武器栏。造成伤害的命中先给它回复 {charge} 次充能，再按当前充能数加伤害：空法杖加 {empty}，最多加到充能上限（开局法杖是 {cap}，升级后最高 {most}）。满充能时不再回复，升级过的法杖改扣一点耐久。',
  battlemageMark: '投掷命中后也会像{sniper}一样标记目标。',
  assassin:
    '近战（空手也算）或投掷打还没发现你的怪物时追加伤害，这一击越重，可能追加的越多：例如原本打 {damage} 点时，追加 {min} 到 {max}。法杖施放没有；{exempt}不吃这份追加伤害。见{surprise}。',
  freerunnerSpeed: '没有挨饿、力量够穿身上的护甲时，移动速度是平时的 {speed} 倍。',
  freerunnerEvasion:
    '同样条件下，走路途中（包括走过去攻击或捡东西）闪避值 ×{evasion}；被打中会打断走路，再走之前没有这份加成。站着等待和原地攻击时没有。',
  sniper:
    '投掷无视目标的护甲。投掷命中后标记目标，持续这件武器平时出手耗时的 {mark} 倍；下一次投掷还打它，只花平时 {half} 的时间。下一次投向任何角色时旧标记就用掉了。近战（包括灵魂飞刃）没有这些。',
  wardenBark:
    '踩进高草或踩上植物得到{barkskin}，数值是生命上限的三分之一（向下取整），加在护甲上，每回合减一。',
  wardenLoot: '植物不管被谁触发，都可能留下种子（{seed}）和露珠（{dew}）。高草的掉落没有增加。',
  allTitle: '所有英雄相同的规则',
  growth: '英雄升级增加生命上限、命中和闪避，不加力量。增加多少、每级要多少经验，见{levels}。',
  cap: '没有等级上限。英雄高于 {limit} 级以后，杀任何怪物都不给经验了；{experience}仍然能让英雄升级。',
  searching:
    '主动搜索检查周围 {distance} 格，藏着的东西一定找到。没找到东西花 {turns} 回合；找到时可能花 {long} 回合，概率在 {first} 级是 {low}，{last} 级起是 {high}（{rogue}是 {rogueLow} 和 {rogueHigh}）。{ring}改变范围。走路时自己发现的概率见{noticing}。',
  regeneration: '没有挨饿时每 {turns} 回合回复 {health} 点生命。见{regen}。',
  strengthLinks: '力量：靠{potion}提高；影响见{short}和{damage}。',
  lowStrength: '力量不够',
  spareStrength: '你的伤害',
  comboLink: '连击表',
  armorShared: '四种职业护甲技能都一样',
  armorKit: '职业护甲用{king}（第 {depth} 层）掉落的{kit}做成。',
  upgradingSection: '「物品升级」',
  noticingSection: '「发现隐藏的东西」',
  levelsSection: '「经验和英雄等级」',
  wandsLink: '法杖页',
} satisfies WikiTranslation<typeof en>;
