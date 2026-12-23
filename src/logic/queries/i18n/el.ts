// Ελληνικά。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 el.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Κρυστάλλινο σεντούκι',
    inside: 'Βλέπεις κάτι εκεί μέσα ({item}), αλλά για να το ανοίξεις χρειάζεσαι ένα χρυσό κλειδί.',
    unknown: 'Δεν γνωρίζεις τι βρίσκεται εκεί.',
    nothing: 'Δεν υπάρχει κάτι εδώ.',
    sale: 'ΠΡΟΣ ΠΩΛΗΣΗ: {item} - {price}χρ',
    chest: 'Σεντούκι',
    lockedChest: 'Κλειδωμένο σεντούκι',
    tomb: 'Τάφος',
    skeleton: 'Σκελετικά λείψανα',
    wontKnow: 'Δεν θα γνωρίζεις τι έχει μέσα μέχρι να το ανοίξεις!',
    owner:
      'Αυτός ο αρχαίος τάφος ίσως περιέχει κάτι χρήσιμο – αλλά ο ιδιοκτήτης σίγουρα θα έχει ενστάσεις αν πας να ελέγξεις.',
    remains:
      'Αυτό είναι ό,τι απέμεινε από κάποιον προκάτοχό σου. Ίσως αξίζει να ελέγξεις για κάτι πολύτιμο.',
    needKey:
      'Δεν θα γνωρίζεις τι έχει μέσα μέχρι να το ανοίξεις! Αλλά για να το ανοίξεις χρειάζεσαι ένα χρυσό κλειδί.',
    mobStatus: '{status}.',
  },
  heroSheet: { title: '{className} · επίπεδο {level}' },
} satisfies Translation<typeof en, 'el'>;
