// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Sign.deadEnd': { from: ['remixed', 'Dungeon_DeadEnd'], edits: [], reason: '首尾空白照英文' },
  'Sign.tip1': {
    from: ['remixed', 'Dungeon_Tips_0'],
    edits: [
      [
        'zü abartmayın, üstesinden gelebileceğiniz silahlar ve zırhlar kullanı',
        ' abartma, kullanabileceğin silah ve zırhları kulla',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sign.tip2': {
    from: ['remixed', 'Dungeon_Tips_1'],
    edits: [
      [
        'tüm kapılar ilk bakışta görünmez. Eğer sıkışırsanız, gizli kapıları arayın',
        'her kapı ilk bakışta görünmez. Sıkışıp kaldıysan gizli kapı ara',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sign.tip3': { own: '自译，未经母语者审校' },
  'Sign.tip4': { own: '自译，未经母语者审校' },
  'Sign.tip5': {
    from: ['remixed', 'Dungeon_Tips_4'],
    edits: [[' edin', '']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sign.tip6': {
    from: ['remixed', 'Dungeon_Tips_5'],
    edits: [
      ['ket - başarılı bir macera için ihtiyacınız ola', 't: başarılı bir macera için gereke'],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sign.tip7': {
    from: ['remixed', 'Dungeon_Tips_6'],
    edits: [
      [
        'zi ve parşömenlerinizi mümkün olan en kısa sürede belirleyin. Onlara gerçekten ihtiyacınız olduğu ana ertelemeyin',
        ' ve parşömenlerini olabildiğince çabuk tanımla. Gerçekten ihtiyaç duyduğun âna bırakma',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sign.tip8': {
    from: ['remixed', 'Dungeon_Tips_7'],
    edits: [['acı vermez ama açlıktan ölmek acı', 'zarar vermez, ama çok aç olmak zarar']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sign.tip9': { own: '自译，未经母语者审校' },
  'Sign.tip10': {
    from: ['remixed', 'Dungeon_Tips_9'],
    edits: [['nun çıkmasına izin vermeyin', 'yu dışarı salma']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sign.tip11': {
    from: ['remixed', 'Dungeon_Tips_10'],
    edits: [['ke', '']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sign.tip12': {
    from: ['remixed', 'Dungeon_Tips_11'],
    edits: [
      [
        'tarafından saldırıya uğradığınızda, bir kapının arkasına çekilmeye çalışın',
        'saldırırsa bir kapının ardına çekilmeye çalış',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sign.tip13': { own: '自译，未经母语者审校' },
  'Sign.tip14': { own: '自译，未经母语者审校' },
  'Sign.tip15': ['remixed', 'Dungeon_Tips_14'],
  'Sign.tip16': {
    from: ['remixed', 'Dungeon_Tips_15'],
    edits: [['ke', '']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sign.tip17': {
    from: ['remixed', 'Dungeon_Tips_16'],
    edits: [
      [
        'Büyülü bir silahı geliştirdiğinizde, o büyüyü yok etme şansınız',
        'Efsunlu bir silahı yükselttiğinde efsunun bozulma olasılığı',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sign.tip18': { own: '自译，未经母语者审校' },
  'Sign.tip19': { own: '自译，未经母语者审校' },
  'Sign.tip20': {
    from: ['remixed', 'Dungeon_Tips_19'],
    edits: [['a izin yok', ' yasaktır']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sign.tip21': {
    from: ['remixed', 'Dungeon_Tips_20'],
    edits: [['ket. İblis avcıları için', 't. İblis avcılarına']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Sign.burn': { own: '自译，未经母语者审校' },
  'Chasm.title': {
    from: ['shattered', 'levels.level.chasm_name'],
    edits: [['Boşluk', 'Uçurum']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Chasm.yes': ['shattered', 'levels.features.chasm.yes'],
  'Chasm.no': ['shattered', 'levels.features.chasm.no'],
  'Chasm.jump': {
    from: ['remixed', 'Chasm_Jump'],
    edits: [
      [
        'Gerçekten uçuruma atlamak istiyor musun? Muhtemelen',
        'Uçuruma gerçekten atlamak istiyor musun? Büyük olasılıkla',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Chasm.onDeath': {
    from: ['shattered', 'levels.features.chasm.ondeath'],
    edits: [['Ölümüne düşt', 'Düşerek öld']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'AlchemyPot.selectSeed': ['remixed', 'AlchemyPot_SelectSeed'],
} satisfies TranslationSources<typeof en>;
