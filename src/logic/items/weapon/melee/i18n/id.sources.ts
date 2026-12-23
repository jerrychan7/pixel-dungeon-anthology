// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'MeleeWeapon.intro.plain': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.upgraded': {
    from: ['remixed', 'MeleeWeapon_Info1a'],
    edits: [
      [
        '%1$s ini adalah senjata jarak dekat %2$s tingkat%3$d .',
        '{name} ini adalah senjata jarak dekat tingkat {tier} yang sudah ditingkatkan.',
      ],
    ],
    reason: '占位符语序订正',
  },
  'MeleeWeapon.intro.degraded': {
    from: ['remixed', 'MeleeWeapon_Info1a'],
    edits: [
      [
        '%1$s ini adalah senjata jarak dekat %2$s tingkat%3$d .',
        '{name} ini adalah senjata jarak dekat tingkat {tier} yang mutunya menurun.',
      ],
    ],
    reason: '占位符语序订正',
  },
  'MeleeWeapon.intro.broken': {
    from: ['remixed', 'MeleeWeapon_Info1a'],
    edits: [
      [
        '%1$s ini adalah senjata jarak dekat %2$s tingkat%3$d .',
        '{name} ini adalah senjata jarak dekat tingkat {tier} yang rusak.',
      ],
    ],
    reason: '占位符语序订正',
  },
  'MeleeWeapon.damage': {
    from: ['remixed', 'MeleeWeapon_Info2a'],
    edits: [['Serangan biasanya %d poin tiap', 'Kerusakan rata-ratanya {damage} poin per']],
    reason: '来源把“平均”说成“通常”',
  },
  'MeleeWeapon.typicalDamage': {
    from: ['remixed', 'MeleeWeapon_Info2b'],
    edits: [
      [
        'Serangan biasanya %1$d poin tiap pukulan dan membutuhkan %2$d poin kekuatan.',
        'Kerusakan rata-rata senjata jenis ini {damage} poin per pukulan dan biasanya membutuhkan {str} poin Kekuatan.',
      ],
    ],
    reason: '来源把“平均”说成“通常”',
  },
  'MeleeWeapon.tooHeavy': {
    from: ['shattered', 'items.weapon.melee.meleeweapon.probably_too_heavy'],
    edits: [['Mungkin senjata ini', 'Senjata ini mungkin']],
    reason: 'fairly 漏译或译反',
  },
  'MeleeWeapon.balance.fast': {
    from: ['shattered', 'items.weapon.melee.scimitar.stats_desc'],
    edits: [],
    reason: '大小写、标点照英文',
  },
  'MeleeWeapon.balance.slow': {
    from: ['shattered', 'items.weapon.melee.battleaxe.stats_desc'],
    edits: [['lumayan akurat.', 'agak lambat.']],
    reason: 'fairly 漏译或译反',
  },
  'MeleeWeapon.balance.accurate': {
    from: ['shattered', 'items.weapon.melee.battleaxe.stats_desc'],
    edits: [],
    reason: '大小写、标点照英文',
  },
  'MeleeWeapon.balance.inaccurate': {
    from: ['shattered', 'items.weapon.melee.sickle.stats_desc'],
    edits: [['ini adalah senjata yang tidak akurat', 'Senjata ini agak kurang akurat.']],
    reason: '漏了 rather',
  },
  'MeleeWeapon.balance.fastAccurate': {
    from: ['shattered', 'items.weapon.melee.battleaxe.stats_desc'],
    edits: [['lumayan', 'agak cepat dan']],
    reason: 'fairly 漏译或译反',
  },
  'MeleeWeapon.balance.fastInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowAccurate': {
    from: ['shattered', 'items.weapon.melee.battleaxe.stats_desc'],
    edits: [['lumayan', 'agak lambat tetapi']],
    reason: 'fairly 漏译或译反',
  },
  'MeleeWeapon.balance.slowInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balancedSpeed': {
    from: ['remixed', 'MeleeWeapon_Info4a'],
    edits: [['Ini telah diseimbangkan untuk membuatnya', 'Senjata ini sudah diseimbangkan agar']],
    reason: 'fairly 漏译或译反',
  },
  'MeleeWeapon.balancedAccuracy': {
    from: ['remixed', 'MeleeWeapon_Info4b'],
    edits: [['Ini telah diseimbangkan untuk membuatnya', 'Senjata ini sudah diseimbangkan agar']],
    reason: 'fairly 漏译或译反',
  },
  'MeleeWeapon.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['disihir', 'disihir.']],
    reason: '大小写、标点照英文',
  },
  'MeleeWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    edits: [
      [
        'kekuatan yang tidak memadai akurasi dan kecepatan serangan menggunakan ini %s',
        'Kekuatanmu kurang, akurasi dan kecepatan seranganmu dengan {name} ini',
      ],
    ],
    reason: '漏了命中，占位符句子改顺',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    edits: [
      [
        'kekuatan yang lebih serangan Anda menggunakan ini %s',
        'Kekuatanmu berlebih, kerusakan seranganmu dengan {name} ini',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'MeleeWeapon.held': {
    from: ['remixed', 'MissileWeapon_Info4'],
    edits: [['Anda memegang %s dengan siap.', 'Kamu menggenggam {name}, siap dipakai.']],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'MeleeWeapon.heldCursed': {
    from: ['remixed', 'MeleeWeapon_Info7b'],
    edits: [
      [
        ', dan karena telah dikutuk, Anda tidak dapat melepaskannya',
        'Kamu menggenggam {name}, siap dipakai, dan karena terkutuk, kamu tidak berdaya melepaskannya.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'MeleeWeapon.lurking': {
    from: ['remixed', 'MeleeWeapon_Info7c'],
    edits: [
      [
        'Anda dapat merasakan sihir jahat meliputi %s ini.',
        'Kamu bisa merasakan sihir jahat bersembunyi di dalam {name}.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'BattleAxe.name': {
    from: ['remixed', 'BattleAxe_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'BattleAxe.info': {
    from: ['remixed', 'BattleAxe_Info'],
    edits: [
      [
        'Ujung baja besar dari kapak perang ini memberikan berat yang banyak dari tiap serangan.',
        'Kepala baja raksasa kapak perang ini membuat setiap ayunannya sangat berbobot.',
      ],
    ],
    reason: '来源句子搭配不通',
  },
  'Dagger.name': ['shattered', 'items.weapon.melee.dagger.name'],
  'Dagger.info': {
    from: ['remixed', 'Dagger_Info'],
    edits: [
      [
        'Sebilah pisau besi dengan gagang kayu yang baik.',
        'Belati besi sederhana dengan gagang kayu yang sudah aus.',
      ],
    ],
    reason: '武器说明直译不通或有错字（timah 是锡）',
  },
  'Glaive.name': ['shattered', 'items.weapon.melee.glaive.name'],
  'Glaive.info': {
    from: ['remixed', 'Glaive_Info'],
    edits: [['Sebatang tongkat dengan mata', 'Senjata bergalah dengan bilah']],
    reason: '武器说明直译不通或有错字（timah 是锡）',
  },
  'Knuckles.name': {
    from: ['remixed', 'Knuckles_Name'],
    edits: [['knuckle', 'buku jari besi']],
    reason: 'keling 单用是对印度裔的蔑称，改为直白说法',
  },
  'Knuckles.info': {
    from: ['remixed', 'Knuckles_Info'],
    edits: [['berbentuk untuk muat di lipatan', 'yang dibentuk agar pas di buku-buku']],
    reason: '武器说明直译不通或有错字（timah 是锡）',
  },
  'Longsword.name': ['shattered', 'items.weapon.melee.longsword.name'],
  'Longsword.info': {
    from: ['remixed', 'Longsword_Info'],
    edits: [
      [
        'Pedang panjang ini menyebabkan serangan berat dengan meletakan bebannya di tiap sabetan.',
        'Bilah menjulang ini menimbulkan kerusakan berat karena bobotnya ikut tertumpah dalam setiap tebasan.',
      ],
    ],
    reason: '来源句子搭配不通',
  },
  'Mace.name': {
    from: ['remixed', 'Mace_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Mace.info': {
    from: ['remixed', 'Mace_Info'],
    edits: [
      [
        'Ujung besi dari senjata ini menyebabkan serangan',
        'Kepala besi senjata ini menimbulkan kerusakan yang',
      ],
    ],
    reason: '武器说明直译不通或有错字（timah 是锡）',
  },
  'Quarterstaff.name': {
    from: ['remixed', 'Quarterstaff_Name'],
    edits: [['tongkat kuat', 'toya']],
    reason: '来源的 tongkat kuat 不是 quarterstaff',
  },
  'Quarterstaff.info': {
    from: ['remixed', 'Quarterstaff_Info'],
    edits: [['yang kuat, ujungnya ditutupi', 'keras yang kedua ujungnya berlapis']],
    reason: '武器说明直译不通或有错字（timah 是锡）',
  },
  'ShortSword.selectWeapon': ['remixed', 'ShortSword_Select'],
  'ShortSword.reforged': {
    from: ['remixed', 'ShortSword_Reforged'],
    edits: [
      [
        'Anda menempa ulang pedang pendek Anda untuk meningkatkan %s Anda',
        'kamu menempa ulang pedang pendek untuk meningkatkan {item} milikmu',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'ShortSword.notBoomerang': {
    from: ['remixed', 'ShortSword_NotBoomerang'],
    edits: [['Anda tidak dapat meningkatkan sebuah', 'kamu tidak bisa meningkatkan']],
    reason: '称呼统一成 kamu、aku',
  },
  'ShortSword.name': ['remixed', 'ShortSword_Name'],
  'ShortSword.info': {
    from: ['remixed', 'ShortSword_Info'],
    edits: [
      [
        'Ini memang lumayan pendek, hanya beberapa inci lebih panjang, dari sebilah pisau.',
        'Memang cukup pendek, hanya beberapa inci lebih panjang daripada belati.',
      ],
    ],
    reason: '武器说明直译不通或有错字（timah 是锡）',
  },
  'Spear.name': ['shattered', 'items.weapon.melee.spear.name'],
  'Spear.info': {
    from: ['shattered', 'items.weapon.melee.spear.desc'],
    edits: [['Kayu panjang', 'Batang kayu']],
    reason: '武器说明直译不通或有错字（timah 是锡）',
  },
  'Sword.name': ['shattered', 'items.weapon.melee.sword.name'],
  'Sword.info': {
    from: ['remixed', 'Sword_Info'],
    edits: [
      [
        'Panjang mata pedang baja yang sangat tajam ini berkilau dengan',
        'Bilah baja setajam silet ini berkilau',
      ],
    ],
    reason: '武器说明直译不通或有错字（timah 是锡）',
  },
  'WarHammer.name': ['shattered', 'items.weapon.melee.warhammer.name'],
  'WarHammer.info': {
    from: ['remixed', 'WarHammer_Info'],
    edits: [
      [
        'dapat bertahan dari serangan meremukan kumpulan timah dan baja tinggi ini, tapi hanya petualang terkuat yang dapat menggunakan ini dengan efektif.',
        'sanggup menahan hantaman remuk dari gumpalan timbal dan baja yang menjulang ini, tetapi hanya petualang terkuat yang bisa memakainya dengan baik.',
      ],
    ],
    reason: '武器说明直译不通或有错字（timah 是锡）',
  },
} satisfies TranslationSources<typeof en>;
