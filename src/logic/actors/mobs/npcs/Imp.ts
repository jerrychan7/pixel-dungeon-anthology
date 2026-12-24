// 对应 [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#Imp,TXT_GOLEMS1,TXT_MONKS1,TXT_GOLEMS2,TXT_MONKS2,TXT_CYA,TXT_HEY,seenBefore,act,defenseSkill,defenseVerb,damage,add,reset,interact,tell,flee,description,Quest,alternative,spawned,given,completed,reward,NODE,ALTERNATIVE,SPAWNED,GIVEN,COMPLETED,REWARD,storeInBundle,restoreFromBundle,spawn,process,complete,isCompleted)和 [WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#TXT_MESSAGE,TXT_REWARD,WndImp,takeReward) 里领奖的规则。
// 1.9.2a 的改动见 [WndImp.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndImp.java#WndImp,onSelect)：窗口改成任务窗口的样子，领奖只拿走一个矮人徽记。
// 第三方钉住的提交里 onSelect 仍拿走全部徽记，这一点以官方安装包为准。

import { capitalizeShown } from '@shared/i18n';
import { t } from '@logic/actors/mobs/npcs/i18n';
import { t as heroText } from '@logic/actors/hero/i18n';
import type { Buff } from '@logic/actors/buffs/Buff';
import type { Char } from '@logic/actors/Char';
import type { Mob } from '@logic/actors/mobs/Mob';
import type { Bundle } from '@logic/Bundlable';
import type { RegularLevel } from '@logic/levels/RegularLevel';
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

const NODE = 'demon';

const ALTERNATIVE = 'alternative';
const SPAWNED = 'spawned';
const GIVEN = 'given';
const COMPLETED = 'completed';
const REWARD = 'reward';

const NAME = () => t('Imp.name');

export class Imp extends NPC {
  private seenBefore = false;

  constructor() {
    super();
    this.nameText = NAME;
    this.spriteId = 'ImpSprite';
  }

  override act(): boolean {
    if (!ImpQuest.given && at(Dungeon.visible, this.pos)) {
      if (!this.seenBefore) {
        this.yell(() => t('Imp.hey', { hero: Dungeon.hero.className() }));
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
    return t('Imp.defenseVerb');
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
        this.tell(ImpQuest.alternative ? t('Imp.monks2') : t('Imp.golems2'));
      }
    } else {
      this.tell(ImpQuest.alternative ? t('Imp.monks1') : t('Imp.golems1'));
      ImpQuest.given = true;
      ImpQuest.completed = false;

      Journal.add('IMP');
    }
  }

  private tell(text: string): void {
    ask(
      {
        kind: 'dialog',
        icon: { char: this.look() },
        title: capitalizeShown(this.name),
        text,
        options: [],
        closable: true,
      },
      () => {
        // 只是说话，关掉就算了。
      },
    );
  }

  // 原版的 new WndImp(this, tokens)，和别的任务窗口一样用角色的图和名字。
  private offerReward(tokens: DwarfToken): void {
    ask(
      {
        kind: 'dialog',
        icon: { char: this.look() },
        title: capitalizeShown(this.name),
        text: t('Imp.message'),
        options: [{ label: t('Imp.reward'), enabled: true }],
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
    this.yell(() => t('Imp.cya', { hero: Dungeon.hero.className() }));

    this.destroy();
    this.sprite.die();
  }

  override description(): string {
    return t('Imp.desc');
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

    // 和 1.9.1 不同：官方 1.9.2a 调用的是 detach，只拿走一个徽记，其余留在背包里。
    tokens.detach(Dungeon.hero.belongings.backpack);

    reward.identify();
    if (reward.doPickUp(Dungeon.hero)) {
      GLog.i(() => heroText('Hero.youNowHave', { item: reward.name() }));
    } else {
      Dungeon.level.drop(reward, imp.pos).dropped();
    }

    imp.flee();

    ImpQuest.complete();
  }
}
