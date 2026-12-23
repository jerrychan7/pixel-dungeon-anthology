// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'Goldener Schlüssel',
    info: 'Die Einkerbungen dieses goldenen Schlüssels sind klein und verworren. Vielleicht kann er ein Truhenschloss öffnen?',
  },
  IronKey: {
    fromDepth: 'Eisenschlüssel von Ebene {depth}',
    name: 'Eisenschlüssel',
    info: 'Die Kerben dieses alten Eisenschlüssels sind stark abgenutzt, und seine Lederschnur ist vom Alter mürbe. Welche Tür er wohl öffnet?',
  },
  SkeletonKey: {
    name: 'Skelettschlüssel',
    info: 'Dieser Schlüssel sieht seriös aus: Der Kopf ist wie ein Schädel geformt. Wahrscheinlich lässt sich damit eine seriöse Tür öffnen.',
  },
} satisfies Translation<typeof en, 'de'>;
