import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer: '打死的怪会慢慢补上，夜里更快。见{page}。',
  introHit: '命中率对照不带任何装备、等级等于所写层数的战士。还没发现你的怪物不会闪避。',
  introResist:
    '受到抗性来源的伤害时，只受到从零到全额之间的随机值。对来源免疫的怪物不受它的伤害，也不会陷入对应的状态。',
  introLevel:
    '经验后面写的是还能拿到经验的最高英雄等级。英雄比它高出超过 {n} 级后，平常的掉落也不再出现。',
  monster: '怪物',
  variantTag: '稀有变种',
  rangedTag: '远程',
  byWeapon: '随武器',
  notSpawned: '下面这些不在各层的普通出怪里，怎样遇到见条目。',
  hitAgainst: '命中率对照不带装备的战士，等级等于这种怪开始常见的那一层；具体层数见条目。',
  meleeDamage: '近战伤害',
  attackTime: '每次攻击回合数',
  speed: '移动速度',
  speedValue: '英雄的 {n} 倍',
  flying: '飞行',
  yes: '是',
  resists: '抗性',
  immune: '免疫',
  experienceValue: '{n}（到 {level} 级）',
  none: '无',
  byDepth: '各层数值',
  weapon: '武器',
  accuracy: '精准',
  anyScroll: '随机一种卷轴',
  anyPotion: '随机一种药剂',
  anyWeapon: '随机一件武器',
  gold: '{n} 金币',
  variant:
    '{base}的稀有变种。只会出现在进层以后陆续来的怪物里：本该来的{base}有 {chance} 的概率换成它。',
  hasVariant: '稀有变种：{variant}。',
  bleed: '每次打中有 {chance} 的概率附加{effect}状态，强度等于这一下的伤害。',
  steal:
    '它手里没东西时，打中会偷走你一样没装备的东西并逃跑：整叠一起拿走，也可能是整个袋子连同里面的东西。杀死它会掉出来。',
  fleeGold: '它逃跑时，每挨一次武器攻击掉 {n} 金币。',
  blind: '偷到东西时还会给你附加{effect}状态 {turns} 回合。',
  batHeal: '它造成多少伤害，自己就回复多少生命，不超过生命上限。',
  enraged: '生命低于 {health} 时被激怒，伤害变为 {damage}。激怒时它会耽搁一回合。',
  poison:
    '每次打中有 {chance} 的概率附加{effect}状态 {turns} 回合。之后它后退并在身后结网，直到状态结束或无路可退。',
  burn: '每次打中有 {chance} 的概率附加{effect}状态，最多 {burn} 回合。可能提前熄灭，生命越少越容易熄；站进水里会熄灭。',
  frost: '被冰冻时受到 {damage} 伤害。',
  disarm: '每次打中有 {chance} 的概率把你手里的武器打落在脚下。{knuckles}和被诅咒的武器打不掉。',
  paralyse: '每次打中有 {chance} 的概率附加{effect}状态 {turns} 回合。',
  charm:
    '每次打中有 {chance} 的概率附加{effect}状态 {turns} 回合。期间不能近战打这只怪物，投掷和法杖照常。',
  blink:
    '看得见要去的地方、距离又超过 {n} 格时，它直接瞬移过去。瞬移不花时间，落到你身边能马上出手。之后要走 {steps} 步才能再次瞬移。',
  keepAway: '它打不了相邻的格子，只从远处射击，并且躲着你走。',
  cripple: '每次打中有 {chance} 的概率附加{effect}状态 {turns} 回合。',
  splash: '用武器打它时酸液反溅到你身上，伤害在零到你这一下的伤害之间。',
  gas: '每次用武器打中它，它都放出麻痹气体。',
  explosion: '死时爆开，对周围一圈的角色（包括你）造成 {damage} 伤害。护甲能挡掉一部分。',
  split:
    '武器打中后它没死、也不是只剩一丝生命时，只要旁边有空格，它就分成两只，平分剩下的生命。{burning}和{poison}状态会带到分出来的那只。',
  shamanZap:
    '隔开距离时放闪电：伤害 {damage}（你站在水里时 {wet}），护甲挡不住，每次 {time} 回合，打中你的概率 {hit}。紧挨着时不放闪电，只用近战。',
  warlockZap:
    '隔开距离时发射暗影箭：伤害 {damage}，护甲挡不住，每次 {time} 回合，打中你的概率 {hit}。紧挨着时只用近战。',
  weaken: '暗影箭命中时有 {chance} 的概率附加{effect}状态 {turns} 回合。',
  gaze: '它只会用死亡凝视攻击：伤害 {damage}，护甲挡不住，每次 {time} 回合，打中你的概率 {hit}。光束可能打中沿线所有角色，包括别的怪物和角色。',
  curse:
    '它每行动一次回复 {n} 生命：攻击或站着时每回合一次，移动时每 {turns} 回合一次。打中时如果你身后的格子空着，会把你推过去。它死后原地变回{ghost}。',
  mimicGold: '每次打中有 {chance} 的概率把你身上 {share} 的金币打落在地。',
  statueHit:
    '受到伤害、被施加{terror}或{amok}状态、或者被{lullaby}催眠以前，它一动不动。伤害、攻击速度和精准取决于手里那件带附魔的武器。',
  whereStatue: '守在{room}里。',
  wherePiranha: '生活在{room}的水里，离开水就死。',
  whereWraith: '打开坟墓时，你上下左右的空格各出现一只；翻到带诅咒物品的遗骸时，在遗骸处出现一只。',
  whereMimic:
    '有些宝箱其实是它：第 {from} 层起的普通宝箱；{treasury}里的宝箱有时也是（第 {first} 层也可能）；第 {king} 层的{ratKing}里有一个。死后掉出宝箱里原有的东西。',
  whereFetid: '接下{ghost}要{skull}的任务后，在那一层下一次杀死{rat}、{gnoll}或{crab}时出现。',
  whereCurse: '你答应帮{ghost}解除诅咒时，幽灵原地变成它。',
  ifLevel: '英雄不超过 {level} 级时',
  ifSkeletonWeapon: '英雄不超过 {level} 级时',
  ifStatueWeapon: '就是它手里那件武器',
  ifRose: '只在{ghost}要{rose}的任务中；这是首杀的概率，之后递增到必掉',
  ifImp: '只在{imp}要你猎杀这种怪物、任务没完成时',
  onHit: '打中时',
  source: {
    Electricity: '电击（{wand}、{shock}、{potential}和{trap}）',
    ToxicGas: '毒气',
    Sleep: '催眠',
  },
  aboutFigures: '数值说明',
  introDuration: '持续时间按没戴{ring}算，戴着时有些会缩短。',
  statueDrop: '掉落它手里那件武器（概率见上表）。',
  ifSkull: '它只在接下{ghost}要{skull}的任务后出现',
  statueTable:
    '表里是没升级过的数值；雕像有 {chance} 的概率拿着升级过的武器，伤害更高。按本局已出现过 {count} 瓶{potion}算。',
  betweenRows: '只列一部分层数，其余和相邻的行相近。',
  healthStep: '每深一层生命多 {n}。',
  pieces: '{n} 个',
  enchantEffect: '{name}附魔的效果',
  hitRow: '命中率',
  hitValue: '第 {depth} 层：它打中你 {hitsYou}，你打中它 {youHit}',
  floors: '出现层数',
  sameAsBase: '这里没列出的数值和{base}相同。',
  sameDrops: '掉落和{base}相同。',
  skeletonWeapon:
    '从几次抽取里取升级最少的一件，力量需求接近你的更常见。按本局已出现过 {count} 瓶{potion}算。',
  splitChance: '分裂过 {times} 次的蝇群掉{potion}的概率依次是 {list}。',
} satisfies WikiTranslation<typeof en>;
