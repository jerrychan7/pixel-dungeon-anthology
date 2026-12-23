// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: 'hullapor',
    info: 'A hullaporgolyó külsőre nem különbözik egy közönséges porcicától. Valahogy mégis tudod, hogy jobb minél előbb megszabadulni tőle.',
  },
  DarkGold: {
    name: 'sötétarany-érc',
    info: 'Ezt a fémet nem a színe miatt hívják sötétnek (színre olyan, mint a sima arany), hanem mert napfényben elolvad, így a felszínen használhatatlan.',
  },
  DriedRose: {
    name: 'elszáradt rózsa',
    info: 'A rózsa rég elszáradt, de valahogy minden szirma megmaradt.',
  },
  DwarfToken: {
    name: 'törpe fémlap',
    info: 'Ilyen ismeretlen rendeltetésű fémlapocskát hord magánál sok törpe és néhány nagyobb teremtményük is. Talán ékszer vagy valamiféle igazolvány lehet. A törpék furcsa népség.',
  },
  PhantomFish: {
    name: 'fantomhal',
    invisible: 'Látod, ahogy a kezeid láthatatlanná válnak!',
    info: 'Ezt az apró, áttetsző halat a levegőben is alig látni. A vízben gyakorlatilag láthatatlanná válik.',
  },
  Pickaxe: {
    noVein: 'Nincs a közeledben sötétarany-ér, amit bányászhatnál',
    name: 'csákány',
    info: 'Ez egy nagy, masszív kőtörő szerszám. Valószínűleg fegyverként is használható.',
  },
  RatSkull: {
    name: 'óriási patkánykoponya',
    info: 'Szép vadásztrófea lenne, de túl büdös ahhoz, hogy a falra akaszd.',
  },
} satisfies Translation<typeof en, 'hu'>;
