// 每条 ru 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Hero.name': {
    from: ['shattered', 'actors.hero.hero.name'],
    edits: [['вы', 'ты']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.levelUp': ['shattered', 'actors.hero.hero.level_up'],
  'Hero.catchFire': {
    from: ['shattered', 'actors.buffs.burning.heromsg'],
    edits: [['Вы загорелись!', 'Тебя охватывает огонь!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.paralysed': {
    from: ['shattered', 'actors.buffs.paralysis.heromsg'],
    edits: [['Вы парализованы!', 'Тебя сковал паралич!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.poisoned': {
    from: ['shattered', 'actors.buffs.poison.heromsg'],
    edits: [['Вы отравлены!', 'Тебя отравили!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.ooze': {
    from: ['shattered', 'actors.buffs.ooze.heromsg'],
    edits: [
      ['Ядовитая', 'Едкая'],
      ['вашу', 'твою'],
      ['Надо её смыть!', 'Смой её!'],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.cantMove': {
    from: ['shattered', 'actors.buffs.roots.heromsg'],
    edits: [
      ['Вы', 'Ты'],
      ['можете', 'можешь'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.weakened': {
    from: ['shattered', 'actors.buffs.weakness.heromsg'],
    edits: [['Вы чувствуете', 'Ты чувствуешь']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.blinded': {
    from: ['shattered', 'actors.buffs.blindness.heromsg'],
    edits: [['Вас', 'Тебя']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.furious': {
    from: ['shattered', 'actors.buffs.fury.heromsg'],
    edits: [['Вы в ярости!', 'Тебя охватывает ярость!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.furiousStatus': {
    from: ['shattered', 'actors.buffs.fury.name'],
    edits: [['ожесточен', 'ожесточён']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.charmed': {
    from: ['shattered', 'actors.buffs.charm.heromsg'],
    edits: [['Вы очарованы!', 'Тебя очаровали!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.crippled': {
    from: ['shattered', 'actors.buffs.cripple.heromsg'],
    edits: [['Вы покалечены!', 'Тебя покалечили!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.bleeding': {
    from: ['shattered', 'actors.buffs.bleeding.heromsg'],
    edits: [['вас', 'тебя']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.spinning': ['remixed', 'Hero_StaVertigo'],
  'Hero.leave': {
    from: ['remixed', 'Hero_Leave'],
    edits: [['Remixed Dungeon', 'Pixel Dungeon']],
    reason: '游戏名按本项目改',
  },
  'Hero.somethingElse': ['remixed', 'Hero_SomethingElse'],
  'Hero.lockedChest': ['remixed', 'Hero_LockedChest'],
  'Hero.lockedDoor': {
    from: ['shattered', 'actors.hero.hero.locked_door'],
    edits: [['вас', 'тебя']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.noticed': {
    from: ['shattered', 'actors.hero.hero.noticed_smth'],
    edits: [
      ['Вы', 'Ты'],
      ['заметили.', 'замечаешь.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hero.search': { own: '自译，未经母语者审校' },
  'Hero.newLevel': { own: '自译，未经母语者审校' },
  'Hero.youNowHave': { own: '自译，未经母语者审校' },
  'WndResurrect.message': {
    from: ['remixed', 'WndResurrect_Message'],
    edits: [
      ['погиб,', 'умираешь,'],
      ['ли ты ', ''],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'WndResurrect.yes': ['remixed', 'WndResurrect_Yes'],
  'WndResurrect.no': ['remixed', 'WndResurrect_No'],
  'HeroClass.warrior': ['shattered', 'actors.hero.heroclass.warrior'],
  'HeroClass.warriorPerk1': ['remixed', 'HeroClass_WarPerks_0'],
  'HeroClass.warriorPerk2': {
    from: ['remixed', 'HeroClass_WarPerks_1'],
    edits: [
      ['мечом. Который,', 'мечом, который'],
      ['дальнейшем,', 'дальнейшем'],
      ['"перековать" для улучшения другого оружия', '«перековать», чтобы улучшить другое оружие'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HeroClass.warriorPerk3': ['remixed', 'HeroClass_WarPerks_2'],
  'HeroClass.warriorPerk4': ['remixed', 'HeroClass_WarPerks_3'],
  'HeroClass.warriorPerk5': ['remixed', 'HeroClass_WarPerks_4'],
  'HeroClass.mage': ['shattered', 'actors.hero.heroclass.mage'],
  'HeroClass.magePerk1': {
    from: ['remixed', 'HeroClass_MagPerks_0'],
    edits: [
      ['Волшебных Снарядов. Которую,', 'Магической стрелы, которую'],
      ['дальнейшем,', 'дальнейшем'],
      [
        '"развоплотить" для улучшения другой палочки.',
        '«развоплотить», чтобы улучшить другую палочку.',
      ],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HeroClass.magePerk2': ['remixed', 'HeroClass_MagPerks_1'],
  'HeroClass.magePerk3': ['remixed', 'HeroClass_MagPerks_2'],
  'HeroClass.magePerk4': {
    from: ['remixed', 'HeroClass_MagPerks_3'],
    edits: [['палочки в ближнем бою', 'палочки как оружие ближнего боя']],
    reason: '按术语表统一用词',
  },
  'HeroClass.magePerk5': ['remixed', 'HeroClass_MagPerks_5'],
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [['Воры', 'Разбойники']],
    reason: '按术语表统一用词',
  },
  'HeroClass.roguePerk2': {
    from: ['remixed', 'HeroClass_RogPerks_1'],
    edits: [['Воры', 'Разбойники']],
    reason: '按术语表统一用词',
  },
  'HeroClass.roguePerk3': {
    from: ['remixed', 'HeroClass_RogPerks_2'],
    edits: [['Воры - эксперты легкой брони,в ней', 'Разбойники - эксперты лёгкой брони, в ней']],
    reason: '按术语表统一用词',
  },
  'HeroClass.roguePerk4': {
    from: ['remixed', 'HeroClass_RogPerks_3'],
    edits: [['Воры', 'Разбойники']],
    reason: '按术语表统一用词',
  },
  'HeroClass.roguePerk5': {
    from: ['remixed', 'HeroClass_RogPerks_4'],
    edits: [['Воры', 'Разбойники']],
    reason: '按术语表统一用词',
  },
  'HeroClass.roguePerk6': {
    from: ['remixed', 'HeroClass_RogPerks_5'],
    edits: [['Магической Картографии', 'Магической карты']],
    reason: '按术语表统一用词',
  },
  'HeroClass.huntress': ['shattered', 'actors.hero.heroclass.huntress'],
  'HeroClass.huntressPerk1': ['remixed', 'HeroClass_HunPerks_0'],
  'HeroClass.huntressPerk2': ['remixed', 'HeroClass_HunPerks_1'],
  'HeroClass.huntressPerk3': ['remixed', 'HeroClass_HunPerks_2'],
  'HeroClass.huntressPerk4': ['remixed', 'HeroClass_HunPerks_3'],
  'HeroClass.huntressPerk5': ['remixed', 'HeroClass_HunPerks_4'],
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': {
    from: ['remixed', 'HeroSubClass_DescGlad'],
    edits: [['позволяет,', 'позволяет']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'HeroSubClass.berserker': ['shattered', 'actors.hero.herosubclass.berserker'],
  'HeroSubClass.berserkerDesc': {
    from: ['remixed', 'HeroSubClass_DescBers'],
    edits: [
      ['Будучи с', 'Чем больше врагов окружает _Берсерка_, тем быстрее он атакует. Будучи с'],
    ],
    reason: '1.9.2a 在前面加了一句，这一句自译，未经母语者审校',
  },
  'HeroSubClass.warlock': ['shattered', 'actors.hero.herosubclass.warlock'],
  'HeroSubClass.warlockDesc': ['remixed', 'HeroSubClass_DescWarL'],
  'HeroSubClass.battlemage': ['shattered', 'actors.hero.herosubclass.battlemage'],
  'HeroSubClass.battlemageDesc': ['remixed', 'HeroSubClass_DescBatM'],
  'HeroSubClass.assassin': ['shattered', 'actors.hero.herosubclass.assassin'],
  'HeroSubClass.assassinDesc': ['remixed', 'HeroSubClass_DescAssa'],
  'HeroSubClass.freerunner': ['shattered', 'actors.hero.herosubclass.freerunner'],
  'HeroSubClass.freerunnerDesc': {
    from: ['remixed', 'HeroSubClass_DescFreR'],
    edits: [
      ['_Бегун_', '_Бродяга_'],
      ['движущегося _Бегуна_', 'движущегося бродягу'],
      ['двигается', 'может двигаться'],
    ],
    reason: '按术语表统一用词',
  },
  'HeroSubClass.sniper': ['shattered', 'actors.hero.herosubclass.sniper'],
  'HeroSubClass.sniperDesc': ['remixed', 'HeroSubClass_DescSnip'],
  'HeroSubClass.warden': ['shattered', 'actors.hero.herosubclass.warden'],
  'HeroSubClass.wardenDesc': {
    from: ['remixed', 'HeroSubClass_DescWard'],
    edits: [['_Травница_', '_Хранительница_']],
    reason: '按术语表统一用词',
  },
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
} satisfies TranslationSources<typeof en>;
