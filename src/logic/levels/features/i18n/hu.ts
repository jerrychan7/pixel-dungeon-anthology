// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'Mit keresel te itt?!',
    tip1: 'Ne becsüld túl az erődet, csak olyan fegyvert és páncélt használj amivel meg is tudsz bírkozni.',
    tip2: 'A kazamatában nem minden ajtó látható elsőre. Ha elakadsz próbálj meg rejtett ajtókat keresni.',
    tip3: 'Ne feledd, hogy nemcsak az erőd növelésével juthatsz jobb felszereléshez. Mehetsz a másik úton is: a fejlesztéstekerccsel csökkentheted a tárgy erőigényét.',
    tip4: 'Az aranyadat a kazamata mélyebb szintjein lévő boltokban költheted el. Az első a 6. emeleten van.',
    tip5: 'Óvakodj a Ragacstól!',
    tip6: 'Pixel-Bolt – minden, ami a sikeres kalandhoz kell!',
    tip7: 'Azonosítsd a varázsfőzeteidet és a mágikus tekercseidet amint lehetőséged van rá. Ne hagyd az utolsó pillanatra amikor már szükséged van rá.',
    tip8: 'Éhesnek lenni nem probléma, azonban éhezni már fáj!',
    tip9: 'A meglepetésszerű támadás nagyobb eséllyel talál. Rajtaüthetsz például az ellenségen egy csukott ajtó mögül, ha tudod, hogy közeledik.',
    tip10: 'Ne engedd ki Tengut!',
    tip11: 'Pixel-Bolt! Költs pénz. Élj tovább.',
    tip12:
      'Amikor egyszerre több szörnnyel harcolsz próbálj meg visszavonulni egy szűk helyre mondjuk egy ajtóba.',
    tip13: 'Ha égsz, lebegés közben nem tudod a vízben eloltani a tüzet.',
    tip14:
      'Nincs értelme egynél több Ankh-ot birtokolni. Feléledés után úgyis elveszted az összeset.',
    tip15: 'VESZÉLY! Nehéz gépezet sérülést, végtagvesztést vagy halált okozhat!',
    tip16: 'Pixel-Bolt! Egy biztonságosabb élet a kazamatában.',
    tip17: 'Amikor egy megbűvölt fegyvert fejlesztesz van rá esély hogy a bűvölet megsemmisül.',
    tip18:
      'A fegyverek és páncélok gyorsabban romlanak, mint a pálcák és gyűrűk, de több módon is meg lehet javítani őket.',
    tip19:
      'Eltörlés tekercséhez csak egy módon juthatsz: ha a kazamata szellemeitől kapod ajándékba.',
    tip20: 'Semmilyen fegyver nem engedélyezett Őfelsége jelenlétében!',
    tip21: 'Pixel-Bolt! Különleges árak Démonvadászok részére.',
    burn: 'Ahogy megpróbálod elolvasni a táblát, zöldes lángra lobban.',
  },
  Chasm: {
    title: 'Szakadék',
    yes: 'Igen, tudom, mit csinálok',
    no: 'Nem, meggondoltam magam',
    jump: 'Tényleg le akarsz ugrani a szakadékba? Valószínűleg belehalsz.',
    onDeath: 'Halálba zuhantál...',
  },
  AlchemyPot: {
    selectSeed: 'Válaszd ki a bedobandó magot',
  },
} satisfies Translation<typeof en, 'hu'>;
