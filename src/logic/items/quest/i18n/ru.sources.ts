// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'CorpseDust.name': ['shattered', 'items.quest.corpsedust.name'],
  'CorpseDust.info': {
    from: ['remixed', 'CorpseDust_Info'],
    edits: [
      ['Горстка трупной пыли неотличима ', 'Комок праха мертвеца с виду не отличить '],
      ['пыли обыкновенной. ', 'обычного комка пыли. '],
      ['неё избавится', 'него избавиться'],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': {
    from: ['remixed', 'DarkGold_Info'],
    edits: [['мрачным', 'тёмным']],
    reason: '按术语表统一用词',
  },
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': ['remixed', 'DriedRose_Info'],
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': {
    from: ['shattered', 'items.quest.dwarftoken.desc_old'],
    edits: [['поймет,', 'поймёт,']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': {
    from: ['shattered', 'items.food.frozencarpaccio.invis'],
    edits: [
      ['Вы видите,', 'Ты видишь,'],
      ['ваши', 'твои'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': {
    from: ['remixed', 'Pickaxe_NoVein'],
    edits: [
      [
        'Ты не видишь ни одного месторождения мракозлата в зоне досягаемости',
        'Рядом нет жилы тёмного золота',
      ],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': {
    from: ['remixed', 'Pickaxe_Info'],
    edits: [['сгодится.', 'сгодиться.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'RatSkull.name': ['remixed', 'RatSkull_Name'],
  'RatSkull.info': ['remixed', 'RatSkull_Info'],
} satisfies TranslationSources<typeof en>;
