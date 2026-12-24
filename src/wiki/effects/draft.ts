// 状态页新写的句子。about. 开头的是游戏里没有的一句说明，does. 是带数值的规则。

import type { Draft } from '../core/draft-format';

export const draft = {
  'about.Amok': {
    en: 'A monster attacks other monsters it can see; with none in sight it still comes for you.',
    'zh-Hans': '怪物改去攻击它看得见的别的怪物；看不到别的怪物时照旧打你。',
    rules: { files: ['logic/actors/mobs/Mob.ts'], digest: 'f55532e0aeee' },
  },
  'about.Barkskin': {
    en: 'Extra armor that wears off.',
    'zh-Hans': '额外的护甲，会逐渐消退。',
    rules: { files: ['logic/actors/buffs/Barkskin.ts'], digest: '5a9a25f1c634' },
  },
  'about.Bleeding': {
    en: 'You lose health every turn, less and less.',
    'zh-Hans': '每回合失去生命，越来越少。',
    rules: { files: ['logic/actors/buffs/Bleeding.ts'], digest: '3cf7a990fc68' },
  },
  'about.Blindness': {
    en: 'You only see the cells next to you and cannot read scrolls.',
    'zh-Hans': '只看得见身边的格子，也读不了卷轴。',
    rules: {
      files: ['logic/levels/Level.ts', 'logic/items/scrolls/Scroll.ts'],
      digest: '1d0bf5d4d9ff',
    },
  },
  'about.Burning': {
    en: 'You take fire damage, and things around or on you can burn.',
    'zh-Hans': '持续受到火焰伤害，身边和身上的东西会烧起来。',
    rules: { files: ['logic/actors/buffs/Burning.ts'], digest: '16a48a47b4f8' },
  },
  'about.Charm': {
    en: 'You cannot strike in melee the one who charmed you; thrown weapons and wands work as usual.',
    'zh-Hans': '不能近战攻击魅惑你的那个角色，投掷和法杖照常。',
    rules: {
      files: ['logic/actors/mobs/Mob.ts', 'logic/actors/hero/HeroActions.ts'],
      digest: 'c18844159d21',
    },
  },
  'about.Combo': {
    en: 'A gladiator’s hits in quick succession deal extra damage.',
    'zh-Hans': '角斗士接连命中时打出额外伤害。',
    rules: { files: ['logic/actors/buffs/Combo.ts'], digest: 'a38d114673c4' },
  },
  'about.Cripple': {
    en: 'Movement is slowed.',
    'zh-Hans': '移动变慢。',
    rules: { files: ['logic/actors/Char.ts'], digest: '168acf9659e9' },
  },
  'about.Disguise': {
    en: 'You look like another class. Only the appearance changes.',
    'zh-Hans': '外表变成别的职业，只改变外观。',
    rules: { files: ['logic/actors/buffs/Disguise.ts'], digest: '27b312dbe038' },
  },
  'about.Frost': {
    en: 'Frozen solid: you cannot act.',
    'zh-Hans': '冻住了，不能行动。',
    rules: { files: ['logic/actors/buffs/Frost.ts'], digest: 'fa39cca3bde2' },
  },
  'about.Fury': {
    en: 'A badly hurt fighter hits harder.',
    'zh-Hans': '受重伤时打得更狠。',
    rules: {
      files: ['logic/actors/buffs/Fury.ts', 'logic/actors/hero/Hero.ts'],
      digest: '3f8d945ae068',
    },
  },
  'about.GasesImmunity': {
    en: 'Gases cannot affect you.',
    'zh-Hans': '气体对你不起作用。',
    rules: { files: ['logic/actors/buffs/GasesImmunity.ts'], digest: '466b94ae905c' },
  },
  'about.Hunger': {
    en: 'You need to eat.',
    'zh-Hans': '该吃东西了。',
    rules: { files: ['logic/actors/buffs/Hunger.ts'], digest: '14137d7507d1' },
  },
  'about.Invisibility': {
    en: 'Monsters cannot see you.',
    'zh-Hans': '怪物看不见你。',
    rules: {
      files: ['logic/actors/mobs/Mob.ts', 'logic/actors/buffs/Invisibility.ts'],
      digest: 'cad3f151c488',
    },
  },
  'about.Levitation': {
    en: 'You float over traps, chasms and water.',
    'zh-Hans': '浮在空中，越过陷阱、深渊和水面。',
    rules: { files: ['logic/actors/buffs/Levitation.ts'], digest: 'cb1f0f17476b' },
  },
  'about.Light': {
    en: 'You can see farther in dark places.',
    'zh-Hans': '在昏暗的地方看得更远。',
    rules: { files: ['logic/actors/buffs/Light.ts'], digest: '0f5fa02ff9f7' },
  },
  'about.MindVision': {
    en: 'You sense every monster on the floor.',
    'zh-Hans': '感知到本层所有怪物。',
    rules: { files: ['logic/levels/Level.ts'], digest: '5089efb23f3c' },
  },
  'about.Ooze': {
    en: 'Caustic ooze eats at you until you wash it off.',
    'zh-Hans': '腐蚀性的淤泥持续伤害你，直到洗掉为止。',
    rules: { files: ['logic/actors/buffs/Ooze.ts'], digest: 'ca192a955152' },
  },
  'about.Paralysis': {
    en: 'You cannot act.',
    'zh-Hans': '不能行动。',
    rules: {
      files: ['logic/actors/buffs/Paralysis.ts', 'logic/actors/hero/Hero.ts'],
      digest: 'b129d9c70187',
    },
  },
  'about.Poison': {
    en: 'You lose health every turn; the more time is left, the more it hurts.',
    'zh-Hans': '每回合失去生命，剩余时间越长伤害越高。',
    rules: { files: ['logic/actors/buffs/Poison.ts'], digest: '97690b69a046' },
  },
  'about.Rage': {
    en: 'A monster rushes toward the noise and will cross cells it normally avoids, such as traps.',
    'zh-Hans': '怪物朝动静冲过来，连陷阱这类平时避开的格子也照走。',
    rules: { files: ['logic/Dungeon.ts'], digest: '5624e56e0440' },
  },
  'about.Roots': {
    en: 'You cannot move, but can still attack.',
    'zh-Hans': '不能移动，但仍能攻击。',
    rules: {
      files: ['logic/actors/buffs/Roots.ts', 'logic/actors/hero/Hero.ts'],
      digest: '8455c21b49d3',
    },
  },
  'about.Shadows': {
    en: 'Hidden in the light of the {garden}: monsters cannot see you, and you barely see them.',
    'zh-Hans': '藏在{garden}的光里：怪物看不见你，你也只看得见身边。',
    rules: {
      files: ['logic/actors/buffs/Shadows.ts', 'logic/levels/Level.ts'],
      digest: '1d6c68f3bc86',
    },
  },
  'about.SnipersMark': {
    en: 'A marked enemy can be shot again faster.',
    'zh-Hans': '被标记的敌人可以更快地再射一次。',
    rules: { files: ['logic/items/weapon/missiles/MissileWeapon.ts'], digest: '1fec71b06e22' },
  },
  'about.Terror': {
    en: 'A monster flees from whoever frightened it.',
    'zh-Hans': '怪物从吓到它的角色身边逃开。',
    rules: { files: ['logic/actors/mobs/Mob.ts'], digest: 'f55532e0aeee' },
  },
  'about.Vertigo': {
    en: 'Each step goes in a random direction; if that way is blocked you stay put.',
    'zh-Hans': '走出的每一步方向随机，那边走不通就原地不动。',
    rules: { files: ['logic/actors/Char.ts'], digest: '168acf9659e9' },
  },
  'about.Weakness': {
    en: 'Strength is reduced and wands lose their charges.',
    'zh-Hans': '力量降低，法杖的充能被清空。',
    rules: { files: ['logic/actors/buffs/Weakness.ts'], digest: '7bb7ee2c1505' },
  },
  'about.Slow': {
    en: 'Everything you do takes longer.',
    'zh-Hans': '做任何事都更费时间。',
    rules: {
      files: ['logic/actors/Char.ts', 'logic/actors/buffs/Slow.ts'],
      digest: 'b42f7ad5566c',
    },
  },
  'about.Health': {
    en: 'Herbs slowly heal you while you stay still.',
    'zh-Hans': '原地不动时，药草慢慢治疗你。',
    rules: { files: ['logic/plants/Sungrass.ts'], digest: '590619c0b313' },
  },
  'about.HerbalArmor': {
    en: 'Roots around you absorb damage while you stay still.',
    'zh-Hans': '原地不动时，缠在身上的根须替你挡伤害。',
    rules: {
      files: ['logic/plants/Earthroot.ts', 'logic/actors/hero/Hero.ts'],
      digest: 'a549dabcab8c',
    },
  },
  'about.Marked': {
    en: 'Marked for the sacrificial fire.',
    'zh-Hans': '被献祭之火做了标记。',
    rules: { files: ['logic/actors/blobs/SacrificialFire.ts'], digest: 'e37c99392aae' },
  },
  'about.DeferedDamage': {
    en: 'Damage held back by a glyph, paid off a little at a time.',
    'zh-Hans': '被刻印拖延的伤害，一点一点地结算。',
    rules: { files: ['logic/items/armor/glyphs/Viscosity.ts'], digest: '138ccd906665' },
  },
  'does.barkskin': {
    en: 'It loses one intensity each turn. At intensity {level}, for example, it adds up to {armor} to damage blocked and lasts {turns} turns.',
    'zh-Hans': '每回合强度减一。例如强度为 {level} 时，减伤上限增加 {armor}，持续 {turns} 回合。',
    rules: {
      files: ['logic/actors/buffs/Barkskin.ts', 'logic/actors/hero/Hero.ts'],
      digest: 'fadec741365d',
    },
  },
  'does.bleeding': {
    en: 'Each turn the intensity drops to a random value between half and just under the current one, and you lose that much health.',
    'zh-Hans': '每回合强度随机降到当前的一半到比当前略低之间，并失去同样多的生命。',
    rules: { files: ['logic/actors/buffs/Bleeding.ts'], digest: '3cf7a990fc68' },
  },
  'does.burning': {
    en: '{damage} damage per turn for up to {turns} turns. It can destroy an unequipped scroll, or cook mystery meat, and sets flammable ground on fire. The more health you have lost, the more likely it goes out early; at full health it never does.',
    'zh-Hans':
      '每回合 {damage} 点伤害，最长 {turns} 回合。可能烧掉背包里的卷轴、把神秘的肉烤熟，并点燃脚下可燃的地面。生命损失越多越可能提前熄灭，满血时不会。',
    rules: { files: ['logic/actors/buffs/Burning.ts'], digest: '16a48a47b4f8' },
  },
  'does.charm': {
    en: 'A charmed monster usually cannot attack the one who charmed it, but some still do. They are listed under {glyph}.',
    'zh-Hans': '怪物中了魅惑后通常打不了让它中招的一方，但有几种照样能打，名单见{glyph}。',
    rules: {
      files: ['logic/actors/mobs/Mob.ts'],
      digest: 'f55532e0aeee',
    },
  },
  'does.combo': {
    en: 'Each melee hit in a row adds damage; the chain ends if the next hit comes too late. The table is on this page: {page}',
    'zh-Hans': '近战连续命中时伤害越来越高，下一击来得太晚连击就断了。数值见{page}。',
    rules: {
      files: [
        'logic/actors/buffs/Combo.ts',
        'logic/actors/hero/Hero.ts',
        'logic/actors/hero/HeroActions.ts',
      ],
      digest: '506b73d25675',
    },
  },
  'does.cripple': {
    en: 'Movement speed is {speed} of normal. Attacking is not affected.',
    'zh-Hans': '移动速度是平时的 {speed}，攻击不受影响。',
    rules: { files: ['logic/actors/Char.ts', 'logic/actors/mobs/Mob.ts'], digest: '73b63446c121' },
  },
  'does.disguise': {
    en: 'Lasts {turns} turns. Drinking from the {well} again adds {again} turns and changes to another costume, never your own class.',
    'zh-Hans':
      '持续 {turns} 回合。再喝一次{well}会再加 {again} 回合，并换一身装扮，但不会是自己的职业。',
    rules: {
      files: ['logic/actors/buffs/Disguise.ts', 'logic/actors/blobs/WaterOfTransmutation.ts'],
      digest: '848ee7233741',
    },
  },
  'does.fury': {
    en: 'At or below {health} health, damage is multiplied by {damage}.',
    'zh-Hans': '生命不高于 {health} 时，伤害乘以 {damage}。',
    rules: {
      files: ['logic/actors/buffs/Fury.ts', 'logic/actors/hero/Hero.ts'],
      digest: '3f8d945ae068',
    },
  },
  'does.gases': {
    en: 'Toxic gas does no damage, and you do not get any of these: {list}. Ones you already have stay.',
    'zh-Hans': '毒气不造成伤害，也不会陷入这些状态：{list}。已经有的不会因此解除。',
    rules: {
      files: ['logic/actors/buffs/GasesImmunity.ts', 'logic/actors/hero/Hero.ts'],
      digest: 'be2578b9fb9e',
    },
  },
  'does.hunger': {
    en: 'Hunger is checked at the start and then at the interval below. While starving, health stops regenerating and each check has a {chance} chance to deal {damage} damage. The interval is longer while you have {shadows}.',
    'zh-Hans':
      '开局结算一次，之后按下表的间隔结算。挨饿时不再自然回血，每次结算有 {chance} 的概率受到 {damage} 点伤害。带着{shadows}时间隔变长。',
    rules: {
      files: ['logic/actors/buffs/Hunger.ts', 'logic/actors/buffs/Regeneration.ts'],
      digest: 'dd99ba8eed43',
    },
  },
  'does.light': {
    en: 'View distance is at least {distance} cells.',
    'zh-Hans': '视野半径至少为 {distance} 格。',
    rules: { files: ['logic/actors/buffs/Light.ts'], digest: '0f5fa02ff9f7' },
  },
  'does.ooze': {
    en: '{damage} damage per turn. It never wears off by itself.',
    'zh-Hans': '每回合 {damage} 点伤害，不会自己消失。',
    rules: { files: ['logic/actors/buffs/Ooze.ts'], digest: 'ca192a955152' },
  },
  'does.paralysis': {
    en: 'While paralysed or frozen, your evasion is {evasion} of normal; a paralysed monster cannot dodge at all. Damage may end paralysis: the larger it is compared with your health, the likelier.',
    'zh-Hans':
      '麻痹或冻住时，英雄的闪避只有平时的 {evasion}；麻痹的怪物完全不能闪避。受伤可能解除麻痹，伤害相对剩余生命越大越可能。',
    rules: {
      files: [
        'logic/actors/buffs/Paralysis.ts',
        'logic/actors/hero/Hero.ts',
        'logic/actors/mobs/Mob.ts',
        'logic/actors/Char.ts',
      ],
      digest: 'a9ebf196bea3',
    },
  },
  'does.poison': {
    en: 'Damage each turn depends on the turns left.',
    'zh-Hans': '每回合的伤害由剩余回合数决定。',
    rules: { files: ['logic/actors/buffs/Poison.ts'], digest: '97690b69a046' },
  },
  'does.shadows': {
    en: 'Comes from standing in the light of the {garden} with no enemy in sight, and fades {turns} turns after you leave. Hunger advances {slower} times as slowly while hidden.',
    'zh-Hans':
      '没有敌人在视野里时站在{garden}的光里就会得到，离开后再过 {turns} 回合消失。隐藏时饥饿的结算间隔是平时的 {slower} 倍。',
    rules: {
      files: [
        'logic/actors/buffs/Shadows.ts',
        'logic/actors/blobs/Foliage.ts',
        'logic/actors/buffs/Hunger.ts',
      ],
      digest: '42ae31061e97',
    },
  },
  'does.slowness': {
    en: 'The more turns are left, the slower you are; it returns toward normal as it runs out.',
    'zh-Hans': '剩余时间越长越慢，快结束时接近正常。',
    rules: {
      files: ['logic/actors/buffs/Slow.ts', 'logic/actors/Char.ts'],
      digest: 'b42f7ad5566c',
    },
  },
  'does.sniper': {
    en: 'The next thrown weapon at the marked enemy takes {time} of the usual time.',
    'zh-Hans': '下一次向被标记的敌人投掷只花平时 {time} 的时间。',
    rules: { files: ['logic/items/weapon/missiles/MissileWeapon.ts'], digest: '1fec71b06e22' },
  },
  'does.terror': {
    en: 'Damage ends it, unless {turns} turns or more are still left.',
    'zh-Hans': '受伤就会解除；剩余时间还有 {turns} 回合或更多时除外。',
    rules: {
      files: ['logic/actors/buffs/Terror.ts', 'logic/actors/mobs/Mob.ts'],
      digest: 'ac62d39eba60',
    },
  },
  'does.weakness': {
    en: 'Strength is {strength} lower, and all wands are emptied when it starts.',
    'zh-Hans': '力量降低 {strength}，陷入时所有法杖的充能清零。',
    rules: {
      files: ['logic/actors/buffs/Weakness.ts', 'logic/actors/hero/Hero.ts'],
      digest: '1ef4c084999c',
    },
  },
  'does.marked': {
    en: 'Dying while marked counts as a sacrifice to a sacrificial fire on the floor. A monster counts only if it would still give you experience. A marked hero passes the mark to whatever they hit.',
    'zh-Hans':
      '本层有献祭之火时，带着标记死去算一次献祭；怪物只有还能给你经验时才算。英雄带着标记时，打中谁就把谁也标记上。',
    rules: {
      files: [
        'logic/actors/blobs/SacrificialFire.ts',
        'logic/actors/hero/Hero.ts',
        'logic/actors/mobs/Mob.ts',
      ],
      digest: 'a01167dfce1e',
    },
  },
  'does.herbalHealing': {
    en: 'Restores {share} of maximum health every {turns} turns.',
    'zh-Hans': '每 {turns} 回合恢复生命上限的 {share}。',
    rules: { files: ['logic/plants/Sungrass.ts'], digest: '590619c0b313' },
  },
  'does.herbalArmor': {
    en: 'From the plant it can absorb damage equal to {share} of your maximum health. It does nothing for monsters.',
    'zh-Hans': '踩到地缚根时，能挡下相当于生命上限 {share} 的伤害。对怪物没有作用。',
    rules: {
      files: ['logic/plants/Earthroot.ts', 'logic/actors/hero/Hero.ts'],
      digest: 'a549dabcab8c',
    },
  },
  'does.deferred': {
    en: '{damage} damage per turn until all of it has been paid. New deferred damage is added on.',
    'zh-Hans': '每回合结算 {damage} 点伤害，直到扣完。新拖延的伤害会累加上去。',
    rules: { files: ['logic/items/armor/glyphs/Viscosity.ts'], digest: '138ccd906665' },
  },
  'ends.reload': {
    en: 'Lost when a saved game is loaded.',
    'zh-Hans': '读取存档后消失。',
    rules: { files: ['logic/actors/buffs/Barkskin.ts'], digest: '5a9a25f1c634' },
  },
  'ends.burningWater': {
    en: 'Stepping into water, unless you are floating.',
    'zh-Hans': '走进水里（浮空时不算）。',
    rules: { files: ['logic/actors/buffs/Burning.ts'], digest: '16a48a47b4f8' },
  },
  'ends.burningFrost': {
    en: 'Being frozen.',
    'zh-Hans': '被冻住。',
    rules: { files: ['logic/actors/buffs/Frost.ts'], digest: 'fa39cca3bde2' },
  },
  'ends.anyDamage': {
    en: 'Taking any damage.',
    'zh-Hans': '受到任何伤害。',
    rules: { files: ['logic/actors/Char.ts'], digest: '168acf9659e9' },
  },
  'ends.fury': {
    en: 'Health rising above the threshold.',
    'zh-Hans': '生命回到界限以上。',
    rules: { files: ['logic/actors/buffs/Fury.ts'], digest: '07e3d51035e2' },
  },
  'ends.invisibility': {
    en: 'With an enemy in sight: a melee attack, using a wand, reading a scroll or the warrior armor’s leap. Throwing does not end it.',
    'zh-Hans': '视野里有敌人时，近战、用法杖、读卷轴、战士护甲的跳跃会现身，投掷不会。',
    rules: {
      files: [
        'logic/actors/buffs/Invisibility.ts',
        'logic/actors/hero/Hero.ts',
        'logic/items/wands/Wand.ts',
        'logic/items/armor/WarriorArmor.ts',
        'logic/items/weapon/missiles/MissileWeapon.ts',
      ],
      digest: '1a9dfe7e1d9d',
    },
  },
  'ends.ooze': {
    en: 'Stepping into water.',
    'zh-Hans': '走进水里。',
    rules: { files: ['logic/actors/buffs/Ooze.ts'], digest: 'ca192a955152' },
  },
  'ends.roots': {
    en: 'Levitating. Anything already floating cannot be rooted.',
    'zh-Hans': '开始浮空；本来就在浮空的缠不住。',
    rules: {
      files: ['logic/actors/buffs/Levitation.ts', 'logic/actors/buffs/Roots.ts'],
      digest: '47fbe3837f90',
    },
  },
  'ends.shadows': {
    en: 'An enemy coming into sight.',
    'zh-Hans': '有敌人进入视野。',
    rules: { files: ['logic/actors/buffs/Shadows.ts'], digest: '3f6ec38a6573' },
  },
  'ends.sniper': {
    en: 'Throwing a weapon at any enemy uses it up.',
    'zh-Hans': '向任何敌人投掷一次就用掉。',
    rules: { files: ['logic/items/weapon/missiles/MissileWeapon.ts'], digest: '1fec71b06e22' },
  },
  'ends.herbalHealing': {
    en: 'Moving, or reaching full health.',
    'zh-Hans': '移动，或者生命已满。',
    rules: { files: ['logic/plants/Sungrass.ts'], digest: '590619c0b313' },
  },
  'ends.herbalArmor': {
    en: 'Moving, or using up what it can absorb.',
    'zh-Hans': '移动，或者能挡的伤害用完。',
    rules: { files: ['logic/plants/Earthroot.ts'], digest: '5b943a4fa7ca' },
  },
  ring: {
    en: 'It shortens some negative effects (marked at each source) and may reduce the damage of fire, poison, toxic gas, lightning and some monsters’ magic to a random lower amount.',
    'zh-Hans':
      '它缩短一部分负面状态的时间（在各来源处注明），并有概率把火焰、中毒、毒气、闪电和几种怪物法术的伤害减成更低的随机值。',
    rules: {
      files: [
        'logic/items/rings/RingOfElements.ts',
        'logic/actors/Char.ts',
        'logic/actors/buffs/Buff.ts',
      ],
      digest: '38eee023582f',
    },
  },
  ringCursed: {
    en: 'A ring with a negative level shortens nothing.',
    'zh-Hans': '等级为负的戒指不缩短时间。',
    rules: { files: ['logic/items/rings/RingOfElements.ts'], digest: '35cd988b0c62' },
  },
  'stack.adds': {
    en: 'time adds up',
    'zh-Hans': '时间累加',
    rules: { files: ['logic/actors/buffs/Buff.ts'], digest: '8882875702f7' },
  },
  'stack.replaces': {
    en: 'replaces the old value',
    'zh-Hans': '换成新的值',
    rules: {
      files: [
        'logic/actors/buffs/Poison.ts',
        'logic/actors/buffs/Bleeding.ts',
        'logic/actors/buffs/Burning.ts',
        'logic/actors/buffs/Shadows.ts',
        'logic/plants/Earthroot.ts',
      ],
      digest: '2836be0cd09c',
    },
  },
  'stack.larger': {
    en: 'the larger value is kept',
    'zh-Hans': '取较大的值',
    rules: {
      files: ['logic/actors/buffs/Barkskin.ts', 'logic/plants/Earthroot.ts'],
      digest: 'd6d27a180e0f',
    },
  },
  'from.always': { en: 'The hero always has this', 'zh-Hans': '英雄一直带着' },
  'from.berserker': {
    en: 'Berserker dropping to {percent}% health or less',
    'zh-Hans': '狂战士的生命降到 {percent}% 或以下',
    rules: {
      files: ['logic/actors/hero/Hero.ts', 'logic/actors/buffs/Fury.ts'],
      digest: '3f8d945ae068',
    },
  },
  'from.gladiator': {
    en: 'Gladiator’s melee hits',
    'zh-Hans': '角斗士的近战命中',
    rules: { files: ['logic/actors/hero/Hero.ts'], digest: '22e1aace6396' },
  },
  'from.sniper': {
    en: 'Hitting with a thrown weapon as a sniper or battlemage',
    'zh-Hans': '狙击手或战斗法师用投掷武器命中',
    rules: { files: ['logic/actors/hero/Hero.ts'], digest: '22e1aace6396' },
  },
  'from.markedHero': {
    en: 'Being hit by a marked hero',
    'zh-Hans': '被带标记的英雄打中',
    rules: { files: ['logic/actors/hero/Hero.ts'], digest: '22e1aace6396' },
  },
  'condition.heroOnly': {
    en: 'hero only',
    'zh-Hans': '只有英雄',
    rules: { files: ['logic/actors/buffs/Burning.ts'], digest: '16a48a47b4f8' },
  },
  'cure.well': {
    en: 'the {well} does the same',
    'zh-Hans': '{well}效果相同',
    rules: { files: ['logic/actors/blobs/WaterOfHealth.ts'], digest: '17af6628c93a' },
  },
  strength: { en: 'intensity', 'zh-Hans': '强度' },
  damageOf: {
    en: '{damage} damage at {health} health',
    'zh-Hans': '剩 {health} 生命时受 {damage} 伤害',
  },
  'hero.rogue': { en: 'Rogue', 'zh-Hans': '盗贼' },
  'hero.others': { en: 'Other classes', 'zh-Hans': '其他职业' },
  'head.ringDuration': { en: 'Effect lasts', 'zh-Hans': '状态时长' },
  'head.ringResist': { en: 'Chance to resist damage', 'zh-Hans': '减轻伤害的概率' },
  'head.ends': { en: 'Ends early', 'zh-Hans': '提前解除' },
  'head.immune': { en: 'Immune', 'zh-Hans': '免疫' },
  'head.level': { en: 'Starting intensity', 'zh-Hans': '初始强度' },
  'head.total': { en: 'Total damage', 'zh-Hans': '总伤害' },
  'head.average': { en: 'Average', 'zh-Hans': '平均' },
  'head.healthLeft': { en: 'Health left', 'zh-Hans': '剩余生命' },
  'head.goesOut': { en: 'Goes out each turn', 'zh-Hans': '每回合熄灭概率' },
  'head.hero': { en: 'Hero', 'zh-Hans': '英雄' },
  'head.hungry': { en: 'Hungry after', 'zh-Hans': '多久变饿' },
  'head.starving': { en: 'Starving after', 'zh-Hans': '多久开始挨饿' },
  'head.damageTaken': { en: 'Damage taken', 'zh-Hans': '受到的伤害' },
  'head.breaks': { en: 'Chance to end', 'zh-Hans': '解除概率' },
  'head.left': { en: 'Turns left', 'zh-Hans': '剩余回合' },
  'head.now': { en: 'Damage this turn', 'zh-Hans': '本回合伤害' },
  'head.actionTime': { en: 'Time per action', 'zh-Hans': '行动耗时' },
  'does.amok': {
    en: 'Like a monster under {rage}, it will walk over cells it normally avoids, such as traps.',
    'zh-Hans': '和陷入{rage}的怪物一样，会踩过平时避开的格子，例如陷阱。',
    rules: { files: ['logic/Dungeon.ts'], digest: '5624e56e0440' },
  },
  'does.blindness': {
    en: 'A blinded monster also sees only the cells next to it.',
    'zh-Hans': '怪物失明时同样只看得见身边的格子。',
    rules: {
      files: [
        'logic/levels/Level.ts',
        'logic/items/armor/RogueArmor.ts',
        'logic/items/scrolls/ScrollOfPsionicBlast.ts',
      ],
      digest: '132d9e7d9bbd',
    },
  },
  'does.frost': {
    en: 'Mystery meat in your backpack may turn into frozen carpaccio.',
    'zh-Hans': '背包里的神秘的肉可能变成冷冻生肉片。',
    rules: { files: ['logic/actors/buffs/Frost.ts'], digest: 'fa39cca3bde2' },
  },
  'does.levitation': {
    en: 'When it ends you land and set off what is under you: a trap triggers, and over a chasm you fall.',
    'zh-Hans': '结束时落地并触发脚下的格子：陷阱会启动，在深渊上会掉下去。',
    rules: {
      files: ['logic/actors/buffs/Levitation.ts', 'logic/levels/Level.ts'],
      digest: '0e7ee66f684e',
    },
  },
  'head.every': { en: 'Checked every', 'zh-Hans': '结算间隔' },
  'condition.sniperTime': {
    en: 'lasts {factor} times the time of that attack',
    'zh-Hans': '持续这次攻击耗时的 {factor} 倍',
    rules: { files: ['logic/actors/hero/Hero.ts'], digest: '22e1aace6396' },
  },
  'rules.title': {
    en: 'When an effect repeats, and the {ring}',
    'zh-Hans': '重复挂上时，和{ring}',
  },
  'rules.repeat': {
    en: 'Unless a source says otherwise, getting an effect you already have works like this:',
    'zh-Hans': '来源没有另外注明时，身上已经有这种状态时这样算：',
    rules: { files: ['logic/actors/buffs/Buff.ts'], digest: '8882875702f7' },
  },
  'from.warlock': {
    en: 'Warlock gaining experience',
    'zh-Hans': '术士得到经验',
    rules: { files: ['logic/actors/hero/Hero.ts'], digest: '22e1aace6396' },
  },
  'food.all': { en: 'all of it', 'zh-Hans': '全部' },
  'head.food': { en: 'Food', 'zh-Hans': '吃什么' },
  'head.restores': { en: 'Hunger put off by', 'zh-Hans': '饥饿推迟' },
  'list.from': { en: '{what}: {list}', 'zh-Hans': '{what}：{list}' },
} satisfies Draft;
