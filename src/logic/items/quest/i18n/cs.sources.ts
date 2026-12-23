// 每条捷克语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'CorpseDust.name': ['shattered', 'items.quest.corpsedust.name'],
  'CorpseDust.info': { own: '自译，未经母语者审校' },
  'DarkGold.name': {
    from: ['shattered', 'items.quest.darkgold.name'],
    edits: [['Temné zlato', 'temná zlatá ruda']],
    reason: '英文是矿石，原译作“黑金”',
  },
  'DarkGold.info': {
    from: ['shattered', 'items.quest.darkgold.desc'],
    edits: [
      [
        'Tento kov se nenazývá temným kvůli své barvě (není odlišná od normální zlaté), ale protože se na denním světle roztéká, což ho na povrchu dělá nepoužitelným.',
        'Tento kov se neoznačuje jako temný kvůli barvě (neliší se od obyčejného zlata), ale protože na denním světle taje, takže je na povrchu k ničemu.',
      ],
    ],
    reason: '原译语法不通（性不一致）',
  },
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': { own: '自译，未经母语者审校' },
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': ['shattered', 'items.quest.dwarftoken.desc_old'],
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': { own: '自译，未经母语者审校' },
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': { own: '自译，未经母语者审校' },
  'RatSkull.name': { own: '自译，未经母语者审校' },
  'RatSkull.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
