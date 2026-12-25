import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: '見た目の候補',
  scrollLooks: 'ルーン文字の候補',
  drinking: '飲んだとき',
  throwing: '投げたとき',
  reading: '読んだとき',
  where: '入手方法',
  potionShare: 'ランダムなポーションでの割合',
  scrollShare: 'ランダムな巻物での割合',
  notRandom: 'ランダムには出ない',
  notSold: '非売品',
  startKnown: '最初から識別している職業：{classes}',
  region: '階',
  count: '個数',
  average: '平均',
  quota: '地域ごとに割り当てられる数（一回のプレイ全体で数える）：',
  lost: '{depth}階では割り当てられた分が置かれないので、その分は失われる。',
  inShop: 'どの店でも少なくとも{n}個売っている。',
  inRoom: '{room}がある階には、このポーションも一つ置かれる。',
  brew: '{pot}：次の種を{n}個入れると、{chance}の確率でこのポーションができる：{seed}',
  brewOne:
    '{pot}：{seed}を一個と、ほかの種を{others}個入れると、{chance}の確率でこのポーションができる。',
  fromWell: '{from}を{well}に投げ込むと、これが手に入る。',
  fromAltar: 'この部屋で十分な数の生き物を生贄に捧げた報酬：{room}',
  noHealing: '「{challenge}」の挑戦では、これはゴールドに置き換わる。',
  potionRandom:
    'どの色がどのポーションかはプレイごとに入れ替わる。識別するまで、ポーションは色の名前で呼ばれる。',
  potionUnknownPrice: '未識別のポーションの値段はすべて同じ：',
  potionThrowRule:
    '投げたポーションは落ちた場所で割れる。ただし、井戸や奈落では割れない。自分の足元に投げるのは、飲むのと同じだ。',
  potionAsk:
    '識別済みなら、次のポーションはゲームが事前に確認する。飲む場合：{harmful}。投げる場合：{helpful}。',
  potionWell:
    '{well}にポーションを投げ込むと、別のポーションになって出てくる。例外として、{strength}と{might}はどちらも{might}になる。',
  healDrink: '体力が全回復し、次の状態が解ける：{effects}',
  expDrink: 'レベルが{n}上がる。',
  strengthDrink: '力が永久に{n}上がる。',
  mightDrink: '力が永久に{str}、最大体力が永久に{hp}上がる。',
  buffDrink: '{turns}ターンの間、{effect}の状態になる。',
  invisibilityEnds:
    '視界に敵がいるときに、近接攻撃をする、杖を振る、巻物を読む、または戦士の鎧で跳躍すると解除される。投擲武器を投げても解除されない。',
  noEffectThrown:
    '次のポーションは、自分の足元以外に投げると割れるだけで、誰にも効果がなく、未識別のままになる：{list}',
  breaksInSight: '次のポーションは、割れるところを見ると識別される：{list}',
  asDrunk: '次のポーションは、飲むと自分の足元で割ったことになる：{list}',
  gasSpread:
    '広がるガスを放出する。開けた場所では最大{tiles}マスを覆い、約{turns}ターンで消える。壁があるとどちらも変わる。',
  toxicHurts:
    'ガスの中にいるキャラクター（あなたも含む）は、無効でない限り毎ターンダメージを受ける。ダメージは最大体力が高いほど、階が深いほど大きい：',
  maxHealth: '最大体力{n}',
  paralyses:
    'ガスの中にいるキャラクター（あなたも含む）は、無効でない限り{effect}の状態になり、ガスから出た後も{turns}ターン続く。ダメージを受けると早く解けることがある。',
  gasesCancel:
    '{toxic}から出たガスは、重なった場所で、{paralytic}から出たより薄いガスを消す。このとき自分は薄くならない。',
  flameBreaks:
    'そのマスに火をつける。燃えるものがない場合、炎は{turns}ターン続く。炎は草や扉など、隣の燃えやすいものに広がる。',
  burningDoes:
    '炎の中にいるキャラクターは、無効でない限り{effect}の状態になり、最大{turns}ターンの間、毎ターン{damage}ダメージを受ける。浮遊していない限り、水に入ると消える。自分が燃えている間は、背嚢に直接入っている巻物が燃えてしまうことがある。',
  frostBreaks: '{reach}マス以内（壁は越えない）を凍らせ、そこの炎を消す。',
  frozenDoes:
    'そこにいるキャラクター（あなたも含む）は、無効でない限り{turns}ターンの間{effect}の状態になり、行動できない。ダメージを受けると解ける。燃焼も消える。',
  purityClears:
    '{reach}マス以内にある、{toxic}と{paralytic}から出たガスを取り除く。取り除くガスがあった場合か、あなたがその範囲内にいる場合にだけ識別される。',
  scrollRandom: 'どのルーン文字がどの巻物かはプレイごとに入れ替わる。{wipe}はいつも同じ見た目だ。',
  scrollUnknownPrice: '未識別の巻物の値段はすべて同じ：',
  scrollRule:
    '巻物を読むと一ターン消費し、その巻物が識別される（{mirror}は、{image}が一体でも現れた場合だけ）。盲目の間は読めない。',
  scrollBurns:
    '{wipe}を除き、地面に置かれた巻物は炎で燃える。{holder}に入れた巻物は、自分が燃えても無事だ。',
  scrollChallenge:
    '「{challenge}」の挑戦では、{upgrade}と{wipe}を除き、巻物はゴールドに置き換わる。',
  identifyRead: 'アイテムを一つ選んで識別する。',
  mappingRead: '隠し扉や罠も含め、この階全体が明らかになる。',
  rechargeRead: '持っているすべての杖のチャージが満タンになる。',
  uncurseRead:
    '装備している物と、背嚢に直接入っている物（中のバッグの中身は除く）の呪いが解ける。{effect}の状態も解ける。',
  teleportRead: 'この階のランダムな場所に転移する。',
  teleportFails: '次の階では移動せず、巻物は消費される：{floors}',
  challengeRead:
    'この階のモンスターがあなたの居場所を知って向かってきて、すべての{mimic}が正体を現す。さらに、視界内のモンスターは、あなたから離れているマス数と同じターン数の間、{effect}の状態になる。',
  terrorRead:
    '視界内のモンスターは{effect}の状態になり、{turns}ターンの間あなたから逃げる。最初の一ターンより後にダメージを受けると解ける。',
  lullabyRead: '視界内のモンスターは眠り、何かに起こされるまで目を覚まさない。',
  psionicRead:
    '視界内のモンスターはダメージを受け、{target}ターンの間{effect}の状態になる。あなたも{hero}ターンの間、同じ状態になる。',
  psionicDamage: 'ダメージはモンスターの最大体力で変わる：',
  mirrorRead:
    '隣接する空いたマスに、あなたの{image}を最大{images}体作り出す。{image}は一体ずつあなたから滑り出て、自分に見えているモンスターと戦う。',
  mirrorImage:
    'それぞれ体力は{health}で、自分の攻撃が一回当たると消える。命中値はあなたと同じで、ダメージは現れたときに一度決まった値を使う。{toxic}から出たガスと{burning}では傷つかない。',
  upgradeRead:
    'アイテムを一つ選ぶ。強化値が{n}上がり、呪いも解ける。壊れたアイテムは強化値が上がらず、代わりに修復される。',
  enchantRead: '武器か鎧を一つ選ぶ。ランダムなエンチャントか刻印が付き、呪いが解け、修復される。',
  wipeRead:
    'ボスを除き、この階の生き物を倒す。依頼主や小売店主も死ぬ。経験値とドロップは通常どおりだ。',
  wipeShop: '売り物は無料になり、すべての{mimic}の宝箱は普通のアイテムの山になる。',
  wipeBurns:
    '背嚢に直接入っている状態であなたが燃え、炎がこの巻物を選ぶと、{chance}の確率で燃える。',
  wipeBag: 'ほかの巻物と同じく{holder}に入り、そこでは自分が燃えても炎が届かない。',
  shopkeeper: '{shopkeeper}が視界にいるときに次の巻物を読むと、店主は去り、商品も消える：{list}',
  unaffected: '効果がない相手：{list}',
  resisted: '耐性でダメージが軽減されることがある相手：{list}',
  whenDrunk: '飲んだとき',
  inFrost: '凍結する範囲内',
  rageCondition: '視界内のモンスター（ターン数は距離のマス数と同じ）',
  onEnemies: '視界内のモンスター',
  onYou: '読んだ本人',
  shopOnFloors: '店の価格（{floors}階）',
  immunityBlocks: '無効の間は、{gas}から出たガスでダメージを受けず、次の状態にもならない：{list}',
  images: '次の巻物は、視界内にいるあなたの{image}にも影響する：{list}',
  deaf: '次のモンスターは向かってこない：{list}',
  wipeSkeleton: '{skeleton}は死ぬときにやはり破裂し、あなたがダメージを受けることがある。',
  noneChance: '一つもない確率',
  shopRandomPotions: 'どの店でも、ほかにランダムなポーションを{n}個売っている。',
  shopRandomScrolls: 'どの店でも、ほかにランダムな巻物を{n}枚売っている。',
  laboratory: '{room}にはポーションが{n}個置かれる。その階に割り当てられた分が含まれることもある。',
  library: '{room}には巻物が{n}枚置かれる。その階に割り当てられた分が含まれることもある。',
  brewQuest:
    '{seed}は、{wandmaker}のクエストの一つで求められる品だ。調合に使うと、そのクエストは達成できなくなる。',
  brewMore:
    '{n}個を超える種の束を一度に{pot}に入れると、すべて使ってポーションが一つだけできる。ランダムなポーションになる確率は種の数分の一なので、種が多いほど、種に対応するポーションができやすい。',
  foundNone: '{depth}階には一つもない。',
  frozenElemental: '{elemental}は、凍った瞬間に{damage}ダメージも受ける。',
  pickRule:
    '次の巻物は、アイテムを一つ選ぶ必要がある：{list}。未識別の巻物で選ぶのをやめて確定すると、巻物は消費され、ターンも経過する。識別済みの巻物は背嚢に戻り、ターンは経過しない。',
  mindVisionRule:
    '{effect}の状態の間、次の巻物では、この階のすべてのモンスターと{shopkeeper}が視界内にいる扱いになる：{list}',
  rageMeans:
    '{effect}の状態でも、目が見えなくなるわけではない。影響は、移動するときに罠などの危険なマスを避けなくなることだけだ。',
  labFloors: '{floors}階には{room}があることが多い。',
  foundSplit: '実験室がよくある通常の階で約{lab}、そのほかの通常の階で約{other}',
  foundEven: '通常の階で約{chance}',
  quotaFloorTitle: '割り当て分の一つがその階に置かれる確率：',
  upgradeMayStrip:
    'エンチャントや刻印のあるアイテムを強化すると、それが消えることがある。確率は{page}',
  potionRulesTitle: 'ポーション共通のルール',
  scrollRulesTitle: '巻物共通のルール',
  potionRiskTitle: '未識別のポーションを飲むと',
  scrollRiskTitle: '未識別の巻物を読むと',
  riskWhat: '起こること',
  riskShare: '割合',
  potionRiskNote:
    '割合はランダムに生成されるポーションの中でのもので、{strength}などの割り当て分は含まない。識別済みの種類は未識別のポーションの中身ではありえないので、割合は変わってくる。',
  scrollRiskNote:
    '割合はランダムに生成される巻物の中でのもので、{upgrade}などの割り当て分は含まない。行どうしには重なりがある。識別済みの種類は未識別の巻物の中身ではありえないので、割合は変わってくる。',
  riskToxic: '足元に毒ガスが出る：{potion}',
  riskParalytic: '足元に麻痺ガスが出る：{potion}',
  riskFlame: '自分に火がつく：{potion}',
  riskFrost: '自分が凍る：{potion}',
  riskSafe: '害はない',
  riskChallenge: 'この階のモンスターが向かってくる：{scroll}',
  riskBlind: '自分が盲目の状態になる（視界内のモンスターはダメージを受ける）：{scroll}',
  riskTeleport: 'この階の別の場所に飛ばされる：{scroll}',
  riskPick: 'アイテムの選択を求められ、やめて確定すると無駄になる：{scroll}',
  riskShop: '視界内の小売店主が去り、商品が消える：{scroll}',
  inGas: 'そのガスの中',
  inFire: 'それが起こした炎の中',
  ordinaryFloors: '通常の階とは、ボスの階でも店のある階でもない階のことだ。',
  potionShopkeeper: '次のポーションを{shopkeeper}に当てて割ると、店主は去り、商品も消える：{list}',
} satisfies WikiTranslation<typeof en>;
