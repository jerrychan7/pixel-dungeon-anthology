// 每条 es 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Hero.name': {
    from: ['shattered', 'actors.hero.hero.name'],
    edits: [['tú', 'héroe']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Hero.levelUp': ['shattered', 'actors.hero.hero.level_up'],
  'Hero.catchFire': ['shattered', 'actors.buffs.burning.heromsg'],
  'Hero.paralysed': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Hero.poisoned': {
    from: ['remixed', 'Hero_StaPoison'],
    edits: [['¡Estás', '¡Te han']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Hero.ooze': {
    own: '自译，未经母语者审校',
  },
  'Hero.cantMove': ['remixed', 'Hero_StaRoots'],
  'Hero.weakened': { own: '按核对意见改写，和上游译法不同；自译，未经母语者审校' },
  'Hero.blinded': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Hero.furious': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Hero.furiousStatus': ['remixed', 'Hero_StaFurious'],
  'Hero.charmed': {
    from: ['remixed', 'Hero_StaCharm'],
    edits: [['¡Estás', '¡Te han']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Hero.crippled': {
    from: ['shattered', 'actors.buffs.cripple.heromsg'],
    edits: [['¡Estás', '¡Te han']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Hero.bleeding': ['remixed', 'Hero_StaBleeding'],
  'Hero.spinning': ['remixed', 'Hero_StaVertigo'],
  'Hero.leave': {
    own: '自译，未经母语者审校',
  },
  'Hero.somethingElse': ['remixed', 'Hero_SomethingElse'],
  'Hero.lockedChest': ['remixed', 'Hero_LockedChest'],
  'Hero.lockedDoor': ['shattered', 'actors.hero.hero.locked_door'],
  'Hero.noticed': ['shattered', 'actors.hero.hero.noticed_smth'],
  'Hero.search': ['shattered', 'actors.hero.hero.search'],
  'Hero.newLevel': { own: '自译，未经母语者审校' },
  'Hero.youNowHave': {
    own: '自译，未经母语者审校',
  },
  'WndResurrect.message': {
    from: ['remixed', 'WndResurrect_Message'],
    edits: [
      ['para completar esta mazmorra', 'de vencer esta mazmorra'],
      ['¿La aceptas?', '¿La aprovecharás?'],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'WndResurrect.yes': {
    from: ['remixed', 'WndResurrect_Yes'],
    edits: [['Si,', 'Sí,']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WndResurrect.no': ['remixed', 'WndResurrect_No'],
  'HeroClass.warrior': ['shattered', 'actors.hero.heroclass.warrior'],
  'HeroClass.warriorPerk1': ['remixed', 'HeroClass_WarPerks_0'],
  'HeroClass.warriorPerk2': ['remixed', 'HeroClass_WarPerks_1'],
  'HeroClass.warriorPerk3': ['remixed', 'HeroClass_WarPerks_2'],
  'HeroClass.warriorPerk4': ['remixed', 'HeroClass_WarPerks_3'],
  'HeroClass.warriorPerk5': {
    from: ['remixed', 'HeroClass_WarPerks_4'],
    edits: [['Pociones de Fuerza', 'la Poción de fuerza']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.mage': ['shattered', 'actors.hero.heroclass.mage'],
  'HeroClass.magePerk1': {
    from: ['remixed', 'HeroClass_MagPerks_0'],
    edits: [['única de Misiles mágicos.', 'de proyectiles mágicos única.']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.magePerk2': ['remixed', 'HeroClass_MagPerks_1'],
  'HeroClass.magePerk3': {
    from: ['remixed', 'HeroClass_MagPerks_2'],
    edits: [],
    reason: '去掉原译文里多打的空格',
  },
  'HeroClass.magePerk4': ['remixed', 'HeroClass_MagPerks_3'],
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [
      [
        'Los pergaminos de identificación son reconocidos',
        'El pergamino de identificación es reconocido',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [['granujas empiezan con un Anillo de las', 'pícaros empiezan con un Anillo de']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.roguePerk2': {
    from: ['remixed', 'HeroClass_RogPerks_1'],
    edits: [
      ['granujas', 'pícaros'],
      ['un tipo de anillo al equiparlo.', 'el tipo de un anillo al equipárselo.'],
    ],
    reason: '按术语表、上下文和原版意思改过；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HeroClass.roguePerk3': {
    from: ['remixed', 'HeroClass_RogPerks_2'],
    edits: [['granujas', 'pícaros']],
    reason: '按术语表、上下文和原版意思改过',
  },
  'HeroClass.roguePerk4': {
    from: ['remixed', 'HeroClass_RogPerks_3'],
    edits: [['granujas', 'pícaros']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.roguePerk5': {
    from: ['remixed', 'HeroClass_RogPerks_4'],
    edits: [['granujas', 'pícaros']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.roguePerk6': {
    from: ['remixed', 'HeroClass_RogPerks_5'],
    edits: [
      [
        'Los Pergaminos de mapeo mágico son identificados',
        'El pergamino de mapeo mágico está identificado',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.huntress': ['shattered', 'actors.hero.heroclass.huntress'],
  'HeroClass.huntressPerk1': ['remixed', 'HeroClass_HunPerks_0'],
  'HeroClass.huntressPerk2': {
    from: ['remixed', 'HeroClass_HunPerks_1'],
    edits: [
      ['boomerang', 'búmeran'],
      ['que', 'único que'],
    ],
    reason:
      '按术语对照表统一，顺带改错字和语法；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HeroClass.huntressPerk3': {
    from: ['remixed', 'HeroClass_HunPerks_2'],
    edits: [['un bonus de daño', 'daño adicional por el exceso de fuerza']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.huntressPerk4': {
    from: ['remixed', 'HeroClass_HunPerks_3'],
    edits: [['las gotas', 'cada gota']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroClass.huntressPerk5': {
    from: ['remixed', 'HeroClass_HunPerks_4'],
    edits: [['enemigos', 'los monstruos']],
    reason: '去掉仓库译文首尾的空格；按术语对照表统一，顺带改错字和语法',
  },
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': {
    from: ['remixed', 'HeroSubClass_DescGlad'],
    edits: [['exito', 'éxito']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'HeroSubClass.berserker': ['shattered', 'actors.hero.herosubclass.berserker'],
  'HeroSubClass.berserkerDesc': {
    from: ['remixed', 'HeroSubClass_DescBers'],
    edits: [
      [
        '_Berserker_ entra en un estado de furia salvaje que aumente el daño causado.',
        '_Frenético_ entra en un estado de furia salvaje que aumenta mucho el daño que causa.',
      ],
      ['Cuando e', 'Cuantos más enemigos rodeen al _Frenético_, más rápido ataca. Cuando e'],
    ],
    reason: '按术语对照表统一，顺带改错字和语法；1.9.2a 在前面加了一句，这一句自译，未经母语者审校',
  },
  'HeroSubClass.warlock': ['shattered', 'actors.hero.herosubclass.warlock'],
  'HeroSubClass.warlockDesc': {
    from: ['remixed', 'HeroSubClass_DescWarL'],
    edits: [
      [
        'enemigo el _Brujo_ consume su alma. Esto cura sus heridas y llena su estómago.',
        'enemigo, el _Brujo_ consume su alma. Esto cura sus heridas y sacia su hambre.',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroSubClass.battlemage': ['shattered', 'actors.hero.herosubclass.battlemage'],
  'HeroSubClass.battlemageDesc': {
    from: ['remixed', 'HeroSubClass_DescBatM'],
    edits: [['golpe consecutivo', 'golpe que acierta']],
    reason: '对照英文改错译、漏译',
  },
  'HeroSubClass.assassin': ['shattered', 'actors.hero.herosubclass.assassin'],
  'HeroSubClass.assassinDesc': ['remixed', 'HeroSubClass_DescAssa'],
  'HeroSubClass.freerunner': ['shattered', 'actors.hero.herosubclass.freerunner'],
  'HeroSubClass.freerunnerDesc': {
    from: ['remixed', 'HeroSubClass_DescFreR'],
    edits: [
      [
        '_Corredor_ puede moverse casi el doble de rápido que la mayoría de monstruos. Cuando está corriendo es más difícil acertarle. Para ello no puede estar impedido ni hambriento.',
        '_Acróbata_ puede moverse casi el doble de rápido que la mayoría de monstruos. Cuando está corriendo es mucho más difícil acertarle. Para ello no puede llevar una carga excesiva ni estar famélico.',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroSubClass.sniper': ['shattered', 'actors.hero.herosubclass.sniper'],
  'HeroSubClass.sniperDesc': {
    from: ['remixed', 'HeroSubClass_DescSnip'],
    edits: [
      [
        'Los _Tiradores_ son capaces de detectar los puntos débiles de la armadura de su enemigo, ignorándola cuando usan',
        'La _Francotiradora_ es capaz de detectar los puntos débiles de la armadura del enemigo, ignorándola cuando usa',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'HeroSubClass.warden': ['shattered', 'actors.hero.herosubclass.warden'],
  'HeroSubClass.wardenDesc': {
    from: ['remixed', 'HeroSubClass_DescWard'],
    edits: [
      [
        'los _Guardabosques_ recolectar gotas de rocío y semillas a partir de plantas.',
        'las _Guardabosques_ recolectar de las plantas semillas y alguna que otra gota de rocío.',
      ],
    ],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
} satisfies TranslationSources<typeof en>;
