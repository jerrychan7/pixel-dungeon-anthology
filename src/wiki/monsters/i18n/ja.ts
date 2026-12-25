import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer: '倒したモンスターは時間をかけて補充され、夜はより速い。詳しくは{page}。',
  introHit:
    '命中率は、何も装備していない戦士で、レベルが記載の階の数と同じ場合の値。あなたに気づいていないモンスターは回避できない。',
  introResist:
    '耐性のある原因から受けるダメージは、ゼロから本来の値までのランダムな値になる。無効なモンスターは、その原因からダメージを受けず、対応する状態にもならない。',
  introLevel:
    '経験値の後に示すレベルは、経験値がもらえるヒーローの最高レベル。ヒーローがそのレベルを{n}より多く上回ると、通常のドロップもなくなる。',
  monster: 'モンスター',
  variantTag: 'レアモンスター',
  rangedTag: '遠距離',
  byWeapon: '武器次第',
  notSpawned: '各階の通常の出現には含まれない。出会う方法は各項目に記載。',
  hitAgainst:
    '命中率は、何も装備していない戦士で、レベルがそのモンスターがよく現れ始める階の数と同じ場合の値。階は各項目に記載。',
  meleeDamage: '近接ダメージ',
  attackTime: '攻撃一回のターン数',
  speed: '移動速度',
  speedValue: 'ヒーローの{n}倍',
  flying: '飛行',
  yes: 'あり',
  resists: '耐性',
  immune: '無効',
  experienceValue: '{n}（ヒーローのレベル{level}まで）',
  none: 'なし',
  byDepth: '階ごとの値',
  weapon: '武器',
  accuracy: '命中値',
  anyScroll: 'ランダムな巻物',
  anyPotion: 'ランダムなポーション',
  anyWeapon: 'ランダムな武器',
  gold: '{n}ゴールド',
  variant:
    '{base}の代わりに現れるレアモンスター。階に入った後に現れるモンスターの中にだけ出る。現れるはずの{base}は、一体ごとに{chance}の確率でこれに置き換わる。',
  hasVariant: 'レアモンスター：{variant}。',
  bleed:
    '攻撃が当たるたびに、{chance}の確率で{effect}の状態にする。その強さは当たった攻撃のダメージと同じ。',
  steal:
    '何も持っていないときに攻撃が当たると、あなたが装備していない物を盗んで逃げる。重ねたアイテムはまとめて、バッグは中身ごと持っていく。倒すと盗んだ物を落とす。',
  fleeGold: '逃げている間は、武器で攻撃を受けるたびに{n}ゴールドを落とす。',
  blind: '盗みが成功すると、あなたを{turns}ターン{effect}の状態にもする。',
  batHeal: '与えたダメージと同じだけ、最大体力まで回復する。',
  enraged:
    '体力が{health}を下回ると凶暴化し、与えるダメージが{damage}になる。凶暴化するときに一ターン消費する。',
  poison:
    '攻撃が当たるたびに、{chance}の確率で{turns}ターン{effect}の状態にする。その後は、効果が切れるか追い詰められるまで、後ろに蜘蛛の巣を張りながら退く。',
  burn: '攻撃が当たるたびに、{chance}の確率で最大{burn}ターン{effect}の状態にする。それより早く消えることもあり、あなたの体力が少ないほど消えやすい。水に入ると消える。',
  frost: '凍結させると{damage}ダメージを与える。',
  disarm:
    '攻撃が当たるたびに、{chance}の確率であなたの武器を足元の床に叩き落とす。{knuckles}と呪われた武器は落ちない。',
  paralyse: '攻撃が当たるたびに、{chance}の確率で{turns}ターン{effect}の状態にする。',
  charm:
    '攻撃が当たるたびに、{chance}の確率で{turns}ターン{effect}の状態にする。解けるまで、このモンスターには近接攻撃ができない。投擲武器と杖は通常どおり使える。',
  blink:
    '目的地が見えていて、{n}マスより遠いときは、歩かずにそこへ転移する。転移には時間がかからないので、すぐに攻撃できる。次に転移するには、{steps}歩歩く必要がある。',
  keepAway: '隣接するマスは攻撃できない。離れた所から撃ち、あなたから遠ざかる。',
  cripple: '攻撃が当たるたびに、{chance}の確率で{turns}ターン{effect}の状態にする。',
  splash:
    '武器で攻撃を当てると酸が跳ね返り、あなたはゼロから当てた攻撃のダメージ分までのダメージを受ける。',
  gas: '武器で攻撃を当てるたびに、麻痺ガスを出す。',
  explosion:
    '死ぬと破裂し、あなたを含め隣接する全員に{damage}ダメージを与える。防御力で一部を防げる。',
  split:
    '武器の攻撃で倒れず、瀕死にもならなかったとき、隣に空いたマスがあれば二体に分裂し、残りの体力を分け合う。{burning}と{poison}の状態は引き継がれる。',
  shamanZap:
    '離れた所からは稲妻を放つ。{damage}ダメージ（あなたが水の中にいると{wet}）で防御力を無視し、一回に{time}ターンかかり、命中率は{hit}。隣接していると稲妻は使わず、近接攻撃だけをする。',
  warlockZap:
    '離れた所からはシャドウボルトを放つ。{damage}ダメージで防御力を無視し、一回に{time}ターンかかり、命中率は{hit}。隣接していると近接攻撃だけをする。',
  weaken: '魔法弾が当たると、{chance}の確率で{turns}ターン{effect}の状態にする。',
  gaze: '攻撃はデスゲイズだけ。{damage}ダメージで防御力を無視し、一回に{time}ターンかかり、命中率は{hit}。光線は直線上の全員に当たることがあり、他のモンスターやキャラクターも含まれる。',
  curse:
    '行動するたびに体力が{n}回復する。攻撃中や立ち止まっている間は毎ターンだが、歩いている間は{turns}ターンごとになる。攻撃が当たると、後ろのマスが空いていれば、あなたを一マス押し戻す。倒すと、代わりに{ghost}が戻ってくる。',
  mimicGold: '攻撃が当たるたびに、{chance}の確率で所持金の{share}を床に叩き落とす。',
  statueHit:
    'ダメージを受けるか、{terror}か{amok}の状態になるか、{lullaby}で眠らされるまで動かない。ダメージ、攻撃速度、命中値は、持っているエンチャント付きの武器で決まる。',
  whereStatue: '{room}に立っている。',
  wherePiranha: '{room}の水の中にすみ、水から出ると死ぬ。',
  whereWraith:
    '墓を開けると、あなたの上下左右の空いたマスに一体ずつ現れる。呪われたアイテムが入った遺体からは、その場に一体現れる。',
  whereMimic:
    '一部の宝箱はミミックになっている。{from}階以降の通常の宝箱、{treasury}の一部の宝箱（{first}階でも出る）、{king}階の{ratKing}の一つが該当する。倒すと宝箱の中身を落とす。',
  whereFetid:
    '{ghost}の{skull}を取ってくるクエストを引き受けた後、その階で次に{rat}、{gnoll}、{crab}のいずれかを倒すと現れる。',
  whereCurse: '{ghost}の呪いを解くのを引き受けると、幽霊に代わって現れる。',
  ifLevel: 'ヒーローがレベル{level}以下のとき',
  ifSkeletonWeapon: 'ヒーローがレベル{level}以下のとき',
  ifStatueWeapon: '持っていた武器',
  ifRose:
    '{ghost}の{rose}を取ってくるクエスト中のみ。最初の一体で落とす確率で、以後は上がっていき、いずれ必ず落とす',
  ifImp: 'このモンスターを倒す{imp}のクエスト中のみ',
  onHit: '攻撃が当たったとき',
  source: {
    Electricity: '電撃（{wand}、{shock}、{potential}、{trap}）',
    ToxicGas: '毒ガス',
    Sleep: '魔法の眠り',
  },
  aboutFigures: '数値について',
  introDuration: '持続ターン数は{ring}がない場合の値。この指輪で短くなるものもある。',
  statueDrop: '持っていた武器を落とす（確率は上の表）。',
  ifSkull: '{ghost}の{skull}を取ってくるクエスト中のみ。このモンスターはそのときしか現れない',
  statueTable:
    '表は強化していない武器の値。生ける彫像は{chance}の確率で強化された武器を持ち、その場合はダメージが増える。値は、それまでに{potion}が{count}個出現した前提。',
  betweenRows: '一部の階だけを掲載。ほかの階は前後の行に近い値。',
  healthStep: '階が一つ深くなるごとに、体力が{n}増える。',
  pieces: '{n}個',
  enchantEffect: '{name}のエンチャント効果',
  hitRow: '命中率',
  hitValue: '{depth}階：あなたへの命中率{hitsYou}、あなたの命中率{youHit}',
  floors: '出現する階',
  sameAsBase: 'ここに載っていない点は{base}と同じ。',
  sameDrops: 'ドロップは{base}と同じ。',
  skeletonWeapon:
    '何回か抽選して、強化値が最も低い武器が残る。必要な力があなたの力に近いほど出やすい。値は、それまでに{potion}が{count}個出現した前提。',
  splitChance: '{times}回分裂した蝿の大群が{potion}を落とす確率は、順に{list}。',
} satisfies WikiTranslation<typeof en>;
