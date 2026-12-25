import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: '四つの職業の比較',
  classColumn: '職業',
  health: '体力',
  strength: '力',
  weapon: '武器',
  carried: 'その他の持ち物',
  quickslot: 'クイックスロット',
  known: '最初から識別',
  unlock: '解放条件',
  none: 'なし',
  always: '最初から',
  unlockShort: '{boss}を倒した後',
  quantity: '{item}×{n}',
  common:
    'どの職業も、{armor}（装備済み）、{food}一つ、{keyring}も持って始まる。最初の装備はすべて識別済み。',
  unlockHuntress:
    '{huntress}は最初は使えない。どのプレイ、どの職業でもよいので、{boss}（{depth}階）を一度倒すと解放される。',
  traits: '職業の特性',
  quoted: '「{text}」',
  warrior1: '最初の力は{str}。他の職業は{base}。',
  warrior2: '{sword}は鍛え直せる。詳しくは{upgrading}。',
  warrior3:
    '投げるときの命中値は、武器に必要な力が{points}多いものとして計算する。ダメージと投げるのにかかる時間は変わらない。',
  warrior4: 'どの食べ物でも、食べると体力も最大{heal}回復する。',
  warrior5: '{potion}は最初から識別されている。',
  mage1: '{wand}はエンチャント解除できる。詳しくは{upgrading}。',
  mage2:
    '魔術師のリチャージが早くなるのは、強化した杖だけ。チャージ一回分にかかる時間は、{base}ターンを「杖の強化値に一を足した数」の平方根で割った値になる。強化していない杖は、最初の杖も含めて、他の職業とまったく同じ速さでリチャージする。ゲームの説明にはこの条件が書かれていない。壊れた杖は強化していないものとして扱う。',
  chargeLevel: '杖の強化値',
  chargeMage: '魔術師：一チャージのターン数',
  chargeOther: '他の職業',
  mage3:
    'どの食べ物でも、食べると持っている杖それぞれのチャージが{charge}回復する（装備中の杖も背嚢の中の杖も）。',
  mage4: '杖を武器として装備できるのは魔術師だけ。必要な力はない。近接ダメージは{wands}を参照。',
  mage5: '{scroll}は最初から識別されている。',
  rogue1: '最初の指輪は{ring}+{level}で、すでに装備している。',
  rogue2: '種類が未識別の指輪を装備すると、種類は分かるが、強化値は分からない。',
  rogue3:
    '着ている鎧に必要な力を超える力一ポイントごとに、回避値が{bonus}上がる。どの鎧でも効果があり、軽い鎧ほど余った力が多くなるだけ。ゲームの説明は軽い鎧にしか触れていない。',
  rogue4:
    '歩いている間に隠されたマスに気づく確率が高い。レベル{first}で{low}、レベル{last}以降で{high}（他の職業は{otherLow}と{otherHigh}）。セーブしたゲームを読み込んだ後は、レベル{first}として計算される。詳しくは{noticing}。',
  rogue5: '空腹度が上がる間隔は、{other}ターンごとではなく{rogue}ターンごと。詳しくは{hunger}。',
  rogue6: '{scroll}は最初から識別されている。',
  huntress1: '最初の体力は{base}ではなく{health}。',
  huntress2: '{boomerang}は投げると戻ってくる。他の投擲武器と違い、強化もできる。',
  huntress3:
    '過剰な力でダメージが増えるのは投擲武器で、近接武器は増えない（他の職業とは逆）。また、投げるときの命中値と速さは、武器に必要な力が{points}少ないものとして計算する。',
  huntress4:
    '露の雫の回復量が{extra}多い。{first}階から{every}階では{near}、{from}階以降では{far}回復する（他の職業は{otherNear}と{otherFar}）。',
  huntress5: 'ちょうど{distance}マス離れたモンスターは、壁越しでも見える。',
  throwEquip: '{rogue}と{huntress}は、投擲武器を武器欄に装備することもできる。他の職業はできない。',
  armorTitle: '職業の能力',
  armorFrom: 'この能力は{armor}に備わっている。',
  subclassTitle: 'サブクラスと習熟の学術本',
  tomeWhere:
    'サブクラスは{tome}を読むと得られる。職業ごとに二つの中から選ぶ。この本は、下に書く例外を除き、{depth}階のボスの{tengu}が落とす。',
  tomeBadge: '学術本を初めて拾うと、その職業の習熟のバッジを獲得する。',
  choices: 'サブクラス：{first}、{second}。',
  gladiator:
    '近接武器の命中だけを数える（素手、杖、投擲武器は数えない）。連続{from}回目の命中から、防御力を引いた後のダメージの一定割合が追加される。最初は{bonus}で、その後は命中一回ごとにさらに{step}増える。次の命中が遅すぎるとコンボは途切れる。詳しくは{combo}。',
  berserkerFury:
    '体力を失った後、残りが最大体力の{share}以下なら{fury}の状態になる。近接武器、素手、投擲武器のダメージが×{factor}になり、体力が{share}を上回るまで続く。体力が{share}以下のときにこのサブクラスを選んだ場合や、英雄の跳躍で体力を支払ってそこまで減った場合も、この状態になる。',
  berserkerSpeed:
    '周囲のマスにいるキャラクターが{from}体以上だと、近接攻撃が速くなる。味方も数える（ゲームの説明では敵）。かかる時間は、{from}体で{two}短くなり、一体増えるごとにさらに{each}短くなり、周囲の八マスすべてが埋まると{eight}短くなる。投げるときは変わらない。詳しくは{speed}。',
  warlock:
    '経験値を得るたびに発動する（{experience}で得た場合も含む）。ゲームの説明では敵を倒した後となっているが、経験値が得られない撃破では何も起きない。体力の回復量は{first}階から{every}階で{min}、その後は{every}階ごとに{step}増え、{from}階以降は{max}。さらに空腹度が{hunger}ターン分戻る。',
  battlemage:
    '武器欄に杖が必要。ダメージを与える命中は、まずその杖のチャージを{charge}回復し、次にその時点のチャージ数をダメージに加える。加わる量は、空の杖の{empty}から、杖の最大チャージ数まで（最初の杖は{cap}、強化すると最大{most}）。チャージが満タンの杖はチャージが増えず、強化した杖なら耐久度が一減る。',
  battlemageMark: '投げて当てたときも、{sniper}と同じように標的に印をつける。',
  assassin:
    '近接攻撃（素手を含む）と投擲武器は、まだあなたに気づいていないモンスターに追加ダメージを与える。一撃が重いほど追加が大きくなることがある。たとえば本来{damage}ダメージの一撃には、{min}から{max}が追加される。杖を振る攻撃には加わらない。また、{exempt}はこの追加ダメージを受けない。詳しくは{surprise}。',
  freerunnerSpeed:
    '飢餓の状態でなく、力が鎧に必要な力に足りていれば、移動速度が通常の{speed}倍になる。',
  freerunnerEvasion:
    '同じ条件で、どこかへ移動している途中（攻撃や拾うために近づく場合を含む）は回避値が×{evasion}になる。攻撃を受けると移動が止まり、もう一度歩くまで効果がなくなる。立ち止まっているときや、その場から攻撃するときは効果がない。',
  sniper:
    '投擲武器は標的の防御力を無視する。投げて当てると、その武器の通常の攻撃時間の{mark}倍の間、標的に印がつく。次に投げる相手が印のついた標的なら、通常の{half}の時間で済む。次にどのキャラクターに投げても、古い印は使い切られる。近接攻撃（スペクトルブレードを含む）には何の効果もない。',
  wardenBark:
    '高い草や植物に踏み込むと{barkskin}の状態になる。強さは最大体力の三分の一（端数切り捨て）で、防御力に加わり、毎ターン一ずつ下がる。',
  wardenLoot:
    '植物が発動すると、発動させたのが誰や何であっても、種（{seed}）と露の雫（{dew}）が残ることがある。高い草から余分に何かが出ることはない。',
  allTitle: '全ヒーロー共通',
  growth:
    'レベルが一上がるごとに、最大体力、命中値、回避値が上がる。力は上がらない。上がる量と各レベルに必要な経験値は{levels}を参照。',
  cap: 'レベルに上限はない。レベル{limit}を超えると、どのモンスターからも経験値を得られなくなるが、{experience}ではレベルが上がる。',
  searching:
    '探索は{distance}マス先まで調べ、そこに隠されたものを必ず見つける。何も見つからなければ{turns}ターンかかる。何か見つかった場合は{long}ターンかかることがある。その確率はレベル{first}で{low}、レベル{last}以降で{high}（{rogue}は{rogueLow}と{rogueHigh}）。{ring}で範囲が変わる。歩いている間に気づく場合は{noticing}を参照。',
  regeneration:
    '飢餓の状態でなければ、{turns}ターンごとに体力が{health}回復する。詳しくは{regen}。',
  strengthLinks: '力：{potion}で上がる。影響は{short}と{damage}を参照。',
  lowStrength: '力が足りない場合',
  spareStrength: 'あなたのダメージ',
  comboLink: 'コンボ表',
  armorShared: '職業の能力の共通ルール',
  armorKit: '職業専用の鎧は、{king}（{depth}階）が落とす{kit}で作る。',
  upgradingSection: '「Upgrading items」',
  noticingSection: '「Noticing hidden things」',
  levelsSection: '「Experience and hero levels」',
  wandsLink: '杖のページ',
} satisfies WikiTranslation<typeof en>;
