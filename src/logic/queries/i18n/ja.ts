// 日语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 ja.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: '水晶の宝箱',
    inside: '中に{item}が見えるが、宝箱を開けるには金の鍵が必要だ。',
    unknown: 'そこに何があるか知らない。',
    nothing: 'ここには何もない。',
    sale: '販売中：{item} - {price}G',
    chest: '宝箱',
    lockedChest: '鍵がかかった宝箱',
    tomb: '墓',
    skeleton: '骸骨となった遺体',
    wontKnow: '開けるまで何が入っているかはわからないぞ！',
    owner:
      'この古の墓の中には何か有用な物が入っているかもしれないが、所有者はその確認を妨害してくるに違いない。',
    remains:
      '前任者の成れの果てがこれだ。何か有用な物を持っているかもしれないから確認するといいだろう。',
    needKey: '開けるまで中身はわからない！開けるには金の鍵が必要だ。',
    mobStatus: '{status}。',
  },
  heroSheet: {
    title: 'レベル　{level}　{className}',
  },
} satisfies Translation<typeof en, 'ja'>;
