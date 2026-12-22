import type { PackageClasses } from '@logic/register-all';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { ScrollOfChallenge } from '@logic/items/scrolls/ScrollOfChallenge';
import { ScrollOfEnchantment } from '@logic/items/scrolls/ScrollOfEnchantment';
import { ScrollOfIdentify } from '@logic/items/scrolls/ScrollOfIdentify';
import { ScrollOfLullaby } from '@logic/items/scrolls/ScrollOfLullaby';
import { ScrollOfMagicMapping } from '@logic/items/scrolls/ScrollOfMagicMapping';
import { ScrollOfMirrorImage } from '@logic/items/scrolls/ScrollOfMirrorImage';
import { ScrollOfPsionicBlast } from '@logic/items/scrolls/ScrollOfPsionicBlast';
import { ScrollOfRecharging } from '@logic/items/scrolls/ScrollOfRecharging';
import { ScrollOfRemoveCurse } from '@logic/items/scrolls/ScrollOfRemoveCurse';
import { ScrollOfTeleportation } from '@logic/items/scrolls/ScrollOfTeleportation';
import { ScrollOfTerror } from '@logic/items/scrolls/ScrollOfTerror';
import { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import { ScrollOfWipeOut } from '@logic/items/scrolls/ScrollOfWipeOut';

export const itemsScrolls = {
  classes: () => ({ Scroll, ScrollOfUpgrade, ScrollOfEnchantment, ScrollOfRecharging }),
  stored: () => [
    { id: 'items.scrolls.ScrollOfIdentify', restorable: true, cl: ScrollOfIdentify },
    { id: 'items.scrolls.ScrollOfMagicMapping', restorable: true, cl: ScrollOfMagicMapping },
    { id: 'items.scrolls.ScrollOfRecharging', restorable: true, cl: ScrollOfRecharging },
    { id: 'items.scrolls.ScrollOfRemoveCurse', restorable: true, cl: ScrollOfRemoveCurse },
    { id: 'items.scrolls.ScrollOfTeleportation', restorable: true, cl: ScrollOfTeleportation },
    { id: 'items.scrolls.ScrollOfChallenge', restorable: true, cl: ScrollOfChallenge },
    { id: 'items.scrolls.ScrollOfTerror', restorable: true, cl: ScrollOfTerror },
    { id: 'items.scrolls.ScrollOfLullaby', restorable: true, cl: ScrollOfLullaby },
    { id: 'items.scrolls.ScrollOfPsionicBlast', restorable: true, cl: ScrollOfPsionicBlast },
    { id: 'items.scrolls.ScrollOfMirrorImage', restorable: true, cl: ScrollOfMirrorImage },
    { id: 'items.scrolls.ScrollOfUpgrade', restorable: true, cl: ScrollOfUpgrade },
    { id: 'items.scrolls.ScrollOfEnchantment', restorable: true, cl: ScrollOfEnchantment },
    { id: 'items.scrolls.ScrollOfWipeOut', restorable: true, cl: ScrollOfWipeOut },
  ],
  // 次序和原版 Scroll 的类表相同。
  register: () => {
    Scroll.register([
      ScrollOfIdentify,
      ScrollOfMagicMapping,
      ScrollOfRecharging,
      ScrollOfRemoveCurse,
      ScrollOfTeleportation,
      ScrollOfChallenge,
      ScrollOfTerror,
      ScrollOfLullaby,
      ScrollOfPsionicBlast,
      ScrollOfMirrorImage,
      ScrollOfUpgrade,
      ScrollOfEnchantment,
    ]);
  },
} satisfies PackageClasses;
