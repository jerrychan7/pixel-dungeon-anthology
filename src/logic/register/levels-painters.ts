// 登记 levels.painters 包里的画师，写法见 [画师](/docs/architecture/logic-core.md#画师)。

import type { PackageClasses } from '@logic/register-all';
import { paint as paintAltar } from '@logic/levels/painters/AltarPainter';
import { paint as paintArmory } from '@logic/levels/painters/ArmoryPainter';
import { paint as paintBlacksmith } from '@logic/levels/painters/BlacksmithPainter';
import { paint as paintBossExit } from '@logic/levels/painters/BossExitPainter';
import { paint as paintCrypt } from '@logic/levels/painters/CryptPainter';
import { paint as paintEntrance } from '@logic/levels/painters/EntrancePainter';
import { paint as paintExit } from '@logic/levels/painters/ExitPainter';
import { paint as paintGarden } from '@logic/levels/painters/GardenPainter';
import { paint as paintLaboratory } from '@logic/levels/painters/LaboratoryPainter';
import { paint as paintLibrary } from '@logic/levels/painters/LibraryPainter';
import { paint as paintMagicWell } from '@logic/levels/painters/MagicWellPainter';
import { paint as paintPassage } from '@logic/levels/painters/PassagePainter';
import { paint as paintPit } from '@logic/levels/painters/PitPainter';
import { paint as paintPool } from '@logic/levels/painters/PoolPainter';
import { paint as paintRatKing } from '@logic/levels/painters/RatKingPainter';
import { paint as paintShop } from '@logic/levels/painters/ShopPainter';
import { paint as paintStandard } from '@logic/levels/painters/StandardPainter';
import { paint as paintStatue } from '@logic/levels/painters/StatuePainter';
import { paint as paintStorage } from '@logic/levels/painters/StoragePainter';
import { paint as paintTraps } from '@logic/levels/painters/TrapsPainter';
import { paint as paintTreasury } from '@logic/levels/painters/TreasuryPainter';
import { paint as paintTunnel } from '@logic/levels/painters/TunnelPainter';
import { paint as paintVault } from '@logic/levels/painters/VaultPainter';
import { paint as paintWeakFloor } from '@logic/levels/painters/WeakFloorPainter';
import { registerPainters } from '@logic/levels/painters/room-painters';

export const levelsPainters = {
  classes: () => ({}),
  stored: () => [],
  register: () => {
    registerPainters({
      STANDARD: paintStandard,
      ENTRANCE: paintEntrance,
      EXIT: paintExit,
      BOSS_EXIT: paintBossExit,
      TUNNEL: paintTunnel,
      PASSAGE: paintPassage,
      SHOP: paintShop,
      BLACKSMITH: paintBlacksmith,
      TREASURY: paintTreasury,
      ARMORY: paintArmory,
      LIBRARY: paintLibrary,
      LABORATORY: paintLaboratory,
      VAULT: paintVault,
      TRAPS: paintTraps,
      STORAGE: paintStorage,
      MAGIC_WELL: paintMagicWell,
      GARDEN: paintGarden,
      CRYPT: paintCrypt,
      STATUE: paintStatue,
      POOL: paintPool,
      RAT_KING: paintRatKing,
      WEAK_FLOOR: paintWeakFloor,
      PIT: paintPit,
      ALTAR: paintAltar,
    });
  },
} satisfies PackageClasses;
