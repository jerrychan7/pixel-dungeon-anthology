import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'Στους «{rules}» γράφεται τι κάνουν οι κανόνες του παιχνιδιού. Οι «{advice}» είναι προτάσεις αυτού του Wiki που βγαίνουν από αυτούς τους κανόνες· καθεμία λέει τον λόγο της, με σύνδεσμο προς το σημείο όπου αυτός είναι γραμμένος.',
  rules: 'Κανόνες',
  advice: 'Συμβουλές',
  newcomer: 'Δεν ξέρεις ακόμα την οθόνη; Διάβασε πρώτα: {screen} και {controls}.',
  spoilerBosses: 'Αυτή η σελίδα δείχνει πώς συμπεριφέρεται κάθε αρχηγός και πώς τον πολεμάς.',
  spoilerRegions:
    'Αυτή η σελίδα δείχνει τους κινδύνους, τις αποστολές και τους αρχηγούς κάθε περιοχής.',
  boss: 'Αρχηγός',
  immune: 'Ανοσίες',
  resists: 'Αντιστάσεις',
  effect: {
    Paralysis: 'παράλυση',
    Terror: 'τρόμος',
    Sleep: 'νανούρισμα',
    Poison: 'δηλητήριο',
    Burning: 'φωτιά',
    ToxicGas: 'τοξικό αέριο',
  },
} satisfies WikiTranslation<typeof en>;
