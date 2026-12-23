// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: 'Škodlivý lektvar!',
    beneficialTitle: 'Prospěšný lektvar',
    yes: 'Ano, vím, co dělám',
    no: 'Ne, rozmýšlím si to',
    sureDrink:
      'Opravdu chceš tento lektvar vypít? Ve většině případů by se měl hodit po nepřátelích.',
    sureThrow: 'Opravdu chceš tento lektvar hodit? Ve většině případů dává smysl ho vypít.',
    shatter: 'Lahvička se tříští a {color} obsah se neškodně rozstřikuje',
    unknownName: '{color} lektvar',
    unknownInfo:
      'V této lahvičce víří {color} obsah. Kdo ví, co způsobí, když se vypije nebo hodí?',
    colors: {
      turquoise: 'tyrkysový',
      crimson: 'karmínový',
      azure: 'azurový',
      jade: 'nefritový',
      golden: 'zlatý',
      magenta: 'purpurový',
      charcoal: 'uhlový',
      ivory: 'slonovinový',
      amber: 'jantarový',
      bistre: 'bistrový',
      indigo: 'indigový',
      silver: 'stříbrný',
    },
  },
  PotionOfExperience: {
    name: 'Lektvar zkušeností',
    desc: 'Zkušenosti z mnoha bitev koncentrované do tekuté podoby. Tento nápoj okamžitě zvýší tvoji úroveň.',
  },
  PotionOfFrost: {
    name: 'Lektvar mrazu',
    desc: 'Při kontaktu se vzduchem se tato látka vypaří v mrazivý oblak, který každého, kdo se ho dotkne, zmrazí na místě, takže nemůže jednat ani se hýbat.',
  },
  PotionOfHealing: {
    name: 'Lektvar léčení',
    desc: 'Elixír, který ti okamžitě vrátí plné zdraví a vyléčí otravu.',
    apply: 'Tvé rány se zcela hojí.',
  },
  PotionOfInvisibility: {
    name: 'Lektvar neviditelnosti',
    desc: 'Tento lektvar tě po vypití dočasně zneviditelní. Dokud to trvá, nepřátelé tě neuvidí. Útok na nepřítele, stejně jako použití hůlky nebo svitku nepříteli na očích, účinek zruší.',
    apply: 'Ruce ti zmizely před očima!',
  },
  PotionOfLevitation: {
    name: 'Lektvar levitace',
    desc: 'Po vypití této podivné tekutiny se budeš vznášet a bez námahy přeplouvat nad pastmi. Plameny a plyny však vyplňují vzduch a ani ve vznosu se jim nevyhneš.',
    apply: 'Vznášíš se ve vzduchu!',
  },
  PotionOfLiquidFlame: {
    name: 'Lektvar tekutého ohně',
    desc: 'Tato lahvička obsahuje nestabilní směs, která při kontaktu se vzduchem prudce vzplane.',
  },
  PotionOfMight: {
    name: 'Lektvar moci',
    apply: 'Tvým tělem proudí nově nabytá síla.',
    desc: 'Tato mocná tekutina proteče svaly a trvale zvýší tvou sílu o jeden bod a zdraví o pět bodů.',
    status: '+1 síla, +5 zdraví',
  },
  PotionOfMindVision: {
    name: 'Lektvar vidění',
    desc: 'Po vypití bude tvá mysl citlivá na psychické vnímání vzdálených tvorů, což ti umožní cítit jejich biologickou přítomnost skrze zdi. Také ti tento lektvar umožní vidět přes blízké zdi a dveře.',
    others: 'Nějak dokážeš cítit přítomnost myslí ostatních tvorů!',
    alone: 'Dokážeš s jistotou říct, že jsi na tomto podlaží v tuto chvíli o samotě.',
  },
  PotionOfParalyticGas: {
    name: 'Lektvar paralyzujícího plynu',
    desc: 'Při kontaktu se vzduchem se kapalina v této lahvičce vypaří do znecitlivujícího žlutého oparu. Každý, kdo plyn vdechne, bude okamžitě paralyzován, nebude schopen se vůbec pohybovat, a to i chvíli po tom, co se plyn rozptýlí. Lektvar můžeš hodit po vzdálených nepřátelích a tím je v efektu plynu zachytit.',
  },
  PotionOfPurity: {
    name: 'Lektvar očisty',
    desc: 'Toto činidlo rychle zneutralizuje všechny škodlivé plyny v dosahu. Po vypití získáš dočasnou imunitu vůči takovým plynům.',
    freshness: 'Cítíš ve vzduchu neobvyklou svěžest.',
    noSmell: 'Přestáváš cítit jakékoli pachy!',
  },
  PotionOfStrength: {
    name: 'Lektvar síly',
    desc: 'Tato mocná tekutina proteče skrze svaly a trvale zvýší tvou fyzickou sílu o jeden bod.',
    apply: 'Tvým tělem proudí nově nabytá síla.',
    status: '+1 síla',
  },
  PotionOfToxicGas: {
    name: 'Lektvar toxického plynu',
    desc: 'Odzátkování nebo roztříštění této přetlakované skleničky způsobí, že její obsah vybuchne ve smrtící oblak toxického zeleného plynu. Možná bude rozumnější jej hodit po vzdálených nepřátelích, než ho otevírat v ruce.',
  },
} satisfies Translation<typeof en, 'cs'>;
