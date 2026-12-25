import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: έκδοση ιστού',
    pageTitle: 'Pixel Dungeon Anthology: έκδοση ιστού',
    description:
      'Παίξε δωρεάν το Pixel Dungeon στο πρόγραμμα περιήγησης, με πλήρες Wiki σε αρκετές γλώσσες. Μια ανεπίσημη συλλογή του Pixel Dungeon και των παραλλαγών του για τον ιστό.',
    language: 'Γλώσσα',
    unreviewed: 'Εν μέρει χωρίς έλεγχο από φυσικό ομιλητή',
    close: 'Κλείσιμο',
    sourceCode: 'Πηγαίος κώδικας αυτής της έκδοσης',
    licenses: 'Άδειες χρήσης',
    unofficial:
      'Ανεπίσημο έργο θαυμαστών, χωρίς σχέση με τον Watabou ή τους δημιουργούς των παραλλαγών.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'Παίξε',
    wiki: 'Wiki',
    portedFrom: 'Μεταφορά του {game}',
  },
} satisfies Translation<typeof en, 'el'>;
