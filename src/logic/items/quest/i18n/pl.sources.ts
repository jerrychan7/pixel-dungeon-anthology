// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'CorpseDust.name': {
    own: '自译，未经母语者审校',
  },
  'CorpseDust.info': {
    own: '自译，未经母语者审校',
  },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': {
    from: ['shattered', 'items.quest.darkgold.desc'],
    edits: [
      ['nie ', ''],
      ['m ', 'm nie '],
      ['jego koloru ', 'barwy '],
      ['nim ', ''],
      ['ale ', 'lecz '],
      ['pod światłem dziennym, ', 'w świetle dnia, przez '],
      ['czyni go bezużytecznym ', ''],
      ['powierzchni.', 'powierzchni jest bezużyteczny.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': {
    own: '自译，未经母语者审校',
  },
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': {
    own: '自译，未经母语者审校',
  },
  'PhantomFish.name': {
    own: '自译，未经母语者审校',
  },
  'PhantomFish.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'PhantomFish.info': {
    own: '自译，未经母语者审校',
  },
  'Pickaxe.noVein': {
    own: '自译，未经母语者审校',
  },
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': {
    own: '自译，未经母语者审校',
  },
  'RatSkull.name': {
    own: '自译，未经母语者审校',
  },
  'RatSkull.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
