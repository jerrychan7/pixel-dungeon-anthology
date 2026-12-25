// 本目录词条里讲规则的句子依据哪些规则文件（从 src/ 起的路径），以及这些文件的内容摘要。文件改了检查
// 会失败，看过句子还对不对以后换上新摘要。

import type { RuleGroup } from '../core/draft-format';

export const textRules: readonly RuleGroup[] = [
  {
    files: ['logic/levels/Level.ts'],
    digest: '5089efb23f3c',
    keys: ['respawnPointer'],
  },
  {
    files: ['logic/actors/Char.ts', 'logic/actors/mobs/Mob.ts'],
    digest: '73b63446c121',
    keys: ['introHit', 'hitAgainst'],
  },
  {
    files: ['logic/actors/Char.ts', 'logic/actors/buffs/Buff.ts'],
    digest: 'f70eeae51f95',
    keys: ['introResist'],
  },
  {
    files: ['logic/actors/mobs/Mob.ts'],
    digest: 'f55532e0aeee',
    keys: ['introLevel', 'ifLevel', 'onHit'],
  },
  {
    files: ['logic/actors/mobs/Bestiary.ts', 'logic/levels/Level.ts'],
    digest: 'ac8306d17059',
    keys: ['variant'],
  },
  {
    files: ['logic/actors/mobs/Bestiary.ts'],
    digest: '5bea0bfb5435',
    keys: ['hasVariant'],
  },
  {
    files: ['logic/actors/mobs/Albino.ts'],
    digest: '611048efd8da',
    keys: ['bleed'],
  },
  {
    files: ['logic/actors/mobs/Thief.ts', 'logic/actors/hero/Belongings.ts'],
    digest: '5687650dbd09',
    keys: ['steal'],
  },
  {
    files: ['logic/actors/mobs/Thief.ts'],
    digest: 'c273d1a51b1d',
    keys: ['fleeGold'],
  },
  {
    files: ['logic/actors/mobs/Bandit.ts'],
    digest: 'ef3c7a56bf13',
    keys: ['blind'],
  },
  {
    files: ['logic/actors/mobs/Bat.ts'],
    digest: 'b5766b45530e',
    keys: ['batHeal'],
  },
  {
    files: ['logic/actors/mobs/Brute.ts'],
    digest: 'b1a476dbdf48',
    keys: ['enraged'],
  },
  {
    files: ['logic/actors/mobs/Spinner.ts'],
    digest: '1515fd626f2c',
    keys: ['poison'],
  },
  {
    files: ['logic/actors/mobs/Elemental.ts', 'logic/actors/buffs/Burning.ts'],
    digest: 'c781f3d2d711',
    keys: ['burn'],
  },
  {
    files: ['logic/actors/mobs/Elemental.ts', 'logic/actors/buffs/Frost.ts'],
    digest: 'fc25e0b02109',
    keys: ['frost'],
  },
  {
    files: ['logic/actors/mobs/Monk.ts'],
    digest: 'd357d1201192',
    keys: ['disarm'],
  },
  {
    files: ['logic/actors/mobs/Senior.ts'],
    digest: 'c8bd75e3daaa',
    keys: ['paralyse'],
  },
  {
    files: ['logic/actors/mobs/Succubus.ts', 'logic/actors/hero/HeroActions.ts'],
    digest: '2c10436faa5c',
    keys: ['charm'],
  },
  {
    files: ['logic/actors/mobs/Succubus.ts'],
    digest: '078dace1d740',
    keys: ['blink'],
  },
  {
    files: ['logic/actors/mobs/Scorpio.ts'],
    digest: '3d743a9c7092',
    keys: ['keepAway'],
  },
  {
    files: ['logic/actors/mobs/Scorpio.ts', 'logic/actors/buffs/Cripple.ts'],
    digest: '62628e7e35b2',
    keys: ['cripple'],
  },
  {
    files: ['logic/actors/mobs/Acidic.ts'],
    digest: '28bc53889b84',
    keys: ['splash'],
  },
  {
    files: ['logic/actors/mobs/FetidRat.ts'],
    digest: '738af1ca5706',
    keys: ['gas'],
  },
  {
    files: ['logic/actors/mobs/Skeleton.ts'],
    digest: '18f914149b15',
    keys: ['explosion', 'ifSkeletonWeapon'],
  },
  {
    files: ['logic/actors/mobs/Swarm.ts'],
    digest: 'd5d4e5486d09',
    keys: ['split', 'splitChance'],
  },
  {
    files: ['logic/actors/mobs/Shaman.ts'],
    digest: '04b61239bcc8',
    keys: ['shamanZap'],
  },
  {
    files: ['logic/actors/mobs/Warlock.ts'],
    digest: '7d5f3768244b',
    keys: ['warlockZap'],
  },
  {
    files: ['logic/actors/mobs/Warlock.ts', 'logic/actors/buffs/Weakness.ts'],
    digest: '183237261056',
    keys: ['weaken'],
  },
  {
    files: ['logic/actors/mobs/Eye.ts'],
    digest: '8be17cdc8dd0',
    keys: ['gaze'],
  },
  {
    files: ['logic/actors/mobs/CursePersonification.ts'],
    digest: '9293a8937ad6',
    keys: ['curse'],
  },
  {
    files: ['logic/actors/mobs/Mimic.ts'],
    digest: '6dd45c1f38c4',
    keys: ['mimicGold'],
  },
  {
    files: [
      'logic/actors/mobs/Statue.ts',
      'logic/actors/mobs/Mob.ts',
      'logic/items/scrolls/ScrollOfLullaby.ts',
    ],
    digest: '5b0835fafcf8',
    keys: ['statueHit'],
  },
  {
    files: ['logic/levels/painters/StatuePainter.ts'],
    digest: 'dc1e1f141990',
    keys: ['whereStatue'],
  },
  {
    files: ['logic/levels/painters/PoolPainter.ts', 'logic/actors/mobs/Piranha.ts'],
    digest: 'd50c2e92f8a7',
    keys: ['wherePiranha'],
  },
  {
    files: ['logic/items/Heap.ts', 'logic/actors/mobs/Wraith.ts'],
    digest: '2b976e356e32',
    keys: ['whereWraith'],
  },
  {
    files: [
      'logic/levels/RegularLevel.ts',
      'logic/levels/painters/TreasuryPainter.ts',
      'logic/levels/painters/RatKingPainter.ts',
      'logic/actors/mobs/Mimic.ts',
    ],
    digest: '1526731576c6',
    keys: ['whereMimic'],
  },
  {
    files: ['logic/actors/mobs/npcs/Ghost.ts'],
    digest: '43b0eabd9192',
    keys: ['whereFetid', 'whereCurse', 'ifRose'],
  },
  {
    files: ['logic/actors/mobs/Statue.ts'],
    digest: 'f483d688f1ba',
    keys: ['ifStatueWeapon', 'statueDrop'],
  },
  {
    files: ['logic/actors/mobs/npcs/Imp.ts'],
    digest: '52b50997af5c',
    keys: ['ifImp'],
  },
  {
    files: [
      'logic/levels/traps/LightningTrap.ts',
      'logic/items/wands/WandOfLightning.ts',
      'logic/items/weapon/enchantments/Shock.ts',
      'logic/items/armor/glyphs/Potential.ts',
    ],
    digest: 'b6f6baa30ed2',
    keys: ['source.Electricity'],
  },
  {
    files: ['logic/items/rings/RingOfElements.ts', 'logic/actors/buffs/Buff.ts'],
    digest: '264a40c408be',
    keys: ['introDuration'],
  },
  {
    files: ['logic/actors/mobs/npcs/Ghost.ts', 'logic/actors/mobs/FetidRat.ts'],
    digest: '845f46863d86',
    keys: ['ifSkull'],
  },
  {
    files: ['logic/actors/mobs/Statue.ts', 'logic/items/Generator.ts'],
    digest: '09b32a987593',
    keys: ['statueTable'],
  },
  {
    files: [
      'logic/actors/mobs/Mimic.ts',
      'logic/actors/mobs/Statue.ts',
      'logic/actors/mobs/Piranha.ts',
    ],
    digest: '9d9b777ad1c5',
    keys: ['healthStep'],
  },
  {
    files: ['logic/actors/mobs/Skeleton.ts', 'logic/items/Generator.ts'],
    digest: 'd0fbbd9cb4a6',
    keys: ['skeletonWeapon'],
  },
];
