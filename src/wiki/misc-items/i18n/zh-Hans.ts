import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    '饥饿开局结算一次，之后每 {interval} 回合结算一次（{rogue}每 {rogueInterval} 回合），每次增加 {step}。到 {hungry} 感到饿，到 {starving} 挨饿。挨饿后每次结算有 {chance} 的概率掉 {damage} 点生命。',
  eating: '吃任何一种食物都花 {eat} 回合。',
  seeds: {
    title: '种子和植物',
    use: '把种子扔出去，或花 {turns} 回合种在脚下，就长出植物。刚长出的植物不会立刻起作用，即使脚下正站着生物：要在这之后有生物踩上那一格或物品落上去才行，种在自己脚下的要走开再踩回来。植物在地面行走的生物或物品碰到它时起作用一次，然后枯萎。飘浮和飞行的生物从上面经过不会触发。',
    alchemy:
      '往{pot}里放进至少三颗种子可以炼出药剂。得到随机药剂的概率是种子总数分之一（三颗时 {random}）；否则按各种种子的数量比例决定是哪一种。',
    grass:
      '没戴{ring}时，踩倒{grass}有 {chance} 的概率掉出一颗随机种子。升级过的戒指提高这个概率，负等级的戒指让种子和露珠都不掉。在“{noHerbalism}”挑战里什么都不掉。',
    warden:
      '{warden}踩到植物会得到{barkskin}，强度是生命上限的三分之一（向下取整）；植物枯萎时还可能留下种子（{seed}）或露珠（{dew}）。踩倒{grass}也得到同样强度的{barkskin}。',
    common:
      '种子每颗卖 {price}。随机出现的种子是某一种的概率为 {chance}（不会是{rotberry}）；普通楼层每层捡到指定一种的概率约 {found}。',
    shop: '{shopkeeper}被植物的火、寒气或气体波及就会离开，货物消失。',
  },
  restores: '减少饥饿',
  points: '{points} 点',
  warriorMage:
    '吃下面任何一种食物时，{warrior}还会回复 {heal} 点生命，{mage}的法杖各回复一次充能。',
  perFloor:
    '每个普通楼层会放一份食物，这一份是这种食物的概率为 {chance}。上面的捡到概率是生成很多局数出来的，和它略有出入。在“{noFood}”挑战里食物会变成金币。',
  alchemy: '三颗这种种子放进{pot}，得到{potion}的概率是 {chance}。',
  alchemyRotberry:
    '一颗腐莓种子配两颗别的种子放进{pot}，得到{potion}的概率是 {chance}。它是任务物品，炼掉就交不了任务。',
  startsWith: '每个英雄开局都带一个。',
  unsellable: '不能卖：{list}。',
  kept: '用{ankh}复活时保留：{list}。',
  poisonByDepth: '中毒造成的伤害随层数变：',
  poisonByHealth: '中毒造成的伤害随生命上限变：',
  head: {
    effect: '发生什么',
    maxHealth: '生命上限',
    pile: '一堆金币的数量',
    healed: '回复生命',
    drops: '瓶里的露珠数',
    healedShare: '回复（占生命上限）',
    class: '职业',
    ways: '二选一',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: '没有别的效果',
    upTo: '{buff}，最多 {turns}',
    heal: '回复生命上限的 {percent}',
    cure: '解除{list}',
    barkskin: '{buff}（强度是生命上限的 {percent}，每回合减弱）',
  },
  rules: '通用规则',
  found: {
    normal: '普通楼层',
    depth: '第 {list} 层',
    depths: '第 {list} 层',
    others: '其余各层',
    about: '{where}约 {chance}',
    sure: '{where}一定有',
  },
  bagSlot: '袋子本身占背包一格。',
  slots: '格数',
  holds: '能放：{list}。',
  byHealthPoison: '生命上限越高越久',
  byHealthBarkskin: '强度随生命上限',
  byDepth: '层数越深越久',
  bombSurvivor: '没被炸死时',
  tomeFury: '生命很低时选了狂战士',
  untilMoved: '站着不动期间',
  wardenAnyPlant: '守望者踩到任意植物',
  ChargrilledMeat: {
    '1': '由{meat}烤成：掉在火里的肉一定烤熟。你{burning}时，每回合从背包最外层（不含袋子里面）随机挑一件，挑中肉才烤熟。',
  },
  OverpricedRation: {
    '1': '在“{noFood}”挑战里，商店把它换成金币。',
  },
  FrozenCarpaccio: {
    '1': '由{meat}冻成：地上的肉遇到寒气一定冻住。你被{frost}时，从背包最外层（不含袋子里面）随机挑一件，挑中肉才冻住。',
  },
  MysteryMeat: {
    '1': '生吃可能有害。烤过变成{grilled}，冻过变成{carpaccio}，这两种都没有害处。',
  },
  Firebloom: {
    Seed: {
      '1': '在所在格子点火，踩到的生物会{burning}，最多 {burnTurns} 回合。火会蔓延到能烧的东西上。',
    },
  },
  Icecap: {
    Seed: {
      '1': '冰冻自己和周围不挡视线的格子（最多 {cells} 格）：那里的生物{frost} {frostTurns} 回合，受到伤害会提前解除。还会灭火，把地上的{meat}冻成{carpaccio}。',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': '让踩到它的生物{poisoned}。物品碰到它只会让它枯萎。',
    },
  },
  Dreamweed: {
    Seed: {
      '1': '生物踩到时放出会扩散的气体，里面的人{vertigo} {vertigoTurns} 回合。物品碰到它不会触发气体。',
    },
  },
  Sungrass: {
    Seed: {
      '1': '踩到的生物得到{herbal}：每 {every} 回合回复生命上限的 {healPercent}，移动或回满后结束。',
    },
  },
  Earthroot: {
    Seed: {
      '1': '踩到的生物得到{herbalArmor}，不移动就一直有。对英雄来说它能挡下攻击伤害，总量是生命上限的 {blockPercent}；挡不住中毒和火焰，对怪物不起作用。',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': '把踩到它的生物传送到本层的随机位置，对怪物同样有效。',
      '2': '在{floor5}、{floor10}、{floor15}、{floor20}、{floor21}、{floor25}和最后一层传送不了。',
    },
  },
  Rotberry: {
    Seed: {
      '1': '是{wandmaker}的任务物品，带回种子换一根法杖。捡起它时本层所有怪物都会朝你过来。',
      '2': '长出的植物被碰到时放出毒气、重新掉出种子，踩到它的生物{roots} {rootsTurns} 回合。',
    },
  },
  IronKey: {
    '1': '打开拾到它那一层的锁着的门。有{vault}、{library}、{laboratory}、{crypt}、{treasury}、{statue}、{armory}的楼层会放一把；{pit}里的那把在遗骸中，用来出去。',
    '2': '{floor10}首领竞技场的门也锁着，钥匙在竞技场前面房间的宝箱里。',
  },
  GoldenKey: {
    '1': '打开同一层的上锁的宝箱或水晶宝箱。{vault}里放的是上锁的宝箱或水晶宝箱时才有这把钥匙，有的{vault}直接把东西摆在基座上。有两个水晶宝箱时钥匙也只有一把，只能开其中一个。',
  },
  SkeletonKey: {
    '1': '由首领掉落，打开首领层通往下一层的锁。',
  },
  Keyring: {
    '1': '拾到的钥匙会自动放进去。',
    '2': '用{ankh}复活时，钥匙环和里面的钥匙一起丢失。',
  },
  ScrollHolder: {
    '1': '你着火时，里面的卷轴不会被烧掉。',
    '2': '在“{noScrolls}”挑战里，商店把它换成金币。',
  },
  SeedPouch: {
    '1': '买下时背包里的种子会移进去，以后拾到的也自动放进去。',
    '2': '在“{noHerbalism}”挑战里，商店把它换成金币。',
  },
  WandHolster: {
    '1': '里面的法杖照常充能。',
  },
  CorpseDust: {
    '1': '{wandmaker}要的东西，带回去可以从两根法杖里选一根。它在本层的遗骸里。',
    '2': '它带诅咒：打开装着它的遗骸会放出一只{wraith}；没有地方出现时，扣掉当前生命的 {curseDamage}。',
  },
  PhantomFish: {
    '1': '{wandmaker}要的东西，带回去可以从两根法杖里选一根。它藏在本层的水里。',
    '2': '也可以吃掉它，得到 {invisibilityTurns} 回合的{invisibility}，但任务物品就没有了。',
  },
  DriedRose: {
    '1': '{ghost}要的东西，带回去可以换一把武器或一件护甲。接下任务后，在那一层杀{rat}、{gnoll}、{crab}时会有一只掉出它，最多杀 {maxKills} 只。',
  },
  RatSkull: {
    '1': '{ghost}要的东西，带回去可以换一把武器或一件护甲。接下任务后，在那一层杀{rat}、{gnoll}或{crab}会引来{fetidRat}，它会掉出这个头骨。',
  },
  Pickaxe: {
    '1': '{blacksmith}交代任务时借给你，完成时收回。用它挖洞穴墙上的暗金矿脉，每次花 {mineTurns} 回合（含捡起），增加 {mineHunger} 点饥饿。',
    '2': '它也能当武器装备，伤害 {damage}，需要 {strength} 点力量。另一种任务要你用它杀死一只{bat}，让它沾上血。',
  },
  DarkGold: {
    '1': '{blacksmith}要暗金矿时，带 {wanted} 块和{pickaxe}交给对方，多出来的也全部收走。回报是重铸一次：选两件同一种物品，等级高的那件升级一次，另一件消失。两件都要已鉴定、没有诅咒、不是负等级。',
  },
  DwarfToken: {
    '1': '接下{imp}的任务后，指定的{golem}或{monk}会掉出它。杀{golem}的任务要 {golems} 个，杀{monk}的任务要 {monks} 个。',
    '2': '奖励是一枚 +{rewardLow} 或 +{rewardHigh} 但带诅咒的戒指。只会收走一个徽记，剩下的留在背包里。',
  },
  Amulet: {
    '1': '它在{lastFloor}。拾起后可以直接用它结束游戏，也可以一路爬回第一层从楼梯离开。',
  },
  Ankh: {
    '1': '快死时，装满的{vial}会先自动喝掉；否则会问你要不要用{ankh}。复活时生命全满，饥饿值从零开始，保留已装备的物品，以及任务物品等特殊物品（{rotberry}除外）。其余全部丢失：所有金币、当前这一级的经验，还有背包里的袋子和袋里的东西，所以{keyring}里的钥匙也一起丢掉。装备上的诅咒解除。',
    '2': '在普通楼层，你回到本层入口，怪物重置。随{keyring}丢掉的钥匙不会再出现，本层靠它们开的锁着的门和宝箱就再也打不开了。在首领层整层重新生成，你也从入口开始。',
  },
  ArmorKit: {
    '1': '{king}掉落。使用花 {useTurns} 回合，做成的职业护甲保留原护甲的力量需求、防御和刻印，并能使用职业技能。',
    '2': '防御按使用那一刻的数值固定下来：用在损坏的护甲上，做成的职业护甲会一直保持降低后的防御。损坏的护甲最好先修好再用。',
  },
  Bomb: {
    '1': '在落点爆炸，伤到落点和周围格子里的生物（包括你自己），并毁掉能烧的东西。受了伤而没死的生物{paralysis} {paralysisTurns} 回合。护甲能减轻伤害，伤害全被挡掉时不会{paralysis}。炸到{shopkeeper}，对方会离开，货物消失。',
    '2': '一次能找到 {quantity} 个。',
    '3': '在{armory}里能找到，普通楼层随机出现的物品里也有它（地上或宝箱里）。下表是对没有护甲的生物的伤害。',
  },
  Dewdrop: {
    '1': '走上去就拾起并立即生效：回复生命。如果生命是满的、又带着没装满的{vial}，就收进瓶里。',
  },
  DewVial: {
    '1': '每局正好出现一个，放在{firstFloor}到{vialFloor}中某一层的地上。最多装 {size} 颗露珠；花 {useTurns} 回合喝一次，倒空，攒得越多，每颗回得越多。装满时，在你将要死亡时自动喝掉。',
    '2': '回复的生命向上取整。',
  },
  Gold: {
    '1': '拾起后直接记入钱数，在商店花。',
  },
  Honeypot: {
    '1': '扔出或打碎，放出一只帮你打怪的{bee}。它每行动一次掉一点生命，活不长。',
    '2': '{garden}里有 {inGarden} 的概率放着一个。普通楼层随机出现的物品里也有它（地上或宝箱里）。',
  },
  LloydsBeacon: {
    '1': '花 {useTurns} 回合设置，记下脚下的位置；之后可以回到那里，隔层也行。返回后记号清掉，信标还能再设。',
    '2': '在首领层、或者身边紧挨着生物时用不了。',
  },
  TomeOfMastery: {
    '1': '英雄阅读后获得一个专精，要花 {turns} 回合；失明时读不了。再得到一本可以改选另一个。',
    '2': '已经拿到该职业精通徽章的英雄，开局就带一本。{tengu}也会掉落一本；但有徽章而还没选专精时不掉。',
    '3': '生命不高于 {furyBelow} 时选{berserker}，会立刻狂暴。',
  },
  Torch: {
    '1': '花 {useTurns} 回合点燃，得到{light}，持续 {lightTurns} 回合：至少能看 {viewDistance} 格。恶魔大厅越往下看得越近，在那里很有用。恶魔大厅除商店层和首领层外，每层放一支。',
  },
  Weightstone: {
    '1': '花 {useTurns} 回合用在近战武器或回旋镖上，二选一：精准提高 {accuracy}，或每次攻击用时减少 {delay}。同时修复武器的耐久；再用一次会替换原来的选择。',
  },
  grassDew:
    '没戴{ring}时，踩倒{grass}有 {chance} 的概率掉出露珠。升级过的戒指提高这个概率，负等级的戒指让露珠不掉。在“{noHerbalism}”挑战里也什么都不掉。',
} satisfies WikiTranslation<typeof en>;
