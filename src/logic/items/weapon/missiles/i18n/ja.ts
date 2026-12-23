// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'ブーメラン',
    info: 'この平坦な木製の飛び道具を敵に投げると、投擲者の手元に戻ってくるだろう。',
  },
  CurareDart: {
    name: 'クラーレダーツ',
    info: 'この邪悪な小さなダーツは大したダメージは与えないが、標的を麻痺させ、しばらくの間無力化することができる。',
  },
  Dart: {
    name: '投矢',
    info: '真っ直ぐ飛ぶように重心を整えた簡素な金属の針で、手首の一振りで獲物を刺す。',
  },
  IncendiaryDart: {
    name: '焼夷の投矢',
    info: 'このダーツは、取り付けられた不安定な化合物が鮮やかな炎を上げる間、ターゲットに固定されるように設計されている。',
  },
  Javelin: {
    name: 'ジャベリン',
    info: '重心が調整された金属の槍で、宙を飛ぶ間も穂先が常に前を向く。',
  },
  MissileWeapon: {
    title: '投擲武器',
    yes: 'ああ、自分が何をしているかは分かっている',
    no: 'いや、気が変わった',
    sure: '本当にそれを近接武器として装備するのか？',
    average: '\n\nこの武器の平均ダメージは、1ヒットにつき{damage}ポイントに等しい。',
    encumbered: 'あなたの力が不足しているため、この {name} の正確さと攻撃速度が低下している。',
    strong: 'あなたの力が有り余っているため、この {name} のダメージが増加する。',
    held: '\n\nあなたは {name} を構えている。',
  },
  Shuriken: {
    name: '手裏剣',
    info: 'カミソリのような鋭い刃を持つ星形の金属片で、標的に大きなダメージを与える。非常に高い速度で投げることができる。',
  },
  Tamahawk: {
    name: 'トマホーク',
    info: 'この投げ斧はそれほど重くはないが、それでも効果的に使うにはかなりの力が必要だ。',
  },
} satisfies Translation<typeof en, 'ja'>;
