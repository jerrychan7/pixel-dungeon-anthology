// 本目录词条里讲规则的句子依据哪些规则文件（从 src/ 起的路径），以及这些文件的内容摘要。文件改了检查
// 会失败，看过句子还对不对以后换上新摘要。

import type { RuleGroup } from '../core/draft-format';

export const textRules: readonly RuleGroup[] = [
  {
    files: ['logic/actors/mobs/Mob.ts'],
    digest: 'f55532e0aeee',
    keys: ['about.Amok', 'about.Terror', 'does.charm'],
  },
  {
    files: ['logic/actors/buffs/Barkskin.ts'],
    digest: '5a9a25f1c634',
    keys: ['about.Barkskin', 'ends.reload'],
  },
  {
    files: ['logic/actors/buffs/Bleeding.ts'],
    digest: '3cf7a990fc68',
    keys: ['about.Bleeding', 'does.bleeding'],
  },
  {
    files: ['logic/levels/Level.ts', 'logic/items/scrolls/Scroll.ts'],
    digest: '1d0bf5d4d9ff',
    keys: ['about.Blindness'],
  },
  {
    files: ['logic/actors/buffs/Burning.ts'],
    digest: '16a48a47b4f8',
    keys: [
      'about.Burning',
      'does.burning',
      'value.upTo',
      'ends.burningWater',
      'condition.heroOnly',
    ],
  },
  {
    files: ['logic/actors/mobs/Mob.ts', 'logic/actors/hero/HeroActions.ts'],
    digest: 'c18844159d21',
    keys: ['about.Charm'],
  },
  {
    files: ['logic/actors/buffs/Combo.ts'],
    digest: 'a38d114673c4',
    keys: ['about.Combo'],
  },
  {
    files: ['logic/actors/Char.ts'],
    digest: '168acf9659e9',
    keys: ['about.Cripple', 'about.Vertigo', 'ends.anyDamage'],
  },
  {
    files: ['logic/actors/buffs/Disguise.ts'],
    digest: '27b312dbe038',
    keys: ['about.Disguise'],
  },
  {
    files: ['logic/actors/buffs/Frost.ts'],
    digest: 'fa39cca3bde2',
    keys: ['about.Frost', 'ends.burningFrost', 'does.frost'],
  },
  {
    files: ['logic/actors/buffs/Hunger.ts'],
    digest: '14137d7507d1',
    keys: ['about.Hunger'],
  },
  {
    files: ['logic/actors/mobs/Mob.ts', 'logic/actors/buffs/Invisibility.ts'],
    digest: 'cad3f151c488',
    keys: ['about.Invisibility'],
  },
  {
    files: ['logic/actors/buffs/Levitation.ts'],
    digest: 'cb1f0f17476b',
    keys: ['about.Levitation'],
  },
  {
    files: ['logic/actors/buffs/Light.ts'],
    digest: '0f5fa02ff9f7',
    keys: ['about.Light', 'value.atLeast'],
  },
  {
    files: ['logic/levels/Level.ts'],
    digest: '5089efb23f3c',
    keys: ['about.MindVision'],
  },
  {
    files: ['logic/actors/buffs/Ooze.ts'],
    digest: 'ca192a955152',
    keys: ['about.Ooze', 'ends.ooze'],
  },
  {
    files: ['logic/actors/buffs/Paralysis.ts', 'logic/actors/hero/Hero.ts'],
    digest: 'b129d9c70187',
    keys: ['about.Paralysis'],
  },
  {
    files: ['logic/actors/buffs/Poison.ts'],
    digest: '97690b69a046',
    keys: ['about.Poison'],
  },
  {
    files: ['logic/Dungeon.ts'],
    digest: '5624e56e0440',
    keys: ['about.Rage', 'does.amok'],
  },
  {
    files: ['logic/actors/buffs/Roots.ts', 'logic/actors/hero/Hero.ts'],
    digest: '8455c21b49d3',
    keys: ['about.Roots'],
  },
  {
    files: ['logic/actors/buffs/Shadows.ts', 'logic/levels/Level.ts'],
    digest: '1d6c68f3bc86',
    keys: ['about.Shadows'],
  },
  {
    files: ['logic/actors/Char.ts', 'logic/actors/buffs/Slow.ts'],
    digest: 'b42f7ad5566c',
    keys: ['about.Slow'],
  },
  {
    files: ['logic/plants/Sungrass.ts'],
    digest: '590619c0b313',
    keys: ['about.Health', 'value.ofMaximum', 'ends.herbalHealing'],
  },
  {
    files: ['logic/plants/Earthroot.ts', 'logic/actors/hero/Hero.ts'],
    digest: 'a549dabcab8c',
    keys: ['about.HerbalArmor', 'does.herbalArmor'],
  },
  {
    files: ['logic/actors/blobs/SacrificialFire.ts'],
    digest: 'e37c99392aae',
    keys: ['about.Marked'],
  },
  {
    files: ['logic/items/armor/glyphs/Viscosity.ts'],
    digest: '138ccd906665',
    keys: ['about.DeferedDamage', 'does.deferred'],
  },
  {
    files: ['logic/actors/buffs/Barkskin.ts', 'logic/actors/hero/Hero.ts'],
    digest: 'fadec741365d',
    keys: ['does.barkskin'],
  },
  {
    files: [
      'logic/levels/features/HighGrass.ts',
      'logic/plants/Plant.ts',
      'logic/items/food/FrozenCarpaccio.ts',
      'logic/actors/buffs/Barkskin.ts',
    ],
    digest: '44f1c662b69f',
    keys: ['does.barkskinFrom'],
  },
  {
    files: [
      'logic/actors/buffs/Combo.ts',
      'logic/actors/hero/Hero.ts',
      'logic/actors/hero/HeroActions.ts',
    ],
    digest: '506b73d25675',
    keys: ['does.combo'],
  },
  {
    files: ['logic/actors/Char.ts', 'logic/actors/mobs/Mob.ts'],
    digest: '73b63446c121',
    keys: ['does.cripple', 'value.ofNormal'],
  },
  {
    files: ['logic/actors/buffs/Disguise.ts', 'logic/actors/blobs/WaterOfTransmutation.ts'],
    digest: '848ee7233741',
    keys: ['does.disguise'],
  },
  {
    files: ['logic/actors/buffs/Fury.ts', 'logic/actors/hero/Hero.ts'],
    digest: '3f8d945ae068',
    keys: ['does.fury'],
  },
  {
    files: ['logic/actors/buffs/GasesImmunity.ts', 'logic/actors/hero/Hero.ts'],
    digest: 'be2578b9fb9e',
    keys: ['does.gases'],
  },
  {
    files: ['logic/actors/buffs/Hunger.ts', 'logic/actors/buffs/Regeneration.ts'],
    digest: 'dd99ba8eed43',
    keys: ['does.hunger'],
  },
  {
    files: [
      'logic/actors/buffs/Paralysis.ts',
      'logic/actors/hero/Hero.ts',
      'logic/actors/mobs/Mob.ts',
      'logic/actors/Char.ts',
    ],
    digest: 'a9ebf196bea3',
    keys: ['does.paralysis'],
  },
  {
    files: [
      'logic/actors/buffs/Shadows.ts',
      'logic/actors/blobs/Foliage.ts',
      'logic/actors/buffs/Hunger.ts',
    ],
    digest: '42ae31061e97',
    keys: ['does.shadows'],
  },
  {
    files: ['logic/actors/buffs/Slow.ts', 'logic/actors/Char.ts'],
    digest: 'b42f7ad5566c',
    keys: ['does.slowness'],
  },
  {
    files: ['logic/items/weapon/missiles/MissileWeapon.ts'],
    digest: '1fec71b06e22',
    keys: ['does.sniper', 'ends.sniper'],
  },
  {
    files: ['logic/actors/buffs/Terror.ts', 'logic/actors/mobs/Mob.ts'],
    digest: 'ac62d39eba60',
    keys: ['does.terror'],
  },
  {
    files: ['logic/actors/buffs/Weakness.ts', 'logic/actors/hero/Hero.ts'],
    digest: '1ef4c084999c',
    keys: ['does.weakness'],
  },
  {
    files: [
      'logic/actors/blobs/SacrificialFire.ts',
      'logic/actors/hero/Hero.ts',
      'logic/actors/mobs/Mob.ts',
    ],
    digest: 'a01167dfce1e',
    keys: ['does.marked'],
  },
  {
    files: ['logic/actors/buffs/Fury.ts'],
    digest: '07e3d51035e2',
    keys: ['ends.fury'],
  },
  {
    files: [
      'logic/actors/buffs/Invisibility.ts',
      'logic/actors/hero/Hero.ts',
      'logic/items/wands/Wand.ts',
      'logic/items/armor/WarriorArmor.ts',
      'logic/items/weapon/missiles/MissileWeapon.ts',
    ],
    digest: '1a9dfe7e1d9d',
    keys: ['ends.invisibility'],
  },
  {
    files: ['logic/actors/buffs/Levitation.ts', 'logic/actors/buffs/Roots.ts'],
    digest: '47fbe3837f90',
    keys: ['ends.roots'],
  },
  {
    files: ['logic/actors/buffs/Shadows.ts'],
    digest: '3f6ec38a6573',
    keys: ['ends.shadows'],
  },
  {
    files: ['logic/plants/Earthroot.ts'],
    digest: '5b943a4fa7ca',
    keys: ['ends.herbalArmor'],
  },
  {
    files: [
      'logic/items/rings/RingOfElements.ts',
      'logic/actors/Char.ts',
      'logic/actors/buffs/Buff.ts',
    ],
    digest: '38eee023582f',
    keys: ['ring'],
  },
  {
    files: ['logic/items/rings/RingOfElements.ts'],
    digest: '35cd988b0c62',
    keys: ['ringCursed'],
  },
  {
    files: ['logic/actors/buffs/Buff.ts'],
    digest: '8882875702f7',
    keys: ['stack.adds', 'rules.repeat'],
  },
  {
    files: [
      'logic/actors/buffs/Poison.ts',
      'logic/actors/buffs/Bleeding.ts',
      'logic/actors/buffs/Burning.ts',
      'logic/actors/buffs/Shadows.ts',
      'logic/plants/Earthroot.ts',
    ],
    digest: '2836be0cd09c',
    keys: ['stack.replaces'],
  },
  {
    files: ['logic/actors/buffs/Barkskin.ts', 'logic/plants/Earthroot.ts'],
    digest: 'd6d27a180e0f',
    keys: ['stack.larger'],
  },
  {
    files: ['logic/actors/hero/Hero.ts', 'logic/actors/buffs/Fury.ts'],
    digest: '3f8d945ae068',
    keys: ['from.berserker'],
  },
  {
    files: ['logic/actors/hero/Hero.ts'],
    digest: '22e1aace6396',
    keys: [
      'from.gladiator',
      'from.sniper',
      'from.markedHero',
      'condition.sniperTime',
      'from.warlock',
    ],
  },
  {
    files: [
      'logic/levels/Level.ts',
      'logic/items/armor/RogueArmor.ts',
      'logic/items/scrolls/ScrollOfPsionicBlast.ts',
    ],
    digest: '132d9e7d9bbd',
    keys: ['does.blindness'],
  },
  {
    files: ['logic/actors/buffs/Levitation.ts', 'logic/levels/Level.ts'],
    digest: '0e7ee66f684e',
    keys: ['does.levitation'],
  },
];
