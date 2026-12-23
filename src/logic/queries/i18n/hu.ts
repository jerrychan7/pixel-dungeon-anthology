// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Kristályláda',
    inside: 'Ezt látod benne: {item}. A láda kinyitásához azonban aranykulcs kell.',
    unknown: 'Nem tudod, mi van ott.',
    nothing: 'Nincs itt semmi.',
    sale: 'ELADÓ: {item} – {price} arany',
    chest: 'Láda',
    lockedChest: 'Lezárt láda',
    tomb: 'Sír',
    skeleton: 'Csontmaradványok',
    wontKnow: 'Nem tudhatod, mi van benne, amíg ki nem nyitod!',
    owner:
      'Ez a régi sír talán valami hasznosat rejt, de a gazdája minden bizonnyal tiltakozik ellene, hogy megnézd.',
    remains:
      'Ez minden, ami valamelyik elődöd után megmaradt. Érdemes lehet megnézni, hátha van közte valami értékes.',
    needKey:
      'Nem tudhatod, mi van benne, amíg ki nem nyitod! A kinyitásához viszont szükséged van egy aranykulcsra.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: '{level}. szintű {className}',
  },
} satisfies Translation<typeof en, 'hu'>;
