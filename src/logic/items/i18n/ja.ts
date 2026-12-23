// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'あなたの荷物は一杯で{item}は入らない。',
    throwPrompt: '投げる場所を選択',
    broken: '使い込んだせいで、{item}が壊れてしまった。',
    goingToBreak: '使い込んだせいで、{item}はもうすぐ壊れそうだ。',
  },
  Amulet: {
    name: 'イェンダーの魔除け',
    info: 'イェンダーの魔除けは起源不明の最も強力なアーティファクトとして知られている。この魔除けは、持ち主が十分に強い意志の力で"説得"することが出来れば、どんな願いでも叶えることができると言われている。',
  },
  Ankh: {
    name: 'アンク',
    info: 'この古代の不死のシンボルは、死後に蘇る能力を与える。復活すると、装備していないアイテムはすべて失われる。',
  },
  ArmorKit: {
    selectArmor: '強化する鎧を選択',
    upgraded: 'あなたは、アーマーキットで {item} を強化した',
    name: 'アーマーキット',
    info: 'この小さなツールと材料キットを使えば、誰でもどんな鎧でも "エピック・アーマー "に作り変えることができる。"エピック・アーマー "は元の鎧の特性はそのままに、着用者のクラスに応じて特別な能力を発揮する。仕立てや革細工、鍛冶の技術は必要ない。',
  },
  Bomb: {
    name: '爆弾',
    killed: '自分の爆弾で死んでしまった...',
    info: '黒色火薬を詰めた小さめの爆弾だ。便利なことに、投げると導火線に自動で火がつく。',
  },
  DewVial: {
    autoDrink: '雫用の瓶は、あなたの傷を癒やして空になった。',
    collected: '露の雫を雫用の瓶に集めた。',
    full: '雫用の瓶は満杯だ！',
    empty: '雫用の瓶は空っぽだ！',
    name: '雫用の瓶',
    info: 'この小さな容器に余分な雫を貯めておけば、後で飲むことができる。小瓶が満杯であれば、死に瀕した時、雫は自動的に消費される。',
  },
  Dewdrop: {
    name: '露の雫',
    info: '澄み切った雫。',
  },
  EquipableItem: {
    unequipCursed: '呪われた {item} は外すことが出来ない！',
  },
  Gold: {
    name: 'ゴールド',
    collect: '金貨を集めて後で商店で使おう。',
    pile: '{amount}枚の金貨の山だ。{hint}',
    one: '金貨が1枚。{hint}',
  },
  Heap: {
    mimic: 'ミミックだ！',
  },
  Honeypot: {
    name: '蜂蜜壺',
    info: 'この小さな蜂蜜壺に蜜はあまり残っていないが、中には金の蜂がいて、離れようとしない。',
  },
  KindOfWeapon: {
    equipCursed: '思わず {item}のグリップを握り締め、身震いした。',
  },
  LloydsBeacon: {
    preventing: '保険標識を使ってここから戻ろうとしたが、強力な魔法のオーラに阻害された！',
    creatures: '保険標識を使ってここから戻ろうとしたが、周囲の生物の超常的なオーラに阻害された。',
    set: '保険標識にうまくこの場所を設定できた。いつでもここに戻れるようになる。',
    info: '保険標識は、一度訪れた場所に戻れる精巧な魔法の装置だ。',
    setAt: '\n\n標識はダンジョンの第{depth}階層のどこかに設定されている。',
    name: '保険標識',
  },
  TomeOfMastery: {
    blinded: 'あなたは盲目なため読むことが出来ない',
    mastery: 'あなたはどちらの道を行く？',
    decideLater: 'あとで決める',
    remastery: '{way}に転向しますか？',
    ok: 'はい、転向します',
    maybeLater: 'また後で',
    remasteryName: '再習熟の学術本',
    name: '習熟の学術本',
    info: 'この使い古された革の本はそれほど分厚くはないが、何となく、そこから多くのことを得られるような気がする。しかし、この本を読むには時間がかかるだろう。',
    chosen: 'あなたは {way}の道を選んだ',
  },
  Torch: {
    name: '松明',
    info: 'このアイテムは悪名高い悪魔の広間を照らす照明として必需品だ。',
  },
  Weightstone: {
    selectWeapon: 'バランスをとる武器を選択',
    fast: 'あなたの {item} を速くするためにバランスをとった',
    accurate: 'あなたの {item} をより正確にするためにバランスをとった',
    choice: 'あなたは {item} の何を重視する？',
    forSpeed: '速さを',
    forAccuracy: '正確さを',
    cancel: 'なにも重視しない',
    name: '重石',
    info: '重石を使うことで、近接武器のバランスを整えて速度や精度を高めることが出来る。',
  },
  Trade: {
    sale: '販売中：{item} - {price}G',
    buy: '{price}gで購入する',
    sell: '{price}gで売る',
    sellOne: '{price}gで1つ売る',
    sellAll: '{price}gで全て売る',
    cancel: 'そのままにする',
    sold: 'あなたは {price}g で {item} を売った',
    bought: 'あなたは {price}g で {item} を買った',
    selectItem: '売却するアイテムを選択',
  },
} satisfies Translation<typeof en, 'ja'>;
