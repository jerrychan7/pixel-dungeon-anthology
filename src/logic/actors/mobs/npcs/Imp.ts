// 对应 [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#Imp,TXT_GOLEMS1,TXT_MONKS1,TXT_GOLEMS2,TXT_MONKS2,TXT_CYA,TXT_HEY,seenBefore,act,defenseSkill,defenseVerb,damage,add,reset,interact,tell,flee,description,Quest,alternative,spawned,given,completed,reward,NODE,ALTERNATIVE,SPAWNED,GIVEN,COMPLETED,REWARD,storeInBundle,restoreFromBundle,spawn,process,complete,isCompleted)
// 和 [WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#TXT_MESSAGE,TXT_REWARD,WndImp,takeReward) 里领奖的规则。

import type { Buff } from '@logic/actors/buffs/Buff';
import type { Char } from '@logic/actors/Char';
import type { Mob } from '@logic/actors/mobs/Mob';
import type { Bundle } from '@logic/Bundlable';
import type { RegularLevel } from '@logic/levels/RegularLevel';
import type { FormatArgument } from '@shared/Utils';
import { Actor } from '@logic/actors/Actor';
import { Golem } from '@logic/actors/mobs/Golem';
import { Monk } from '@logic/actors/mobs/Monk';
import { NPC } from '@logic/actors/mobs/npcs/NPC';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Generator } from '@logic/items/Generator';
import { DwarfToken } from '@logic/items/quest/DwarfToken';
import { Ring } from '@logic/items/rings/Ring';
import { Journal } from '@logic/Journal';
import { files, Random } from '@logic/outside';
import { ask } from '@logic/questions';
import { onReset } from '@logic/reset';
import { at, present } from '@shared/at';
import { Utils } from '@shared/Utils';

const TXT_GOLEMS1 =
  'Are you an adventurer? I love adventurers! You can always rely on them ' +
  'if something needs to be killed. Am I right? For a bounty, of course ;)\n' +
  "In my case this is _golems_ who need to be killed. You see, I'm going to start a " +
  'little business here, but these stupid golems are bad for business! ' +
  "It's very hard to negotiate with wandering lumps of granite, damn them! " +
  "So please, kill... let's say _6 of them_ and a reward is yours.";

const TXT_MONKS1 =
  'Are you an adventurer? I love adventurers! You can always rely on them ' +
  'if something needs to be killed. Am I right? For a bounty, of course ;)\n' +
  "In my case this is _monks_ who need to be killed. You see, I'm going to start a " +
  "little business here, but these lunatics don't buy anything themselves and " +
  'will scare away other customers. ' +
  "So please, kill... let's say _8 of them_ and a reward is yours.";

const TXT_GOLEMS2 = 'How is your golem safari going?';

const TXT_MONKS2 =
  'Oh, you are still alive! I knew that your kung-fu is stronger ;) ' +
  "Just don't forget to grab these monks' tokens.";

const TXT_CYA = 'See you, %s!';
const TXT_HEY = 'Psst, %s!';

const TXT_MESSAGE =
  'Oh yes! You are my hero!\n' +
  "Regarding your reward, I don't have cash with me right now, but I have something better for you. " +
  "This is my family heirloom ring: my granddad took it off a dead paladin's finger.";
const TXT_REWARD = 'Take the ring';

// 和 Hero.TXT_YOU_NOW_HAVE 相同。
const TXT_YOU_NOW_HAVE = 'You now have %s';

const NODE = 'demon';

const ALTERNATIVE = 'alternative';
const SPAWNED = 'spawned';
const GIVEN = 'given';
const COMPLETED = 'completed';
const REWARD = 'reward';

export class Imp extends NPC {
  private seenBefore = false;

  constructor() {
    super();
    this.name = 'ambitious imp';
    this.spriteId = 'ImpSprite';
  }

  override act(): boolean {
    if (!ImpQuest.given && at(Dungeon.visible, this.pos)) {
      if (!this.seenBefore) {
        this.yell(Utils.format(TXT_HEY, Dungeon.hero.className()));
      }
      this.seenBefore = true;
    } else {
      this.seenBefore = false;
    }

    this.throwItem();

    return super.act();
  }

  override defenseSkill(_enemy: Char): number {
    return 1000;
  }

  override defenseVerb(): string {
    return 'evaded';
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
    if (ImpQuest.given) {
      const tokens = Dungeon.hero.belongings.getItem(DwarfToken);
      // 八个以上时不看是哪种任务。
      if (
        tokens !== null &&
        (tokens.quantity() >= 8 || (!ImpQuest.alternative && tokens.quantity() >= 6))
      ) {
        this.offerReward(tokens);
      } else {
        this.tell(ImpQuest.alternative ? TXT_MONKS2 : TXT_GOLEMS2, Dungeon.hero.className());
      }
    } else {
      this.tell(ImpQuest.alternative ? TXT_MONKS1 : TXT_GOLEMS1);
      ImpQuest.given = true;
      ImpQuest.completed = false;

      Journal.add('IMP');
    }
  }

  private tell(format: string, ...args: FormatArgument[]): void {
    ask(
      {
        kind: 'dialog',
        icon: { char: this.look() },
        title: Utils.capitalize(this.name),
        text: Utils.format(format, ...args),
        options: [],
        closable: true,
      },
      () => {
        // 只是说话，关掉就算了。
      },
    );
  }

  // 原版的 new WndImp(this, tokens)。
  private offerReward(tokens: DwarfToken): void {
    ask(
      {
        kind: 'dialog',
        icon: { item: { image: tokens.image(), glowing: null } },
        title: Utils.capitalize(tokens.name()),
        text: TXT_MESSAGE,
        options: [{ label: TXT_REWARD, enabled: true }],
        closable: true,
      },
      (answer) => {
        if (answer !== null) {
          ImpQuest.takeReward(this, tokens);
        }
      },
    );
  }

  flee(): void {
    this.yell(Utils.format(TXT_CYA, Dungeon.hero.className()));

    this.destroy();
    this.sprite.die();
  }

  override description(): string {
    return (
      'Imps are lesser demons. They are notable for neither their strength nor their magic talent, ' +
      'but they are quite smart and sociable. Many imps prefer to live among non-demons.'
    );
  }
}

export class ImpQuest {
  // 真是杀武僧，假是杀魔像。alternative、given、completed 只给这个文件用。
  static alternative = false;

  private static spawned = false;
  static given = false;
  static completed = false;

  static reward: Ring | null = null;

  static {
    onReset(() => {
      ImpQuest.alternative = false;
      ImpQuest.spawned = false;
      ImpQuest.given = false;
      ImpQuest.completed = false;
      ImpQuest.reward = null;
    });
  }

  // 和原版一样不清 completed：上一局完成过任务，会带进这一局。
  static reset(): void {
    ImpQuest.spawned = false;

    ImpQuest.reward = null;
  }

  static storeInBundle(bundle: Bundle): void {
    const node = files.newBundle();

    node.put(SPAWNED, ImpQuest.spawned);

    if (ImpQuest.spawned) {
      node.put(ALTERNATIVE, ImpQuest.alternative);

      node.put(GIVEN, ImpQuest.given);
      node.put(COMPLETED, ImpQuest.completed);
      node.put(REWARD, ImpQuest.reward);
    }

    bundle.put(NODE, node);
  }

  // 没有出现过时别的都不动，和幽灵的任务不同。没有这个子容器时，连 spawned 也不动。
  static restoreFromBundle(bundle: Bundle): void {
    const node = bundle.getBundle(NODE);
    if (node.isNull()) {
      return;
    }

    ImpQuest.spawned = node.getBoolean(SPAWNED);
    if (ImpQuest.spawned) {
      ImpQuest.alternative = node.getBoolean(ALTERNATIVE);

      ImpQuest.given = node.getBoolean(GIVEN);
      ImpQuest.completed = node.getBoolean(COMPLETED);
      const reward = node.get(REWARD);
      if (reward !== null && !(reward instanceof Ring)) {
        throw new TypeError('存档里小恶魔的 reward 不是戒指。');
      }
      ImpQuest.reward = reward;
    }
  }

  // 建新关卡时 Dungeon.level 还没有设，只能用传进来的 level。原版还有一个没有用到的参数 room。
  static spawn(level: RegularLevel): void {
    if (ImpQuest.spawned || Dungeon.depth <= 16 || Random.Int(20 - Dungeon.depth) !== 0) {
      return;
    }

    const npc = new Imp();
    do {
      npc.pos = level.randomRespawnCell();
    } while (npc.pos === -1 || level.heaps.get(npc.pos) !== null);
    level.mobs.add(npc);
    Actor.occupyCell(npc);

    ImpQuest.spawned = true;
    ImpQuest.alternative = Random.Int(2) === 0;

    ImpQuest.given = false;

    let reward: Ring;
    do {
      reward = Generator.randomOf('RING');
    } while (reward.cursed);
    reward.upgradeBy(2);
    reward.cursed = true;
    ImpQuest.reward = reward;
  }

  // 武僧和魔像死的时候调用。
  static process(mob: Mob): void {
    if (
      ImpQuest.spawned &&
      ImpQuest.given &&
      !ImpQuest.completed &&
      (ImpQuest.alternative ? mob instanceof Monk : mob instanceof Golem)
    ) {
      Dungeon.level.drop(new DwarfToken(), mob.pos).dropped();
    }
  }

  static complete(): void {
    ImpQuest.reward = null;
    ImpQuest.completed = true;

    Journal.remove('IMP');
  }

  static isCompleted(): boolean {
    return ImpQuest.completed;
  }

  static takeReward(imp: Imp, tokens: DwarfToken): void {
    const reward = present(ImpQuest.reward, '小恶魔任务的奖励');

    tokens.detachAll(Dungeon.hero.belongings.backpack);

    reward.identify();
    if (reward.doPickUp(Dungeon.hero)) {
      GLog.i(TXT_YOU_NOW_HAVE, reward.name());
    } else {
      Dungeon.level.drop(reward, imp.pos).dropped();
    }

    imp.flee();

    ImpQuest.complete();
  }
}
