import type { Draft } from '../core/draft-format';

export const draft = {
  introHit: {
    en: 'Hit chances are against a warrior with no equipment whose level equals the floor named in each entry. A monster that has not noticed you cannot dodge.',
    'zh-Hans':
      '命中率对照的是不带任何装备、等级等于各条目所写层数的战士。还没发现你的怪物不会闪避。',
    rules: { files: ['logic/actors/Char.ts', 'logic/actors/mobs/Mob.ts'], digest: '73b63446c121' },
  },
  introResist: {
    en: 'A resisted source does a random amount, from nothing up to its full damage. An immune monster takes no damage from that source and cannot be given that status.',
    'zh-Hans':
      '受到抗性来源的伤害时，只受到从零到全额之间的随机值。免疫的来源对它不造成伤害，对应的状态也挂不上。',
    rules: {
      files: ['logic/actors/Char.ts', 'logic/actors/buffs/Buff.ts'],
      digest: 'f70eeae51f95',
    },
  },
  introLevel: {
    en: 'Above a certain hero level a monster gives no experience, and a few levels further its usual loot stops dropping too.',
    'zh-Hans': '英雄超过一定等级后，杀怪不再得经验；再高几级，它平常的掉落也不再出现。',
    rules: { files: ['logic/actors/mobs/Mob.ts'], digest: 'f55532e0aeee' },
  },
  meleeDamage: {
    en: 'Melee damage',
    'zh-Hans': '近战伤害',
  },
  attackTime: {
    en: 'Turns per attack',
    'zh-Hans': '每次攻击用时',
  },
  speed: {
    en: 'Move speed',
    'zh-Hans': '移动速度',
  },
  speedValue: {
    en: '{n}× a hero’s',
    'zh-Hans': '英雄的 {n} 倍',
  },
  flying: {
    en: 'Flies',
    'zh-Hans': '飞行',
  },
  yes: {
    en: 'Yes',
    'zh-Hans': '是',
  },
  resists: {
    en: 'Resists',
    'zh-Hans': '抗性',
  },
  immune: {
    en: 'Immune to',
    'zh-Hans': '免疫',
  },
  compared: {
    en: 'Hit chances against',
    'zh-Hans': '命中率对照',
  },
  warrior: {
    en: 'a level {level} warrior on floor {level}',
    'zh-Hans': '第 {level} 层的 {level} 级战士',
  },
  experienceValue: {
    en: '{n}, up to hero level {level}',
    'zh-Hans': '{n}（英雄不超过 {level} 级时）',
  },
  none: {
    en: 'None',
    'zh-Hans': '无',
  },
  floorShare: {
    en: 'Share of the floor’s monsters',
    'zh-Hans': '占该层怪物',
  },
  lateShare: {
    en: 'Share of later arrivals',
    'zh-Hans': '占后来出现的怪物',
  },
  where: {
    en: 'Where it appears',
    'zh-Hans': '出现位置',
  },
  byDepth: {
    en: 'By floor',
    'zh-Hans': '各层数值',
  },
  ranged: {
    en: 'Ranged attack',
    'zh-Hans': '远程攻击',
  },
  rangedDamage: {
    en: 'Damage',
    'zh-Hans': '伤害',
  },
  rangedWet: {
    en: 'Damage if you stand in water',
    'zh-Hans': '你站在水里时的伤害',
  },
  weapon: {
    en: 'Weapon',
    'zh-Hans': '武器',
  },
  accuracy: {
    en: 'Accuracy',
    'zh-Hans': '精准',
  },
  timesSplit: {
    en: 'Times split',
    'zh-Hans': '分裂过几次',
  },
  potionChance: {
    en: 'Chance of {potion}',
    'zh-Hans': '掉{potion}的概率',
  },
  anyScroll: {
    en: 'A random scroll',
    'zh-Hans': '随机一种卷轴',
  },
  anyPotion: {
    en: 'A random potion',
    'zh-Hans': '随机一种药剂',
  },
  anyWeapon: {
    en: 'A random weapon',
    'zh-Hans': '随机一件武器',
  },
  gold: {
    en: '{n} gold',
    'zh-Hans': '{n} 金币',
  },
  variant: {
    en: 'A rare variant of the {base}. It only turns up among monsters that arrive after a floor has been entered: each {base} that would arrive has a {chance} chance to be this instead.',
    'zh-Hans':
      '{base}的稀有变种。只会出现在进层以后陆续来的怪物里：本该来的{base}有 {chance} 的概率换成它。',
    rules: {
      files: ['logic/actors/mobs/Bestiary.ts', 'logic/levels/Level.ts'],
      digest: 'ac8306d17059',
    },
  },
  hasVariant: {
    en: 'Rare variant: {variant}.',
    'zh-Hans': '稀有变种：{variant}。',
    rules: { files: ['logic/actors/mobs/Bestiary.ts'], digest: '5bea0bfb5435' },
  },
  bleed: {
    en: 'Each hit has a {chance} chance to inflict {effect}, as strong as the damage of that hit.',
    'zh-Hans': '每次打中有 {chance} 的概率附加{effect}状态，强度等于这一下的伤害。',
    rules: { files: ['logic/actors/mobs/Albino.ts'], digest: '611048efd8da' },
  },
  steal: {
    en: 'While it carries nothing, a hit steals something you are not wearing and it runs away. It takes the whole stack, or a whole bag with everything in it. It drops the loot when killed.',
    'zh-Hans':
      '它手里没东西时，打中会偷走你一样没装备的东西并逃跑：整叠一起拿走，也可能是整个小包连同里面的东西。杀死它会掉出来。',
    rules: {
      files: ['logic/actors/mobs/Thief.ts', 'logic/actors/hero/Belongings.ts'],
      digest: '5687650dbd09',
    },
  },
  fleeGold: {
    en: 'While running away it drops {n} gold on every weapon hit it takes.',
    'zh-Hans': '它逃跑时，每挨一次武器攻击掉 {n} 金币。',
    rules: { files: ['logic/actors/mobs/Thief.ts'], digest: 'c273d1a51b1d' },
  },
  blind: {
    en: 'A successful theft also inflicts {effect} on you for {turns} turns.',
    'zh-Hans': '偷到东西时还会给你附加{effect}状态 {turns} 回合。',
    rules: { files: ['logic/actors/mobs/Bandit.ts'], digest: 'ef3c7a56bf13' },
  },
  batHeal: {
    en: 'It heals by as much as the damage it does, up to its full health.',
    'zh-Hans': '它打掉多少生命，自己就回复多少，不超过生命上限。',
    rules: { files: ['logic/actors/mobs/Bat.ts'], digest: 'b5766b45530e' },
  },
  enraged: {
    en: 'Once it drops below {health} health it becomes enraged and does {damage} damage. Becoming enraged costs it a turn.',
    'zh-Hans': '生命低于 {health} 时被激怒，伤害变为 {damage}。激怒时它会耽搁一回合。',
    rules: { files: ['logic/actors/mobs/Brute.ts'], digest: 'b1a476dbdf48' },
  },
  poison: {
    en: 'Each hit has a {chance} chance to inflict {effect} for {turns} turns. It then retreats, spinning webs behind it, until the effect ends or it is cornered.',
    'zh-Hans':
      '每次打中有 {chance} 的概率附加{effect}状态 {turns} 回合。之后它后退并在身后结网，直到状态结束或无路可退。',
    rules: { files: ['logic/actors/mobs/Spinner.ts'], digest: '1515fd626f2c' },
  },
  burn: {
    en: 'Each hit has a {chance} chance to inflict {effect} for up to {burn} turns. It may go out sooner, more likely the less health you have, and water puts it out.',
    'zh-Hans':
      '每次打中有 {chance} 的概率附加{effect}状态，最多 {burn} 回合。可能提前熄灭，生命越少越容易熄；站进水里会熄灭。',
    rules: {
      files: ['logic/actors/mobs/Elemental.ts', 'logic/actors/buffs/Burning.ts'],
      digest: 'c781f3d2d711',
    },
  },
  frost: {
    en: 'Freezing it does {damage} damage.',
    'zh-Hans': '被冰冻时受到 {damage} 伤害。',
    rules: {
      files: ['logic/actors/mobs/Elemental.ts', 'logic/actors/buffs/Frost.ts'],
      digest: 'fc25e0b02109',
    },
  },
  disarm: {
    en: 'Each hit has a {chance} chance to knock your weapon onto the floor. {knuckles} and cursed weapons stay in your hands.',
    'zh-Hans': '每次打中有 {chance} 的概率打掉你手里的武器。{knuckles}和被诅咒的武器打不掉。',
    rules: { files: ['logic/actors/mobs/Monk.ts'], digest: 'd357d1201192' },
  },
  paralyse: {
    en: 'Each hit has a {chance} chance to inflict {effect} for {turns} turns.',
    'zh-Hans': '每次打中有 {chance} 的概率附加{effect}状态 {turns} 回合。',
    rules: { files: ['logic/actors/mobs/Senior.ts'], digest: 'c8bd75e3daaa' },
  },
  charm: {
    en: 'Each hit has a {chance} chance to inflict {effect} for {turns} turns. While it lasts you cannot attack this monster.',
    'zh-Hans': '每次打中有 {chance} 的概率附加{effect}状态 {turns} 回合。期间你无法攻击它。',
    rules: {
      files: ['logic/actors/mobs/Succubus.ts', 'logic/actors/buffs/Charm.ts'],
      digest: '2f6bc47db904',
    },
  },
  blink: {
    en: 'While it can see where it is heading and that is more than {n} tiles away, it teleports there instead of walking. This takes no time, so it can attack at once. It must then walk {steps} steps before teleporting again.',
    'zh-Hans':
      '看得见要去的地方、距离又超过 {n} 格时，它直接瞬移过去。瞬移不花时间，落到你身边能马上出手。之后要走 {steps} 步才能再次瞬移。',
    rules: { files: ['logic/actors/mobs/Succubus.ts'], digest: '078dace1d740' },
  },
  keepAway: {
    en: 'It cannot attack a neighbouring tile: it shoots from a distance and backs away from you.',
    'zh-Hans': '它打不了相邻的格子，只从远处射击，并且躲着你走。',
    rules: { files: ['logic/actors/mobs/Scorpio.ts'], digest: '3d743a9c7092' },
  },
  cripple: {
    en: 'Each hit has a {chance} chance to inflict {effect} for {turns} turns.',
    'zh-Hans': '每次打中有 {chance} 的概率附加{effect}状态 {turns} 回合。',
    rules: {
      files: ['logic/actors/mobs/Scorpio.ts', 'logic/actors/buffs/Cripple.ts'],
      digest: '62628e7e35b2',
    },
  },
  splash: {
    en: 'Hitting it with a weapon splashes acid back at you, anything from nothing up to the full damage of your hit.',
    'zh-Hans': '用武器打它时酸液反溅到你身上，伤害在零到你这一下的伤害之间。',
    rules: { files: ['logic/actors/mobs/Acidic.ts'], digest: '28bc53889b84' },
  },
  gas: {
    en: 'Every weapon hit makes it give off paralytic gas.',
    'zh-Hans': '每次用武器打中它，它都放出麻痹气体。',
    rules: { files: ['logic/actors/mobs/FetidRat.ts'], digest: '738af1ca5706' },
  },
  explosion: {
    en: 'When it dies it bursts, doing {damage} damage to everyone next to it, you included. Armor takes some of that off.',
    'zh-Hans': '死时爆开，对周围一圈的角色（包括你）造成 {damage} 伤害。护甲能挡掉一部分。',
    rules: { files: ['logic/actors/mobs/Skeleton.ts'], digest: '18f914149b15' },
  },
  split: {
    en: 'A weapon hit that neither kills it nor leaves it nearly dead splits it in two, sharing the remaining health, if a tile beside it is free. {burning} and {poison} carry over.',
    'zh-Hans':
      '武器打中后它没死、也不是只剩一丝生命时，只要旁边有空格，它就分成两只，平分剩下的生命。{burning}和{poison}状态会带到分出来的那只。',
    rules: { files: ['logic/actors/mobs/Swarm.ts'], digest: 'd5d4e5486d09' },
  },
  shamanZap: {
    en: 'From a distance it throws lightning, which ignores your armor.',
    'zh-Hans': '隔着距离时放闪电，护甲挡不住。',
    rules: { files: ['logic/actors/mobs/Shaman.ts'], digest: '04b61239bcc8' },
  },
  warlockZap: {
    en: 'From a distance it fires a shadow bolt, which ignores your armor.',
    'zh-Hans': '隔着距离时发射暗影箭，护甲挡不住。',
    rules: { files: ['logic/actors/mobs/Warlock.ts'], digest: '7d5f3768244b' },
  },
  weaken: {
    en: 'A bolt that hits has a {chance} chance to inflict {effect} for {turns} turns.',
    'zh-Hans': '暗影箭命中时有 {chance} 的概率附加{effect}状态 {turns} 回合。',
    rules: {
      files: ['logic/actors/mobs/Warlock.ts', 'logic/actors/buffs/Weakness.ts'],
      digest: '183237261056',
    },
  },
  gaze: {
    en: 'Its deathgaze is its only attack: a beam that can hit everyone along the line, other monsters and characters too, and ignores your armor.',
    'zh-Hans':
      '它只会用死亡凝视攻击：一道光束可能打中沿线所有角色，包括别的怪物和角色，护甲挡不住。',
    rules: { files: ['logic/actors/mobs/Eye.ts'], digest: '8be17cdc8dd0' },
  },
  curse: {
    en: 'It recovers {n} health each time it acts: every turn while attacking or standing still, but only every {turns} turns while walking. Its hits push you back a tile if that tile is free. When it dies the {ghost} returns in its place.',
    'zh-Hans':
      '它每行动一次回复 {n} 生命：攻击或站着时每回合一次，移动时每 {turns} 回合一次。打中时如果你身后的格子空着，会把你推过去。它死后原地变回{ghost}。',
    rules: { files: ['logic/actors/mobs/CursePersonification.ts'], digest: '9293a8937ad6' },
  },
  mimicGold: {
    en: 'Each hit has a {chance} chance to knock {share} of your gold onto the floor.',
    'zh-Hans': '每次打中有 {chance} 的概率把你身上 {share} 的金币打落在地。',
    rules: { files: ['logic/actors/mobs/Mimic.ts'], digest: '6dd45c1f38c4' },
  },
  statueHit: {
    en: 'It stays still until it takes damage, is affected by {terror} or {amok}, or is put to sleep by the {lullaby}. Its damage, speed and accuracy come from the weapon it holds, which is enchanted.',
    'zh-Hans':
      '受到伤害、被施加{terror}或{amok}状态、或者被{lullaby}催眠以前，它一动不动。伤害、攻击速度和精准取决于手里那件带附魔的武器。',
    rules: {
      files: [
        'logic/actors/mobs/Statue.ts',
        'logic/actors/mobs/Mob.ts',
        'logic/items/scrolls/ScrollOfLullaby.ts',
      ],
      digest: '5b0835fafcf8',
    },
  },
  whereStatue: {
    en: 'Stands in the {room}.',
    'zh-Hans': '守在{room}里。',
    rules: { files: ['logic/levels/painters/StatuePainter.ts'], digest: 'dc1e1f141990' },
  },
  wherePiranha: {
    en: 'Lives in the water of the {room}, and dies out of water.',
    'zh-Hans': '生活在{room}的水里，离开水就死。',
    rules: {
      files: ['logic/levels/painters/PoolPainter.ts', 'logic/actors/mobs/Piranha.ts'],
      digest: 'd50c2e92f8a7',
    },
  },
  whereWraith: {
    en: 'When you open a tombstone, one rises on each free tile above, below and beside you. Remains holding a cursed item release one where they lie.',
    'zh-Hans': '打开墓碑时，你上下左右的空格各出现一只；翻到带诅咒物品的遗骨时，在遗骨处出现一只。',
    rules: {
      files: ['logic/items/Heap.ts', 'logic/actors/mobs/Wraith.ts'],
      digest: '2b976e356e32',
    },
  },
  whereMimic: {
    en: 'Some chests are mimics: ordinary chests from floor {from} down, some in the {treasury} (even on floor {first}), and one in the {ratKing} on floor {king}. It drops what the chest held.',
    'zh-Hans':
      '有些箱子其实是它：第 {from} 层起的普通箱子；{treasury}里的箱子有时也是（第 {first} 层也可能）；第 {king} 层的{ratKing}里有一个。死后掉出箱子里原有的东西。',
    rules: {
      files: [
        'logic/levels/RegularLevel.ts',
        'logic/levels/painters/TreasuryPainter.ts',
        'logic/levels/painters/RatKingPainter.ts',
        'logic/actors/mobs/Mimic.ts',
      ],
      digest: '1526731576c6',
    },
  },
  whereFetid: {
    en: 'After you accept the task of the {ghost} to fetch the {skull}, it appears the next time you kill a {rat}, {gnoll} or {crab} on that floor.',
    'zh-Hans': '接下{ghost}要{skull}的任务后，在那一层下一次杀死{rat}、{gnoll}或{crab}时出现。',
    rules: { files: ['logic/actors/mobs/npcs/Ghost.ts'], digest: '43b0eabd9192' },
  },
  whereCurse: {
    en: 'Takes the place of the {ghost} when you agree to help with its curse.',
    'zh-Hans': '你答应帮{ghost}解除诅咒时，幽灵原地变成它。',
    rules: { files: ['logic/actors/mobs/npcs/Ghost.ts'], digest: '43b0eabd9192' },
  },
  ifLevel: {
    en: 'up to hero level {level}',
    'zh-Hans': '英雄不超过 {level} 级时',
    rules: { files: ['logic/actors/mobs/Mob.ts'], digest: 'f55532e0aeee' },
  },
  ifSkeletonWeapon: {
    en: 'the least upgraded of several rolls, more often near your strength; figures assume {count} of {potion} have appeared so far; up to hero level {level}',
    'zh-Hans':
      '从几次抽取里取强化最低的一件，力量需求接近你的更常见；按本局已出现过 {count} 瓶{potion}算；英雄不超过 {level} 级时',
    rules: {
      files: ['logic/actors/mobs/Skeleton.ts', 'logic/items/Generator.ts'],
      digest: 'd0fbbd9cb4a6',
    },
  },
  ifStatueWeapon: {
    en: 'the weapon it was holding; figures assume {count} of {potion} have appeared so far',
    'zh-Hans': '就是它手里那件；按本局已出现过 {count} 瓶{potion}算',
    rules: {
      files: ['logic/actors/mobs/Statue.ts', 'logic/items/Generator.ts'],
      digest: '09b32a987593',
    },
  },
  ifRose: {
    en: 'only after accepting the task of the {ghost} to fetch the {rose}, on that floor; this is the chance on the first kill, and it rises with every kill until certain',
    'zh-Hans':
      '只在接下{ghost}要{rose}的任务后、在那一层时；这是第一次击杀的概率，之后每杀一只都会升高，直到必掉',
    rules: { files: ['logic/actors/mobs/npcs/Ghost.ts'], digest: '43b0eabd9192' },
  },
  ifImp: {
    en: 'only while doing the task of the {imp} for this kind of monster',
    'zh-Hans': '只在{imp}要你猎杀这种怪物、任务没完成时',
    rules: { files: ['logic/actors/mobs/npcs/Imp.ts'], digest: '52b50997af5c' },
  },
  onHit: {
    en: 'on a hit',
    'zh-Hans': '打中时',
    rules: { files: ['logic/actors/mobs/Mob.ts'], digest: 'f55532e0aeee' },
  },
  'source.Electricity': {
    en: 'lightning (from the {wand}, the {shock} weapon, the {potential} armor and the {trap})',
    'zh-Hans': '电击（{wand}、{shock}、{potential}和{trap}）',
    rules: {
      files: [
        'logic/levels/traps/LightningTrap.ts',
        'logic/items/wands/WandOfLightning.ts',
        'logic/items/weapon/enchantments/Shock.ts',
        'logic/items/armor/glyphs/Potential.ts',
      ],
      digest: 'b6f6baa30ed2',
    },
  },
  'source.ToxicGas': {
    en: 'toxic gas',
    'zh-Hans': '毒气',
  },
  'source.Sleep': {
    en: 'magical sleep',
    'zh-Hans': '魔法催眠',
  },
  aboutFigures: {
    en: 'About these figures',
    'zh-Hans': '数值说明',
  },
  introDuration: {
    en: 'Durations are given without {ring}, which shortens some of them.',
    'zh-Hans': '持续时间按没戴{ring}算，戴着时有些会缩短。',
    rules: {
      files: ['logic/items/rings/RingOfElements.ts', 'logic/actors/buffs/Buff.ts'],
      digest: '264a40c408be',
    },
  },
  statueDrop: {
    en: 'It drops the weapon it was holding; the chance of each kind is in the table above.',
    'zh-Hans': '掉落它手里那件武器，各种武器的概率见上面的表。',
    rules: { files: ['logic/actors/mobs/Statue.ts'], digest: 'f483d688f1ba' },
  },
  ifSkull: {
    en: 'only during the task of the {ghost} to fetch the {skull}, the only time it appears',
    'zh-Hans': '它只在接下{ghost}要{skull}的任务后出现',
    rules: {
      files: ['logic/actors/mobs/npcs/Ghost.ts', 'logic/actors/mobs/FetidRat.ts'],
      digest: '845f46863d86',
    },
  },
  statueTable: {
    en: 'The table shows weapons without upgrades; a statue holds an upgraded one {chance} of the time and then does more damage. Figures assume {count} of {potion} have appeared so far.',
    'zh-Hans':
      '表里是没强化过的数值；雕像有 {chance} 的概率拿着强化过的武器，伤害更高。按本局已出现过 {count} 瓶{potion}算。',
    rules: {
      files: ['logic/actors/mobs/Statue.ts', 'logic/items/Generator.ts'],
      digest: '09b32a987593',
    },
  },
  betweenRows: {
    en: 'The table lists only some floors; the others are close to the neighbouring rows. ',
    'zh-Hans': '表里只列一部分层数，其余各层的数值和相邻的行相近。',
  },
  healthStep: {
    en: 'Health rises by {n} each floor.',
    'zh-Hans': '每深一层生命多 {n}。',
    rules: {
      files: [
        'logic/actors/mobs/Mimic.ts',
        'logic/actors/mobs/Statue.ts',
        'logic/actors/mobs/Piranha.ts',
      ],
      digest: '9d9b777ad1c5',
    },
  },
  pieces: {
    en: '{n} of them',
    'zh-Hans': '{n} 个',
  },
  enchantEffect: {
    en: 'the {name} enchantment',
    'zh-Hans': '{name}附魔的效果',
  },
} satisfies Draft;
