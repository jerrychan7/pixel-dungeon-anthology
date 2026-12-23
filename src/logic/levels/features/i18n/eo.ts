// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'Kion vi faras ĉi tie?!',
    tip1: 'Ne supertaksu vian povon, uzu armilojn kaj defendaĵojn, kiujn vi povas regi.',
    tip2: 'Ne ĉiuj pordoj en la labirinto estas videblaj unuavide. Se vi ne povas pluiri, serĉu kaŝitajn pordojn.',
    tip3: 'Memoru, ke pliigi vian povon ne estas la sola maniero akiri pli bonan ekipaĵon. Vi povas iri la alian vojon, malaltigante ĝian povo-postulon per skribrulaĵoj de plibonigo.',
    tip4: 'Vi povas elspezi vian oron en vendejoj en la pli profundaj keletaĝoj de la labirinto. La unua estas en la 6-a keletaĝo.',
    tip5: 'Gardu vin kontraŭ Ŝmiraĵego!',
    tip6: 'Pixel-Mart – ĉio, kion vi bezonas por sukcesa aventuro!',
    tip7: 'Identigu viajn eliksirojn kaj skribrulaĵojn kiel eble plej baldaŭ. Ne prokrastu tion ĝis la momento, kiam vi vere bezonos ilin.',
    tip8: 'Esti malsata ne doloras, sed malsategi jes doloras.',
    tip9: 'Surpriza atako havas pli grandan ŝancon trafi. Ekzemple, vi povas embuski malamikon malantaŭ fermita pordo, kiam vi scias, ke ĝi alproksimiĝas.',
    tip10: 'Ne ellasu Tenguon!',
    tip11: 'Pixel-Mart. Elspezu monon. Vivu pli longe.',
    tip12: 'Kiam pluraj monstroj atakas vin samtempe, provu retiriĝi malantaŭ pordon.',
    tip13: 'Se vi brulas, vi ne povas estingi la fajron en la akvo dum vi ŝvebas.',
    tip14: 'Ne havas sencon posedi pli ol unu anĥon samtempe, ĉar vi perdos ilin ĉe la releviĝo.',
    tip15: 'DANĜERO! Pezaj maŝinoj povas kaŭzi vundon, perdon de membroj aŭ morton!',
    tip16: 'Pixel-Mart. Pli sekura vivo en la labirinto.',
    tip17: 'Kiam vi plibonigas ensorĉitan armilon, eblas, ke la ensorĉo detruiĝos.',
    tip18:
      'Armiloj kaj defendaĵoj difektiĝas pli rapide ol vergoj kaj ringoj, sed estas pli da manieroj ripari ilin.',
    tip19:
      'La sola maniero akiri skribrulaĵon de ekstermo estas ricevi ĝin kiel donacon de la spiritoj de la labirinto.',
    tip20: 'Neniuj armiloj permesataj en la ĉeesto de Lia Reĝa Moŝto!',
    tip21: 'Pixel-Mart. Specialaj prezoj por demonĉasistoj!',
    burn: 'Kiam vi provas legi la ŝildon, ĝi ekflamas per verdetaj flamoj.',
  },
  Chasm: {
    title: 'Abismo',
    yes: 'Jes, mi certas pri tio',
    no: 'Ne, mi ŝanĝis mian opinion',
    jump: 'Ĉu vi vere volas salti en la abismon? Vi verŝajne mortos.',
    onDeath: 'Vi mortis pro falo…',
  },
  AlchemyPot: {
    selectSeed: 'Elektu semon por ĵeti',
  },
} satisfies Translation<typeof en, 'eo'>;
