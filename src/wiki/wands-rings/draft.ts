// 法杖和戒指页面上新写的文字。

import type { Draft } from '../core/draft-format';

export const draft = {
  allRings: {
    en: 'All rings',
    'zh-Hans': '戒指通用',
  },
  looks: {
    en: 'Looks before you identify them (shuffled every game)',
    'zh-Hans': '未鉴定时的外观（每局重新分配）',
  },
  charges: {
    en: 'Charges',
    'zh-Hans': '充能上限',
  },
  recharge: {
    en: 'Turns per charge',
    'zh-Hans': '回一次充能的回合',
  },
  mageRecharge: {
    en: 'Turns per charge (mage)',
    'zh-Hans': '回一次充能的回合（法师）',
  },
  uses: {
    en: 'Uses before it breaks',
    'zh-Hans': '几次施放后损坏',
  },
  wornTurns: {
    en: 'Turns worn before it breaks',
    'zh-Hans': '戴几回合后损坏',
  },
  never: {
    en: 'Never',
    'zh-Hans': '不会损坏',
  },
  melee: {
    en: 'Melee damage',
    'zh-Hans': '近战伤害',
  },
  notSold: {
    en: 'Shops do not sell wands or rings.',
    'zh-Hans': '商店不出售法杖和戒指。',
  },
  share: {
    en: 'Share of random wands',
    'zh-Hans': '在随机生成的法杖里占',
  },
  onTarget: {
    en: 'Damage',
    'zh-Hans': '对目标伤害',
  },
  jump: {
    en: 'Damage after a jump',
    'zh-Hans': '跳到旁边时伤害',
  },
  water: {
    en: 'Damage in water',
    'zh-Hans': '目标在水里时',
  },
  range: {
    en: 'Range (tiles)',
    'zh-Hans': '射程（格）',
  },
  oneTarget: {
    en: 'One target',
    'zh-Hans': '穿过一个',
  },
  twoTargets: {
    en: 'Two targets',
    'zh-Hans': '穿过两个',
  },
  threeTargets: {
    en: 'Three targets',
    'zh-Hans': '穿过三个',
  },
  burning: {
    en: 'Burning (turns)',
    'zh-Hans': '燃烧回合（最多）',
  },
  radius: {
    en: 'Radius (tiles)',
    'zh-Hans': '范围（格）',
  },
  centerDamage: {
    en: 'Damage at centre',
    'zh-Hans': '中心伤害',
  },
  edgeDamage: {
    en: 'Damage at edge',
    'zh-Hans': '边缘伤害',
  },
  paralysisChance: {
    en: 'Paralysis at centre',
    'zh-Hans': '中心麻痹概率',
  },
  poisonTotal: {
    en: 'Total damage',
    'zh-Hans': '总伤害',
  },
  effectTurns: {
    en: 'Turns',
    'zh-Hans': '持续回合',
  },
  actionTime: {
    en: 'Turns per one-turn action at first',
    'zh-Hans': '刚中时一回合的动作要花',
  },
  sheep: {
    en: 'Sheep',
    'zh-Hans': '羊的只数',
  },
  sheepTurns: {
    en: 'Sheep last (turns)',
    'zh-Hans': '羊存在的回合',
  },
  blinkDistance: {
    en: 'Distance (tiles)',
    'zh-Hans': '最远传送（格）',
  },
  reachDistance: {
    en: 'Reach (tiles)',
    'zh-Hans': '最远够到（格）',
  },
  accuracy: {
    en: 'Accuracy',
    'zh-Hans': '精准',
  },
  evasion: {
    en: 'Evasion',
    'zh-Hans': '闪避',
  },
  actionCost: {
    en: 'Time each action takes',
    'zh-Hans': '每个动作花的时间',
  },
  regenTurns: {
    en: 'Turns per health point',
    'zh-Hans': '自然回复一点生命的回合',
  },
  hungerRate: {
    en: 'Hunger speed',
    'zh-Hans': '饥饿增长速度',
  },
  wake: {
    en: 'A sleeping enemy wakes (per turn)',
    'zh-Hans': '睡着的敌人醒来（每回合）',
  },
  spot: {
    en: 'A wandering enemy spots you (per turn)',
    'zh-Hans': '游荡的敌人发现你（每回合）',
  },
  noRingOf: {
    en: '{label}, without the ring: {value}',
    'zh-Hans': '{label}，不戴时：{value}',
  },
  noRing: {
    en: 'Without the ring: {value}',
    'zh-Hans': '不戴时：{value}',
  },
  powerBonus: {
    en: 'Wand level change',
    'zh-Hans': '法杖强度变化',
  },
  resist: {
    en: 'Chance to resist',
    'zh-Hans': '抵抗概率',
  },
  debuffTime: {
    en: 'Debuff duration',
    'zh-Hans': '负面状态时长',
  },
  seed: {
    en: 'Seed',
    'zh-Hans': '掉种子',
  },
  dew: {
    en: 'Dewdrop',
    'zh-Hans': '掉露水',
  },
  recharging: {
    en: 'Wands in the backpack recharge too. A mage recharges faster the higher the wand’s level.',
    'zh-Hans': '背包里的法杖也会充能。法师的法杖等级越高，充能越快。',
    rules: { files: ['logic/items/wands/Wand.ts'], digest: '06cdc92ef12a' },
  },
  generatedWand: {
    en: 'A randomly generated wand is +{a} ({zero}), +{b} ({one}) or +{c} ({two}).',
    'zh-Hans': '随机生成的法杖是 +{a}（{zero}）、+{b}（{one}）或 +{c}（{two}）。',
    rules: { files: ['logic/items/wands/Wand.ts'], digest: '06cdc92ef12a' },
  },
  meleeRule: {
    en: 'Only the mage can equip a wand as a melee weapon.',
    'zh-Hans': '只有法师能把法杖当近战武器装备。',
    rules: {
      files: ['logic/items/wands/Wand.ts', 'logic/items/KindOfWeapon.ts'],
      digest: '627fee09b7ea',
    },
  },
  mergeExample: {
    en: 'For example +{a} and +{b} make +{result}.',
    'zh-Hans': '例如 +{a} 和 +{b} 合成 +{result}。',
    rules: { files: ['logic/items/wands/Wand.ts'], digest: '06cdc92ef12a' },
  },
  slowness: {
    en: 'The more turns are left, the slower the target is. It speeds up again as the effect wears off, so the “half speed” in the game’s description is not accurate. Zapping again adds to the time left.',
    'zh-Hans':
      '剩下的回合越多，目标越慢，快结束时接近正常速度，所以游戏说明里的“一半速度”并不准确。再次施放会把时间加在剩余时间上。',
    rules: {
      files: [
        'logic/actors/buffs/Slow.ts',
        'logic/actors/Char.ts',
        'logic/items/wands/WandOfSlowness.ts',
      ],
      digest: '9a2598dd33eb',
    },
  },
  amok: {
    en: 'Zapping again adds to the time left.',
    'zh-Hans': '再次施放会把时间加在剩余时间上。',
    rules: { files: ['logic/items/wands/WandOfAmok.ts'], digest: 'fd5a947e35ba' },
  },
  flock: {
    en: 'Sheep cannot be killed, block sight, and set off traps under them. There may be fewer in tight spaces.',
    'zh-Hans': '羊打不死，会挡住视线，放下时会踩响脚下的陷阱。地方窄时放出的羊会少一些。',
    rules: { files: ['logic/items/wands/WandOfFlock.ts'], digest: '5a7bc043d4e1' },
  },
  ringBreak: {
    en: 'Rings of +{from} or higher wear out while worn. A broken ring works as +{broken}.',
    'zh-Hans': '+{from} 及以上的戒指戴着时会磨损。损坏的戒指按 +{broken} 起作用。',
    rules: { files: ['logic/items/rings/Ring.ts', 'logic/items/Item.ts'], digest: '600d5b8b9357' },
  },
  stackAdd: {
    en: 'Two of this ring add their levels together. Two +{one} give {value}.',
    'zh-Hans': '戴两枚时等级相加。两枚 +{one} 合起来是 {value}。',
    rules: { files: ['logic/actors/hero/Hero.ts'], digest: '22e1aace6396' },
  },
  stackSatiety: {
    en: 'Two of this ring add their levels together. Two +{one} give {value}.',
    'zh-Hans': '戴两枚时等级相加。两枚 +{one} 合起来是 {value}。',
    rules: { files: ['logic/actors/buffs/Hunger.ts'], digest: '14137d7507d1' },
  },
  stackMending: {
    en: 'Two of this ring add their levels together. Two +{one} give {value}.',
    'zh-Hans': '戴两枚时等级相加。两枚 +{one} 合起来是 {value}。',
    rules: { files: ['logic/actors/buffs/Regeneration.ts'], digest: '5014b54d044d' },
  },
  haste: {
    en: 'It does not make wands recharge or hunger grow any faster per turn.',
    'zh-Hans': '它不会让法杖按回合充能变快，也不会让每回合的饥饿变快。',
    rules: { files: ['logic/actors/hero/Hero.ts'], digest: '22e1aace6396' },
  },
  shadows: {
    en: 'The table is for an enemy {distance} tiles away that can see you and does not fly. Closer enemies notice more easily.',
    'zh-Hans': '表中按敌人离你 {distance} 格、看得见你、不会飞来算。离得越近越容易发现你。',
    rules: { files: ['logic/actors/mobs/AiState.ts'], digest: 'b858799a301e' },
  },
  elementsSources: {
    en: 'Resisted sources:',
    'zh-Hans': '可抵抗的来源：',
    rules: { files: ['logic/items/rings/RingOfElements.ts'], digest: '35cd988b0c62' },
  },
  fromAvalanche: {
    en: 'at the centre; lower further out',
    'zh-Hans': '落点中心；离中心越远概率越低',
    rules: { files: ['logic/items/wands/WandOfAvalanche.ts'], digest: 'd234758b451b' },
  },
  missileCharges: {
    en: 'Charges ({wand})',
    'zh-Hans': '充能上限（{wand}）',
  },
  missileAt: {
    en: '+{base} {wand} damage',
    'zh-Hans': '+{base} {wand}伤害',
  },
  battlemage: {
    en: '{name} bonus',
    'zh-Hans': '{name}额外伤害',
  },
  disenchant: {
    en: 'Disenchant (only when upgraded): the {wand} is destroyed and another wand gains one level. It takes {turns}.',
    'zh-Hans': '分解（强化过才有）：{wand}消失，选中的另一根法杖升一级。花 {turns}。',
    rules: { files: ['logic/items/wands/WandOfMagicMissile.ts'], digest: '6ce08ab2bfe7' },
  },
  lightning: {
    en: 'Lightning jumps to a random character next to the one it hit, and keeps jumping while there is someone new and damage left, dealing less each time. That can include you. Characters standing in water take double damage, unless they fly. A {ring} can resist it.',
    'zh-Hans':
      '闪电打中后会跳到紧挨着的一个随机角色身上，只要旁边还有没打过的、伤害还没减到零就继续跳，伤害逐次减小，也会跳到你身上。站在水里的角色受到双倍伤害，会飞的除外。{ring}可以抵抗它。',
    rules: { files: ['logic/items/wands/WandOfLightning.ts'], digest: '05b25a8ab591' },
  },
  disintegration: {
    en: 'The ray passes through everyone in its path within range, and each extra character makes it stronger for all of them. It destroys doors and signs and flattens tall grass. A {ring} does not change its range.',
    'zh-Hans':
      '射线穿过射程内路上的所有角色，穿过的越多，每个人受到的伤害越高。它会摧毁门和告示牌，压平高草。{ring}不改变射程。',
    rules: { files: ['logic/items/wands/WandOfDisintegration.ts'], digest: '8261a7e4a6ab' },
  },
  firebolt: {
    en: 'It also sets the tile it lands on and flammable tiles on the way on fire. {burning} lasts up to {turns}; it may go out early, and water puts it out.',
    'zh-Hans':
      '落点和沿途可燃的格子会起火。{burning}最多持续 {turns}，可能提前熄灭，进水也会熄灭。',
    rules: {
      files: ['logic/items/wands/WandOfFirebolt.ts', 'logic/actors/buffs/Burning.ts'],
      digest: 'd2f2976a451f',
    },
  },
  power: {
    en: 'It changes damage, duration and range of wands (not charges or recharge, not melee damage, and not the range of {wand}). A wand’s effect never drops below +{base}.',
    'zh-Hans':
      '它改变法杖的伤害、持续时间和范围（不改变充能和充能速度、近战伤害，也不改变{wand}的射程）。法杖效果最低按 +{base} 算。',
    rules: { files: ['logic/items/wands/Wand.ts'], digest: '06cdc92ef12a' },
  },
  detection: {
    en: 'Putting it on searches once. With two rings only the higher positive level counts, and negative levels add up.',
    'zh-Hans': '戴上时会顺便搜索一次。两枚正等级只取较高的一枚，负等级相加。',
    rules: { files: ['logic/actors/hero/HeroSearch.ts'], digest: '1c3a2469df42' },
  },
  haggler: {
    en: 'Shop prices are multiplied by {factor}; what you get for selling is unchanged. It cannot be upgraded and never breaks.',
    'zh-Hans': '商店的买价变成原来的 {factor}，卖价不变。不能强化，也不会损坏。',
    rules: {
      files: ['logic/items/trade.ts', 'logic/items/rings/RingOfHaggler.ts'],
      digest: 'fd61db2325a9',
    },
  },
  elements: {
    en: 'Resisting is not immunity: when it happens, a hit of {amount} does {damage} instead. The duration column only affects sources that take this ring into account, among them {list}. Fixed durations, such as the paralysis from {avalanche}, stay the same.',
    'zh-Hans':
      '抵抗不是免疫：抵抗成功时，原本 {amount} 点的伤害变成 {damage}。时长一列只影响会把这枚戒指算进去的来源，涉及{list}。固定时长的来源（例如{avalanche}的麻痹）不变。',
    rules: {
      files: ['logic/items/rings/RingOfElements.ts', 'logic/actors/Char.ts'],
      digest: '90606428d544',
    },
  },
  allWands: {
    en: 'All wands',
    'zh-Hans': '法杖通用',
  },
  selfCondition: {
    en: 'when the effect lands on yourself',
    'zh-Hans': '打中自己时',
  },
  searchRadius: {
    en: 'Search radius in tiles (searching and walking)',
    'zh-Hans': '搜索范围（格，主动搜索和走动时都是）',
  },
  noticeChance: {
    en: 'Chance per hidden tile while walking, compared with no ring',
    'zh-Hans': '走动时每个暗门、陷阱格被发现的概率（相对不戴）',
  },
  herbalism: {
    en: 'Chances each time tall grass is trampled. A ring with a negative level stops both drops, cursed or not; a cursed ring with a positive level still raises them. Some challenges stop the drops altogether.',
    'zh-Hans':
      '每踩倒一格高草时的概率。负等级的戒指让两样都不再掉落，和是否受诅咒无关；受诅咒但等级为正的戒指照样提高概率。有的挑战下本来就不掉。',
    rules: { files: ['logic/levels/features/HighGrass.ts'], digest: '7cdf0a9c7534' },
  },
  grassWall: {
    en: 'Tall grass tiles: hitting a long wall',
    'zh-Hans': '高草格数：打在一整面墙前',
  },
  grassTarget: {
    en: 'Tall grass tiles: hitting a character in the open',
    'zh-Hans': '高草格数：打中空旷处的角色',
  },
  selfZap: {
    en: 'Aiming at a wall or anything else you cannot walk into right next to you (not a closed door) makes the bolt stop on yourself. Each wand says what that does.',
    'zh-Hans':
      '瞄准紧挨着自己的墙或其他走不进去的东西（关着的门不算），弹道会停在自己身上。各法杖的结果见各条。',
    rules: {
      files: ['logic/items/wands/Wand.ts', 'logic/mechanics/Ballistica.ts'],
      digest: 'ef7588f4575d',
    },
  },
  selfHit: {
    en: 'Aiming at an adjacent wall: it hits you.',
    'zh-Hans': '瞄准紧挨着的墙时：打中自己。',
    rules: {
      files: [
        'logic/mechanics/Ballistica.ts',
        'logic/items/wands/WandOfMagicMissile.ts',
        'logic/items/wands/WandOfFirebolt.ts',
        'logic/items/wands/WandOfPoison.ts',
        'logic/items/wands/WandOfSlowness.ts',
      ],
      digest: 'b5a46b070d4a',
    },
  },
  selfLightning: {
    en: 'Aiming at an adjacent wall: the lightning hits you and can jump on from you.',
    'zh-Hans': '瞄准紧挨着的墙时：闪电打中自己，并可能从你身上跳到别人。',
    rules: {
      files: ['logic/mechanics/Ballistica.ts', 'logic/items/wands/WandOfLightning.ts'],
      digest: 'baf429bee18e',
    },
  },
  selfAvalanche: {
    en: 'Aiming at an adjacent wall: the rocks fall around you and hit you.',
    'zh-Hans': '瞄准紧挨着的墙时：岩石落在你身边，你也会被砸中。',
    rules: {
      files: ['logic/mechanics/Ballistica.ts', 'logic/items/wands/WandOfAvalanche.ts'],
      digest: '5120beb26524',
    },
  },
  selfRegrowth: {
    en: 'Aiming at an adjacent wall: if you stand on floor or grass, tall grass grows under you and roots you.',
    'zh-Hans': '瞄准紧挨着的墙时：脚下是空地或草地时，从脚下长出高草并缠住你。',
    rules: {
      files: [
        'logic/mechanics/Ballistica.ts',
        'logic/items/wands/WandOfRegrowth.ts',
        'logic/actors/blobs/Regrowth.ts',
      ],
      digest: '4fe0c8e5dbf5',
    },
  },
  selfTeleport: {
    en: 'Aiming at an adjacent wall: you are teleported to a random place.',
    'zh-Hans': '瞄准紧挨着的墙时：把自己传送到随机位置。',
    rules: {
      files: ['logic/mechanics/Ballistica.ts', 'logic/items/wands/WandOfTeleportation.ts'],
      digest: '4541cc2accbb',
    },
  },
  selfAmok: {
    en: 'Aiming at an adjacent wall: you get {vertigo} (not Amok) for {turns}.',
    'zh-Hans': '瞄准紧挨着的墙时：你得到{vertigo}（不是狂乱），持续 {turns}。',
    rules: {
      files: [
        'logic/mechanics/Ballistica.ts',
        'logic/items/wands/WandOfAmok.ts',
        'logic/actors/buffs/Vertigo.ts',
      ],
      digest: 'c5644c815906',
    },
  },
  selfFlock: {
    en: 'Aiming at an adjacent wall: the sheep appear around you.',
    'zh-Hans': '瞄准紧挨着的墙时：羊出现在你周围。',
    rules: {
      files: ['logic/mechanics/Ballistica.ts', 'logic/items/wands/WandOfFlock.ts'],
      digest: '10b96ccb93cc',
    },
  },
  selfBlink: {
    en: 'Aiming at an adjacent wall: you stay where you are.',
    'zh-Hans': '瞄准紧挨着的墙时：你留在原地。',
    rules: {
      files: ['logic/mechanics/Ballistica.ts', 'logic/items/wands/WandOfBlink.ts'],
      digest: '313734d9295a',
    },
  },
  selfNothing: {
    en: 'Aiming at an adjacent wall: nothing happens, but a charge is spent.',
    'zh-Hans': '瞄准紧挨着的墙时：没有任何效果，充能照样消耗。',
    rules: {
      files: [
        'logic/mechanics/Ballistica.ts',
        'logic/items/wands/Wand.ts',
        'logic/items/wands/WandOfDisintegration.ts',
        'logic/items/wands/WandOfReach.ts',
      ],
      digest: '592b82520c80',
    },
  },
  teleport: {
    en: 'Upgrades do not change what the teleport does.',
    'zh-Hans': '强化不影响传送的效果。',
    rules: { files: ['logic/items/wands/WandOfTeleportation.ts'], digest: '522ae24a818a' },
  },
  wandBreak: {
    en: 'Only upgraded wands wear out. A broken wand keeps its charge limit, but its effects, melee damage and mage recharge speed fall back to +{base}; the range of {wand} stays.',
    'zh-Hans':
      '只有强化过的法杖会磨损。损坏的法杖充能上限不变，但效果、近战伤害和法师的充能速度退回 +{base}；{wand}的射程不变。',
    rules: {
      files: [
        'logic/items/wands/Wand.ts',
        'logic/items/Item.ts',
        'logic/items/wands/WandOfDisintegration.ts',
      ],
      digest: '2df152789050',
    },
  },
  zapTime: {
    en: 'Zapping takes {turns}, also when there is no charge left (nothing happens then). A bolt flies on past an empty tile until it hits a wall or something that blocks sight, such as a closed door or tall grass. Characters in the way stop it, except for {through}.',
    'zh-Hans':
      '施放花 {turns}，没有充能时施放也一样（没有效果）。瞄准空地时飞弹不会停下，会一直飞到撞上墙，或者碰到关着的门、高草这类挡视线的东西。路上的角色会把它挡下，{through}除外。',
    rules: {
      files: [
        'logic/items/wands/Wand.ts',
        'logic/mechanics/Ballistica.ts',
        'logic/items/wands/WandOfDisintegration.ts',
        'logic/items/wands/WandOfAvalanche.ts',
        'logic/items/wands/WandOfReach.ts',
      ],
      digest: 'c3a69fc650c6',
    },
  },
  merge: {
    en: 'Merge: with two wands of the same kind, the one you merge is used up and the one you pick gets the higher of the two levels plus one. Charges left in the used-up wand are lost. It takes {turns}.',
    'zh-Hans':
      '合并：有两根同种法杖时可以合并，点合并的那根被消耗，选中的那根变成两者中较高的等级再加一级。被消耗那根剩下的充能不会转过去。花 {turns}。',
    rules: { files: ['logic/items/wands/Wand.ts'], digest: '06cdc92ef12a' },
  },
  battlemageRule: {
    en: 'A {name} hitting with a wand first gains a charge (if the hit does damage and the wand is not full), then adds damage equal to the current charges, so nothing is added if the armor blocks the hit and there are no charges. With a full wand the extra damage still applies and the wand wears a little. The most extra damage equals the charge limit, so it is higher for {wand}.',
    'zh-Hans':
      '{name}用法杖打中敌人时，如果这一下有伤害且充能没满，先回复一点充能，再按当前充能数增加伤害；伤害被护甲挡到零且没有充能时就不增加。充能已满时照样增加伤害，同时消耗一点耐久。额外伤害最多等于充能上限，所以{wand}的上限更高。',
    rules: { files: ['logic/actors/hero/Hero.ts'], digest: '22e1aace6396' },
  },
  regrowth: {
    en: 'Plain floor along the way turns to grass. Tall grass spreads from where the bolt ends if that tile is floor or grass, and whoever stands in it gets the {roots} effect. How much grows depends on the walls around.',
    'zh-Hans':
      '沿途的空地长出草。如果落点是空地或草地，会从那里向外长出高草，站在里面的角色会被{roots}。长多少和周围的墙有关。',
    rules: {
      files: ['logic/items/wands/WandOfRegrowth.ts', 'logic/actors/blobs/Regrowth.ts'],
      digest: '803065cc880f',
    },
  },
  avalanche: {
    en: 'The rocks fall where the bolt ends and hurt characters in the area, you included. Those who survive may be paralysed for {turns}; further damage can break it early. Damage and paralysis chance drop with distance from the centre. Every trap in the area is set off and tall grass is trampled.',
    'zh-Hans':
      '岩石落在飞弹停下的地方，范围里的角色都会受伤，包括你自己。活下来的可能麻痹 {turns}，再受伤时可能提前解除。离中心越远，伤害和麻痹概率越低。范围里的陷阱全部触发，高草被踏平。',
    rules: { files: ['logic/items/wands/WandOfAvalanche.ts'], digest: 'd234758b451b' },
  },
  blink: {
    en: 'You go as far as the bolt does, up to the distance below. If a character is in the way you stop next to it. Landing can set off a trap or drop you into a chasm.',
    'zh-Hans':
      '你会沿飞弹方向移动到它停下的地方，最远如下表。被角色挡住时停在它跟前。落地会触发陷阱，也可能掉进深坑。',
    rules: { files: ['logic/items/wands/WandOfBlink.ts'], digest: '55cccfacd70d' },
  },
  reach: {
    en: 'Tiles on the way have their traps set off and tall grass trampled, and open doors close. The first character met swaps places with you. The first pile of items stops it: loose items come to you; chests, tombs and remains are opened from afar; goods for sale, locked chests and crystal chests are left alone.',
    'zh-Hans':
      '沿途的格子会触发陷阱、踏平高草，开着的门会关上。遇到第一个角色就和它交换位置。遇到第一堆东西就停下：散放的物品会拿到手，宝箱、坟墓和遗骸被隔空打开，商品、上锁的箱子和水晶箱没有反应。',
    rules: { files: ['logic/items/wands/WandOfReach.ts'], digest: '4e87d1cc8d1e' },
  },
  satiety: {
    en: 'At +{stop} hunger stops growing; with levels adding up beyond that, it goes back down. Once you are starving the ring does nothing.',
    'zh-Hans':
      '合计到 +{stop} 时不再变饿；两枚合计超过它时饥饿会倒退。已经饿到极点时戒指不起作用。',
    rules: { files: ['logic/actors/buffs/Hunger.ts'], digest: '14137d7507d1' },
  },
  gasElectric: {
    en: 'toxic gas, lightning traps',
    'zh-Hans': '毒气、闪电陷阱',
    rules: {
      files: ['logic/items/rings/RingOfElements.ts', 'logic/levels/traps/LightningTrap.ts'],
      digest: '19e785232550',
    },
  },
  ringShare: {
    en: '{haggler} and {thorns} never appear at random. Each of the other {count} rings makes up {share} of random rings.',
    'zh-Hans': '{haggler}和{thorns}不会随机出现，另外 {count} 种在随机生成的戒指里各占 {share}。',
    rules: { files: ['content/item-chances.ts'], digest: 'c2b8cb371bc4' },
  },
  ringLevels: {
    en: 'A randomly found ring is {goodLevels} ({good}), or cursed at {badLevels} ({bad}). {haggler} and {thorns} are always +{fixed}. The quest reward from {imp} is higher but cursed. A cursed ring cannot be taken off until the curse is lifted, for example with {scroll}. Putting a ring on takes {turns}.',
    'zh-Hans':
      '随机找到的戒指是 {goodLevels}（{good}），或者是受诅咒的 {badLevels}（{bad}）。{haggler}和{thorns}固定是 +{fixed}。{imp}给的任务奖励等级更高但受诅咒。受诅咒的戒指要先解除诅咒才能摘下，例如用{scroll}。戴上戒指花 {turns}。',
    rules: { files: ['logic/items/rings/Ring.ts'], digest: '7425ab4078b5' },
  },
  wandmakerWand: {
    en: 'Wands given by {wandmaker} are one level higher than random ones.',
    'zh-Hans': '{wandmaker}给的法杖比随机的多一级。',
    rules: { files: ['logic/actors/mobs/npcs/Wandmaker.ts'], digest: '3ad13178369a' },
  },
  cursedPrice: {
    en: 'Prices for negative levels are for a cursed ring; with the curse lifted they sell for {list}.',
    'zh-Hans': '负等级的卖价按受诅咒算；解除诅咒后依次卖 {list}。',
    rules: { files: ['logic/items/Item.ts', 'logic/items/rings/Ring.ts'], digest: '600d5b8b9357' },
  },
  accuracyNote: {
    en: 'The figure multiplies your accuracy value, not the chance to hit: see {page}.',
    'zh-Hans': '这个倍率乘在精准值上，不是命中率，见{page}。',
    rules: { files: ['logic/actors/hero/Hero.ts', 'logic/actors/Char.ts'], digest: '1794e02fb039' },
  },
  evasionNote: {
    en: 'The figure multiplies your evasion value, not the chance to dodge: see {page}.',
    'zh-Hans': '这个倍率乘在闪避值上，不是闪避概率，见{page}。',
    rules: { files: ['logic/actors/hero/Hero.ts', 'logic/actors/Char.ts'], digest: '1794e02fb039' },
  },
  thorns: {
    en: 'Only ordinary attacks are reflected: a random part of the damage left after your armor, {damage} for a hit of {amount}. The ranged lightning of a {shaman}, the bolt of a {warlock}, the gaze of an {eye} and the ranged attack of {fist} are not. It cannot be upgraded and never breaks.',
    'zh-Hans':
      '只有普通攻击会被反弹：反弹扣掉护甲减伤后的伤害中随机的一部分，{amount} 点反弹 {damage}。{shaman}的远程闪电、{warlock}的暗影弹、{eye}的光束和{fist}的远程攻击不反弹。不能强化，也不会损坏。',
    rules: {
      files: [
        'logic/items/rings/RingOfThorns.ts',
        'logic/actors/hero/Hero.ts',
        'logic/actors/Char.ts',
        'logic/actors/mobs/Shaman.ts',
        'logic/actors/mobs/Warlock.ts',
        'logic/actors/mobs/Eye.ts',
        'logic/actors/mobs/Yog.ts',
      ],
      digest: 'fc9f0de87533',
    },
  },
  shopkeeper: {
    en: 'The {shopkeeper} leaves as soon as damage or a status reaches them, so watch out for wands that hit several characters.',
    'zh-Hans': '{shopkeeper}挨到伤害或被挂上状态就会离开，能打到多个角色的法杖容易误伤。',
    rules: { files: ['logic/actors/mobs/npcs/Shopkeeper.ts'], digest: 'b61e96b4d44a' },
  },
  oneTurn: {
    en: '{n} turn',
    'zh-Hans': '{n} 回合',
  },
  effectNote: {
    en: 'A {ring} changes the strength of the wand effects, except teleportation.',
    'zh-Hans': '{ring}会让各法杖的效果变强或变弱，传送除外。',
    rules: { files: ['logic/items/wands/Wand.ts'], digest: '06cdc92ef12a' },
  },
  poison: {
    en: 'Poison deals damage every turn, less as it nears its end.',
    'zh-Hans': '中毒每回合掉血，越接近结束掉得越少。',
    rules: {
      files: ['logic/actors/buffs/Poison.ts', 'logic/items/wands/WandOfPoison.ts'],
      digest: '1cf780076a37',
    },
  },
  higher: {
    en: 'At +{level}:',
    'zh-Hans': '+{level} 时：',
  },
  tableTop: {
    en: 'Tables list up to +{shown}; higher levels keep following the same rule.',
    'zh-Hans': '表里只列到 +{shown}，更高等级照同样的规则变化。',
  },
  onlyFirst: {
    en: 'Two rings of {power}, {elements} or {herbalism} do not add up: only one works, normally the one put on first. If that one is upgraded or breaks, the other takes over.',
    'zh-Hans':
      '{power}、{elements}和{herbalism}戴两枚不叠加，只有一枚起作用，通常是先戴上的那枚；起作用的那枚被强化或用坏以后，换成另一枚。',
    rules: {
      files: [
        'logic/actors/Char.ts',
        'logic/items/rings/Ring.ts',
        'logic/items/rings/RingOfPower.ts',
        'logic/items/rings/RingOfElements.ts',
        'logic/items/rings/RingOfHerbalism.ts',
      ],
      digest: 'b3d3dced151a',
    },
  },
  teleportFails: {
    en: 'Nothing is teleported on {floors} or the last floor.',
    'zh-Hans': '在{floors}和最后一层传送不了。',
    rules: {
      files: [
        'logic/items/wands/WandOfTeleportation.ts',
        'logic/items/scrolls/ScrollOfTeleportation.ts',
        'logic/levels/Level.ts',
        'logic/levels/RegularLevel.ts',
        'logic/levels/SewerBossLevel.ts',
        'logic/levels/PrisonBossLevel.ts',
        'logic/levels/CavesBossLevel.ts',
        'logic/levels/CityBossLevel.ts',
        'logic/levels/HallsBossLevel.ts',
        'logic/levels/LastShopLevel.ts',
        'logic/levels/LastLevel.ts',
      ],
      digest: '42a9ac84b159',
    },
  },
  startsWith: {
    en: 'The {hero} starts with one.',
    'zh-Hans': '{hero}开局自带。',
    rules: { files: ['logic/actors/hero/init-hero.ts'], digest: '60337f7d7109' },
  },
  startsOnly: {
    en: 'The {hero} starts with one; it never appears at random.',
    'zh-Hans': '{hero}开局自带，不会随机出现。',
    rules: {
      files: ['logic/actors/hero/init-hero.ts', 'content/item-chances.ts'],
      digest: '1cec9d8ea0dc',
    },
  },
  foundRange: {
    en: 'about {min}–{max}%, about {vault}% of them in a {room}',
    'zh-Hans': '约 {min}–{max}%，其中约 {vault}% 在{room}',
  },
  foundSame: {
    en: 'about {max}%, about {vault}% of them in a {room}',
    'zh-Hans': '约 {max}%，其中约 {vault}% 在{room}',
  },
  meatOnly: {
    en: 'only from {meat}',
    'zh-Hans': '只限{meat}',
    rules: { files: ['logic/items/food/MysteryMeat.ts'], digest: '2f0fb1d45c31' },
  },
} satisfies Draft;
