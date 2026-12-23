// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ChargrilledMeat.name': ['shattered', 'items.food.chargrilledmeat.name'],
  'ChargrilledMeat.info': {
    from: ['shattered', 'items.food.chargrilledmeat.desc'],
    edits: [['steak.', 'steik yang lumayan.']],
    reason: '对照英文订正并统一术语',
  },
  'Food.eaten': {
    from: ['shattered', 'items.food.food.eat_msg'],
    edits: [['sangat enak!', 'enak sekali!']],
    reason: '对照英文订正并统一术语',
  },
  'Food.name': ['shattered', 'items.food.food.name'],
  'Food.info': {
    from: ['shattered', 'items.food.food.desc'],
    edits: [
      [
        'mewah: daging kering, beberapa biskuit - hal-hal seperti itu.',
        'istimewa: daging kering, beberapa biskuit - semacam itulah.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'FrozenCarpaccio.name': ['shattered', 'items.food.frozencarpaccio.name'],
  'FrozenCarpaccio.invisible': {
    from: ['shattered', 'items.food.frozencarpaccio.invis'],
    edits: [
      ['Kau melihat tanganmu jadi tembus pandang!', 'Kamu melihat tanganmu menjadi tak terlihat!'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'FrozenCarpaccio.harden': {
    from: ['shattered', 'items.food.frozencarpaccio.hard'],
    edits: [['Kau', 'Kamu']],
    reason: '对照英文订正并统一术语',
  },
  'FrozenCarpaccio.refresh': { own: '自译，未经母语者审校' },
  'FrozenCarpaccio.better': {
    from: ['shattered', 'items.food.frozencarpaccio.better'],
    edits: [['Kau', 'Kamu']],
    reason: '对照英文订正并统一术语',
  },
  'FrozenCarpaccio.info': {
    from: ['shattered', 'items.food.frozencarpaccio.desc'],
    edits: [
      [
        'Ini adalah sepotong daging mentah beku. Satu-satunya cara untuk memakannya adalah dengan memotongnya tipis-tipis. Dan ternyata rasanya',
        'Sepotong daging mentah beku. Satu-satunya cara memakannya adalah dengan mengirisnya tipis-tipis. Dan dengan cara ini rasanya ternyata',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'MysteryMeat.name': {
    from: ['shattered', 'items.food.mysterymeat.name'],
    edits: [['misteri', 'misterius']],
    reason: '对照英文订正并统一术语',
  },
  'MysteryMeat.eaten': ['shattered', 'items.food.mysterymeat.eat_msg'],
  'MysteryMeat.hot': {
    from: ['shattered', 'items.food.mysterymeat.hot'],
    edits: [['Aduh itu', 'Aduh,']],
    reason: '对照英文订正并统一术语',
  },
  'MysteryMeat.legs': { own: '自译，未经母语者审校' },
  'MysteryMeat.notWell': {
    from: ['shattered', 'items.food.mysterymeat.not_well'],
    edits: [['Kau merasa tidak enak.', 'Kamu merasa tidak enak badan.']],
    reason: '对照英文订正并统一术语',
  },
  'MysteryMeat.stuffed': { own: '自译，未经母语者审校' },
  'MysteryMeat.info': { own: '自译，未经母语者审校' },
  'OverpricedRation.name': {
    from: ['remixed', 'OverpricedRation_Name'],
    edits: [['ransum makanan mahal', 'jatah makanan kemahalan']],
    reason: '对照英文订正并统一术语',
  },
  'OverpricedRation.eaten': {
    from: ['shattered', 'items.food.pasty$fishleftover.eat_msg'],
    edits: [['oke.', 'lumayan.']],
    reason: '对照英文订正并统一术语',
  },
  'OverpricedRation.info': {
    from: ['shattered', 'items.food.smallration.desc'],
    edits: [
      ['Kelihatan seperti jatah makanan biasa tetapi', 'Persis seperti jatah makanan biasa, hanya'],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
