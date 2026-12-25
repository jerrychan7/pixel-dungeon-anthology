<!-- en: f7bc77697729 -->
## 奇襲と扉 {#surprise}

{rules}

- あなたに気づいていないモンスターは回避しないので、攻撃は必ず命中する（[奇襲](page:mechanics/combat#surprise)）。眠っているモンスターも同じ。
- 閉じている扉は視界を遮る。

{advice}

- モンスターが追ってきたら、閉じている扉のすぐ脇で待とう。通り抜けてくる時点ではまだあなたが見えていないので、その一撃は[必ず当たる](page:mechanics/combat#surprise)。速いモンスター（{actors.mobs.Crab}、{actors.mobs.Bat}）には、先に見られることがある。
- 眠っているモンスターには、離れた場所から何かを投げよう。[気づいていないモンスターは回避しない](page:mechanics/combat#surprise)。{items.rings.RingOfShadows}をつけているか、浮遊しているか、不可視でない限り、歩いて近づくと必ず目を覚ます。目覚めるのに一ターンかかるので先に攻撃できるが、相手は回避できる。

## 探索 {#searching}

{rules}

- 隠し扉と隠された罠は、発見するまで見えない。探索すれば隣のものは必ず見つかる。歩いて通るだけでは運次第だ（[隠されたものに気づく](page:mechanics/levelling#noticing)）。

{advice}

- 行き止まりや長い壁沿いでは探索しよう。[隣にある隠し扉は必ず見つかる](page:mechanics/levelling#noticing)。

## 休息 {#resting}

{rules}

- {regen}ターンごとに体力が一回復する。[ただし飢餓の間は回復しない](page:mechanics/hunger#regeneration)。
- 休息は体力が満タンになるまで続く。新しい敵の出現、ダメージ、飢餓で中断される。
- 倒したモンスターは[少しずつ補充される](page:floors)。

{advice}

- 戦いのあと、飢餓でなければ、次の扉を開ける前に休息しよう。[体力は時間とともに戻る](page:mechanics/hunger#regeneration)。
- 必要以上に休まないようにしよう。時間が過ぎると[空腹が進み](page:mechanics/hunger#growth)、食べ物には限りがある。
- {items.food.Food}一つで約{food.turns}ターンもつが、その間に[回復する](page:mechanics/hunger#regeneration)体力は{food.heal}だけだ。大きく減ったときは、回復手段を使おう。

## 食べ物 {#food}

{rules}

- {items.food.Food}は空腹度を{food.energy}下げる。{hungry}で空腹になり、{starving}で飢餓になって体力が減る（[段階](page:mechanics/hunger#stages)）。
- ボスの階、最後の店がある階、最下層には食べ物がない。他の階には一つずつある（[食べ物の入手先](page:mechanics/hunger#food-sources)）。

{advice}

- 空腹になってから食べ、それより前には食べないようにしよう。[空腹度はゼロより下がらない](page:mechanics/hunger#food)ので、早く食べると一部が無駄になる。
- 飢餓になる前に食べよう。飢餓のヒーローは[自然再生せず、体力が減る](page:mechanics/hunger#stages)。
- 階を何度も行ったり来たりしないようにしよう。[階段を使うたびに空腹度が増える](page:mechanics/hunger#other-changes)。

## 未識別のポーションを試す {#testing-potions}

{rules}

- {items.potions.PotionOfToxicGas}、{items.potions.PotionOfLiquidFlame}、{items.potions.PotionOfParalyticGas}は、飲んだ者を傷つけるか動けなくする。識別済みなら、飲む前にゲームが確認してくる。
- 投げて識別できる種類もある（[ポーションの識別方法](page:mechanics/identification#potions)）。
- 毒ガスのダメージは[階が深いほど大きい](page:floors)。

{advice}

- 読むつもりの巻物は、ポーションを試す前に読もう。{items.potions.PotionOfLiquidFlame}は[背嚢の中の巻物を燃やすことがある](entry:actors.buffs.Burning)。
- 周りにモンスターがいないときに、水の中かすぐ脇に立って飲もう。[水で火は消える](entry:actors.buffs.Burning)。
- 近くに扉があるのも役立つ。毒ガスだったら外に出よう。閉じている扉は[ガスを遮る](page:floors)。水と扉の両方が無理なら、水を選ぼう。
- 麻痺している間は動けず、[回避も下がる](page:mechanics/combat#accuracy-evasion)。
- {actors.mobs.npcs.Shopkeeper}の前ではポーションや巻物を試さないようにしよう。[商品を持って立ち去る](entry:actors.mobs.npcs.Shopkeeper)。
- {items.potions.PotionOfStrength}は識別できたらすぐに飲もう。[増えた力はずっと残る](entry:items.potions.PotionOfStrength)。
- ポーションは早いうちに試そう。[毒ガスは深い階ほど痛い](page:floors)。
- 投げる方が安全だが、[それで識別されるのは一部の種類だけで](page:mechanics/identification#potions)、投げた{items.potions.PotionOfStrength}は失われる。

## 未識別の巻物を読む {#testing-scrolls}

{rules}

- 巻物は読めば識別される。アイテムに作用する巻物では、装備しているものか持っているものから一つ選ぶ（[巻物の識別方法](page:mechanics/identification#scrolls)）。
- {items.scrolls.ScrollOfChallenge}は、その階のすべてのモンスターを引き寄せる。{items.scrolls.ScrollOfTeleportation}は、あなたを同じ階の別の場所へ飛ばす。
- [盲目](entry:actors.buffs.Blindness)の間は巻物を読めない。

{advice}

- 読むときは、未識別の装備か、強化したい装備を持っていよう。[アイテムを選ぶ巻物](page:mechanics/identification#scrolls)は、対象があって初めて役に立つ。
- 先に近くのモンスターを片づけよう。{items.scrolls.ScrollOfChallenge}は[階全体を呼び寄せる](entry:items.scrolls.ScrollOfChallenge)。

## 呪われた装備 {#curses}

{rules}

- 呪われた武器、鎧、指輪は[外せない](page:mechanics/identification#cursed)。無作為に生成される装備の一部は呪われている（[見つかるアイテムの強化値](page:mechanics/identification#found-levels)）。

{advice}

- 急がないなら、未識別の装備は身につけないようにしよう。[身につけて呪いに気づくと、もう外せない](page:mechanics/identification#cursed)。
- 呪われたアイテムが外せないときは、まず{items.scrolls.ScrollOfRemoveCurse}を使おう。{items.scrolls.ScrollOfUpgrade}でも[外せるようになる](page:mechanics/identification#cursed)が、数が少ないので、使い続けるつもりの装備にだけ使う価値がある。

## 鍵と特殊な部屋 {#rooms}

{rules}

- 施錠された部屋の{items.keys.IronKey}は、同じ階に生成される。
- {rooms.STORAGE}、{rooms.TRAPS}、{rooms.POOL}のどれかがある階には、対応するポーションも現れる。順に{items.potions.PotionOfLiquidFlame}、{items.potions.PotionOfLevitation}、{items.potions.PotionOfInvisibility}。

{advice}

- 施錠された扉を見つけたら、この階で鍵を探そう。[鍵はこの階にある](entry:items.keys.IronKey)。
- この三つの部屋のどれかがある階では、そこで見つけた未識別のポーションを捨てたり一気に飲んだりしないようにしよう。[部屋に必要な一本がその中にある](entry:items.potions.PotionOfLiquidFlame)。
- {actors.mobs.Piranha}とは戸口に立って戦わないようにしよう。扉の内側の最初のマスは水で、そこから噛みつかれる。戸口に何かを置いて扉が閉まらないようにし、一マス下がって投げよう。[水からは出られない](entry:actors.mobs.Piranha)。

## 強化の巻物の使い道 {#upgrading}

{rules}

- 最初の地域で{items.scrolls.ScrollOfUpgrade}が何枚出るかは決まっていない（[出る枚数](entry:items.scrolls.ScrollOfUpgrade)）。
- 強化すると、武器や鎧の必要な力が下がる。ティアが高い武器ほど、強化一回で増える最大ダメージが大きい（[アイテムの強化](page:mechanics/levelling#upgrading)）。
- 強化した装備は[傷む](page:mechanics/levelling#durability)。もう一度強化すると修復される。
- エンチャントされた武器や刻印のある鎧は、+{enchant.lose}以上で強化すると[魔法の効果が消えることがある](page:mechanics/levelling#enchantment-loss)。

{advice}

- 巻物は、使い続けるつもりの高いティアの装備に注ぎ込もう。[強化一回で増える分が大きい](page:mechanics/levelling#upgrading)。代償として、[強化値が高いほど早く傷む](page:mechanics/levelling#durability)。
- 力が足りない装備は、強化で補える。[強化値が上がるごとに必要な力が下がる](page:mechanics/levelling#upgrading)。
- 一枚取っておくなら、装備が壊れる前に使おう。[強化で耐久度が戻る](page:mechanics/levelling#durability)が、壊れた装備では修復されるだけで、[強化値は上がらない](entry:items.scrolls.ScrollOfUpgrade)。
- 他の方法：強化した{items.weapon.melee.ShortSword}を使った鍛え直し、[杖](page:wands)の合成、{actors.mobs.npcs.Blacksmith}の[鍛え直し](entry:actors.mobs.npcs.Blacksmith)（同じ種類を二つ取っておく）。

## 墓、遺体、宝箱、石像 {#dangers}

{rules}

- 墓を開けると、あなたの上下左右の空いたマスすべてに{actors.mobs.Wraith}が一体ずつ呼び出される。宝箱の中には{actors.mobs.Mimic}もある。

{advice}

- 墓は、{actors.mobs.Wraith}一体につきチャージ一回分が杖にたまるまで開けないでおこう。開けるときは、周りの空いたマスが少ない場所を選ぼう。[杖は命中の判定をしない](page:mechanics/combat#attack-order)が、近接攻撃はめったに当たらない。
- 遺体を調べる前に、一番近い扉を確認しよう。中の呪われたアイテムは{actors.mobs.Wraith}を[呼び出す](page:mechanics/identification#cursed)。外に出て扉のすぐ脇で待てば、入ってくるところへの一撃は[必ず当たる](page:mechanics/combat#surprise)。
- 傷ついているときは、宝箱を開けないでおこう。[ミミックかもしれない](entry:actors.mobs.Mimic)。
- {actors.mobs.Statue}は、準備ができるまで放っておこう。[ダメージを受けるまで動かない](entry:actors.mobs.Statue)が、視界に入っている状態で{items.scrolls.ScrollOfTerror}や{items.scrolls.ScrollOfLullaby}を読んでも動き出す。
- 傷ついているときは、{rooms.ALTAR}の火に近づかないようにしよう。[モンスターを引き寄せる](entry:rooms.ALTAR)。

## 雫用の瓶と階段を上ること {#dew-vial}

{rules}

- 体力が尽きたときに自動で飲まれるのは、満杯の{items.DewVial}だけ。中身が多いほど、一口分の回復量が大きい。
- 体力が満タンのとき、上を歩いた{items.Dewdrop}は瓶に入る。
- 離れた階は、地面の物も含めてそのまま保存される。

{advice}

- 体力が満タンのときに雫を集め、瓶がほぼ満杯なら飲まずに取っておこう。[命を救えるのは満杯の瓶だけだ](entry:items.DewVial)。
- 持てない物や今は使えない物は置いておき、あとで取りに戻ろう。階は離れたときのまま保存される。ただし、階段を使うと[空腹が進む](page:mechanics/hunger#other-changes)。
