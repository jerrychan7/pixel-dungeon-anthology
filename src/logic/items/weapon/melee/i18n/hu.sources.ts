// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'MeleeWeapon.intro.plain': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.upgraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.degraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.broken': { own: '自译，未经母语者审校' },
  'MeleeWeapon.damage': {
    from: ['remixed', 'MeleeWeapon_Info2a'],
    edits: [
      ['Ennek az átlagos sebzése %d ütésenként.', 'Átlagosan {damage} pontot sebez ütésenként. '],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MeleeWeapon.typicalDamage': {
    from: ['remixed', 'MeleeWeapon_Info2b'],
    edits: [
      [
        'Tipkus átlagos ütőereje %1$d pont csapásonként és általában %2$d pontnyi erő szükséges a használatához.',
        'Egy átlagos példánya átlagosan {damage} pontot sebez ütésenként, és rendszerint {str} pont erő kell hozzá. ',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MeleeWeapon.tooHeavy': {
    from: ['shattered', 'items.weapon.melee.meleeweapon.probably_too_heavy'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.balance.fast': {
    from: ['shattered', 'items.weapon.melee.scimitar.stats_desc'],
    edits: [['Elég gyors fegyver.', 'Ez egy meglehetősen gyors fegyver. ']],
    reason: '对照英文改正，未经母语者审校',
  },
  'MeleeWeapon.balance.slow': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.accurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.inaccurate': {
    from: ['shattered', 'items.weapon.melee.sickle.stats_desc'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.balance.fastAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.fastInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balancedSpeed': {
    from: ['remixed', 'MeleeWeapon_Info4a'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.balancedAccuracy': {
    from: ['remixed', 'MeleeWeapon_Info4b'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['Mágia árad belőle.', 'Bűbáj van rajta.']],
    reason: '对照英文改正，未经母语者审校',
  },
  'MeleeWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    edits: [
      [
        'A gyenge erőnléted miatt a pontossága és a gyorsasága minden támadásodnak ezzel a/az %s csökken.',
        '\n\nA kevés erőd miatt ezzel a fegyverrel ({name}) pontatlanabbul és lassabban támadsz.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    edits: [
      [
        'A rendkívüli erőnléted miatt a pontossága és a gyorsasága minden támadásodnak ezzel a/az %s nő.',
        '\n\nA fölös erődnek köszönhetően ezzel a fegyverrel ({name}) nagyobbat sebzel.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MeleeWeapon.held': {
    from: ['remixed', 'MissileWeapon_Info4'],
    edits: [['Már a kezedbe van a %s', '\n\nKészenlétben tartod ezt a fegyvert: {name}.']],
    reason: '对照英文改正，未经母语者审校',
  },
  'MeleeWeapon.heldCursed': { own: '自译，未经母语者审校' },
  'MeleeWeapon.lurking': {
    from: ['remixed', 'MeleeWeapon_Info7c'],
    edits: [
      [
        'Ártalmas varázslatot érzel bújkálni ebben a(z) %s-ban.',
        '\n\nÉrzed, hogy rosszindulatú mágia lappang benne: {name}.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'BattleAxe.name': ['shattered', 'items.weapon.melee.battleaxe.name'],
  'BattleAxe.info': {
    from: ['remixed', 'BattleAxe_Info'],
    edits: [
      [
        'A hatalmas acél fej jelentős lendülettel látje el ennek a csatabárdnak minden csapását.',
        'A hatalmas acélfej jelentős lendülettel látja el ennek a csatabárdnak minden csapását.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Dagger.name': ['shattered', 'items.weapon.melee.dagger.name'],
  'Dagger.info': ['remixed', 'Dagger_Info'],
  'Glaive.name': {
    from: ['shattered', 'items.weapon.melee.glaive.name'],
    edits: [['szurony', 'gléfe']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Glaive.info': {
    from: ['remixed', 'Glaive_Info'],
    edits: [
      [
        'Egy kard pengéje amit egy hosszú rúd végére erősítettek.',
        'Egy kard pengéje, amit egy hosszú rúd végére erősítettek.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Knuckles.name': {
    from: ['remixed', 'Knuckles_Name'],
    edits: [['boxer', 'bokszer']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Knuckles.info': {
    from: ['remixed', 'Knuckles_Info'],
    edits: [
      [
        'Egy fémdarab ami úgy lett kialakítva, hogy tökéletesen passzoljon egy ökölhöz.',
        'Egy fémdarab, ami úgy lett kialakítva, hogy tökéletesen passzoljon egy ökölhöz.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Longsword.name': ['shattered', 'items.weapon.melee.longsword.name'],
  'Longsword.info': ['remixed', 'Longsword_Info'],
  'Mace.name': ['shattered', 'items.weapon.melee.mace.name'],
  'Mace.info': ['remixed', 'Mace_Info'],
  'Quarterstaff.name': ['shattered', 'items.weapon.melee.quarterstaff.name'],
  'Quarterstaff.info': ['shattered', 'items.weapon.melee.quarterstaff.desc'],
  'ShortSword.selectWeapon': {
    from: ['remixed', 'ShortSword_Select'],
    edits: [['Válassz ki a fegyvert a fejlesztéshez', 'Válaszd ki a fejlesztendő fegyvert']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ShortSword.reforged': {
    from: ['remixed', 'ShortSword_Reforged'],
    edits: [
      [
        'belekovácsoltad a rövidkardot és így feljavítottad ezt: %s',
        'átkovácsoltad a rövidkardot, és ezzel fejlesztetted ezt: {item}',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ShortSword.notBoomerang': {
    from: ['remixed', 'ShortSword_NotBoomerang'],
    edits: [['nem tudsz így fejleszteni boomerangot', 'a bumerángot nem lehet így fejleszteni']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ShortSword.name': ['remixed', 'ShortSword_Name'],
  'ShortSword.info': {
    from: ['remixed', 'ShortSword_Info'],
    edits: [
      [
        'Ez valóban egész rövid, csak néhány centivel hosszabb mint egy tőr.',
        'Ez valóban egész rövid, csak néhány centivel hosszabb, mint egy tőr.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Spear.name': ['shattered', 'items.weapon.melee.spear.name'],
  'Spear.info': ['shattered', 'items.weapon.melee.spear.desc'],
  'Sword.name': ['shattered', 'items.weapon.melee.sword.name'],
  'Sword.info': { own: '自译，未经母语者审校' },
  'WarHammer.name': ['shattered', 'items.weapon.melee.warhammer.name'],
  'WarHammer.info': ['remixed', 'WarHammer_Info'],
} satisfies TranslationSources<typeof en>;
