// ru 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'бумеранг',
    info: 'Этот плоский изогнутый деревянный снаряд вернется к хозяину, если кинуть его во врага.',
  },
  CurareDart: {
    name: 'дротик с кураре',
  },
  Dart: {
    name: 'дротик',
  },
  IncendiaryDart: {
    name: 'поджигающий дротик',
    info: 'Кончик дротика рассчитан на то, чтобы надёжно впиться в цель, в то время как состав, которым он обработан, вспыхнет, окутывая жертву пламенем.',
  },
  Javelin: {
    name: 'пилум',
  },
  MissileWeapon: {
    title: 'Оружие дальнего боя',
    yes: 'Да, я знаю, что делаю',
    no: 'Нет, я передумал',
    sure: 'Ты уверен, что хочешь использовать это в качестве оружия ближнего боя?',
    average: '\n\nСредний урон от этого оружия составляет {damage} единиц за удар. ',
    encumbered: 'Из-за твоей недостаточной силы, скорость и точность атаки оружием {name} снижены.',
    strong: 'За счёт более чем достаточной силы, количество урона от оружия {name} увеличено.',
    held: '\n\nТы держишь {name} наизготове.',
  },
  Shuriken: {
    name: 'сюрикен',
  },
  Tamahawk: {
    name: 'томагавк',
  },
} satisfies Translation<typeof en, 'ru'>;
