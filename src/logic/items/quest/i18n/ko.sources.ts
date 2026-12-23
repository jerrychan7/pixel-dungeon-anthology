// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'CorpseDust.name': ['shattered', 'items.quest.corpsedust.name'],
  'CorpseDust.info': { from: ['remixed', 'CorpseDust_Info'], reason: '只差引号和空白' },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': ['shattered', 'items.quest.darkgold.desc'],
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': {
    from: ['remixed', 'DriedRose_Info'],
    edits: [['매마른', '메마른']],
    reason: '改错别字或补回下划线',
  },
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': ['shattered', 'items.quest.dwarftoken.desc_old'],
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': {
    from: ['shattered', 'items.food.frozencarpaccio.invis'],
    edits: [['보았다!', '보았습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': ['remixed', 'Pickaxe_NoVein'],
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': {
    from: ['remixed', 'Pickaxe_Info'],
    edits: [['있을꺼 같네요', '있을 것 같네요']],
    reason: '改错别字或补回下划线',
  },
  'RatSkull.name': ['remixed', 'RatSkull_Name'],
  'RatSkull.info': ['remixed', 'RatSkull_Info'],
} satisfies TranslationSources<typeof en>;
