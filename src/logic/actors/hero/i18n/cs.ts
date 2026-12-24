// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'Ty',
    levelUp: 'Další úroveň!',
    catchFire: 'Hoříš!',
    paralysed: 'Jsi v paralýze!',
    poisoned: 'Máš otravu!',
    ooze: 'Žíravý sliz ti rozežírá maso. Smyj ho!',
    cantMove: 'Nemůžeš se hýbat!',
    weakened: 'Cítíš se slabě!',
    blinded: 'Nic nevidíš!',
    furious: 'Popadá tě zuřivost!',
    furiousStatus: 'zuřivost',
    charmed: 'Podléháš okouzlení!',
    crippled: 'Zmrzačili tě!',
    bleeding: 'Krvácíš!',
    spinning: 'Všechno se s tebou točí!',
    leave: 'Z Pixel Dungeonu se jen tak neodchází.',
    somethingElse: 'Je tu ještě něco jiného',
    lockedChest: 'Tato truhla je zamčená a nemáš odpovídající klíč',
    lockedDoor: 'Nemáš pasující klíč.',
    noticed: 'Něčeho si všímáš...',
    search: 'hledání',
    newLevel:
      'Vítej na úrovni {level}! Teď máš více zdraví a lépe se soustředíš. Snáze zasahuješ nepřátele a uhýbáš jejich útokům.',
    youNowHave: 'Získáno: {item}',
  },
  WndResurrect: {
    message: 'Smrt přišla, ale dostáváš další šanci tuto kobku pokořit. Využiješ ji?',
    yes: 'Ano, budu bojovat!',
    no: 'Ne, vzdávám to',
  },
  HeroClass: {
    warrior: 'Válečník',
    warriorPerk1: 'Válečník začíná s 11 body síly.',
    warriorPerk2:
      'Válečník začíná s jedinečným krátkým mečem. Ten lze později „překovat“ a vylepšit tak jinou zbraň na blízko.',
    warriorPerk3: 'Válečník je méně zdatný se vrhacími zbraněmi.',
    warriorPerk4: 'Každý kousek jídla po snědení obnoví trochu zdraví.',
    warriorPerk5: 'Lektvary síly jsou identifikovány od začátku.',
    mage: 'Mág',
    magePerk1:
      'Mág začíná s jedinečnou Hůlkou magických střel. Tu lze později „odčarovat“ a vylepšit tak jinou hůlku.',
    magePerk2: 'Mágovi se hůlky nabíjejí rychleji.',
    magePerk3: 'Každý snědený kousek jídla obnoví 1 nabití všem hůlkám v inventáři.',
    magePerk4: 'Mág může hůlky používat jako zbraň na blízko.',
    magePerk5: 'Svitky identifikace jsou identifikovány od začátku.',
    rogue: 'Zloděj',
    roguePerk1: 'Zloděj začíná s Prstenem stínů+1.',
    roguePerk2: 'Zloděj rozpozná druh prstenu, když si ho nasadí.',
    roguePerk3: 'Zloděj je zběhlý v lehké zbroji a lépe v ní uhýbá.',
    roguePerk4: 'Zloděj je zběhlý v odhalování skrytých dveří a pastí.',
    roguePerk5: 'Zloděj vydrží déle bez jídla.',
    roguePerk6: 'Svitky magického mapování jsou identifikovány od začátku.',
    huntress: 'Lovkyně',
    huntressPerk1: 'Lovkyně začíná s 15 body zdraví.',
    huntressPerk2: 'Lovkyně začíná s jedinečným vylepšitelným bumerangem.',
    huntressPerk3:
      'Lovkyně je zběhlá se vrhacími zbraněmi a za přebytečnou sílu s nimi dostává bonus k poškození.',
    huntressPerk4: 'Lovkyně získává z kapek rosy více zdraví.',
    huntressPerk5: 'Lovkyně vycítí nepřátele poblíž, i když jsou skryti za překážkami.',
  },
  HeroSubClass: {
    gladiator: 'Gladiátor',
    gladiatorDesc:
      'Úspěšný útok zbraní na blízko umožní specializaci _Gladiátor_ zahájit kombo, při němž každý další úspěšný zásah působí větší poškození.',
    berserker: 'Berserkr',
    berserkerDesc:
      'Čím více nepřátel _Berserkra_ obklopuje, tím rychleji útočí. Při vážném zranění upadá _Berserkr_ do stavu divoké zuřivosti, která výrazně zvyšuje jeho poškození.',
    warlock: 'Černokněžník',
    warlockDesc:
      'Po zabití nepřítele pohltí _Černokněžník_ jeho duši. Ta mu zahojí rány a utiší hlad.',
    battlemage: 'Bojový mág',
    battlemageDesc:
      'Když _Bojový mág_ bojuje s hůlkou v ruce, působí dodatečné poškození podle počtu zbývajících nabití. Každý úspěšný zásah obnoví hůlce 1 nabití.',
    assassin: 'Vrah',
    assassinDesc: 'Při útoku ze zálohy působí _Vrah_ svému cíli dodatečné poškození.',
    freerunner: 'Běžec',
    freerunnerDesc:
      '_Běžec_ se pohybuje téměř dvakrát rychleji než většina nepřátel. Za běhu je mnohem těžší ho zasáhnout. K tomu ale nesmí být přetížený ani vyhladovělý.',
    sniper: 'Střelkyně',
    sniperDesc:
      '_Střelkyně_ dokáže najít slabá místa v nepřátelské zbroji a při použití vrhací zbraně ji tak vlastně obejde.',
    warden: 'Strážkyně',
    wardenDesc:
      'Silné pouto se silami přírody dává _Strážkyni_ schopnost sbírat z rostlin kapky rosy a semínka. Pošlapáním vysoké trávy navíc získá dočasnou ochranu.',
  },
  Backpack: {
    name: 'Batoh',
  },
} satisfies Translation<typeof en, 'cs'>;
