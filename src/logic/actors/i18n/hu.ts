// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'szörny',
    youMissed: '{enemy}: {verb} – nem találtad el',
    smbMissed: '{enemy}: {verb} – a támadó ({attacker}) nem talált',
    outOfParalysis: 'A fájdalom kirántotta a bénulásból: {name}',
    hit: '{attacker} eltalálta a célpontját: {defender}',
    kill: '{name} végzett veled...',
    defeat: '{attacker} legyőzte az ellenfelét: {defender}.',
    dodged: 'kitért',
    poisoned: 'mérgezett',
    amok: 'ámok',
    slowed: 'lelassított',
    mind: 'elme',
    vision: 'látomás',
    paralysed: 'bénult',
    frightened: 'megrémült',
    rooted: 'meggyökerezett',
    crippled: 'lerokkant',
    bleeding: 'vérzés',
    dizzy: 'kábult',
    invisible: 'láthatatlan',
  },
} satisfies Translation<typeof en, 'hu'>;
