// 登记 actors.hero 包里会存进存档的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。
// 登记表里的 Hero 由 register-all.ts 直接填。

import type { PackageClasses } from '@logic/register-all';
import { Hero } from '@logic/actors/hero/Hero';

export const actorsHero = {
  classes: () => ({}),
  stored: () => [{ id: 'actors.hero.Hero', restorable: true, cl: Hero }],
  register: () => {
    // 这个包没有要登记子类的父类。
  },
} satisfies PackageClasses;
