// 每条Ελληνικά出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Scroll.blinded': ['shattered', 'items.scrolls.scroll.blinded'],
  'Scroll.unknownName': ['remixed', 'Scroll_Name'],
  'Scroll.unknownInfo': ['remixed', 'Scroll_Info'],
  'InventoryScroll.warning': ['remixed', 'InventoryScroll_Warning'],
  'InventoryScroll.yes': ['shattered', 'items.scrolls.inventoryscroll.yes'],
  'InventoryScroll.no': ['shattered', 'items.scrolls.inventoryscroll.no'],
  'InventoryScroll.title': ['shattered', 'items.quest.escapecrystal.prompt'],
  'ScrollOfChallenge.name': ['remixed', 'ScrollOfChallenge_Name'],
  'ScrollOfChallenge.roar': ['remixed', 'ScrollOfChallenge_Info1'],
  'ScrollOfChallenge.info': ['remixed', 'ScrollOfChallenge_Info'],
  'ScrollOfEnchantment.glows': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.name': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.title': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.info': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.name': ['shattered', 'items.scrolls.scrollofidentify.name'],
  'ScrollOfIdentify.title': ['remixed', 'ScrollOfIdentify_InvTitle'],
  'ScrollOfIdentify.itIs': ['remixed', 'ScrollOfIdentify_Info1'],
  'ScrollOfIdentify.info': ['remixed', 'ScrollOfIdentify_Info'],
  'ScrollOfLullaby.name': ['shattered', 'items.scrolls.scrolloflullaby.name'],
  'ScrollOfLullaby.melody': ['remixed', 'ScrollOfLullaby_Info1'],
  'ScrollOfLullaby.one': ['remixed', 'ScrollOfLullaby_Info2'],
  'ScrollOfLullaby.many': ['remixed', 'ScrollOfLullaby_Info3'],
  'ScrollOfLullaby.info': ['remixed', 'ScrollOfLullaby_Info'],
  'ScrollOfMagicMapping.layout': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
    edits: [['επιπέδ', 'ορόφ']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
    edits: [['επιπέδου και των κρυμμένων μυστικών', 'ορόφου και όλα τα κρυμμένα μυστικά']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'ScrollOfMirrorImage.name': ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
  'ScrollOfMirrorImage.info': {
    from: ['remixed', 'ScrollOfMirrorImage_Info'],
    edits: [
      [
        'μαγεία αυτού του παπύρου θα δημιουργήσει δύο ψεύτικους διδύμους του αναγνώστη, οι οποίοι',
        'επωδή αυτού του παπύρου δημιουργεί απατηλά είδωλα του αναγνώστη, που θα',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'ScrollOfPsionicBlast.name': ['remixed', 'ScrollOfPsionicBlast_Name'],
  'ScrollOfPsionicBlast.info': {
    from: ['remixed', 'ScrollOfPsionicBlast_Info'],
    edits: [
      [
        'μια καταστροφική ενέργεια, που μπορεί να διοχετευτεί ψιονικά για να καταστρέψει τα μυαλά όλων των ορατών πλασμάτων. Μια λάμψη φωτός θα τυφλώσει προσωρινά τους πάντες στην περιοχή επίδρασης, συμπεριλαμβανομένου και',
        'καταστροφική ενέργεια, που μπορεί να διοχετευτεί ψιονικά για να προκαλέσει τεράστια ζημιά σε όλα τα πλάσματα του οπτικού πεδίου. Η λάμψη φωτός που τη συνοδεύει θα τυφλώσει προσωρινά τους πάντες στην περιοχή επίδρασης, συμπεριλαμβανομένου',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'ScrollOfRecharging.name': ['shattered', 'items.scrolls.scrollofrecharging.name'],
  'ScrollOfRecharging.nothing': {
    from: ['remixed', 'ScrollOfRecharging_Info2'],
    edits: [
      [
        'Μια έκρηξη ενέργειας σε διαπερνά, αλλά δεν συνέβη κάτι.',
        'Ένα κύμα ενέργειας διαπερνά το σακίδιό σου, αλλά δεν συμβαίνει κάτι',
      ],
    ],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'ScrollOfRecharging.info': ['remixed', 'ScrollOfRecharging_Info'],
  'ScrollOfRecharging.charged.one': { own: '自译，未经母语者审校' },
  'ScrollOfRecharging.charged.other': { own: '自译，未经母语者审校' },
  'ScrollOfRemoveCurse.cleansed': ['remixed', 'ScrollOfRemoveCurse_Proced'],
  'ScrollOfRemoveCurse.notCleansed': ['remixed', 'ScrollOfRemoveCurse_NoProced'],
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': {
    from: ['remixed', 'ScrollOfRemoveCurse_Info'],
    edits: [
      [
        'μαγεία αυτού του παπύρου θα απαλλάξει το όπλο, την πανοπλία, τα δαχτυλίδια, καθώς κι όλα τα αντικείμενα του αναγνώστη, από διαβολικές κατάρες--οι οποίες κανονικά τον αποτρέπουν από το να τα αφαιρέσει',
        'επωδή αυτού του παπύρου θα απαλλάξει αμέσως το όπλο, την πανοπλία, τα δαχτυλίδια και τα αντικείμενα που κουβαλά ο αναγνώστης από κάθε κακή μαγεία που ίσως εμποδίζει την αφαίρεσή τους',
      ],
    ],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'ScrollOfTeleportation.teleported': {
    from: ['shattered', 'items.scrolls.scrollofteleportation.tele'],
    edits: [['επιπέδ', 'ορόφ']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'ScrollOfTeleportation.noTeleport': ['remixed', 'ScrollOfTeleportation_NoTeleport'],
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': ['remixed', 'ScrollOfTeleportation_Info'],
  'ScrollOfTerror.name': ['shattered', 'items.scrolls.scrollofterror.name'],
  'ScrollOfTerror.flash': ['shattered', 'items.scrolls.scrollofterror.none'],
  'ScrollOfTerror.one': ['shattered', 'items.scrolls.scrollofterror.one'],
  'ScrollOfTerror.many': ['shattered', 'items.scrolls.scrollofterror.many'],
  'ScrollOfTerror.info': ['remixed', 'ScrollOfTerror_Info'],
  'ScrollOfUpgrade.looksBetter': ['remixed', 'ScrollOfUpgrade_LooksBetter'],
  'ScrollOfUpgrade.name': ['shattered', 'items.scrolls.scrollofupgrade.name'],
  'ScrollOfUpgrade.title': ['remixed', 'ScrollOfUpgrade_InvTitle'],
  'ScrollOfUpgrade.info': ['remixed', 'ScrollOfUpgrade_Info'],
  'ScrollOfWipeOut.blinded': ['shattered', 'items.scrolls.scroll.blinded'],
  'ScrollOfWipeOut.name': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
