// 对应 [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#Wandmaker,act,defenseSkill,defenseVerb,damage,add,reset,interact,tell,description,Quest,Type,ILLEGAL,BERRY,DUST,FISH,handler,type,spawned,given,wand1,wand2,NODE,SPAWNED,TYPE,ALTERNATIVE,GIVEN,WAND1,WAND2,storeInBundle,restoreFromBundle,spawn,complete,QuestHandler,txtQuest1,txtQuest2,checkItem,placeItem,berryQuest,dustQuest,fishQuest)，和 [WndWandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndWandmaker.java#TXT_MESSAGE,TXT_BATTLE,TXT_NON_BATTLE,TXT_FARAWELL,onSelect) 里领奖的规则。
// 原版的内部类 Quest 在这里叫 WandmakerQuest，Quest.Type 叫 WandmakerQuestType。
// 对应 [WndWandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndWandmaker.java#wandmaker,questItem)。

import { t as heroText } from '@logic/actors/hero/i18n';
import type { Buff } from '@logic/actors/buffs/Buff';
import type { Bundle } from '@logic/Bundlable';
import type { Char } from '@logic/actors/Char';
import type { Heap } from '@logic/items/Heap';
import type { Item } from '@logic/items/Item';
import type { PrisonLevel } from '@logic/levels/PrisonLevel';
import type { Room } from '@logic/levels/Room';
import { Actor } from '@logic/actors/Actor';
import { NPC } from '@logic/actors/mobs/npcs/NPC';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { HeapType } from '@logic/items/HeapType';
import { CorpseDust } from '@logic/items/quest/CorpseDust';
import { PhantomFish } from '@logic/items/quest/PhantomFish';
import { Wand } from '@logic/items/wands/Wand';
import { WandOfAmok } from '@logic/items/wands/WandOfAmok';
import { WandOfAvalanche } from '@logic/items/wands/WandOfAvalanche';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { WandOfDisintegration } from '@logic/items/wands/WandOfDisintegration';
import { WandOfFirebolt } from '@logic/items/wands/WandOfFirebolt';
import { WandOfLightning } from '@logic/items/wands/WandOfLightning';
import { WandOfPoison } from '@logic/items/wands/WandOfPoison';
import { WandOfReach } from '@logic/items/wands/WandOfReach';
import { WandOfRegrowth } from '@logic/items/wands/WandOfRegrowth';
import { WandOfSlowness } from '@logic/items/wands/WandOfSlowness';
import { Journal, JournalFeature } from '@logic/Journal';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { files, Random } from '@logic/outside';
import { RotberrySeed } from '@logic/plants/Rotberry';
import { ask } from '@logic/questions';
import { onReset } from '@logic/reset';
import { at, present } from '@shared/at';
import { Utils } from '@shared/Utils';

const TXT_MESSAGE =
  "Oh, I see you have succeeded! I do hope it hasn't troubled you too much. " +
  'As I promised, you can choose one of my high quality wands.';
const TXT_BATTLE = 'Battle wand';
const TXT_NON_BATTLE = 'Non-battle wand';

const TXT_FARAWELL = 'Good luck in your quest, %s!';

export class Wandmaker extends NPC {
  constructor() {
    super();
    this.name = 'old wandmaker';
    this.spriteId = 'WandmakerSprite';
  }

  override act(): boolean {
    this.throwItem();
    return super.act();
  }

  override defenseSkill(_enemy: Char): number {
    return 1000;
  }

  override defenseVerb(): string {
    return 'absorbed';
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

  // 原版转向以后交给 QuestHandler.interact，三种任务共用，这里合在一起。
  override interact(): void {
    this.sprite.turnTo(this.pos, Dungeon.hero.pos);

    const handler = WandmakerQuest.handler();
    if (WandmakerQuest.given) {
      const item = handler.checkItem();
      if (item === null) {
        this.tell(Utils.format(handler.txtQuest2, Dungeon.hero.className()));
      } else {
        this.askForReward(item);
      }
    } else {
      this.tell(handler.txtQuest1);
      // 不等玩家关掉窗口就算接下，和铁匠不同。
      WandmakerQuest.given = true;

      handler.placeItem();

      Journal.add(JournalFeature.WANDMAKER);
    }
  }

  private tell(text: string): void {
    ask(
      {
        kind: 'dialog',
        icon: { char: this.look() },
        title: Utils.capitalize(this.name),
        text,
        options: [],
        closable: true,
      },
      () => {},
    );
  }

  private askForReward(item: Item): void {
    ask(
      {
        kind: 'dialog',
        icon: { char: this.look() },
        title: Utils.capitalize(this.name),
        text: TXT_MESSAGE,
        options: [
          { label: TXT_BATTLE, enabled: true },
          { label: TXT_NON_BATTLE, enabled: true },
        ],
        closable: true,
      },
      (answer) => {
        if (answer === null) {
          return;
        }
        if (!('option' in answer)) {
          throw new TypeError('选奖励的问题，回答里没有选项。');
        }
        WandmakerQuest.takeReward(this, item, answer.option);
      },
    );
  }

  override description(): string {
    return (
      'This old but hale gentleman wears a slightly confused ' +
      'expression. He is protected by a magic shield.'
    );
  }
}

// 按原版的声明次序排列。ILLEGAL 不是任务，只用来认出旧存档。
const typeNames = {
  ILLEGAL: 'ILLEGAL',
  BERRY: 'BERRY',
  DUST: 'DUST',
  FISH: 'FISH',
} as const;

export type WandmakerQuestType = keyof typeof typeNames;

const typeValues: readonly WandmakerQuestType[] = Object.values(typeNames);

export const WandmakerQuestType = { ...typeNames, values: typeValues };

const NODE = 'wandmaker';

const SPAWNED = 'spawned';
const TYPE = 'type';
const ALTERNATIVE = 'alternative';
const GIVEN = 'given';
const WAND1 = 'wand1';
const WAND2 = 'wand2';

export class WandmakerQuest {
  static type: WandmakerQuestType | null = null;

  static spawned = false;
  static given = false;

  static wand1: Wand | null = null;
  static wand2: Wand | null = null;

  // 不清 type 和 given，和原版一样。
  static reset(): void {
    WandmakerQuest.spawned = false;

    WandmakerQuest.wand1 = null;
    WandmakerQuest.wand2 = null;
  }

  static storeInBundle(bundle: Bundle): void {
    const node = files.newBundle();

    node.put(SPAWNED, WandmakerQuest.spawned);

    if (WandmakerQuest.spawned) {
      node.putEnum(TYPE, present(WandmakerQuest.type, '法杖匠任务的种类'));

      node.put(GIVEN, WandmakerQuest.given);

      node.put(WAND1, WandmakerQuest.wand1);
      node.put(WAND2, WandmakerQuest.wand2);
    }

    bundle.put(NODE, node);
  }

  static restoreFromBundle(bundle: Bundle): void {
    const node = bundle.getBundle(NODE);

    if (!node.isNull() && node.getBoolean(SPAWNED)) {
      WandmakerQuest.spawned = true;

      WandmakerQuest.type = node.getEnum(TYPE, WandmakerQuestType.values);
      if (WandmakerQuest.type === WandmakerQuestType.ILLEGAL) {
        WandmakerQuest.type = node.getBoolean(ALTERNATIVE)
          ? WandmakerQuestType.DUST
          : WandmakerQuestType.BERRY;
      }

      WandmakerQuest.given = node.getBoolean(GIVEN);

      WandmakerQuest.wand1 = restoreWand(node, WAND1);
      WandmakerQuest.wand2 = restoreWand(node, WAND2);
    } else {
      WandmakerQuest.reset();
    }
  }

  // 英雄复活、重置本层时也会调用。从存档读出来的关卡没有入口房间，room 是 null，抽中时抛错，和原版一样。
  static spawn(level: PrisonLevel, room: Room | null): void {
    if (!WandmakerQuest.spawned && Dungeon.depth > 6 && Random.Int(10 - Dungeon.depth) === 0) {
      const npc = new Wandmaker();
      const entrance = present(room, '法杖匠要用的入口房间');
      do {
        npc.pos = entrance.random();
      } while (
        at(level.map, npc.pos) === Terrain.ENTRANCE ||
        at(level.map, npc.pos) === Terrain.SIGN
      );
      level.mobs.add(npc);
      Actor.occupyCell(npc);

      WandmakerQuest.spawned = true;
      WandmakerQuest.type = randomType();

      WandmakerQuest.given = false;

      WandmakerQuest.wand1 = randomWand([
        WandOfAvalanche,
        WandOfDisintegration,
        WandOfFirebolt,
        WandOfLightning,
        WandOfPoison,
      ]);
      WandmakerQuest.wand2 = randomWand([
        WandOfAmok,
        WandOfBlink,
        WandOfRegrowth,
        WandOfSlowness,
        WandOfReach,
      ]);
    }
  }

  static complete(): void {
    WandmakerQuest.wand1 = null;
    WandmakerQuest.wand2 = null;

    Journal.remove(JournalFeature.WANDMAKER);
  }

  // 现在这种任务的处理者。没有出现过，或者种类是 ILLEGAL 时抛错，原版是空指针。
  static handler(): QuestHandler {
    const { type } = WandmakerQuest;
    if (type === null || type === WandmakerQuestType.ILLEGAL) {
      throw new TypeError(`法杖匠任务的种类是 ${type}，没有处理者。`);
    }
    return handlers[type];
  }

  // index 是 0 给攻击用的那根，其余给另一根。
  static takeReward(wandmaker: Wandmaker, questItem: Item, index: number): void {
    const { hero } = Dungeon;
    questItem.detach(hero.belongings.backpack);

    const reward = present(
      index === 0 ? WandmakerQuest.wand1 : WandmakerQuest.wand2,
      '法杖匠的奖励',
    );
    reward.identify();
    if (reward.doPickUp(hero)) {
      GLog.i(heroText('Hero.youNowHave', { item: reward.name() }));
    } else {
      Dungeon.level.drop(reward, wandmaker.pos).dropped();
    }

    wandmaker.yell(Utils.format(TXT_FARAWELL, hero.className()));
    wandmaker.destroy();

    wandmaker.sprite.die();

    WandmakerQuest.complete();
  }
}

onReset(() => {
  WandmakerQuest.reset();
  WandmakerQuest.type = null;
  WandmakerQuest.given = false;
});

function restoreWand(node: Bundle, key: string): Wand | null {
  const wand = node.get(key);
  if (wand !== null && !(wand instanceof Wand)) {
    throw new TypeError(`存档里法杖匠的 ${key} 不是法杖。`);
  }
  return wand;
}

function randomType(): WandmakerQuestType {
  switch (Random.Int(3)) {
    case 0:
      return WandmakerQuestType.BERRY;
    case 1:
      return WandmakerQuestType.DUST;
    default:
      // 水太多时鱼很难找，换成另外两种里的一种。
      return LevelGrid.water.filter(Boolean).length > Math.trunc(LevelGrid.LENGTH / 16)
        ? Random.Int(2) === 0
          ? WandmakerQuestType.BERRY
          : WandmakerQuestType.DUST
        : WandmakerQuestType.FISH;
  }
}

function randomWand(kinds: readonly (new () => Wand)[]): Wand {
  const wand = new (at(kinds, Random.Int(kinds.length)))();
  wand.random();
  wand.upgrade();
  return wand;
}

// 每种任务的两段话，怎样找任务物品，怎样把任务物品放进关卡。
interface QuestHandler {
  readonly txtQuest1: string;
  readonly txtQuest2: string;
  checkItem(): Item | null;
  placeItem(): void;
}

// 没有物品堆的随机格子。找不到位置时可能是 -1，由接着放东西的方法抛错。
function cellWithoutHeap(): number {
  let pos = Dungeon.level.randomRespawnCell();
  while (Dungeon.level.heaps.get(pos) !== null) {
    pos = Dungeon.level.randomRespawnCell();
  }
  return pos;
}

const berryQuest: QuestHandler = {
  txtQuest1:
    'Oh, what a pleasant surprise to meet a decent person in such place! I came here for a rare ingredient - ' +
    "a _Rotberry seed_. Being a magic user, I'm quite able to defend myself against local monsters, " +
    "but I'm getting lost in no time, it's very embarrassing. Probably you could help me? I would be " +
    'happy to pay for your service with one of my best wands.',
  txtQuest2: "Any luck with a _Rotberry seed_, %s? No? Don't worry, I'm not in a hurry.",

  checkItem() {
    return Dungeon.hero.belongings.getItem(RotberrySeed);
  },

  placeItem() {
    Dungeon.level.plant(new RotberrySeed(), cellWithoutHeap());
  },
};

const dustQuest: QuestHandler = {
  txtQuest1:
    'Oh, what a pleasant surprise to meet a decent person in such place! I came here for a rare ingredient - ' +
    '_corpse dust_. It can be gathered from skeletal remains and there is an ample number of them in the dungeon. ' +
    "Being a magic user, I'm quite able to defend myself against local monsters, but I'm getting lost in no time, " +
    "it's very embarrassing. Probably you could help me? I would be happy to pay for your service with one of my best wands.",
  txtQuest2: 'Any luck with _corpse dust_, %s? Bone piles are the most obvious places to look.',

  checkItem() {
    return Dungeon.hero.belongings.getItem(CorpseDust);
  },

  placeItem() {
    const candidates: Heap[] = [];
    for (const heap of Dungeon.level.heaps.values()) {
      if (heap.type === HeapType.SKELETON && !at(Dungeon.visible, heap.pos)) {
        candidates.push(heap);
      }
    }

    if (candidates.length > 0) {
      Random.element(candidates).drop(new CorpseDust());
    } else {
      const heap = Dungeon.level.drop(new CorpseDust(), cellWithoutHeap());
      heap.type = HeapType.SKELETON;
      heap.changed();
    }
  },
};

const fishQuest: QuestHandler = {
  txtQuest1:
    'Oh, what a pleasant surprise to meet a decent person in such place! I came here for a rare ingredient: ' +
    "a _phantom fish_. You can catch it with your bare hands, but it's very hard to notice in the water. " +
    "Being a magic user, I'm quite able to defend myself against local monsters, but I'm getting lost in no time, " +
    "it's very embarrassing. Probably you could help me? I would be happy to pay for your service with one of my best wands.",
  txtQuest2:
    'Any luck with a _phantom fish_, %s? You may want to try searching for it in one of the local pools.',

  checkItem() {
    return Dungeon.hero.belongings.getItem(PhantomFish);
  },

  placeItem() {
    for (let i = 0; i < 100; i += 1) {
      const pos = Random.Int(LevelGrid.LENGTH);
      if (at(LevelGrid.water, pos)) {
        const heap = Dungeon.level.drop(new PhantomFish(), pos);
        heap.type = HeapType.HIDDEN;
        heap.changed();
        return;
      }
    }

    // 没有找到水，直接放在地上，不隐藏。
    Dungeon.level.drop(new PhantomFish(), cellWithoutHeap());
  },
};

const handlers: Readonly<Record<Exclude<WandmakerQuestType, 'ILLEGAL'>, QuestHandler>> = {
  BERRY: berryQuest,
  DUST: dustQuest,
  FISH: fishQuest,
};
