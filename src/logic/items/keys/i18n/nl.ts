// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'gouden sleutel',
    info: 'De inkepingen op deze gouden sleutel zijn klein en ingewikkeld. Misschien kan hij een kistslot openen?',
  },
  IronKey: {
    fromDepth: 'ijzeren sleutel van verdieping {depth}',
    name: 'ijzeren sleutel',
    info: 'De tanden van deze oude ijzeren sleutel zijn flink afgesleten; het leren koord is aangetast door de tijd. Welke deur zou hij kunnen openen?',
  },
  SkeletonKey: {
    name: 'schedelsleutel',
    info: 'Deze sleutel ziet er serieus uit: het kopje is vormgegeven als een schedel. Waarschijnlijk kan hij een serieuze deur openen.',
  },
} satisfies Translation<typeof en, 'nl'>;
