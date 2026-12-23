// 对应 [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#Blacksmith,TXT_GOLD_1,TXT_BLOOD_1,TXT2,TXT3,TXT4,TXT_COMPLETED,TXT_GET_LOST,TXT_LOOKS_BETTER,act,interact,tell,verify,upgrade,defenseSkill,damage,add,reset,description,Quest,spawned,alternative,given,completed,reforged,NODE,SPAWNED,ALTERNATIVE,GIVEN,COMPLETED,REFORGED,storeInBundle,restoreFromBundle,spawn)。
// 原版的内部类 Quest 在这里叫 BlacksmithQuest。选两件物品的窗口归界面，点重铸以后的规则见 [WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#WndBlacksmith:93-99)。

import { t as heroText } from '@logic/actors/hero/i18n';
import type { Buff } from '@logic/actors/buffs/Buff';
import type { Bundle } from '@logic/Bundlable';
import type { Char } from '@logic/actors/Char';
import { NPC } from '@logic/actors/mobs/npcs/NPC';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { itemOf } from '@logic/item-refs';
import { EquipableItem } from '@logic/items/EquipableItem';
import { Item } from '@logic/items/Item';
import { DarkGold } from '@logic/items/quest/DarkGold';
import { Pickaxe } from '@logic/items/quest/Pickaxe';
import { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import { Journal, JournalFeature } from '@logic/Journal';
import { type Room } from '@logic/levels/Room';
import { RoomType } from '@logic/levels/RoomType';
import { files, notify, Random } from '@logic/outside';
import { ask } from '@logic/questions';
import { onReset } from '@logic/reset';
import { Assets } from '@content/Assets';
import { present } from '@shared/at';
import { Utils } from '@shared/Utils';

const TXT_GOLD_1 =
  'Hey human! Wanna be useful, eh? Take dis pickaxe and mine me some _dark gold ore_, _15 pieces_ should be enough. ' +
  'What do you mean, how am I gonna pay? You greedy...\n' +
  "Ok, ok, I don't have money to pay, but I can do some smithin' for you. Consider yourself lucky, " +
  "I'm the only blacksmith around.";
const TXT_BLOOD_1 =
  "Hey human! Wanna be useful, eh? Take dis pickaxe and _kill a bat_ wit' it, I need its blood on the head. " +
  'What do you mean, how am I gonna pay? You greedy...\n' +
  "Ok, ok, I don't have money to pay, but I can do some smithin' for you. Consider yourself lucky, " +
  "I'm the only blacksmith around.";
const TXT2 = "Are you kiddin' me? Where is my pickaxe?!";
const TXT3 = 'Dark gold ore. 15 pieces. Seriously, is it dat hard?';
const TXT4 = 'I said I need bat blood on the pickaxe. Chop chop!';
const TXT_COMPLETED = 'Oh, you have returned... Better late dan never.';
const TXT_GET_LOST = "I'm busy. Get lost!";

const TXT_LOOKS_BETTER = 'your %s certainly looks better now';

export class Blacksmith extends NPC {
  constructor() {
    super();
    this.name = 'troll blacksmith';
    this.spriteId = 'BlacksmithSprite';
  }

  override act(): boolean {
    this.throwItem();
    return super.act();
  }

  override interact(): void {
    this.sprite.turnTo(this.pos, Dungeon.hero.pos);

    if (!BlacksmithQuest.given) {
      this.tell(BlacksmithQuest.alternative ? TXT_BLOOD_1 : TXT_GOLD_1, () => {
        BlacksmithQuest.accept();
      });

      // 不等玩家关掉窗口。
      Journal.add(JournalFeature.TROLL);
    } else if (!BlacksmithQuest.completed) {
      this.checkProgress();
    } else if (!BlacksmithQuest.reforged) {
      this.askToReforge();
    } else {
      this.tell(TXT_GET_LOST);
    }
  }

  // 接了还没完成时说话。原版是 interact 里的一段。
  private checkProgress(): void {
    const { hero } = Dungeon;
    const pick = hero.belongings.getItem(Pickaxe);

    if (BlacksmithQuest.alternative) {
      if (pick === null) {
        this.tell(TXT2);
      } else if (!pick.bloodStained) {
        this.tell(TXT4);
      } else {
        this.takePickaxe(pick);
        this.complete();
      }
    } else {
      const gold = hero.belongings.getItem(DarkGold);
      if (pick === null) {
        this.tell(TXT2);
      } else if (gold === null || gold.quantity() < 15) {
        this.tell(TXT3);
      } else {
        this.takePickaxe(pick);
        // 超过 15 块的也全部拿走。
        gold.detachAll(hero.belongings.backpack);
        this.complete();
      }
    }
  }

  private takePickaxe(pick: Pickaxe): void {
    const { hero } = Dungeon;
    if (pick.isEquipped(hero)) {
      pick.doUnequip(hero, false);
    }
    pick.detach(hero.belongings.backpack);
  }

  private complete(): void {
    this.tell(TXT_COMPLETED);

    BlacksmithQuest.completed = true;
    BlacksmithQuest.reforged = false;
  }

  // 不合格的回答由 GameInput.answer 拦下，问题保留，走到这里的都检查过。
  private askToReforge(): void {
    ask({ kind: 'reforge', char: this.look() }, (answer) => {
      if (answer === null) {
        return;
      }
      if (!('items' in answer)) {
        throw new TypeError('重铸的问题，回答里没有两件物品。');
      }
      Blacksmith.upgrade(
        present(itemOf(answer.items[0]), '重铸的第一件物品'),
        present(itemOf(answer.items[1]), '重铸的第二件物品'),
      );
    });
  }

  private tell(text: string, closed: () => void = () => {}): void {
    ask(
      {
        kind: 'dialog',
        icon: { char: this.look() },
        title: Utils.capitalize(this.name),
        text,
        options: [],
        closable: true,
      },
      closed,
    );
  }

  // 两件物品能不能重铸：不能时返回原因，能时返回 null。
  static verify(item1: Item, item2: Item): string | null {
    if (item1 === item2) {
      return 'Select 2 different items, not the same item twice!';
    }

    if (item1.constructor !== item2.constructor) {
      return 'Select 2 items of the same type!';
    }

    if (!item1.isIdentified() || !item2.isIdentified()) {
      return "I need to know what I'm working with, identify them first!";
    }

    if (item1.cursed || item2.cursed) {
      return "I don't work with cursed items!";
    }

    if (item1.level() < 0 || item2.level() < 0) {
      return "It's a junk, the quality is too poor!";
    }

    if (!item1.isUpgradable() || !item2.isUpgradable()) {
      return "I can't reforge these items!";
    }

    return null;
  }

  static upgrade(item1: Item, item2: Item): void {
    const { hero } = Dungeon;
    // 等级相同时留第一件。
    const [first, second] = item2.level() > item1.level() ? [item2, item1] : [item1, item2];

    notify({ kind: 'sound', name: Assets.SND_EVOKE });
    ScrollOfUpgrade.upgrade(hero);
    Item.evoke(hero);

    if (first.isEquipped(hero)) {
      equipable(first).doUnequip(hero, true);
    }
    first.upgrade();
    GLog.p(TXT_LOOKS_BETTER, first.name());
    hero.spendAndNext(2);
    Badges.validateItemLevelAquired(first);

    if (second.isEquipped(hero)) {
      equipable(second).doUnequip(hero, false);
    }
    second.detachAll(hero.belongings.backpack);

    BlacksmithQuest.reforged = true;

    Journal.remove(JournalFeature.TROLL);
  }

  override defenseSkill(_enemy: Char): number {
    return 1000;
  }

  override damage(_dmg: number, _src: object): void {
    // 不受伤。
  }

  override add(_buff: Buff): void {
    // 加不上状态。
  }

  override reset(): boolean {
    return true;
  }

  override description(): string {
    return (
      'This troll blacksmith looks like all trolls look: he is tall and lean, and his skin resembles stone ' +
      'in both color and texture. The troll blacksmith is tinkering with unproportionally small tools.'
    );
  }
}

// 原版的强制转换 (EquipableItem)first。
function equipable(item: Item): EquipableItem {
  if (!(item instanceof EquipableItem)) {
    throw new TypeError(`${item.name()} 不是能穿戴的物品。`);
  }
  return item;
}

const NODE = 'blacksmith';

const SPAWNED = 'spawned';
const ALTERNATIVE = 'alternative';
const GIVEN = 'given';
const COMPLETED = 'completed';
const REFORGED = 'reforged';

// 任务的进度。
export class BlacksmithQuest {
  static spawned = false;

  // 是真时要蝙蝠血，是假时要黑金。
  static alternative = false;
  static given = false;
  static completed = false;
  static reforged = false;

  // 不清 alternative，和原版一样。
  static reset(): void {
    BlacksmithQuest.spawned = false;
    BlacksmithQuest.given = false;
    BlacksmithQuest.completed = false;
    BlacksmithQuest.reforged = false;
  }

  static storeInBundle(bundle: Bundle): void {
    const node = files.newBundle();

    node.put(SPAWNED, BlacksmithQuest.spawned);

    if (BlacksmithQuest.spawned) {
      node.put(ALTERNATIVE, BlacksmithQuest.alternative);
      node.put(GIVEN, BlacksmithQuest.given);
      node.put(COMPLETED, BlacksmithQuest.completed);
      node.put(REFORGED, BlacksmithQuest.reforged);
    }

    bundle.put(NODE, node);
  }

  static restoreFromBundle(bundle: Bundle): void {
    const node = bundle.getBundle(NODE);

    if (!node.isNull() && node.getBoolean(SPAWNED)) {
      BlacksmithQuest.spawned = true;
      BlacksmithQuest.alternative = node.getBoolean(ALTERNATIVE);
      BlacksmithQuest.given = node.getBoolean(GIVEN);
      BlacksmithQuest.completed = node.getBoolean(COMPLETED);
      BlacksmithQuest.reforged = node.getBoolean(REFORGED);
    } else {
      BlacksmithQuest.reset();
    }
  }

  static spawn(rooms: Iterable<Room>): void {
    if (!BlacksmithQuest.spawned && Dungeon.depth > 11 && Random.Int(15 - Dungeon.depth) === 0) {
      for (const r of rooms) {
        if (r.type === RoomType.STANDARD && r.width() > 4 && r.height() > 4) {
          r.type = RoomType.BLACKSMITH;

          BlacksmithQuest.spawned = true;
          BlacksmithQuest.alternative = Random.Int(2) === 0;

          BlacksmithQuest.given = false;

          break;
        }
      }
    }
  }

  // 关掉第一段对话时才算接下任务。原版写在那个窗口的 onBackPressed 里。
  static accept(): void {
    BlacksmithQuest.given = true;
    BlacksmithQuest.completed = false;

    const { hero } = Dungeon;
    const pick = new Pickaxe();
    if (pick.doPickUp(hero)) {
      GLog.i(heroText('Hero.youNowHave', { item: pick.name() }));
    } else {
      Dungeon.level.drop(pick, hero.pos).dropped();
    }
  }
}

onReset(() => {
  BlacksmithQuest.reset();
  BlacksmithQuest.alternative = false;
});
