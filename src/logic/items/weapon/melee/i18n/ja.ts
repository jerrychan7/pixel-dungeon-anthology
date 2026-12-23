// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: 'この {name} は 普通の ランク-{tier} の近接武器だ。',
      upgraded: 'この {name} は 強化された ランク-{tier} の近接武器だ。',
      degraded: 'この {name} は 劣化した ランク-{tier} の近接武器だ。',
    },
    damage: '平均ダメージは {damage} ポイントだ。',
    typicalDamage: '平均ダメージは {damage} ポイントで、{str} の力が必要だ。',
    tooHeavy: 'この武器はあなたには重すぎるようだ。',
    balance: {
      fast: 'これはかなり 迅速 な武器だ。',
      slow: 'これはかなり 遅い な武器だ。',
      accurate: 'これはかなり 正確 な武器だ。',
      inaccurate: 'これはかなり 不正確 な武器だ。',
      fastAccurate: 'これはかなり 迅速と正確 な武器だ。',
      fastInaccurate: 'これはかなり 迅速だが不正確 な武器だ。',
      slowAccurate: 'これはかなり 遅いだが正確 な武器だ。',
      slowInaccurate: 'これはかなり 遅いと不正確 な武器だ。',
    },
    balancedSpeed: 'これは速さを重視して作られている。',
    balancedAccuracy: 'これは正確さを重視して作られている。',
    enchanted: 'これは魔術がかかっている。',
    encumbered: '\n\nあなたの力が不足しているため、この {name} の正確さと攻撃速度が低下している。',
    strong: '\n\nあなたの力が十分なので、この {name} のダメージが増加する。',
    held: '\n\n{name}を 構えた。',
    lurking: '\n\nあなたは {name} に潜んでいる邪悪な魔力を感じることが出来る。',
  },
  BattleAxe: {
    name: '戦斧',
    info: 'この巨大な鋼鉄のバトルアックスは、攻撃後のスキが大きくなるだろう。',
  },
  Dagger: {
    name: 'ダガー',
    info: '使い古された木の柄がついたシンプルな鉄の短剣だ。',
  },
  Glaive: {
    name: '薙刀',
    info: '棒の先に剣の刃をつけた柄の長い武器。',
  },
  Knuckles: {
    name: 'ナックルダスター',
    info: '拳を覆うように作られた鉄の武器。',
  },
  Longsword: {
    name: '長剣',
    info: 'この長い刃はすべての斬撃で高いダメージを与える。',
  },
  Mace: {
    name: 'メイス',
    info: 'この武器の鉄の頭はかなりのダメージを与える。',
  },
  Quarterstaff: {
    name: '六尺棒',
    info: '先端に鉄が嵌められている木製の杖だ。',
  },
  ShortSword: {
    selectWeapon: '強化する武器を選択',
    reforged: '{item} を強化するため、ショートソードを鍛え直した',
    notBoomerang: 'この方法ではブーメランを強化できない',
    name: 'ショートソード',
    info: 'ダガーより数センチ長いだけで、かなり短い剣。',
  },
  Spear: {
    name: '槍',
    info: '先端に尖った鉄が付けられている細長い木の杖。',
  },
  Sword: {
    name: '剣',
  },
  WarHammer: {
    name: '戦鎚',
    info: '鉛と鋼鉄の塊がそびえ立つこの一撃に耐えられる生き物は少ないが、これを効果的に使えるのは屈強な冒険者だけだ。',
  },
} satisfies Translation<typeof en, 'ja'>;
