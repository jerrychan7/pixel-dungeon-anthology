// 每条Esperanto出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'CorpseDust.name': ['shattered', 'items.quest.corpsedust.name'],
  'CorpseDust.info': { own: '自译，未经母语者审校' },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': {
    from: ['shattered', 'items.quest.darkgold.desc'],
    edits: [[' en', ' sur']],
    reason: '对照英文复查后修改：术语、语法或正字法',
  },
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': { own: '自译，未经母语者审校' },
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': {
    from: ['shattered', 'items.quest.dwarftoken.desc_old'],
    edits: [['aj ', 'aj i']],
    reason: '对照英文复查后修改：「liaj」应为 iliaj',
  },
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': { own: '自译，未经母语者审校' },
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': { own: '自译，未经母语者审校' },
  'RatSkull.name': { own: '自译，未经母语者审校' },
  'RatSkull.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
