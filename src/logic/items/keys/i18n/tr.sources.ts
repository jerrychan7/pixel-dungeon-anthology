// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'GoldenKey.name': ['shattered', 'items.keys.goldenkey.name'],
  'GoldenKey.info': {
    from: ['remixed', 'GoldenKey_Info'],
    edits: [
      [
        ' ile kilitli bir sandığı açabilirsin',
        'ın dişleri minik ve karmaşık. Belki bir sandık kilidini açar?',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'IronKey.fromDepth': {
    from: ['remixed', 'IronKey_FromDepth'],
    edits: [['%d . seviyeden demir anahtar', '{depth}. katın demir anahtarı']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'IronKey.name': ['shattered', 'items.keys.ironkey.name'],
  'IronKey.info': {
    from: ['shattered', 'items.keys.ironkey.desc'],
    edits: [
      [
        'anahtarın üzerindeki çentikler aşınmış; üzerindeki deri kordon yıllar geçtikçe çürümüş. Acaba bu anahtar ile hangi kapı açılabili',
        'eski demir anahtarın dişleri epey aşınmış; deri kayışı yıllar içinde yıpranmış. Acaba hangi kapıyı aça',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'SkeletonKey.name': ['shattered', 'items.artifacts.skeletonkey.name'],
  'SkeletonKey.info': {
    from: ['remixed', 'SkeletonKey_Info'],
    edits: [
      [
        'Çok ağırbaşlı duruyor. Bununla önemli bir kapıyı açabilirsin',
        'Bu anahtar ciddi görünüyor: başı kafatası biçiminde. Muhtemelen ciddi bir kapıyı açıyor',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
