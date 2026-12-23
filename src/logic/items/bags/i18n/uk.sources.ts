// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Keyring.name': {
    from: ['remixed', 'Keyring_Name'],
    edits: [["зв'язка ", 'кільце ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Keyring.info': {
    from: ['remixed', 'Keyring_Info'],
    edits: [
      ["Ця мідна зв'язка ", 'Це мідне кільце '],
      ['дозволить ', 'дозволяє '],
      ['твої ', ''],
      ['інших ', 'решти '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ScrollHolder.name': {
    from: ['shattered', 'items.bags.scrollholder.name'],
    edits: [['Футляр ', 'футляр ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ScrollHolder.info': {
    own: '自译，未经母语者审校',
  },
  'SeedPouch.name': ['remixed', 'SeedPouch_Name'],
  'SeedPouch.info': {
    from: ['remixed', 'SeedPouch_Info'],
    edits: [['велику ', 'будь-яку ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'WandHolster.name': ['remixed', 'WandHolster_Name'],
  'WandHolster.info': {
    from: ['remixed', 'WandHolster_Info'],
    edits: [
      ['Це - ', 'Цей '],
      ['л ', 'л зроблено '],
      ['и ', 'и якоїсь '],
      ['Він дозволяє компактно тримати ', 'У ньому зручно носити '],
      ['%d ', '{size} '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
} satisfies TranslationSources<typeof en>;
