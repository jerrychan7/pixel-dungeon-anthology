// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: '{name}: zbraň na blízko {tier}. stupně. ',
      upgraded: '{name}: vylepšená zbraň na blízko {tier}. stupně. ',
      degraded: '{name}: poškozená zbraň na blízko {tier}. stupně. ',
      broken: '{name}: rozbitá zbraň na blízko {tier}. stupně. ',
    },
    damage: 'Průměrné poškození je {damage} bodů za zásah. ',
    typicalDamage:
      'Obvyklé průměrné poškození je {damage} bodů za zásah a běžně vyžaduje {str} bodů síly. ',
    tooHeavy: 'Tato zbraň je na tebe nejspíš příliš těžká. ',
    balance: {
      fast: 'Jedná se o poněkud rychlou zbraň. ',
      slow: 'Jedná se o poněkud pomalou zbraň. ',
      accurate: 'Jedná se o poněkud přesnou zbraň. ',
      inaccurate: 'Jedná se o poněkud nepřesnou zbraň. ',
      fastAccurate: 'Jedná se o poněkud rychlou a přesnou zbraň. ',
      fastInaccurate: 'Jedná se o poněkud rychlou, ale nepřesnou zbraň. ',
      slowAccurate: 'Jedná se o poněkud pomalou, ale přesnou zbraň. ',
      slowInaccurate: 'Jedná se o poněkud pomalou a nepřesnou zbraň. ',
    },
    balancedSpeed: 'Je vyvážená tak, aby byla rychlejší. ',
    balancedAccuracy: 'Je vyvážená tak, aby byla přesnější. ',
    enchanted: 'Je očarovená.',
    encumbered:
      '\n\nProtože nemáš dost síly, máš s touto zbraní ({name}) sníženou přesnost i rychlost útoku.',
    strong: '\n\nDíky přebytečné síle máš s touto zbraní ({name}) zvýšené poškození.',
    held: '\n\n{name}: držíš tuto zbraň v pohotovosti.',
    heldCursed: '\n\n{name}: držíš tuto zbraň v pohotovosti. Protože je prokletá, nedá se pustit.',
    lurking: '\n\nCítíš, že v předmětu {name} číhá zlá magie.',
  },
  BattleAxe: {
    name: 'Bojová sekera',
    info: 'Ohromná ocelová hlavice této bojové sekery dodává každému úderu značnou váhu.',
  },
  Dagger: {
    name: 'Dýka',
    info: 'Jednoduchá železná dýka s ošoupanou dřevěnou rukojetí.',
  },
  Glaive: {
    name: 'Halapartna',
    info: 'Dřevcová zbraň tvořená čepelí meče na konci tyče.',
  },
  Knuckles: {
    name: 'boxer',
    info: 'Kus železa tvarovaný tak, aby obepínal klouby prstů.',
  },
  Longsword: {
    name: 'Dlouhý meč',
    info: 'Tato mohutná čepel působí těžké poškození tím, že do každého seku vkládá celou svou váhu.',
  },
  Mace: {
    name: 'Palcát',
    info: 'Železná hlavice této zbraně způsobuje značné poškození.',
  },
  Quarterstaff: {
    name: 'Bojová hůl',
    info: 'Tyč z tvrdého dřeva, jejíž konce jsou zpevněny železem.',
  },
  ShortSword: {
    selectWeapon: 'Vyber zbraň k vylepšení',
    reforged: 'překováváš krátký meč a vylepšuješ jím předmět: {item}',
    notBoomerang: 'bumerang takto vylepšit nelze',
    name: 'krátký meč',
    info: 'Je opravdu dost krátký, jen o pár palců delší než dýka.',
  },
  Spear: {
    name: 'Kopí',
    info: 'Štíhlá dřevěná tyč zakončená ostrým hrotem.',
  },
  Sword: {
    name: 'Meč',
    info: 'Jako břitva ostrá ocelová čepel se uklidňujícím způsobem leskne.',
  },
  WarHammer: {
    name: 'Válečné kladivo',
    info: 'Jen málo tvorů ustojí drtivý úder této mohutné masy olova a oceli, ale účinně ji dokážou použít jen ti nejsilnější dobrodruzi.',
  },
} satisfies Translation<typeof en, 'cs'>;
