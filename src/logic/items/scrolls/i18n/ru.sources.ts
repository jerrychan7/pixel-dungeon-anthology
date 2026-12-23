// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Scroll.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [
      ['Вы ослеплены и', 'Вслепую свиток'],
      ['можете разобрать, что написано на этом свитке.', 'прочесть.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Scroll.unknownName': {
    from: ['remixed', 'Scroll_Name'],
    edits: [['"%s"', '«%s»']],
    reason: '只差引号和空白；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Scroll.unknownInfo': {
    from: ['remixed', 'Scroll_Info'],
    edits: [['случится', 'случится,']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'InventoryScroll.warning': {
    from: ['remixed', 'InventoryScroll_Warning'],
    edits: [['Ты уверен, что хочешь', 'Точно']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'InventoryScroll.yes': {
    from: ['shattered', 'items.scrolls.inventoryscroll.yes'],
    edits: [['я уверен', 'точно']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'InventoryScroll.no': {
    from: ['shattered', 'items.scrolls.inventoryscroll.no'],
    edits: [['я передумал', 'не стоит']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'InventoryScroll.title': {
    from: ['remixed', 'InventoryScroll_Title'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfChallenge.name': {
    from: ['remixed', 'ScrollOfChallenge_Name'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfChallenge.roar': ['remixed', 'ScrollOfChallenge_Info1'],
  'ScrollOfChallenge.info': {
    from: ['remixed', 'ScrollOfChallenge_Info'],
    edits: [
      ['указывая место твоего положения', 'выдавая твоё местоположение'],
      ['на уровне', 'на этаже'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfEnchantment.glows': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.name': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.title': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.info': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.name': ['shattered', 'items.scrolls.scrollofidentify.name'],
  'ScrollOfIdentify.title': ['remixed', 'ScrollOfIdentify_InvTitle'],
  'ScrollOfIdentify.itIs': ['remixed', 'ScrollOfIdentify_Info1'],
  'ScrollOfIdentify.info': ['remixed', 'ScrollOfIdentify_Info'],
  'ScrollOfLullaby.name': ['shattered', 'items.scrolls.scrolloflullaby.name'],
  'ScrollOfLullaby.melody': ['remixed', 'ScrollOfLullaby_Info1'],
  'ScrollOfLullaby.one': ['remixed', 'ScrollOfLullaby_Info2'],
  'ScrollOfLullaby.many': ['remixed', 'ScrollOfLullaby_Info3'],
  'ScrollOfLullaby.info': ['remixed', 'ScrollOfLullaby_Info'],
  'ScrollOfMagicMapping.layout': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
    edits: [
      ['вы знакомы с планировкой', 'тебе известна планировка'],
      ['этого уровня', 'этого этажа'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
    edits: [
      ['ваш', 'твой'],
      ['Вам', 'Тебе'],
      ['картина уровня', 'картина этажа'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfMirrorImage.name': ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
  'ScrollOfMirrorImage.info': {
    from: ['remixed', 'ScrollOfMirrorImage_Info'],
    edits: [
      [
        'твоего иллюзорного близнеца, который устремится',
        'твоих иллюзорных близнецов, которые устремятся',
      ],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfPsionicBlast.name': {
    from: ['remixed', 'ScrollOfPsionicBlast_Name'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfPsionicBlast.info': ['remixed', 'ScrollOfPsionicBlast_Info'],
  'ScrollOfRecharging.name': ['shattered', 'items.scrolls.scrollofrecharging.name'],
  'ScrollOfRecharging.nothing': ['remixed', 'ScrollOfRecharging_Info2'],
  'ScrollOfRecharging.info': {
    from: ['remixed', 'ScrollOfRecharging_Info'],
    edits: [['свитке', 'свитке,']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfRecharging.charged.one': ['remixed', 'ScrollOfRecharging_Info1a'],
  'ScrollOfRecharging.charged.few': ['remixed', 'ScrollOfRecharging_Info1b'],
  'ScrollOfRecharging.charged.many': ['remixed', 'ScrollOfRecharging_Info1b'],
  'ScrollOfRecharging.charged.other': ['remixed', 'ScrollOfRecharging_Info1b'],
  'ScrollOfRemoveCurse.cleansed': ['remixed', 'ScrollOfRemoveCurse_Proced'],
  'ScrollOfRemoveCurse.notCleansed': ['remixed', 'ScrollOfRemoveCurse_NoProced'],
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': {
    from: ['remixed', 'ScrollOfRemoveCurse_Info'],
    edits: [
      [
        'проклятья со всех предметов, позволяя тебе их снять',
        'злые чары с оружия, брони, колец и прочих вещей, не дающие их снять',
      ],
      ['злые чары', 'злое зачарование'],
      ['не дающие', 'не дающее'],
    ],
    reason: '原译漏了武器、护甲和戒指；按术语表统一用词',
  },
  'ScrollOfTeleportation.teleported': {
    from: ['shattered', 'items.scrolls.scrollofteleportation.tele'],
    edits: [
      ['мгновенье', 'мгновение'],
      ['вы оказываетесь', 'ты оказываешься'],
      ['месте уровня', 'месте этажа'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfTeleportation.noTeleport': ['remixed', 'ScrollOfTeleportation_NoTeleport'],
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': {
    from: ['remixed', 'ScrollOfTeleportation_Info'],
    edits: [
      ['текущего уровня', 'уровня подземелья'],
      ['точку уровня', 'точку этажа'],
    ],
    reason: '按术语表统一用词',
  },
  'ScrollOfTerror.name': ['shattered', 'items.scrolls.scrollofterror.name'],
  'ScrollOfTerror.flash': ['shattered', 'items.scrolls.scrollofterror.none'],
  'ScrollOfTerror.one': ['shattered', 'items.scrolls.scrollofterror.one'],
  'ScrollOfTerror.many': ['shattered', 'items.scrolls.scrollofterror.many'],
  'ScrollOfTerror.info': ['remixed', 'ScrollOfTerror_Info'],
  'ScrollOfUpgrade.looksBetter': ['remixed', 'ScrollOfUpgrade_LooksBetter'],
  'ScrollOfUpgrade.name': ['shattered', 'items.scrolls.scrollofupgrade.name'],
  'ScrollOfUpgrade.title': ['remixed', 'ScrollOfUpgrade_InvTitle'],
  'ScrollOfUpgrade.info': {
    from: ['remixed', 'ScrollOfUpgrade_Info'],
    edits: [['возрастёт;', 'возрастут;']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfWipeOut.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [
      ['Вы ослеплены и', 'Вслепую свиток'],
      ['можете разобрать, что написано на этом свитке.', 'прочесть.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfWipeOut.name': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
