// 日语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 ja.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'バッジ入手：{badge}',
    newSuper: '新しいスーパーバッジ: {badge}',
    new: '新しいバッジ: {badge}',
  },
  Journal: {
    wellOfHealth: '回復の泉',
    wellOfAwareness: '知覚の泉',
    wellOfTransmutation: '変異の井戸',
    alchemy: '錬金鍋',
    garden: '庭園',
    statue: '生ける彫像',
    ghost: '悲しげな幽霊',
    wandmaker: '老練な杖職人',
    troll: 'トロールの鍛冶屋',
    imp: '野心家のインプ',
  },
  LevelChange: {
    nightMode: '夜のダンジョンはさらに危険なので、用心すること！',
    chasm: 'あなたの足音がダンジョンに響き渡る。',
    water: 'あなたは水の撥ねる音を聞いた。',
    grass: '植物の濃い匂いが漂っている。',
    secrets: 'この階は多くの秘密が隠されていそうな雰囲気だ。',
  },
  DeathSubject: {
    wandOfMagicMissile: '魔力の矢の杖',
    wandOfLightning: '稲妻の杖',
    wandOfAvalanche: '崩落の杖',
    wandOfFirebolt: '火矢の杖',
  },
} satisfies Translation<typeof en, 'ja'>;
