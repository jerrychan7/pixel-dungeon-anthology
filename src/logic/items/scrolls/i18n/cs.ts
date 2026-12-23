// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: 'Nemůžeš číst svitek, když nic nevidíš.',
    unknownName: 'svitek „{rune}“',
    unknownInfo:
      'Tento pergamen je pokrytý nerozluštitelným písmem a nese runu {rune}. Kdo ví, co způsobí, když se přečte nahlas?',
  },
  InventoryScroll: {
    warning: 'Opravdu chceš zrušit použití tohoto svitku? Stejně bude spotřebován.',
    yes: 'Ano, souhlasím',
    no: 'Ne, rozmýšlím si to',
    title: 'Vyber předmět',
  },
  ScrollOfChallenge: {
    name: 'Svitek výzvy',
    roar: 'Ze svitku se ozývá vyzývavý řev, který se rozléhá celou kobkou!',
    info: 'Po přečtení nahlas tento svitek vypustí vyzývavý řev, který probudí všechny nepřátele a prozradí jim, kde se čtenář nachází.',
  },
  ScrollOfEnchantment: {
    glows: 'tvůj předmět ({item}) září ve tmě',
    name: 'Svitek očarování',
    title: 'Vyber předmět k očarování',
    info: 'Tento svitek dokáže zbraň nebo zbroj obdařit náhodným očarováním, které jí propůjčí zvláštní moc.',
  },
  ScrollOfIdentify: {
    name: 'Svitek identifikace',
    title: 'Vyber předmět k identifikaci',
    itIs: 'Je to: {item}',
    info: 'Trvale odhalí všechna tajemství jednoho předmětu.',
  },
  ScrollOfLullaby: {
    name: 'Svitek ukolébání',
    melody: 'Ze svitku se line uklidňující melodie.',
    one: 'Ze svitku se line uklidňující melodie a {name} usíná!',
    many: 'Ze svitku se line uklidňující melodie a nepřátelé usínají!',
    info: 'Uklidňující melodie uspí všechny tvory v tvém zorném poli do hlubokého spánku a dá ti příležitost utéct nebo je přepadnout.',
  },
  ScrollOfMagicMapping: {
    layout: 'Teď znáš rozvržení celého tohoto podlaží.',
    name: 'Svitek magického mapování',
    info: 'Když přečteš tento svitek, do paměti se ti vryje křišťálově čistý obraz, který ti ukáže přesné rozvržení tohoto podlaží a odhalí všechna tajná místa. Rozmístění předmětů a tvorů ale zůstane neznámé.',
  },
  ScrollOfMirrorImage: {
    name: 'Svitek zrcadlového odrazu',
    info: 'Zaklínadlo na tomto svitku vytvoří přízračná dvojčata čtenáře, která budou pronásledovat jeho nepřátele.',
  },
  ScrollOfPsionicBlast: {
    name: 'Svitek psionického výbuchu',
    info: 'Tento svitek obsahuje ničivou energii, kterou lze silou mysli nasměrovat tak, aby způsobila obrovské poškození všem tvorům v zorném poli. Doprovodný záblesk světla dočasně oslepí každého v dosahu, i čtenáře svitku.',
  },
  ScrollOfRecharging: {
    name: 'Svitek nabíjení',
    nothing: 'tvým batohem proběhne vlna energie, ale nic se neděje',
    info: 'Po uvolnění syrová magická síla vázaná v tomto pergamenu plně nabije všechny čtenářovy hůlky.',
    charged: {
      one: 'tvým batohem proběhne vlna energie a nabíjí tvou hůlku',
      few: 'tvým batohem proběhne vlna energie a nabíjí tvé hůlky',
      other: 'tvým batohem proběhne vlna energie a nabíjí tvé hůlky',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: 'Tvůj batoh se rozzařuje očistným světlem a zlá energie se rozplývá.',
    notCleansed: 'Tvůj batoh se rozzařuje očistným světlem, ale nic se neděje.',
    name: 'Svitek odstranění prokletí',
    info: 'Zaklínadlo na tomto svitku okamžitě zbaví čtenářovu zbraň, zbroj, prsteny a nesené předměty všech zlých očarování, která by bránila je sundat.',
  },
  ScrollOfTeleportation: {
    teleported: 'Mrknutím oka tě teleportace přenáší na jiné místo na tomto podlaží.',
    noTeleport: 'Silná magická aura tohoto místa ti brání v teleportaci!',
    name: 'Svitek teleportace',
    info: 'Kouzlo na tomto pergamenu okamžitě přenese čtenáře na náhodné místo na podlaží. Dá se jím uniknout z nebezpečné situace, ale nešťastný čtenář se může ocitnout na ještě nebezpečnějším místě.',
  },
  ScrollOfTerror: {
    name: 'Svitek teroru',
    flash: 'Svitek vydal oslnivý záblesk červeného světla.',
    one: 'Svitek vydal oslnivý záblesk červeného světla a {name} utíká!',
    many: 'Svitek vydal oslnivý záblesk červeného světla a nepřátelé utíkají!',
    info: 'Záblesk červeného světla naplní všechny tvory v tvém zorném poli hrůzou, takže se obrátí na útěk. Útok na prchajícího nepřítele účinek zruší.',
  },
  ScrollOfUpgrade: {
    looksBetter: 'tvůj předmět ({item}) teď rozhodně vypadá lépe',
    name: 'Svitek vylepšení',
    title: 'Vyber předmět k vylepšení',
    info: 'Tento svitek vylepší jeden předmět a zvýší jeho kvalitu. Hůlce přibude síla i počet nabití; zbraň bude působit větší poškození nebo častěji zasáhne; zbroj odrazí více ran; účinek prstenu na nositele zesílí. Zbraně a zbroje budou také vyžadovat méně síly a jakékoli prokletí předmětu bude zrušeno.',
  },
  ScrollOfWipeOut: {
    blinded: 'Nemůžeš číst svitek, když nic nevidíš.',
    name: 'Svitek vyhlazení',
    info: 'Přečtením tohoto svitku uvolníš hněv duchů kobky, který zabije vše na aktuálním podlaží. Tedy, skoro vše. Některé mocnější tvory to možná nezasáhne.',
  },
} satisfies Translation<typeof en, 'cs'>;
