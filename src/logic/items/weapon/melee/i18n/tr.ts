// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: 'Bu {name}, {tier}. kademe bir yakın dövüş silahı. ',
      upgraded: 'Bu {name}, yükseltilmiş {tier}. kademe bir yakın dövüş silahı. ',
      degraded: 'Bu {name}, yıpranmış {tier}. kademe bir yakın dövüş silahı. ',
      broken: 'Bu {name}, kırık {tier}. kademe bir yakın dövüş silahı. ',
    },
    damage: 'Vuruş başına ortalama {damage} puan hasar verir. ',
    typicalDamage:
      'Genellikle vuruş başına ortalama {damage} puan hasar verir ve {str} Güç puanı gerektirir. ',
    tooHeavy: 'Bu silah senin için fazla ağır olabilir. ',
    balance: {
      fast: 'Bu gayet hızlı bir silah. ',
      slow: 'Bu epey yavaş bir silah. ',
      accurate: 'Bu silah gayet isabetli. ',
      inaccurate: 'Bu epey isabetsiz bir silah. ',
      fastAccurate: 'Bu epey hızlı ve isabetli bir silah. ',
      fastInaccurate: 'Bu epey hızlı ama isabetsiz bir silah. ',
      slowAccurate: 'Bu epey yavaş ama isabetli bir silah. ',
      slowInaccurate: 'Bu epey yavaş ve isabetsiz bir silah. ',
    },
    balancedSpeed: 'Daha hızlı olacak şekilde dengelenmiş. ',
    balancedAccuracy: 'Daha isabetli olacak şekilde dengelenmiş. ',
    enchanted: 'Efsunlu.',
    encumbered:
      '\n\nGücün yetersiz olduğu için bu silahla ({name}) saldırı isabetin ve hızın düşüyor.',
    strong: '\n\nFazla gücün sayesinde bu silahla ({name}) verdiğin hasar artıyor.',
    held: '\n\n{name} elinde hazır.',
    heldCursed: '\n\n{name} elinde hazır; lanetli olduğu için bırakamıyorsun.',
    lurking: '\n\n{name} içinde kötücül bir büyünün pusuda beklediğini hissediyorsun.',
  },
  BattleAxe: {
    name: 'savaş baltası',
    info: 'Bu savaş baltasının devasa çelik başı her darbeye hatırı sayılır bir ağırlık katar.',
  },
  Dagger: { name: 'hançer', info: 'Eskimiş tahta kulplu basit bir demir hançer.' },
  Glaive: {
    name: 'baltalı kargı',
    info: 'Bir sırığın ucuna kılıç ağzı takılmış bir sırıklı silah.',
  },
  Knuckles: {
    name: 'muşta',
    info: 'Parmak boğumlarına geçecek biçimde şekillendirilmiş bir demir parçası.',
  },
  Longsword: {
    name: 'uzun kılıç',
    info: 'Bu upuzun ağız, ağırlığını her kesiğe yükleyerek ağır hasar verir.',
  },
  Mace: { name: 'gürz', info: 'Bu silahın demir başı ciddi hasar verir.' },
  Quarterstaff: { name: 'sırık', info: 'Uçları demirle kaplanmış sert ağaçtan bir sopa.' },
  ShortSword: {
    selectWeapon: 'Yükseltilecek silahı seç',
    reforged: 'kısa kılıcı yeniden dövüp bir silahını yükselttin: {item}',
    notBoomerang: 'bumerang bu şekilde yükseltilemez',
    name: 'kısa kılıç',
    info: 'Gerçekten epey kısa; bir hançerden yalnızca birkaç parmak uzun.',
  },
  Spear: { name: 'mızrak', info: 'Ucuna sivriltilmiş demir takılı uzun ince bir tahta çubuk.' },
  Sword: { name: 'kılıç', info: 'Ustura gibi keskin çelik ağız güven verircesine parlıyor.' },
  WarHammer: {
    name: 'savaş çekici',
    info: 'Kurşun ve çelikten bu koca kütlenin ezici darbesine pek az yaratık dayanabilir, ama onu ancak en güçlü maceracılar etkili biçimde kullanabilir.',
  },
} satisfies Translation<typeof en, 'tr'>;
