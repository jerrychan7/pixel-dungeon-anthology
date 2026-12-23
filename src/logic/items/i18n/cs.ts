// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'Tvůj batoh je příliš plný na předmět: {item}',
    throwPrompt: 'Vyber směr hodu',
    broken: 'Častým používáním se tvůj předmět ({item}) rozbíjí.',
    goingToBreak: 'Častým používáním se tvůj předmět ({item}) brzy rozbije.',
  },
  Amulet: {
    name: 'Amulet Yendoru',
    info: 'Amulet Yendoru je nejmocnější známý artefakt neznámého původu. Říká se, že amulet dokáže splnit jakékoli přání, pokud má jeho majitel dost silnou vůli, aby ho k tomu „přesvědčil“.',
  },
  Ankh: {
    name: 'Ankh',
    info: 'Prastarý symbol nesmrtelnosti dává schopnost vrátit se po smrti k životu. Při vzkříšení se ztratí všechny předměty, které nejsou nasazené.',
  },
  ArmorKit: {
    selectArmor: 'Vyber zbroj k vylepšení',
    upgraded: 'sadou na úpravu zbroje vylepšuješ svůj předmět: {item}',
    name: 'sada na úpravu zbroje',
    info: 'S touto sadou drobných nástrojů a materiálů může kdokoli proměnit jakoukoli zbroj v „epickou zbroj“, která si ponechá všechny vlastnosti té původní, ale navíc dá nositeli zvláštní schopnost podle jeho povolání. Krejčovské, kožedělné ani kovářské dovednosti nejsou potřeba.',
  },
  Bomb: {
    name: 'Bomba',
    killed: 'Zabíjí tě vlastní bomba...',
    info: 'Poměrně malá bomba plněná černým prachem. Její zápalná šňůra se při hodu sama zapálí.',
  },
  DewVial: {
    autoDrink: 'Lahvička s rosou se vyprazdňuje a léčí tvá zranění.',
    collected: 'Kapka rosy padá do tvé lahvičky.',
    full: 'Tvá lahvička s rosou je plná!',
    empty: 'Tvá lahvička s rosou je prázdná!',
    name: 'lahvička s rosou',
    info: 'Do této maličké nádobky můžeš ukládat přebytečnou rosu a vypít ji později. Je-li plná, v okamžiku smrtelného nebezpečí se rosa spotřebuje sama.',
  },
  Dewdrop: {
    name: 'Kapička rosy',
    info: 'Křišťálově čistá kapka rosy.',
  },
  EquipableItem: {
    unequipCursed: 'Prokletý předmět ({item}) nelze sundat!',
  },
  Gold: {
    name: 'Zlato',
    collect: 'Sbírej zlaté mince a později je utrať v obchodě.',
    pile: 'Hromádka {amount} zlatých mincí. {hint}',
    one: 'Jedna zlatá mince. {hint}',
  },
  Heap: {
    mimic: 'Tohle je mimik!',
  },
  Honeypot: {
    name: 'hrnec medu',
    info: 'V tomto malém hrnci není mnoho medu, ale je v něm zlatá včela a nechce ho opustit.',
  },
  KindOfWeapon: {
    equipCursed: 'trhneš sebou, jak se ti ruka bezděčně svírá kolem předmětu {item}',
  },
  LloydsBeacon: {
    preventing: 'Silná magická aura tohoto místa ti brání použít Lloydův přenašeč!',
    creatures: 'Psychická aura tvorů poblíž ti v tuto chvíli nedovoluje použít Lloydův přenašeč.',
    set: 'Lloydův přenašeč úspěšně uložil tvou současnou pozici. Nyní se sem můžeš kdykoliv vrátit.',
    info: 'Lloydův přenašeč je důmyslné magické zařízení, které ti umožní vrátit se na místo, které už znáš.',
    setAt: '\n\nLloydův přenašeč byl uložen někde na {depth}. podlaží kobky.',
    name: 'Lloydův přenašeč',
  },
  TomeOfMastery: {
    blinded: 'Když nic nevidíš, nemůžeš číst',
    mastery: 'Kterou cestou se vydáš?',
    decideLater: 'Rozhodnu se později',
    remastery: 'Chceš se přeučit na: {way}?',
    ok: 'Ano, chci se přeučit',
    maybeLater: 'Možná později',
    remasteryName: 'Kniha přeučení',
    name: 'Kniha mistrovství',
    info: 'Tato ošoupaná kniha v kůži není nijak tlustá, ale tušíš, že z ní můžeš hodně získat. Pamatuj však, že čtení této knihy může zabrat nějaký čas.',
    chosen: 'Volíš cestu: {way}!',
  },
  Torch: {
    name: 'Pochodeň',
    info: 'Nepostradatelná věc v Síních démonů, které jsou pověstné bídným osvětlením.',
  },
  Weightstone: {
    selectWeapon: 'Vyber zbraň k vyvážení',
    fast: 'Vyvažuješ předmět ({item}), aby byl rychlejší',
    accurate: 'Vyvažuješ předmět ({item}), aby byl přesnější',
    choice: 'Jak chceš vyvážit tento předmět: {item}?',
    forSpeed: 'Na rychlost',
    forAccuracy: 'Na přesnost',
    cancel: 'Nedělat nic',
    name: 'vyvažovací kámen',
    info: 'S vyvažovacím kamenem můžeš vyvážit zbraň na blízko a zvýšit tak její rychlost nebo přesnost.',
  },
  Trade: {
    sale: 'NA PRODEJ: {item} - {price} zl.',
    buy: 'Koupit za {price} zl.',
    sell: 'Prodat za {price} zl.',
    sellOne: 'Prodat 1 za {price} zl.',
    sellAll: 'Prodat vše za {price} zl.',
    cancel: 'Nedělat nic',
    sold: 'Prodáváš předmět {item} za {price} zl.',
    bought: 'Kupuješ předmět {item} za {price} zl.',
    selectItem: 'Vyber předmět k prodeji',
  },
} satisfies Translation<typeof en, 'cs'>;
