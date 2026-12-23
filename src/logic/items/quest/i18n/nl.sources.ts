// 每条Nederlands出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'CorpseDust.name': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'CorpseDust.info': { own: '原译文不能直接用（原译读不懂）；自译，未经母语者审校' },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': ['shattered', 'items.quest.darkgold.desc'],
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': { own: '自译，未经母语者审校' },
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': ['shattered', 'items.quest.dwarftoken.desc_old'],
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Pickaxe.name': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'Pickaxe.info': { own: '自译，未经母语者审校' },
  'RatSkull.name': { own: '原译文不能直接用（原译漏了老鼠）；自译，未经母语者审校' },
  'RatSkull.info': { own: '原译文不能直接用；自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
