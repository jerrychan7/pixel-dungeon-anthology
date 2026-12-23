// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'anahtarlık',
    info: 'Bu bakır anahtar halkası, anahtarlarını diğer eşyalarından ayrı tutmanı sağlar.',
  },
  ScrollHolder: {
    name: 'parşömen kabı',
    info: 'Bu boru biçimli kaba dilediğin kadar parşömen koyabilirsin. Sırt çantanda yer açar ve parşömenleri ateşten korur.',
  },
  SeedPouch: {
    name: 'tohum kesesi',
    info: 'Bu küçük kadife kesede dilediğin kadar tohum saklayabilirsin. Çok kullanışlı.',
  },
  WandHolster: {
    name: 'asa kılıfı',
    info: 'Bu ince kılıf egzotik bir hayvanın derisinden yapılmış. En fazla {size} asayı derli toplu taşımanı sağlar.',
  },
} satisfies Translation<typeof en, 'tr'>;
