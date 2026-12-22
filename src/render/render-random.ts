// 画面共用的随机数实例。逻辑有自己的实例，两边不能共用，否则粒子和镜头震动会消耗逻辑的随机数。

import { Random } from '@platform/Random';

// 每次调用时才读 Math.random，测试替换它才有效。
export const renderRandom = new Random(() => Math.random());
