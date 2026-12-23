// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Keyring.name': {
    from: ['remixed', 'Keyring_Name'],
    edits: [['A', 'a']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Keyring.info': {
    from: ['remixed', 'Keyring_Info'],
    edits: [
      [
        'lık, tüm anahtarlarınızı diğer eşyalarınızdan ayrı olarak saklamanız',
        ' halkası, anahtarlarını diğer eşyalarından ayrı tutman',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollHolder.name': {
    from: ['shattered', 'items.bags.scrollholder.name'],
    edits: [['omen tutacağ', 'ömen kab']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollHolder.info': {
    from: ['remixed', 'ScrollHolder_Info'],
    edits: [
      [
        'tüp şeklindeki çantaya parşömenlerini saklayarak çantanda boş yer açabilir ve yanmaya karşı korursun',
        'boru biçimli kaba dilediğin kadar parşömen koyabilirsin. Sırt çantanda yer açar ve parşömenleri ateşten korur.',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'SeedPouch.name': ['remixed', 'SeedPouch_Name'],
  'SeedPouch.info': {
    from: ['remixed', 'SeedPouch_Info'],
    edits: [
      ['tohumlarını saklayabilirsin', 'dilediğin kadar tohum saklayabilirsin. Çok kullanışlı'],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandHolster.name': {
    from: ['remixed', 'WandHolster_Name'],
    edits: [['Asa çantas', 'asa kılıf']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandHolster.info': {
    from: ['remixed', 'WandHolster_Info'],
    edits: [
      [
        'tuhaf hayvan derisinden yapılmış ince çanta ile %d asa taşıyabilirsiniz',
        'ince kılıf egzotik bir hayvanın derisinden yapılmış. En fazla {size} asayı derli toplu taşımanı sağlar',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
