// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'Co tady děláš?!',
    tip1: 'Nepřeceňuj své síly, používej zbraně a zbroje, které zvládneš.',
    tip2: 'Ne všechny dveře v kobce jsou vidět na první pohled. Nevíš-li kudy dál, hledej skryté dveře.',
    tip3: 'Pamatuj, že zvyšování síly není jediný způsob, jak se dostat k lepšímu vybavení. Jde to i obráceně: Svitky vylepšení snižují potřebnou sílu.',
    tip4: 'Své zlato můžeš utratit v obchodech na hlubších podlažích kobky. První je na 6. podlaží.',
    tip5: 'Pozor na Slizáka!',
    tip6: 'Pixel-Mart - vše, co potřebuješ k úspěšnému dobrodružství!',
    tip7: 'Identifikuj své lektvary a svitky co nejdříve. Neodkládej to na chvíli, kdy je budeš opravdu potřebovat.',
    tip8: 'Mít hlad nebolí, ale umírat hlady už ano.',
    tip9: 'Útok ze zálohy má větší šanci na zásah. Můžeš si například na nepřítele počíhat za zavřenými dveřmi, když víš, že se blíží.',
    tip10: 'Nepouštějte Tengua ven!',
    tip11: 'Pixel-Mart. Utrácej. Žij déle.',
    tip12: 'Když na tebe útočí několik nepřátel najednou, zkus ustoupit za dveře.',
    tip13: 'Když hoříš, při levitaci oheň ve vodě neuhasíš.',
    tip14: 'Nemá smysl vlastnit víc Ankhů najednou, protože při vzkříšení o ně přijdeš.',
    tip15: 'NEBEZPEČÍ! Těžké stroje mohou způsobit zranění, ztrátu končetin nebo smrt!',
    tip16: 'Pixel-Mart. Bezpečnější život v kobce.',
    tip17: 'Při vylepšení očarované zbraně hrozí, že se očarování zničí.',
    tip18:
      'Zbraně a zbroje se opotřebovávají rychleji než hůlky a prsteny, ale dají se opravit více způsoby.',
    tip19: 'Svitek vyhlazení lze získat jedině jako dar od duchů kobky.',
    tip20: 'V přítomnosti Jeho Veličenstva jsou zbraně zakázány!',
    tip21: 'Pixel-Mart. Zvláštní ceny pro lovce démonů!',
    burn: 'Jakmile zkoušíš ceduli přečíst, vzplane zelenavými plameny.',
  },
  Chasm: {
    title: 'Propast',
    yes: 'Ano, vím, co dělám',
    no: 'Ne, rozmýšlím si to',
    jump: 'Opravdu chceš skočit do propasti? Můžeš při tom zemřít.',
    onDeath: 'Zabil tě pád...',
  },
  AlchemyPot: {
    selectSeed: 'Vyber semínko k vhození',
  },
} satisfies Translation<typeof en, 'cs'>;
