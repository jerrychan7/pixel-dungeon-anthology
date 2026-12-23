// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: '焼肉',
    info: 'なかなか上等なステーキに見える。',
  },
  Food: {
    eaten: '美味しい！',
    name: '糧食',
    info: '特別なものは何もない。干し肉やビスケットといったものだ。',
  },
  FrozenCarpaccio: {
    name: '冷凍カルパッチョ',
    invisible: '手が見えなくなってきた！',
    harden: '皮膚が硬くなったようだ！',
    refresh: '爽快だ！',
    better: '元気になった！',
    info: '冷凍の生肉だ。食べるには薄く切る必要があるが、意外とおいしい。',
  },
  MysteryMeat: {
    name: '得体の知れない肉',
    eaten: 'ちょっと…奇妙な味だ。',
    hot: 'あつっ！',
    legs: '足の感覚がない！',
    notWell: '具合が悪い。',
    stuffed: 'お腹がいっぱいで動きづらい。',
    info: '食べるのは自己責任！',
  },
  OverpricedRation: {
    name: '高品質な糧食',
    eaten: 'まあまあ美味しい。',
    info: '見た目は標準的な糧食にそっくりだが、もっと小さい。',
  },
  Pasty: {
    name: 'パスティ',
    info: '伝統的なビーフとポテトのフィリングが入った本格的なコーニッシュパスティ。',
  },
} satisfies Translation<typeof en, 'ja'>;
