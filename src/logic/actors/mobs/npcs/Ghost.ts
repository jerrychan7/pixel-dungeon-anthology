// 对应 [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#Ghost,defenseSkill,defenseVerb,speed,chooseEnemy,damage,add,reset,interact,description,IMMUNITIES,immunities,replace,Quest,Type,ILLEGAL,ROSE,RAT,CURSE,handler,type,spawned,given,processed,depth,left2kill,weapon,armor,NODE,SPAWNED,TYPE,ALTERNATIVE,LEFT2KILL,GIVEN,PROCESSED,DEPTH,WEAPON,ARMOR,storeInBundle,restoreFromBundle,spawn,processSewersKill,complete,QuestHandler,relocate,roseQuest,ratQuest,curseQuest)和 [WndSadGhost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSadGhost.java#TXT_WEAPON,TXT_ARMOR,onSelect) 里选奖励的规则。
// 原版的 QuestHandler 是抽象类，三个任务各是一个匿名子类；这里每个任务一个 interact 函数。提前加载声音由画面做。
// 对应 [WndSadGhost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSadGhost.java#ghost,questItem)。

import { t as heroText } from '@logic/actors/hero/i18n';
import type { Buff } from '@logic/actors/buffs/Buff';
import type { Char } from '@logic/actors/Char';
import type { Mob } from '@logic/actors/mobs/Mob';
import type { Bundle } from '@logic/Bundlable';
import type { Item } from '@logic/items/Item';
import type { RegularLevel } from '@logic/levels/RegularLevel';
import type { Answer } from '@logic/questions';
import { Actor } from '@logic/actors/Actor';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Roots } from '@logic/actors/buffs/Roots';
import { CursePersonification } from '@logic/actors/mobs/CursePersonification';
import { FetidRat } from '@logic/actors/mobs/FetidRat';
import { NPC } from '@logic/actors/mobs/npcs/NPC';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { Armor } from '@logic/items/armor/Armor';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { Generator } from '@logic/items/Generator';
import { DriedRose } from '@logic/items/quest/DriedRose';
import { RatSkull } from '@logic/items/quest/RatSkull';
import { MissileWeapon } from '@logic/items/weapon/missiles/MissileWeapon';
import { Weapon } from '@logic/items/weapon/Weapon';
import { Journal } from '@logic/Journal';
import { files, notify, Random } from '@logic/outside';
import { ask } from '@logic/questions';
import { onReset } from '@logic/reset';
import { Assets } from '@content/Assets';
import { Challenges } from '@content/Challenges';
import { present } from '@shared/at';
import { Utils } from '@shared/Utils';

const IMMUNITIES = classSet(() => [Paralysis, Roots]);

export class Ghost extends NPC {
  constructor() {
    super();
    this.name = 'sad ghost';
    this.spriteId = 'GhostSprite';

    this.flying = true;

    this.state = this.WANDERING;
  }

  override defenseSkill(_enemy: Char): number {
    return 1000;
  }

  override defenseVerb(): string {
    return 'evaded';
  }

  override speed(): number {
    return 0.5;
  }

  protected override chooseEnemy(): Char | null {
    return null;
  }

  override damage(_dmg: number, _src: object): void {
    // 不受伤。
  }

  override add(_buff: Buff): void {
    // 加不上任何状态。
  }

  override reset(): boolean {
    return true;
  }

  override interact(): void {
    this.sprite.turnTo(this.pos, Dungeon.hero.pos);
    notify({ kind: 'sound', name: Assets.SND_GHOST });

    GhostQuest.interact(this);
  }

  override description(): string {
    return (
      'The ghost is barely visible. It looks like a shapeless ' +
      'spot of faint light with a sorrowful face.'
    );
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }

  // 用 b 换掉 a：a 淡出，b 在同一格淡入，朝向和 a 一样。
  static replace(a: Mob, b: Mob): void {
    const FADE_TIME = 0.5;

    a.destroy();

    b.pos = a.pos;
    GameScene.addMob(b, 0, { fadeIn: FADE_TIME, replaces: a.sprite.ref });
  }
}

// 按原版的声明次序排列。
const questTypes = {
  // 不是任务，只用来认出旧存档。
  ILLEGAL: 'ILLEGAL',
  ROSE: 'ROSE',
  RAT: 'RAT',
  CURSE: 'CURSE',
} as const;

export type GhostQuestType = keyof typeof questTypes;

const questTypeValues: readonly GhostQuestType[] = Object.values(questTypes);

export const GhostQuestType = { ...questTypes, values: questTypeValues };

const NODE = 'sadGhost';

const SPAWNED = 'spawned';
const TYPE = 'type';
const ALTERNATIVE = 'alternative';
const LEFT2KILL = 'left2kill';
const GIVEN = 'given';
const PROCESSED = 'processed';
const DEPTH = 'depth';
const WEAPON = 'weapon';
const ARMOR = 'armor';

const TXT_ROSE1 =
  'Hello adventurer... Once I was like you - strong and confident... ' +
  "And now I'm dead... But I can't leave this place... Not until I have my _dried rose_... " +
  "It's very important to me... Some monster stole it from my body...";

const TXT_ROSE2 = 'Please... Help me... _Find the rose_...';

const TXT_ROSE3 =
  'Yes! Yes!!! This is it! Please give it to me! ' +
  'And you can take one of these items, maybe they ' +
  'will be useful to you in your journey...';

const TXT_RAT1 =
  'Hello adventurer... Once I was like you - strong and confident... ' +
  "And now I'm dead... But I can't leave this place... Not until I have my revenge... " +
  'Slay the _fetid rat_, that has taken my life...';

const TXT_RAT2 = 'Please... Help me... _Slay the abomination_...';

const TXT_RAT3 =
  'Yes! The ugly creature is slain and I can finally rest... ' +
  'Please take one of these items, maybe they ' +
  'will be useful to you in your journey...';

const TXT_CURSE1 =
  'Hello adventurer... Once I was like you - strong and confident... ' +
  "And now I'm dead... But I can't leave this place, as I am bound by a horrid curse... " +
  'Please... Help me... _Destroy the curse_...';
const TXT_CURSE2 =
  'Thank you, %s! The curse is broken and I can finally rest... ' +
  'Please take one of these items, maybe they ' +
  'will be useful to you in your journey...';

const TXT_YES = 'Yes, I will do it for you';
const TXT_NO = "No, I can't help you";

const TXT_WEAPON = "Ghost's weapon";
const TXT_ARMOR = "Ghost's armor";

// 原版的 new WndQuest(ghost, text, options)。没有选就关掉时 onSelect 不执行。
function talk(
  ghost: Ghost,
  text: string,
  labels: readonly string[] = [],
  onSelect: (index: number) => void = () => {},
): void {
  ask(
    {
      kind: 'dialog',
      icon: { char: ghost.look() },
      title: Utils.capitalize(ghost.name),
      text,
      options: labels.map((label) => ({ label, enabled: true })),
      closable: true,
    },
    (answer: Answer) => {
      if (answer === null) {
        return;
      }
      if (!('option' in answer)) {
        throw new TypeError('幽灵的问题要回答选了哪个按钮。');
      }
      onSelect(answer.option);
    },
  );
}

function askForReward(ghost: Ghost, questItem: Item | null, text: string): void {
  talk(ghost, text, [TXT_WEAPON, TXT_ARMOR], (index) => {
    GhostQuest.takeReward(ghost, questItem, index);
  });
}

// 幽灵换个地方。找十次都没有空位就不动。
function relocate(ghost: Ghost): void {
  let newPos = -1;
  for (let i = 0; i < 10; i += 1) {
    newPos = Dungeon.level.randomRespawnCell();
    if (newPos !== -1) {
      break;
    }
  }
  if (newPos !== -1) {
    Actor.freeCell(ghost.pos);

    notify({
      kind: 'particles',
      at: { cell: ghost.pos, part: 'area' },
      name: 'light',
      count: 3,
      interval: 0.2,
    });
    ghost.pos = newPos;
    ghost.sprite.place(ghost.pos);
  }
}

// 玫瑰和老鼠两个任务只有要找的物品和说的话不同。
function interactAboutItem(
  ghost: Ghost,
  itemClass: abstract new (...args: never[]) => Item,
  texts: readonly [first: string, waiting: string, done: string],
): void {
  const [first, waiting, done] = texts;
  if (GhostQuest.given) {
    const item = Dungeon.hero.belongings.getItem(itemClass);
    if (item === null) {
      talk(ghost, waiting);
      relocate(ghost);
    } else {
      askForReward(ghost, item, done);
    }
  } else {
    talk(ghost, first);
    GhostQuest.given = true;

    Journal.add('GHOST');
  }
}

function interactAboutCurse(ghost: Ghost): void {
  if (GhostQuest.given) {
    askForReward(ghost, null, Utils.format(TXT_CURSE2, Dungeon.hero.className()));
  } else {
    talk(ghost, TXT_CURSE1, [TXT_YES, TXT_NO], (index) => {
      if (index === 0) {
        GhostQuest.acceptCurse(ghost);
      } else {
        GhostQuest.declineCurse(ghost);
      }
    });

    Journal.add('GHOST');
  }
}

export class GhostQuest {
  private static type: GhostQuestType | null = null;

  private static spawned = false;
  // 只给这个文件用。
  static given = false;
  // 玫瑰已经掉出来，或者腐臭老鼠已经出现。
  private static processed = false;

  private static depth = 0;

  private static left2kill = 0;

  static weapon: Weapon | null = null;
  static armor: Armor | null = null;

  static {
    onReset(() => {
      GhostQuest.type = null;
      GhostQuest.spawned = false;
      GhostQuest.given = false;
      GhostQuest.processed = false;
      GhostQuest.depth = 0;
      GhostQuest.left2kill = 0;
      GhostQuest.weapon = null;
      GhostQuest.armor = null;
    });
  }

  // 和原版一样只清这三个，其余的到 spawn 时再设。
  static reset(): void {
    GhostQuest.spawned = false;

    GhostQuest.weapon = null;
    GhostQuest.armor = null;
  }

  static storeInBundle(bundle: Bundle): void {
    const node = files.newBundle();

    node.put(SPAWNED, GhostQuest.spawned);

    if (GhostQuest.spawned) {
      node.put(TYPE, present(GhostQuest.type, '幽灵任务的种类'));
      if (GhostQuest.type === GhostQuestType.ROSE) {
        node.put(LEFT2KILL, GhostQuest.left2kill);
      }

      node.put(GIVEN, GhostQuest.given);
      node.put(DEPTH, GhostQuest.depth);
      node.put(PROCESSED, GhostQuest.processed);

      node.put(WEAPON, GhostQuest.weapon);
      node.put(ARMOR, GhostQuest.armor);
    }

    bundle.put(NODE, node);
  }

  static restoreFromBundle(bundle: Bundle): void {
    const node = bundle.getBundle(NODE);

    GhostQuest.spawned = !node.isNull() && node.getBoolean(SPAWNED);
    if (!GhostQuest.spawned) {
      GhostQuest.reset();
      return;
    }

    GhostQuest.type = node.getEnum(TYPE, GhostQuestType.values);
    if (GhostQuest.type === GhostQuestType.ILLEGAL) {
      GhostQuest.type = node.getBoolean(ALTERNATIVE) ? GhostQuestType.RAT : GhostQuestType.ROSE;
    }
    if (GhostQuest.type === GhostQuestType.ROSE) {
      GhostQuest.left2kill = node.getInt(LEFT2KILL);
    }

    GhostQuest.given = node.getBoolean(GIVEN);
    GhostQuest.depth = node.getInt(DEPTH);
    GhostQuest.processed = node.getBoolean(PROCESSED);

    const weapon = node.get(WEAPON);
    if (weapon !== null && !(weapon instanceof Weapon)) {
      throw new TypeError('存档里幽灵的 weapon 不是武器。');
    }
    GhostQuest.weapon = weapon;
    const armor = node.get(ARMOR);
    if (armor !== null && !(armor instanceof Armor)) {
      throw new TypeError('存档里幽灵的 armor 不是护甲。');
    }
    GhostQuest.armor = armor;
  }

  // 建新关卡时 Dungeon.level 还没有设，只能用传进来的 level。
  static spawn(level: RegularLevel): void {
    if (GhostQuest.spawned || Dungeon.depth <= 1 || Random.Int(5 - Dungeon.depth) !== 0) {
      return;
    }

    const ghost = new Ghost();
    do {
      ghost.pos = level.randomRespawnCell();
    } while (ghost.pos === -1);
    level.mobs.add(ghost);
    Actor.occupyCell(ghost);

    GhostQuest.spawned = true;
    switch (Random.Int(3)) {
      case 0:
        GhostQuest.type = GhostQuestType.ROSE;
        GhostQuest.left2kill = 8;
        break;
      case 1:
        GhostQuest.type = GhostQuestType.RAT;
        break;
      default:
        GhostQuest.type = GhostQuestType.CURSE;
    }

    GhostQuest.given = false;
    GhostQuest.processed = false;
    GhostQuest.depth = Dungeon.depth;

    const weapon = bestWeapon();
    const armor = bestArmor();
    GhostQuest.weapon = weapon;
    GhostQuest.armor = armor;

    weapon.identify();
    armor.identify();
  }

  // 老鼠、豺狼人、螃蟹死的时候调用，pos 是死的位置。
  static processSewersKill(pos: number): void {
    if (
      !GhostQuest.spawned ||
      !GhostQuest.given ||
      GhostQuest.processed ||
      GhostQuest.depth !== Dungeon.depth
    ) {
      return;
    }

    if (GhostQuest.type === GhostQuestType.ROSE) {
      // 每次没掉就少 1，减到 1 时一定掉。
      if (Random.Int(GhostQuest.left2kill) === 0) {
        Dungeon.level.drop(new DriedRose(), pos).dropped();
        GhostQuest.processed = true;
      } else {
        GhostQuest.left2kill -= 1;
      }
    } else if (GhostQuest.type === GhostQuestType.RAT) {
      const rat = new FetidRat();
      rat.pos = Dungeon.level.randomRespawnCell();
      if (rat.pos !== -1) {
        GameScene.addMob(rat);
        GhostQuest.processed = true;
      }
    }
  }

  static complete(): void {
    GhostQuest.weapon = null;
    GhostQuest.armor = null;

    Journal.remove('GHOST');
  }

  // 原版的 Quest.type.handler.interact(ghost)。
  static interact(ghost: Ghost): void {
    switch (GhostQuest.type) {
      case GhostQuestType.ROSE:
        interactAboutItem(ghost, DriedRose, [TXT_ROSE1, TXT_ROSE2, TXT_ROSE3]);
        break;
      case GhostQuestType.RAT:
        interactAboutItem(ghost, RatSkull, [TXT_RAT1, TXT_RAT2, TXT_RAT3]);
        break;
      case GhostQuestType.CURSE:
        interactAboutCurse(ghost);
        break;
      case GhostQuestType.ILLEGAL:
      case null:
        throw new Error(`幽灵的任务种类是 ${GhostQuest.type}，没有对话。`);
    }
  }

  // index 是 0 给武器，其余给护甲。诅咒任务没有要交的物品，questItem 是 null。
  static takeReward(ghost: Ghost, questItem: Item | null, index: number): void {
    questItem?.detach(Dungeon.hero.belongings.backpack);

    const reward: Item = present(
      index === 0 ? GhostQuest.weapon : GhostQuest.armor,
      '幽灵任务的奖励',
    );
    if (reward.doPickUp(Dungeon.hero)) {
      GLog.i(heroText('Hero.youNowHave', { item: reward.name() }));
    } else {
      Dungeon.level.drop(reward, ghost.pos).dropped();
    }

    ghost.yell('Farewell, adventurer!');
    ghost.die(null);

    GhostQuest.complete();
  }

  static acceptCurse(ghost: Ghost): void {
    GhostQuest.given = true;

    const d = new CursePersonification();
    Ghost.replace(ghost, d);

    d.sprite.burst('shadowCurse', 5);
    notify({ kind: 'sound', name: Assets.SND_GHOST });

    // 不花时间，只让回合重新选一次。
    Dungeon.hero.next();
  }

  static declineCurse(ghost: Ghost): void {
    relocate(ghost);
  }
}

// 四件里等级最高的，不要投掷武器。
function bestWeapon(): Weapon {
  let best: Weapon | null = null;
  for (let i = 0; i < 4; i += 1) {
    let another: Weapon;
    do {
      another = Generator.randomOf('WEAPON');
    } while (another instanceof MissileWeapon);

    if (best === null || another.level() > best.level()) {
      best = another;
    }
  }
  return present(best, '幽灵的武器');
}

function bestArmor(): Armor {
  if (Dungeon.isChallenged(Challenges.NO_ARMOR)) {
    return new ClothArmor().degrade();
  }
  let best = Generator.randomOf('ARMOR');
  for (let i = 0; i < 3; i += 1) {
    const another = Generator.randomOf('ARMOR');
    if (another.level() > best.level()) {
      best = another;
    }
  }
  return best;
}
