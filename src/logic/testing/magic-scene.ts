// 法杖和戒指的测试共用的场面：在 item-scene 的空地上登记法杖和戒指、分好外观。

import type { GameEvent } from '@logic/GameEvent';
import type { Wand } from '@logic/items/wands/Wand';
import type { ItemScene } from '@logic/testing/item-scene';
import { Badges } from '@logic/Badges';
import { fillClassIds } from '@logic/class-ids';
import { fillClasses } from '@logic/classes';
import { Ring } from '@logic/items/rings/Ring';
import { Wand as WandBase } from '@logic/items/wands/Wand';
import { answerQuestion } from '@logic/questions';
import { actorsBlobs } from '@logic/register/actors-blobs';
import { itemsPotions } from '@logic/register/items-potions';
import { itemsScrolls } from '@logic/register/items-scrolls';
import { itemsRings } from '@logic/register/items-rings';
import { itemsWands } from '@logic/register/items-wands';
import { openItemScene } from '@logic/testing/item-scene';
import { finishWait } from '@logic/waits';

export function openMagicScene(seed = 1): ItemScene {
  const scene = openItemScene(seed);
  fillClasses({ ...itemsRings.classes(), ...itemsWands.classes() });
  fillClassIds([
    ...actorsBlobs.stored(),
    ...itemsScrolls.stored(),
    ...itemsPotions.stored(),
    ...itemsRings.stored(),
    ...itemsWands.stored(),
  ]);
  itemsRings.register();
  itemsWands.register();
  Ring.initGems();
  WandBase.initWoods();
  Badges.loadGlobal();
  return scene;
}

// 把画面还没交还的等待按发出的先后都交还掉。
export function finishWaits(events: readonly GameEvent[]): void {
  for (const event of events) {
    if ('wait' in event && event.wait !== undefined) {
      finishWait(event.wait);
    }
  }
}

// 放进背包，选 ZAP，回答目标格子。不交还飞弹的等待。
export function aim(scene: ItemScene, wand: Wand, cell: number | null): void {
  if (!scene.hero.belongings.backpack.items.includes(wand)) {
    wand.collect(scene.hero.belongings.backpack);
  }
  wand.execute(scene.hero, 'ZAP');
  const question = scene.view.questions.at(-1);
  if (question === undefined) {
    throw new Error('没有请玩家选格子。');
  }
  scene.view.events.length = 0;
  scene.logs.length = 0;
  answerQuestion(question.id, cell === null ? null : { cell });
}

export function zap(scene: ItemScene, wand: Wand, cell: number): void {
  aim(scene, wand, cell);
  finishWaits(scene.view.events);
}
