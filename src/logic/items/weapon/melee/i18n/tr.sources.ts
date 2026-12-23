// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'MeleeWeapon.intro.plain': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.upgraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.degraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.broken': { own: '自译，未经母语者审校' },
  'MeleeWeapon.damage': {
    from: ['remixed', 'MeleeWeapon_Info2a'],
    edits: [['Her vuruşta ortalama %d', 'Vuruş başına ortalama {damage}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'MeleeWeapon.typicalDamage': {
    from: ['remixed', 'MeleeWeapon_Info2b'],
    edits: [
      [
        'Her vuruşta ortalama %1$d puan hasar verir ve genellikle kullanmak için %2$d güç puanı gerek',
        'Genellikle vuruş başına ortalama {damage} puan hasar verir ve {str} Güç puanı gerektir',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'MeleeWeapon.tooHeavy': {
    from: ['shattered', 'items.weapon.melee.meleeweapon.probably_too_heavy'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.balance.fast': {
    from: ['shattered', 'items.weapon.melee.scimitar.stats_desc'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.balance.slow': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.accurate': {
    from: ['shattered', 'items.weapon.melee.battleaxe.stats_desc'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.balance.inaccurate': {
    from: ['shattered', 'items.weapon.melee.sickle.stats_desc'],
    edits: [['daha', 'epey']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'MeleeWeapon.balance.fastAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.fastInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balancedSpeed': {
    from: ['remixed', 'MeleeWeapon_Info4a'],
    edits: [['ması için ayarlanmı', 'acak şekilde dengelenmi']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'MeleeWeapon.balancedAccuracy': {
    from: ['remixed', 'MeleeWeapon_Info4b'],
    edits: [['İsabetli olması için ayarlanmı', 'Daha isabetli olacak şekilde dengelenmi']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'MeleeWeapon.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['Büyülü', 'Efsunlu']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'MeleeWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    edits: [
      [
        'Yetersiz gücünüz nedeniyle bu %s ile yaptığınız saldırının isabet oranı ve hızı azalı',
        'Gücün yetersiz olduğu için bu silahla ({name}) saldırı isabetin ve hızın düşüyo',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    edits: [
      [
        'Gücün çok fazla olduğu için %s ile yapılan saldırıların hasarı arttı',
        'Fazla gücün sayesinde bu silahla ({name}) verdiğin hasar artıyor',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'MeleeWeapon.held': {
    from: ['remixed', 'MissileWeapon_Info4'],
    edits: [['%1$s saldırı sırasında kullanmak için', '{name} elinde']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'MeleeWeapon.heldCursed': { own: '自译，未经母语者审校' },
  'MeleeWeapon.lurking': {
    from: ['remixed', 'MeleeWeapon_Info7c'],
    edits: [
      [
        "%s'in içinde kötü niyetli bir büyünün gizlendiğini hissedebilirsiniz",
        '{name} içinde kötücül bir büyünün pusuda beklediğini hissediyorsun',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'BattleAxe.name': ['shattered', 'items.weapon.melee.battleaxe.name'],
  'BattleAxe.info': {
    from: ['remixed', 'BattleAxe_Info'],
    edits: [
      [
        'devasa çelik başlı balta her darbede arkasında büyük hasarlar bırakı',
        'savaş baltasının devasa çelik başı her darbeye hatırı sayılır bir ağırlık kata',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Dagger.name': ['shattered', 'items.weapon.melee.dagger.name'],
  'Dagger.info': ['remixed', 'Dagger_Info'],
  'Glaive.name': ['shattered', 'items.weapon.melee.glaive.name'],
  'Glaive.info': {
    from: ['remixed', 'Glaive_Info'],
    edits: [
      [
        'Ucunda kılıç ağzı bulunan bir sırık şeklindeki',
        'Bir sırığın ucuna kılıç ağzı takılmış bir sırıklı',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Knuckles.name': ['remixed', 'Knuckles_Name'],
  'Knuckles.info': {
    from: ['remixed', 'Knuckles_Info'],
    edits: [
      [
        'eklemlerin uyacak şekilde şekillendirilmiş demirden bir parça',
        'boğumlarına geçecek biçimde şekillendirilmiş bir demir parçası',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Longsword.name': ['shattered', 'items.weapon.melee.longsword.name'],
  'Longsword.info': {
    from: ['remixed', 'Longsword_Info'],
    edits: [
      [
        'muazzam uzun kılıç her darbede arkasında büyük bir hasar bırakı',
        'upuzun ağız, ağırlığını her kesiğe yükleyerek ağır hasar veri',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Mace.name': ['shattered', 'items.weapon.melee.mace.name'],
  'Mace.info': {
    from: ['remixed', 'Mace_Info'],
    edits: [['kafası büyük', 'başı ciddi']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Quarterstaff.name': ['shattered', 'items.weapon.melee.quarterstaff.name'],
  'Quarterstaff.info': {
    from: ['shattered', 'items.weapon.melee.quarterstaff.desc'],
    edits: [
      [
        'Kütükten bir asa, uçları demirle kaplanmış',
        'Uçları demirle kaplanmış sert ağaçtan bir sopa',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ShortSword.selectWeapon': {
    from: ['remixed', 'ShortSword_Select'],
    edits: [['Geliştirmek için silah', 'Yükseltilecek silahı']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ShortSword.reforged': {
    from: ['remixed', 'ShortSword_Reforged'],
    edits: [['döverek ,%s nesnesini yükseltin', 'yeniden dövüp bir silahını yükselttin: {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ShortSword.notBoomerang': {
    from: ['remixed', 'ShortSword_NotBoomerang'],
    edits: [["Bumerang'ı bu şekilde yükseltemezsin", 'bumerang bu şekilde yükseltilemez']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ShortSword.name': ['remixed', 'ShortSword_Name'],
  'ShortSword.info': {
    from: ['remixed', 'ShortSword_Info'],
    edits: [
      [
        'kısa, bir hançerden birkaç santim daha uzundur herhalde',
        'epey kısa; bir hançerden yalnızca birkaç parmak uzun',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Spear.name': ['shattered', 'items.weapon.melee.spear.name'],
  'Spear.info': ['shattered', 'items.weapon.melee.spear.desc'],
  'Sword.name': {
    from: ['shattered', 'items.weapon.melee.sword.name'],
    edits: [['K', 'k']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sword.info': { own: '自译，未经母语者审校' },
  'WarHammer.name': ['shattered', 'items.weapon.melee.warhammer.name'],
  'WarHammer.info': {
    from: ['remixed', 'WarHammer_Info'],
    edits: [
      [
        'Bu devasa kurşun ve çelik kütlesinin ezici darbesine çok az yaratık dayanabilir, ancak yalnızca en güçlü maceracılar onu etkili bir şekil',
        'Kurşun ve çelikten bu koca kütlenin ezici darbesine pek az yaratık dayanabilir, ama onu ancak en güçlü maceracılar etkili biçim',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
