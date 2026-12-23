// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: 'likdamm',
    info: 'Bollen av likdamm ser inte annorlunda ut än en vanlig dammtuss. Ändå vet du på något sätt att det är bäst att bli av med den så fort som möjligt.',
  },
  DarkGold: {
    name: 'mörk guldmalm',
    info: 'Den här metallen kallas mörk, inte på grund av dess färg (den skiljer sig inte från vanligt guld), utan för att den smälter i dagsljus och blir oanvändbar på ytan.',
  },
  DriedRose: {
    name: 'torkad ros',
    info: 'Rosen torkade för länge sedan, men på något sätt har den behållit alla kronblad.',
  },
  DwarfToken: {
    name: 'dvärgpollett',
    info: 'Många dvärgar och några av deras större skapelser bär på dessa små metallbitar med okänt syfte. Kanske är de smycken eller kanske någon form av ID. Dvärgar är ett märkligt folk.',
  },
  PhantomFish: {
    name: 'fantomfisk',
    invisible: 'Du ser dina händer bli osynliga!',
    info: 'Den här lilla genomskinliga fisken syns knappt i luften. I vattnet blir den i praktiken osynlig.',
  },
  Pickaxe: {
    noVein: 'Det finns ingen åder av mörkt guld i närheten att bryta',
    name: 'hacka',
    info: 'Ett stort och kraftigt verktyg för att bryta sten. Antagligen kan det användas som vapen.',
  },
  RatSkull: {
    name: 'skalle av jätteråtta',
    info: 'Den kunde bli en fin jakttrofé, men den luktar för illa för att hängas på väggen.',
  },
} satisfies Translation<typeof en, 'sv'>;
