// 中文。取自 pd.ignore 下几个仓库的简体中文（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: '语言',
    saveFailed: '存档没有写成功，语言没有换。',
  },
  WndItem: {
    durability: '耐久度',
  },
  WndHero: {
    catalogus: '图鉴',
  },
  WndCatalogus: {
    title: '图鉴',
    potions: '药剂',
    scrolls: '卷轴',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
