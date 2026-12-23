// Ελληνικά。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 el.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Το παράσημο επιβεβαιώθηκε: {badge}',
    newSuper: 'Νέο υπερ-παράσημο: {badge}',
    new: 'Νέο παράσημο: {badge}',
  },
  GameQueries: { itemGone: 'Το αντικείμενο δεν υπάρχει πια' },
  Journal: {
    wellOfHealth: 'Πηγάδι της ζωής',
    wellOfAwareness: 'Πηγάδι της επίγνωσης',
    wellOfTransmutation: 'Πηγάδι μεταστοιχείωσης',
    sacrificialFire: 'Αίθουσα θυσιών',
    alchemy: 'Αλχημικό τσουκάλι',
    garden: 'Κήπος',
    statue: 'Κινούμενο άγαλμα',
    ghost: 'Θλιμμένο φάντασμα',
    wandmaker: 'Γέρος ραβδοποιός',
    troll: 'Τρολ σιδηρουργός',
    imp: 'Φιλόδοξο δαιμόνιο',
  },
  LevelChange: {
    welcome: 'Καλώς ήρθες στον όροφο {depth} του Pixel Dungeon!',
    welcomeBack: 'Καλώς ήρθες ξανά στον όροφο {depth} του Pixel Dungeon!',
    nightMode: 'Να προσέχεις... η κατακόμβη είναι πολύ πιο επικίνδυνη τη νύχτα!',
    chasm: 'Τα βήματά σου αντηχούν στην κατακόμβη.',
    water: 'Ακούς το νερό να πιτσιλά τριγύρω σου.',
    grass: 'Η οσμή της βλάστησης είναι βαριά στον αέρα.',
    secrets: 'Η ατμόσφαιρα προδίδει ότι αυτός ο όροφος κρύβει πολλά μυστικά.',
  },
} satisfies Translation<typeof en, 'el'>;
