// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify:
      'svůj předmět ({item}) teď znáš dost dobře na to, aby šel identifikovat. Je to {result}.',
    unequipTitle: 'Sundej jeden prsten',
    unequipMessage: 'Najednou můžeš nosit jen dva prsteny. Sundej jeden z nasazených.',
    known: 'Tohle je {item}',
    tightens: 'tvůj předmět ({item}) se ti bolestivě svírá kolem prstu',
    broken: 'rozbitý {item}',
    unknownName: '{gem} prsten',
    unknownInfo:
      'Na tomto kovovém kroužku se ve tmě třpytí velký {gem} drahokam. Kdo ví, jaký účinek má, když se nasadí?',
    onFinger: '{desc}\n\n{name}: máš ho na prstu.',
    onFingerCursed: '{desc}\n\n{name}: máš ho na prstu. Protože je prokletý, nedá se sundat.',
    lurking: '{desc}\n\nCítíš, že v předmětu {name} číhá zlá magie.',
    gems: {
      diamond: 'diamantový',
      opal: 'opálový',
      garnet: 'granátový',
      ruby: 'rubínový',
      amethyst: 'ametystový',
      topaz: 'topazový',
      onyx: 'onyxový',
      tourmaline: 'turmalínový',
      emerald: 'smaragdový',
      sapphire: 'safírový',
      quartz: 'křemenný',
      agate: 'achátový',
    },
  },
  RingOfAccuracy: {
    name: 'Prsten přesnosti',
    info: 'Tento prsten zvyšuje šanci, že zasáhneš nepřítele.',
  },
  RingOfDetection: {
    name: 'Prsten odhalování',
    info: 'Nositel tohoto prstenu si všímá skrytých tajemství - pastí a tajných dveří - aniž by je musel hledat. Poškozený prsten odhalování otupí smysly, takže je těžší si tajemství všimnout i při aktivním hledání.',
  },
  RingOfElements: {
    name: 'Prsten živlů',
    info: 'Tento prsten poskytuje odolnost vůči živlům, například ohni, elektřině, plynům a podobně. Také zkracuje trvání negativních účinků.',
  },
  RingOfEvasion: {
    name: 'Prsten vyhýbání',
    info: 'Tento prsten zvyšuje šanci, že uhneš nepřátelskému útoku.',
  },
  RingOfHaggler: {
    name: 'Prsten handlíře',
    info: 'Tento prsten ve skutečnosti nemá žádný magický účinek, ale prodavačům a trhovcům ukazuje, že jeho majitel patří k cechu zlodějů. Obvykle rádi poskytnou slevu výměnou za dočasnou záruku nedotknutelnosti. Vylepšení prstenu nepřinese žádný další bonus.',
  },
  RingOfHaste: {
    name: 'Prsten rychlosti',
    info: 'Tento prsten zrychluje nositeli plynutí času, takže všechny činnosti provádí o něco rychleji.',
  },
  RingOfHerbalism: {
    name: 'Prsten bylinkářství',
    info: 'Tento prsten zvyšuje šanci, že z pošlapané trávy získáš rosu a semínka.',
  },
  RingOfMending: {
    name: 'Prsten hojení',
    info: 'Tento prsten posiluje regenerační schopnosti těla, takže ztracené zdraví se obnovuje rychleji. Poškozený prsten přirozenou regeneraci zpomalí, nebo dokonce zastaví.',
  },
  RingOfPower: {
    name: 'Prsten moci',
    info: 'V energetickém poli, které z tohoto prstenu vyzařuje, budou tvé hůlky mocnější. Poškozený prsten moci je naopak oslabí.',
  },
  RingOfSatiety: {
    name: 'Prsten sytosti',
    info: 'S tímto prstenem vydržíš déle bez jídla. Poškozený prsten sytosti má opačný účinek.',
  },
  RingOfShadows: {
    name: 'Prsten stínů',
    info: 'S tímto prstenem si tě nepřátelé všimnou méně pravděpodobně. Poškozený prsten stínů upozorní i nepřátele, kteří by si tě jinak nevšimli.',
  },
  RingOfThorns: {
    name: 'Prsten trnů',
    info: 'Ačkoli tento prsten nedává skutečné trny, nepřítel, který na tebe zaútočí, sám utrpí zlomek poškození, které způsobí. Vylepšení prstenu nepřinese žádný další bonus.',
  },
} satisfies Translation<typeof en, 'cs'>;
