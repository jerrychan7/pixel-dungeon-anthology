// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'CorpseDust.name': ['shattered', 'items.quest.corpsedust.name'],
  'CorpseDust.info': {
    from: ['remixed', 'CorpseDust_Info'],
    edits: [
      [
        'A kislabda nagyságú hullapor golyó nem különbözik egy közönséges kiszáradt sárlabdától. Mindazonáltal tudod hogy valahogy jobb ha mielőbb megszabadulsz tőle.',
        'A hullaporgolyó külsőre nem különbözik egy közönséges porcicától. Valahogy mégis tudod, hogy jobb minél előbb megszabadulni tőle.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': ['shattered', 'items.quest.darkgold.desc'],
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': { own: '自译，未经母语者审校' },
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': ['shattered', 'items.quest.dwarftoken.desc_old'],
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': {
    from: ['remixed', 'Pickaxe_NoVein'],
    edits: [
      [
        'Nincs a közeledben sötét arany telér amit ki tudnál bányászni',
        'Nincs a közeledben sötétarany-ér, amit bányászhatnál',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': { own: '自译，未经母语者审校' },
  'RatSkull.name': {
    from: ['remixed', 'RatSkull_Name'],
    edits: [['hatalmas patkány koponya', 'óriási patkánykoponya']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RatSkull.info': {
    from: ['remixed', 'RatSkull_Info'],
    edits: [
      [
        'Szép kis vadásztrófea lehetne, de túl büdös ahhoz hogy kitedd a falra.',
        'Szép vadásztrófea lenne, de túl büdös ahhoz, hogy a falra akaszd.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
