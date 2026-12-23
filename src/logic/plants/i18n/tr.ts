// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: '{plant} yetiştirmek istediğin yere bu tohumu at.\n\n{desc}',
    seedOf: '{plant} tohumu',
  },
  Dreamweed: {
    name: 'rüya otu',
    desc: 'Rüya otuna dokununca ışıltılı, sersemletici bir gaz bulutu salar.',
  },
  Earthroot: {
    name: 'doğakökü',
    desc: 'Bir yaratık doğaköküne dokununca kökleri onun çevresinde bir tür doğal zırh oluşturur.',
  },
  EarthrootArmor: { name: 'bitkisel zırh' },
  Fadeleaf: {
    name: 'solukyaprak',
    desc: 'Solukyaprağa dokunmak her yaratığı bu katta rastgele bir yere ışınlar.',
  },
  Firebloom: { name: 'ateşçiçeği', desc: 'Bir şey ateşçiçeğine dokununca alevler içinde patlar.' },
  Icecap: {
    name: 'buzbaşı',
    desc: 'Dokununca buzbaşı, yakınındaki her şeyi donduran bir polen salar.',
  },
  Rotberry: {
    name: 'çürükdut',
    desc: 'Bu çalının meyvelerinin tadı tatlı, tatlı bir ölüm gibidir.',
    roar: 'Tohum, zindanın her yanında yankılanan bir kükreme salıyor!',
  },
  Sorrowmoss: {
    name: 'üzüntüyosunu',
    desc: 'Üzüntüyosunu, ustura gibi keskin yaprakları ölümcül zehirle kaplı bir çiçektir (yosun değil).',
  },
  Sungrass: {
    name: 'güneşçimi',
    desc: 'Güneşçimi, özsuyunun iyileştirici özellikleriyle ünlüdür.',
  },
  SungrassHealth: { name: 'bitkisel şifa' },
} satisfies Translation<typeof en, 'tr'>;
