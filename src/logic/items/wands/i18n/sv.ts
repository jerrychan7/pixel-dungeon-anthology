// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Denna tunna trollstav av {wood} är varm att röra vid. Vem vet vad den gör när den används?',
    damage:
      'När trollstaven används som närstridsvapen gör den i genomsnitt {damage} poäng skada per träff.',
    weapon: 'Du kan använda trollstaven som närstridsvapen.',
    fizzles: 'din trollstav fräser till; laddningarna måste vara slut för stunden',
    selfTarget: 'Du kan inte sikta på dig själv!',
    identify: 'Nu känner du ditt föremål ({item}) tillräckligt väl.',
    merged: 'du slog ihop två av dina trollstavar till en: {item}',
    selectToMerge: 'Välj en trollstav att slå ihop',
    prompt: 'Välj riktning att avfyra',
    broken: '{item} (sönder)',
    unknownName: 'trollstav av {wood}',
    woods: {
      holly: 'järnek',
      yew: 'idegran',
      ebony: 'ebenholts',
      cherry: 'körsbärsträ',
      teak: 'teak',
      rowan: 'rönn',
      willow: 'pil',
      mahogany: 'mahogny',
      bamboo: 'bambu',
      purpleheart: 'amarant',
      oak: 'ek',
      birch: 'björk',
    },
  },
  WandOfAmok: {
    name: 'amoktrollstav',
    nothing: 'ingenting hände',
    info: 'Det lila ljuset från trollstaven får målet att löpa amok och angripa varelser i närheten på måfå.',
  },
  WandOfAvalanche: {
    name: 'lavinens trollstav',
    killed: 'Du dödade dig själv med din egen lavintrollstav...',
    info: 'När en urladdning från trollstaven träffar en vägg (eller något annat fast hinder) utlöser den en stenlavin som skadar och bedövar alla varelser i området.',
  },
  WandOfBlink: {
    name: 'språngets trollstav',
    info: 'Med den här trollstaven kan du teleportera i vald riktning. Varelser och föremål i vägen stoppar teleporteringen.',
  },
  WandOfDisintegration: {
    name: 'sönderdelningens trollstav',
    info: 'Den här trollstaven sänder ut en stråle av förstörande energi som går igenom alla varelser i sin väg. Ju fler mål den träffar, desto mer skada gör den på vart och ett av dem.',
  },
  WandOfFirebolt: {
    name: 'eldpilens trollstav',
    killed: 'Du dödade dig själv med din egen eldpilstrollstav...',
    info: 'Den här trollstaven släpper lös skurar av magisk eld. Den tänder eld på brännbar mark och skadar och bränner varelser den träffar.',
  },
  WandOfFlock: {
    baa1: 'Bä!',
    baa2: 'Bä?',
    baa3: 'Bä.',
    baa4: 'Bä…',
    name: 'flockens trollstav',
    info: 'En knyck med den här trollstaven kallar fram en flock magiska får, som skapar ett tillfälligt ogenomträngligt hinder.',
    sheep: 'får',
    sheepInfo:
      'Det här är ett magiskt får. Vad är det som är så magiskt med det? Du kan inte döda det. Det står där tills det försvinner på magisk väg, och hela tiden idisslar det med tom blick.',
  },
  WandOfLightning: {
    name: 'blixtens trollstav',
    killed: 'Du dödade dig själv med din egen blixttrollstav...',
    info: 'Den här trollstaven framkallar dödliga ljusbågar av elektricitet som skadar flera varelser som står nära varandra.',
  },
  WandOfMagicMissile: {
    selectWand: 'Välj en trollstav att uppgradera',
    disenchanted:
      'du avförtrollade trollstaven för magisk missil och använde dess essens för att uppgradera: {item}',
    name: 'trollstav för magisk missil',
    killed: 'Du dödade dig själv med din egen trollstav för magisk missil...',
    info: 'Den här trollstaven skjuter projektiler av ren magisk energi som gör måttlig skada på en varelse.',
  },
  WandOfPoison: {
    name: 'giftets trollstav',
    nothing: 'ingenting hände',
    info: 'Den otäcka stöten från denna vridna träbit fyller målet med ett dödligt gift. En förgiftad varelse tar skada med jämna mellanrum tills effekten upphör. Effekten varar längre ju högre trollstavens nivå är.',
  },
  WandOfReach: {
    transported: '{item}: flyttades på magisk väg till din ryggsäck',
    name: 'räckviddens trollstav',
    info: 'Med den här praktiska trollstaven kan man gripa föremål på avstånd och byta plats med fiender. Vågorna av magisk kraft påverkar alla rutor i sin väg: de utlöser fällor, trampar ner högt gräs, öppnar stängda dörrar och stänger öppna.',
  },
  WandOfRegrowth: {
    name: 'återväxtens trollstav',
    nothing: 'ingenting hände',
    info: '”När livet tar slut börjar alltid nytt liv gro... Det eviga kretsloppet består!”',
  },
  WandOfSlowness: {
    name: 'långsamhetens trollstav',
    nothing: 'ingenting hände',
    info: 'Den här trollstaven får en varelse att röra sig och angripa med halva sin vanliga hastighet tills effekten upphör',
  },
  WandOfTeleportation: {
    name: 'teleportationens trollstav',
    teleported: '{name}: teleporterade bort ({target})',
    nothing: 'ingenting hände',
    info: 'En stöt från den här trollstaven teleporterar en varelse mot dess vilja till en slumpvis plats på den nuvarande våningen.',
  },
} satisfies Translation<typeof en, 'sv'>;
