// 对应 [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#ShopPainter,paint,range,placeShopkeeper)。
// xy2p、p2xy 和一圈的长度在 perimeter.ts。range 里按深度放的那一段抽成了 equipment。

import type { Item } from '@logic/items/Item';
import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { ItemCategory } from '@content/ItemCategory';
import { Dungeon } from '@logic/Dungeon';
import { ImpShopkeeper } from '@logic/actors/mobs/npcs/ImpShopkeeper';
import { Shopkeeper } from '@logic/actors/mobs/npcs/Shopkeeper';
import { Ankh } from '@logic/items/Ankh';
import { Generator } from '@logic/items/Generator';
import { HeapType } from '@logic/items/HeapType';
import { Torch } from '@logic/items/Torch';
import { Weightstone } from '@logic/items/Weightstone';
import { LeatherArmor } from '@logic/items/armor/LeatherArmor';
import { MailArmor } from '@logic/items/armor/MailArmor';
import { PlateArmor } from '@logic/items/armor/PlateArmor';
import { ScaleArmor } from '@logic/items/armor/ScaleArmor';
import { ScrollHolder } from '@logic/items/bags/ScrollHolder';
import { SeedPouch } from '@logic/items/bags/SeedPouch';
import { WandHolster } from '@logic/items/bags/WandHolster';
import { OverpricedRation } from '@logic/items/food/OverpricedRation';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { ScrollOfIdentify } from '@logic/items/scrolls/ScrollOfIdentify';
import { ScrollOfMagicMapping } from '@logic/items/scrolls/ScrollOfMagicMapping';
import { ScrollOfRemoveCurse } from '@logic/items/scrolls/ScrollOfRemoveCurse';
import { BattleAxe } from '@logic/items/weapon/melee/BattleAxe';
import { Glaive } from '@logic/items/weapon/melee/Glaive';
import { Longsword } from '@logic/items/weapon/melee/Longsword';
import { Mace } from '@logic/items/weapon/melee/Mace';
import { Quarterstaff } from '@logic/items/weapon/melee/Quarterstaff';
import { Spear } from '@logic/items/weapon/melee/Spear';
import { Sword } from '@logic/items/weapon/melee/Sword';
import { WarHammer } from '@logic/items/weapon/melee/WarHammer';
import { LastShopLevel } from '@logic/levels/LastShopLevel';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';
import { p2xy, perimeterOf, xy2p } from '@logic/levels/painters/perimeter';
import { Random } from '@logic/outside';
import { at, setAt } from '@shared/at';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.EMPTY_SP);

  const per = perimeterOf(room);

  const items = range();

  // 货物比一圈的格子多时，这里可能是负数，所以下面加上 per 再取余。
  let pos = xy2p(room, room.entrance()) + Math.trunc((per - items.length) / 2);
  for (const item of items) {
    const xy = p2xy(room, (pos + per) % per);
    let cell = xy.x + xy.y * LevelGrid.WIDTH;

    while (level.heaps.get(cell) !== null) {
      cell = room.random();
    }

    level.drop(item, cell).type = HeapType.FOR_SALE;

    pos += 1;
  }

  placeShopkeeper(level, room);

  for (const door of room.doors()) {
    door.raiseType(RoomDoorType.REGULAR);
  }
}

// 按深度放装备和工具。
function equipment(): Item[] {
  switch (Dungeon.depth) {
    case 6:
      return [
        (Random.Int(2) === 0 ? new Quarterstaff() : new Spear()).identify(),
        new LeatherArmor().identify(),
        new SeedPouch(),
        new Weightstone(),
      ];

    case 11:
      return [
        (Random.Int(2) === 0 ? new Sword() : new Mace()).identify(),
        new MailArmor().identify(),
        new ScrollHolder(),
        new Weightstone(),
      ];

    case 16:
      return [
        (Random.Int(2) === 0 ? new Longsword() : new BattleAxe()).identify(),
        new ScaleArmor().identify(),
        new WandHolster(),
        new Weightstone(),
      ];

    case 21: {
      const choice = at([Glaive, WarHammer, PlateArmor], Random.Int(3));
      return [new choice().identify(), new Torch(), new Torch()];
    }

    default:
      return [];
  }
}

function range(): Item[] {
  const items = equipment();

  items.push(new PotionOfHealing());
  for (let i = 0; i < 3; i += 1) {
    items.push(Generator.randomOf(ItemCategory.POTION));
  }

  items.push(new ScrollOfIdentify());
  items.push(new ScrollOfRemoveCurse());
  items.push(new ScrollOfMagicMapping());
  items.push(Generator.randomOf(ItemCategory.SCROLL));

  items.push(new OverpricedRation());
  items.push(new OverpricedRation());

  items.push(new Ankh());

  Random.shuffle(items);

  return items;
}

function placeShopkeeper(level: Level, room: Room): void {
  let pos: number;
  do {
    pos = room.random();
  } while (level.heaps.get(pos) !== null);

  const isLastShop = level instanceof LastShopLevel;
  const shopkeeper = isLastShop ? new ImpShopkeeper() : new Shopkeeper();
  shopkeeper.pos = pos;
  level.mobs.add(shopkeeper);

  if (isLastShop) {
    for (const n of LevelGrid.NEIGHBOURS9) {
      const p = shopkeeper.pos + n;
      if (at(level.map, p) === Terrain.EMPTY_SP) {
        setAt(level.map, p, Terrain.WATER);
      }
    }
  }
}
