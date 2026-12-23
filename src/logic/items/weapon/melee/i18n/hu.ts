// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: 'Ez a fegyver ({name}) {tier}. fokozatú közelharci fegyver. ',
      upgraded: 'Ez a fegyver ({name}) fejlesztett, {tier}. fokozatú közelharci fegyver. ',
      degraded: 'Ez a fegyver ({name}) megromlott, {tier}. fokozatú közelharci fegyver. ',
      broken: 'Ez a fegyver ({name}) törött, {tier}. fokozatú közelharci fegyver. ',
    },
    damage: 'Átlagosan {damage} pontot sebez ütésenként. ',
    typicalDamage:
      'Egy átlagos példánya átlagosan {damage} pontot sebez ütésenként, és rendszerint {str} pont erő kell hozzá. ',
    tooHeavy: 'Valószínűleg ez a fegyver túl nehéz neked. ',
    balance: {
      fast: 'Ez egy meglehetősen gyors fegyver. ',
      slow: 'Ez egy meglehetősen lassú fegyver. ',
      accurate: 'Ez egy meglehetősen pontos fegyver. ',
      inaccurate: 'Ez egy meglehetősen pontatlan fegyver. ',
      fastAccurate: 'Ez egy meglehetősen gyors és pontos fegyver. ',
      fastInaccurate: 'Ez egy meglehetősen gyors, de pontatlan fegyver. ',
      slowAccurate: 'Ez egy meglehetősen lassú, de pontos fegyver. ',
      slowInaccurate: 'Ez egy meglehetősen lassú és pontatlan fegyver. ',
    },
    balancedSpeed: 'Ki lett egyensúlyozva, hogy gyorsabb legyen. ',
    balancedAccuracy: 'Ki lett egyensúlyozva, hogy pontosabb legyen. ',
    enchanted: 'Mágia árad belőle.',
    encumbered:
      '\n\nA kevés erőd miatt ezzel a fegyverrel ({name}) pontatlanabbul és lassabban támadsz.',
    strong: '\n\nA fölös erődnek köszönhetően ezzel a fegyverrel ({name}) nagyobbat sebzel.',
    held: '\n\nKészenlétben tartod ezt a fegyvert: {name}.',
    heldCursed:
      '\n\nKészenlétben tartod ezt a fegyvert: {name}. Mivel átkozott, nem tudod elengedni.',
    lurking: '\n\nÉrzed, hogy rosszindulatú mágia lappang benne: {name}.',
  },
  BattleAxe: {
    name: 'csatabárd',
    info: 'A hatalmas acél fej jelentős lendülettel látje el ennek a csatabárdnak minden csapását.',
  },
  Dagger: {
    name: 'tőr',
    info: 'Egy egyszerű vas tőr viseltes fa markolattal.',
  },
  Glaive: {
    name: 'szurony',
    info: 'Egy kard pengéje amit egy hosszú rúd végére erősítettek.',
  },
  Knuckles: {
    name: 'bokszer',
    info: 'Egy fémdarab ami úgy lett kialakítva, hogy tökéletesen passzoljon egy ökölhöz.',
  },
  Longsword: {
    name: 'hosszúkard',
    info: 'Ez a hatalmas penge lendületével iszonyatos sebzést képes okozni minden csapással.',
  },
  Mace: {
    name: 'buzogány',
    info: 'Vas fejével ez a fegyver lényeges sebzést képes okozni.',
  },
  Quarterstaff: {
    name: 'vívóbot',
    info: 'Keményfából készült bot, a végeire vasat erősítettek.',
  },
  ShortSword: {
    selectWeapon: 'Válaszd ki a fejlesztendő fegyvert',
    reforged: 'újrakovácsoltad a rövidkardot, és ezzel fejlesztetted ezt: {item}',
    notBoomerang: 'a bumerángot nem lehet így fejleszteni',
    name: 'rövidkard',
    info: 'Ez valóban egész rövid, csak néhány centivel hosszabb mint egy tőr.',
  },
  Spear: {
    name: 'lándzsa',
    info: 'Vékony farúd, amelynek a végére élezett vasat erősítettek.',
  },
  Sword: {
    name: 'kard',
    info: 'A borotvaéles acélpenge megnyugtatóan csillog.',
  },
  WarHammer: {
    name: 'harci kalapács',
    info: 'Csak néhány lény képes kibírni zúzóerejét ennek a pokoli tömegű ólomnak és acélnak, de csak a legerősebb kalandorok képesek hatékonyan használni.',
  },
} satisfies Translation<typeof en, 'hu'>;
