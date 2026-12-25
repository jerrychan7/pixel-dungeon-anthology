<!-- en: 32f80fce0698 -->
## ボスに効くもの {#what-works}

下の表が比べるのは、麻痺、恐怖、催眠、毒、燃焼、毒ガスだけ。各行に書かれていないものは効く。

{table.works}

恐怖を与えると、{actors.mobs.Goo}、{actors.mobs.Tengu}、{actors.mobs.King}はしばらく攻撃してこなくなるので、ポーションを飲むチャンスになる。催眠はあまり役に立たない。隣にいるとすぐに目を覚ます。

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- 一度でも動き出すと、倒すまで上り階段は水没する。水の中では一ターンに体力が{goo.heal}回復する。
- 段階：攻撃の前に{goo.pumpTurns}ターンの間、力を溜めることがある（「!!!」）。溜め攻撃は{goo.reach}マス先まで届く。
- 攻撃を受けると[苛性粘液](entry:actors.buffs.Ooze)を浴びることがある。

{advice}

- 眠っている間は、まず離れた場所から投げよう。[気づかれる前は回避されない](page:mechanics/combat#surprise)。{items.rings.RingOfShadows}をつけているか、浮遊しているか、不可視でない限り、歩いて近づくと必ず目を覚ます。
- 「!!!」が出たら、相手との距離が少なくとも{goo.away}マスになるまで離れよう。[一歩動く必要が出た瞬間に、溜めは消える](entry:actors.mobs.Goo)。そこまで離れられないなら、その場で攻撃を続けよう。
- 乾いた地面に誘い出そう。[水の中では回復する](entry:actors.mobs.Goo)。
- 苛性粘液は自然には取れない。水に入って[洗い流し](entry:actors.buffs.Ooze)、それからまた水の外へ誘い出そう。
- {items.potions.PotionOfLiquidFlame}は効く。[炎は無効ではない](entry:actors.mobs.Goo)。ただし、[水で火は消える](entry:actors.buffs.Burning)。

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- まっすぐ射線が通っていれば、どんな距離からでも攻撃してくる。あなたが見えているのに攻撃できないときは転移する。
- 段階：{tengu.attacks}回目の攻撃からは、隣接していると攻撃の代わりに転移して離れ、数え直しになる。転移のたびに、闘技場の床が目に見える毒矢の罠に変わることがある。壁沿いのマスは変わらない。
- 闘技場の扉は施錠されている。{items.keys.IronKey}は外の部屋の宝箱にある。

{advice}

- 先に鍵を取ろう。[鍵の入った宝箱は外の部屋にある](entry:items.keys.IronKey)。
- 罠を避けて遠回りする必要はない。[新しい罠は目に見え](entry:actors.mobs.Tengu)、離れたマスをタップすればヒーローは罠をよけて歩く。一歩余分に歩くごとに、攻撃を一回多く受ける。
- 近接攻撃しかないなら、そのまま詰め寄ろう。[離れていても攻撃は届く](entry:actors.mobs.Tengu)。

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- 毎ターン、いる場所に毒ガスを放つ。
- 段階：岩が落ちるのは歩いたときだけで（隣にいる者が麻痺することがある）、作動済みの罠を踏むと自分を修復する。
- 入口は、倒すまで閉ざされる。

{advice}

- 隣に張りついて、下がらないようにしよう。[隣接している間は歩かない](entry:actors.mobs.DM300)。離れると追ってきて、岩を落とし、修復する。
- 回復手段を持って行き、離れて体力を戻そうとせず、その場で飲もう。[毎ターン、ガスが増える](entry:actors.mobs.DM300)。
- 歩いて近づいてくる間は遠距離で攻撃し、その後は近接で戦おう。[麻痺は効く](page:tactics/bosses#what-works)。遠くから{items.potions.PotionOfParalyticGas}を投げ、動けない間に遠距離で攻撃し、ガスには入らないようにしよう。
- 恐怖は使わないようにしよう。歩いて離れ、作動済みの罠の上で[自分を修復する](entry:actors.mobs.DM300)。
- {items.potions.PotionOfPurity}を飲むと、{purity.turns}ターンの間[毒ガスと麻痺から守られる](entry:actors.buffs.GasesImmunity)。接近して決着をつけるときに役立つ。

## {actors.mobs.King} {#king}

{table.king}

{rules}

- 防御力が高い。手下が足りないときは、攻撃せずに台座へ歩いて{actors.mobs.King.Undead}を召喚する。二つの台座は交互に使われる。
- 段階：体力が低いほど、同時に存在できる手下が増える（[表](entry:actors.mobs.King)）。

{advice}

- 台座へ歩いている間は攻撃してこないので、追いかけて攻撃しよう。[手下が足りないと召喚に向かう](entry:actors.mobs.King)。
- 手下を先に片づけないようにしよう。[また召喚されるだけだ](entry:actors.mobs.King)。
- 杖があれば使おう。[杖は命中の判定をせず、防御力でも減らない](page:mechanics/combat#attack-order)。
- 手下に囲まれないようにしよう。攻撃を受けると[麻痺する](entry:actors.mobs.King.Undead)ことがある。
- 手下は主が死んでも残り、攻撃を続ける。倒しても[経験値は得られない](entry:actors.mobs.King.Undead)ので、そのまま立ち去ってよい。

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- 階段を離れると、二つの拳と一緒に現れ、階段は消える。本体は動きも攻撃もしない。
- 段階：拳が生きている間は、受けるダメージがずっと少ない（[割合](entry:actors.mobs.Yog)）。本体を倒すと拳も死ぬ。
- 本体に近接武器か投擲武器を当てると、そばに{actors.mobs.Yog.Larva}が出る。
- {actors.mobs.Yog.RottingFist}は水の中で回復する。{actors.mobs.Yog.BurningFist}は離れた場所から攻撃し、周りに火をつける。

{advice}

- 本体より先に拳を倒そう。[拳が生きている間に本体を攻撃しても、ほとんど無駄になる](entry:actors.mobs.Yog)。
- 本体には杖を使おう。[幼生が出るのは、近接と投擲の攻撃を当てたときだけだ](entry:actors.mobs.Yog.Larva)。
- {actors.mobs.Yog.RottingFist}は乾いた地面に誘い出そう。[水の中では回復する](entry:actors.mobs.Yog.RottingFist)。
- 杖か投擲があれば、{actors.mobs.Yog.BurningFist}とは距離を取って戦おう。[遠距離攻撃には二倍の時間がかかる](entry:actors.mobs.Yog.BurningFist)。接近が得になるのは、とても重い鎧を着ている場合だけだ。
- この拳のそばに立っている間は水が役に立たない。拳が毎ターン床に火をつけ直すからだ。離れてから[水に入ろう](entry:actors.buffs.Burning)。
- 戦いの途中でタイトルに戻って読み込み直さないようにしよう。[原作から残した不具合で、本体が倒しにくくなる](entry:actors.mobs.Yog)。中断するしかないなら、ページ全体を閉じて開き直そう。
