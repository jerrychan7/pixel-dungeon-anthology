// 任务角色的测试共用的场面：在 item-scene 的空地上登记全部的类，职业是战士。

import type { Bundle as StoredBundle } from '@logic/Bundlable';
import type { Question } from '@logic/questions';
import type { ItemScene } from '@logic/testing/item-scene';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Badges } from '@logic/Badges';
import { Ring } from '@logic/items/rings/Ring';
import { Wand } from '@logic/items/wands/Wand';
import { files } from '@logic/outside';
import { answerQuestion } from '@logic/questions';
import { registerAll, storedClasses } from '@logic/register-all';
import { openItemScene } from '@logic/testing/item-scene';
import { registerStored } from '@logic/testing/register-stored';
import { Bundle } from '@platform/Bundle';

export function openNpcScene(seed = 1): ItemScene {
  const scene = openItemScene(seed);
  registerAll();
  registerStored(storedClasses());
  Wand.initWoods();
  Ring.initGems();
  Badges.loadGlobal();
  scene.hero.heroClass = HeroClass.WARRIOR;
  scene.hero.HP = scene.hero.HT = 30;
  return scene;
}

// 把写好的内容转成文字再读回来，和存进文件一样。
export function reload(write: (bundle: StoredBundle) => void): StoredBundle {
  const bundle = files.newBundle();
  write(bundle);
  if (!(bundle instanceof Bundle)) {
    throw new TypeError('files.newBundle() 造的不是平台的容器。');
  }
  const read = Bundle.read(Bundle.write(bundle));
  if (read === null) {
    throw new Error('写出去的内容读不回来。');
  }
  return read;
}

export function lastQuestion(scene: ItemScene): Question {
  const question = scene.view.questions.at(-1);
  if (question === undefined) {
    throw new Error('没有提过问题。');
  }
  return question;
}

export function dialogText(scene: ItemScene): string {
  const question = lastQuestion(scene);
  if (question.kind !== 'dialog') {
    throw new Error(`最后一个问题不是对话，是 ${question.kind}。`);
  }
  return question.text;
}

export function close(scene: ItemScene): void {
  answerQuestion(lastQuestion(scene).id, null);
}
