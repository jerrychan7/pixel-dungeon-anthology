// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'Informazioni',
    text: 'Codice e grafica: Watabou\nMusica: Cube_Code\n\nQuesto gioco si ispira a Brogue di Brian Walker. Provalo su Windows, Mac OS o Linux: è fantastico! ;)\n\nVisita il sito ufficiale per saperne di più:',
    portedFrom: 'Conversione di {game}',
    edition:
      "Questa edizione è una riscrittura da zero in TypeScript di Pixel Dungeon, pubblicata con licenza GPLv3. La grafica viene da Pixel Dungeon di Watabou (GPLv3), raccolta in un'unica immagine e convertita in WebP.",
    translations:
      'Le traduzioni vengono da Shattered Pixel Dungeon, Easier Sprouted PD e Remixed Dungeon, con modifiche e aggiunte.',
  },
  AmuletScene: {
    amulet: 'Amuleto di Yendor',
    text: "Finalmente lo stringi tra le mani: l'Amuleto di Yendor. Con il suo potere puoi conquistare il mondo, o portare pace e prosperità ai popoli, o quello che vuoi. In ogni caso, la tua vita cambierà per sempre e il gioco finirà qui. Oppure puoi restare un semplice mortale ancora per un po'.",
    exit: 'Per oggi può bastare',
    stay: 'Non ho ancora finito',
  },
  BadgesScene: {
    title: 'Le tue medaglie',
    locked: 'Medaglia bloccata',
  },
  ExitButton: {
    back: 'Indietro',
  },
  InterlevelScene: {
    descending: 'Discesa...',
    ascending: 'Salita...',
    loading: 'Caricamento...',
    resurrecting: 'Resurrezione...',
    returning: 'Ritorno...',
    falling: 'Caduta...',
    fileNotFound: 'File non trovato. Per qualche motivo.',
    error: 'Qualcosa è andato storto...',
  },
  RankingsScene: {
    title: 'Classifica',
    noGames: 'Non è ancora stata giocata alcuna partita.',
    total: 'Partite giocate: ',
    noInfo: 'Nessuna ulteriore informazione',
    unreadable: 'Impossibile leggere la classifica.',
  },
  StartScene: {
    selectHero: 'Scegli il tuo eroe',
    challenges: 'Sfide',
    unlock: "Per sbloccare questa classe, uccidi il 3º boss con un'altra classe",
    load: 'Carica partita',
    newGame: 'Nuova partita',
    erase: 'Cancella la partita corrente',
    depthLevel: 'Piano: {depth}, livello: {level}',
    really: 'Vuoi veramente iniziare una nuova partita?',
    warning: 'I progressi della tua partita corrente saranno cancellati.',
    yes: 'Sì, nuova partita',
    no: 'No, torna al menu',
    winTheGame: 'Per sbloccare "Sfide", vinci il gioco con una classe qualsiasi.',
    damagedSave:
      'Il salvataggio di questa classe è illeggibile. Quando inizierai una nuova partita ne sarà conservata una copia.',
  },
  SurfaceScene: {
    pet: 'Mascotte',
    gameOver: 'Partita finita',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Gioca',
    rankings: 'Classifica',
    badges: 'Medaglie',
    about: 'Info',
    settings: 'Impostazioni',
    exit: 'Esci dal gioco',
    stay: 'Resta',
    leaveAnyway: 'Esci comunque',
  },
} satisfies Translation<typeof en, 'it'>;
