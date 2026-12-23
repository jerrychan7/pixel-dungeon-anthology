// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: 'trupi pył',
    info: 'Kulka trupiego pyłu z wyglądu nie różni się od zwykłego kłębka kurzu. Coś ci jednak mówi, że lepiej się jej jak najszybciej pozbyć.',
  },
  DarkGold: {
    name: 'ruda ciemnego złota',
    info: 'Ten metal nazywa się ciemnym nie z powodu barwy (nie różni się od zwykłego złota), lecz dlatego, że topi się w świetle dnia, przez co na powierzchni jest bezużyteczny.',
  },
  DriedRose: {
    name: 'uschnięta róża',
    info: 'Ta róża dawno uschła, a mimo to jakimś cudem zachowała wszystkie płatki.',
  },
  DwarfToken: {
    name: 'krasnoludzki żeton',
    info: 'Wiele krasnoludów i niektóre z ich większych tworów nosi te małe kawałki metalu o nieznanym przeznaczeniu. Może to biżuteria, a może rodzaj identyfikatora. Dziwny lud z tych krasnoludów.',
  },
  PhantomFish: {
    name: 'widmowa ryba',
    invisible: 'Twoje ręce stały się niewidzialne!',
    info: 'Tę maleńką, przezroczystą rybkę ledwo widać w powietrzu. W wodzie staje się praktycznie niewidzialna.',
  },
  Pickaxe: {
    noVein: 'W pobliżu nie ma żyły ciemnego złota do wydobycia',
    name: 'kilof',
    info: 'To duże i solidne narzędzie do rozbijania skał. Pewnie może też posłużyć jako broń.',
  },
  RatSkull: {
    name: 'czaszka olbrzymiego szczura',
    info: 'Byłoby z niej niezłe trofeum łowieckie, ale cuchnie zbyt mocno, by wieszać ją na ścianie.',
  },
} satisfies Translation<typeof en, 'pl'>;
