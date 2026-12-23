// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: 'pulvoro kadavra',
    info: 'La bulo de kadavra pulvoro ekstere ne diferencas de ordinara polvobulo. Tamen vi iel scias, ke estas pli bone liberiĝi de ĝi kiel eble plej baldaŭ.',
  },
  DarkGold: {
    name: 'ombra oro',
    info: 'Tiu ĉi metalo estas nomata ombra ne pro sia koloro (ĝi ne diferencas de norma oro), sed ĉar ĝi fandiĝas sub influo de la taglumo, tio faras ĝin senutila sur la supraĵo.',
  },
  DriedRose: {
    name: 'sekigita rozo',
    info: 'La rozo sekiĝis antaŭ longe, sed iel ĝi konservis ĉiujn siajn petalojn.',
  },
  DwarfToken: {
    name: 'gnoma ĵetono',
    info: 'Multe da gnomoj kaj iliaj pli grandaj kreaĵoj portas tiujn ĉi pecetojn da metalo pro nekonata kialo. Eble ili estas juveloj aŭ ia speco de identigilo. Gnomoj estas strangaj uloj.',
  },
  PhantomFish: {
    name: 'fantoma fiŝo',
    invisible: 'Vi rimarkis, ke viaj manoj iĝis nevideblaj!',
    info: 'Ĉi tiun etan diafanan fiŝon vi apenaŭ vidas en la aero. En la akvo ĝi fariĝas praktike nevidebla.',
  },
  Pickaxe: {
    noVein: 'Ne estas proksime vejno de ombra oro, kiun vi povus mini',
    name: 'pioĉo',
    info: 'Ĉi tio estas granda kaj fortika ilo por rompi rokojn. Verŝajne ĝi povas esti uzata kiel armilo.',
  },
  RatSkull: {
    name: 'kranio de giganta rato',
    info: 'Ĝi povus esti bela ĉastrofeo, sed ĝi tro malbonodoras por pendigi ĝin sur muron.',
  },
} satisfies Translation<typeof en, 'eo'>;
