// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ChargrilledMeat.name': ['shattered', 'items.food.chargrilledmeat.name'],
  'ChargrilledMeat.info': {
    from: ['shattered', 'items.food.chargrilledmeat.desc'],
    edits: [['steak.', 'steik yang lumayan.']],
    reason: '食物说明改顺，漏掉的意思补上',
  },
  'Food.eaten': ['shattered', 'items.food.food.eat_msg'],
  'Food.name': ['shattered', 'items.food.food.name'],
  'Food.info': {
    from: ['shattered', 'items.food.food.desc'],
    edits: [
      [
        'mewah: daging kering, beberapa biskuit - hal-hal seperti itu.',
        'istimewa: daging kering, beberapa biskuit - semacam itulah.',
      ],
    ],
    reason: '食物说明改顺，漏掉的意思补上',
  },
  'FrozenCarpaccio.name': ['shattered', 'items.food.frozencarpaccio.name'],
  'FrozenCarpaccio.invisible': {
    from: ['remixed', 'FrozenCarpaccio_Info1'],
    edits: [['Anda melihat tangan anda menjadi tidak', 'Kamu melihat tanganmu menjadi tak']],
    reason: '称呼统一成 kamu、aku',
  },
  'FrozenCarpaccio.harden': {
    from: ['shattered', 'items.food.frozencarpaccio.hard'],
    edits: [['Kau', 'Kamu']],
    reason: '称呼统一成 kamu',
  },
  'FrozenCarpaccio.refresh': ['shattered', 'items.food.frozencarpaccio.refresh'],
  'FrozenCarpaccio.better': {
    from: ['shattered', 'items.food.frozencarpaccio.better'],
    edits: [['Kau', 'Kamu']],
    reason: '称呼统一成 kamu',
  },
  'FrozenCarpaccio.info': {
    from: ['shattered', 'items.food.frozencarpaccio.desc'],
    edits: [
      [
        'Ini adalah sepotong daging mentah beku. Satu-satunya cara untuk memakannya adalah dengan memotongnya tipis-tipis. Dan ternyata rasanya',
        'Sepotong daging mentah beku. Satu-satunya cara memakannya adalah dengan mengirisnya tipis-tipis. Dan dengan cara ini rasanya ternyata',
      ],
    ],
    reason: '改顺',
  },
  'MysteryMeat.name': {
    from: ['remixed', 'MysteryMeat_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'MysteryMeat.eaten': ['shattered', 'items.food.mysterymeat.eat_msg'],
  'MysteryMeat.hot': {
    from: ['shattered', 'items.food.mysterymeat.hot'],
    edits: [['Aduh itu', 'Aduh,']],
    reason: '食物说明改顺，漏掉的意思补上',
  },
  'MysteryMeat.legs': {
    from: ['shattered', 'items.food.mysterymeat.legs'],
    edits: [['Kau', 'Kamu']],
    reason: '称呼统一成 kamu',
  },
  'MysteryMeat.notWell': {
    from: ['shattered', 'items.food.mysterymeat.not_well'],
    edits: [['Kau merasa tidak enak.', 'Kamu merasa tidak enak badan.']],
    reason: '称呼统一成 kamu',
  },
  'MysteryMeat.stuffed': {
    from: ['remixed', 'MysteryMeat_Info4'],
    edits: [['Anda', 'Kamu']],
    reason: '称呼统一成 kamu、aku',
  },
  'MysteryMeat.info': {
    from: ['shattered', 'items.food.mysterymeat.desc'],
    edits: [['resikomu', 'risikomu']],
    reason: 'risiko 拼成了 resiko',
  },
  'OverpricedRation.name': {
    from: ['remixed', 'OverpricedRation_Name'],
    edits: [['ransum makanan mahal', 'jatah makanan kemahalan']],
    reason: 'overpriced 是“太贵”',
  },
  'OverpricedRation.eaten': {
    from: ['shattered', 'items.food.pasty$fishleftover.eat_msg'],
    edits: [['oke.', 'lumayan.']],
    reason: 'okay 是“还行”',
  },
  'OverpricedRation.info': {
    from: ['shattered', 'items.food.smallration.desc'],
    edits: [
      ['Kelihatan seperti jatah makanan biasa tetapi', 'Persis seperti jatah makanan biasa, hanya'],
    ],
    reason: '食物说明改顺，漏掉的意思补上',
  },
  'Pasty.name': ['shattered', 'items.food.pasty.name'],
  'Pasty.info': {
    from: ['shattered', 'items.food.pasty.desc'],
    edits: [
      [
        'adalah Pastel Cornish asli dengan isian tradisional dari daging sapi dan kentang. Lezat!',
        'pastel Cornish asli dengan isian tradisional daging sapi dan kentang.',
      ],
    ],
    reason: '食物说明改顺，漏掉的意思补上',
  },
} satisfies TranslationSources<typeof en>;
