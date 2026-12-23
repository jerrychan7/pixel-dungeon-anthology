// 德语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 de.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Abzeichen verliehen: {badge}.',
    newSuper: 'Neues Super-Abzeichen: {badge}',
    new: 'Neues Abzeichen: {badge}',
  },
  GameQueries: {
    itemGone: 'Der Gegenstand ist weg',
  },
  Journal: {
    wellOfHealth: 'Brunnen der Gesundheit',
    wellOfAwareness: 'Brunnen der Wahrnehmung',
    wellOfTransmutation: 'Brunnen der Verwandlung',
    sacrificialFire: 'Opferkammer',
    alchemy: 'Alchemiekessel',
    garden: 'Garten',
    statue: 'belebte Statue',
    ghost: 'Trauriger Geist',
    wandmaker: 'Alter Stabmacher',
    troll: 'Trollschmied',
    imp: 'Ehrgeiziger Wicht',
  },
  LevelChange: {
    welcome: 'Willkommen auf Ebene {depth} von Pixel Dungeon!',
    welcomeBack: 'Willkommen zurück auf Ebene {depth} von Pixel Dungeon!',
    nightMode: 'Sei vorsichtig, der Dungeon ist nachts noch gefährlicher!',
    chasm: 'Deine Schritte hallen durch den Dungeon.',
    water: 'Du hörst Wasser um dich plätschern.',
    grass: 'Der Geruch von Vegetation liegt schwer in der Luft.',
    secrets: 'Die Atmosphäre dieser Ebene deutet auf viele versteckte Geheimnisse hin.',
  },
} satisfies Translation<typeof en, 'de'>;
