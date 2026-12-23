// Беларуская。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 be.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Прысвоены медаль: {badge}.',
    newSuper: 'Новы супермедаль: {badge}',
    new: 'Новы медаль: {badge}',
  },
  GameQueries: {
    itemGone: 'Прадмета ўжо няма',
  },
  Journal: {
    wellOfHealth: 'калодзеж здароўя',
    wellOfAwareness: 'калодзеж усведамлення',
    wellOfTransmutation: 'калодзеж ператварэння',
    sacrificialFire: 'ахвярная зала',
    alchemy: 'алхімічны кацёл',
    garden: 'сад',
    statue: 'жывая статуя',
    ghost: 'сумны прывід',
    wandmaker: 'стары чарадзей',
    troll: 'троль-каваль',
    imp: 'амбіцыйны нячысцік',
  },
  LevelChange: {
    welcome: 'Вітаем на паверсе {depth} Pixel Dungeon!',
    welcomeBack: 'З вяртаннем на паверх {depth} Pixel Dungeon!',
    nightMode: 'Будзьце асцярожныя: уначы падзямелле яшчэ больш небяспечнае!',
    chasm: 'Вашы крокі рэхам аддаюцца пад скляпеннямі падзямелля.',
    water: 'Вы чуеце, як вакол плёскаецца вада.',
    grass: 'Пах расліннасці запаўняе паветра.',
    secrets: 'Нешта падказвае вам, што на гэтым паверсе нямала схованак.',
  },
} satisfies Translation<typeof en, 'be'>;
