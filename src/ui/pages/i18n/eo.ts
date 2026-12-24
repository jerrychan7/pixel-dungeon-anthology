// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Pri',
    text: 'Kodo kaj grafiko: Watabou\nMuziko: Cube_Code\n\nĈi tiun ludon inspiris Brogue de Brian Walker. Provu ĝin en Windows, Mac OS aŭ Linux – ĝi estas bonega! ;)\n\nPor pliaj informoj bonvolu viziti la oficialan retejon:',
    portedFrom: 'Portita el {game}',
    edition:
      'Ĉi tiu eldono estas tute nove verkita TypeScript-versio de Pixel Dungeon, eldonita laŭ GPLv3. La grafikaĵoj venas el Pixel Dungeon de Watabou (GPLv3), kunigitaj en unu bildon kaj konvertitaj al WebP.',
    translations:
      'La tradukoj estas prenitaj el Shattered Pixel Dungeon, Easier Sprouted PD kaj Remixed Dungeon, kun ŝanĝoj kaj aldonoj.',
  },
  AmuletScene: {
    amulet: 'amuleto de Jendor’',
    text: 'Finfine vi tenas ĝin en viaj manoj, la amuleton de Jendor’. Uzante ĝian potencon, vi povas ekregi la mondon aŭ alporti pacon kaj prosperon al la homoj, aŭ ion ajn. Ĉiuokaze, via vivo ŝanĝiĝos por ĉiam, kaj ĉi tiu ludo finiĝos ĉi tie. Aŭ vi povas resti ordinara mortemulo ankoraŭ iom.',
    exit: 'Sufiĉas por hodiaŭ',
    stay: 'Mi ankoraŭ ne finis',
  },
  BadgesScene: {
    title: 'Viaj ordenoj',
    locked: 'Ŝlosita ordeno',
  },
  ExitButton: {
    back: 'Reen',
  },
  InterlevelScene: {
    descending: 'Malsupren',
    ascending: 'Supren',
    loading: 'Ŝargado',
    resurrecting: 'Revivigado',
    returning: 'Revenado',
    falling: 'Falado!',
    fileNotFound: 'Dosiero ne trovita. Ial.',
    error: 'Io misiris…',
  },
  RankingsScene: {
    title: 'Plej bonaj rezultoj',
    noGames: 'Ankoraŭ neniu ludo ludita.',
    total: 'Luditaj ludoj: ',
    noInfo: 'Neniaj pliaj informoj',
    unreadable: 'Ne eblis legi la ranglistojn.',
  },
  StartScene: {
    selectHero: 'Elektu vian heroon',
    challenges: 'Defioj',
    unlock: 'Por malŝlosi ĉi tiun klason, mortigu la 3-an ĉefmonstron per iu ajn alia klaso',
    load: 'Ŝargi ludon',
    newGame: 'Nova ludo',
    erase: 'Forviŝi la nunan ludon',
    depthLevel: 'Keletaĝo: {depth}, nivelo: {level}',
    really: 'Ĉu vi vere volas komenci novan ludon?',
    warning: 'Via nuna ludprogreso estos forviŝita.',
    yes: 'Jes, komenci novan ludon',
    no: 'Ne, reveni al la ĉefa menuo',
    winTheGame: 'Por malŝlosi “Defiojn”, venku en la ludo per iu ajn klaso.',
    damagedSave:
      'La konservita ludo de ĉi tiu klaso ne estas legebla. Kopio de ĝi estos gardita, kiam vi komencos novan ludon.',
  },
  SurfaceScene: {
    pet: 'Dorlotbesto',
    gameOver: 'Ludo finita',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Ludi',
    rankings: 'Ranglisto',
    badges: 'Ordenoj',
    about: 'Pri',
    settings: 'Agordoj',
    exit: 'Eliri el la ludo',
    stay: 'Resti',
    leaveAnyway: 'Tamen foriri',
  },
} satisfies Translation<typeof en, 'eo'>;
