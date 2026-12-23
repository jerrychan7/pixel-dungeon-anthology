// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'bumerang',
    info: 'Düşmana atılan bu yassı, eğri tahta silah, atanın eline geri döner.',
  },
  CurareDart: {
    name: 'küraralı dart',
    info: 'Bu küçük hain dartlar pek hasar vermez, ama hedefi felç edip bir süre çaresiz ve hareketsiz bırakabilir.',
  },
  Dart: {
    name: 'dart',
    info: 'Bu basit metal dikenler düz uçacak şekilde ağırlıklandırılmıştır ve bir bilek hareketiyle avına saplanır.',
  },
  IncendiaryDart: {
    name: 'yakıcı dart',
    info: 'Bu dartların her birindeki sivri uç onu hedefe saplamak için tasarlanmış; gövdesine bağlı kararsız bileşikler ise parlak alevlerle patlar.',
  },
  Javelin: {
    name: 'cirit',
    info: 'Bu metal çubuk, havada süzülürken sivri ucu önde kalacak şekilde ağırlıklandırılmıştır.',
  },
  MissileWeapon: {
    title: 'Menzilli silah',
    yes: 'Evet, ne yaptığımı biliyorum',
    no: 'Hayır, fikrimi değiştirdim',
    sure: 'Bunu gerçekten yakın dövüş silahı olarak kuşanmak istiyor musun?',
    average: '\n\nBu silahın ortalama hasarı vuruş başına {damage} puandır. ',
    encumbered: 'Gücün yetersiz olduğu için bu silahla ({name}) saldırı isabetin ve hızın düşüyor.',
    strong: 'Fazla gücün sayesinde bu silahla ({name}) verdiğin hasar artıyor.',
    held: '\n\n{name} elinde hazır.',
  },
  Shuriken: {
    name: 'şuriken',
    info: 'Ustura gibi keskin, yıldız biçimli metal parçaları isabet edince ciddi hasar verir. Art arda çok hızlı atılabilirler.',
  },
  Tamahawk: {
    name: 'tomahawk',
    info: 'Bu fırlatma baltası o kadar ağır değil, ama etkili kullanmak için yine de ciddi güç ister.',
  },
} satisfies Translation<typeof en, 'tr'>;
