// 每条瑞典语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'CorpseDust.name': {
    from: ['shattered', 'items.quest.corpsedust.name'],
    edits: [['korpsdamm', 'likdamm']],
    reason: '英文是尸骨灰，原译作“乌鸦尘”',
  },
  'CorpseDust.info': { own: '自译，未经母语者审校' },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': ['shattered', 'items.quest.darkgold.desc'],
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': { own: '自译，未经母语者审校' },
  'DwarfToken.name': { own: '自译，未经母语者审校' },
  'DwarfToken.info': ['shattered', 'items.quest.dwarftoken.desc_old'],
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': { own: '自译，未经母语者审校' },
  'Pickaxe.name': { own: '自译，未经母语者审校' },
  'Pickaxe.info': { own: '自译，未经母语者审校' },
  'RatSkull.name': { own: '自译，未经母语者审校' },
  'RatSkull.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
