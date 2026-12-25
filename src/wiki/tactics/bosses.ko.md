<!-- en: 32f80fce0698 -->
## 보스에게 통하는 것 {#what-works}

표는 마비, 공포, 자장가, 중독, 불, 유독 가스만 비교합니다. 행에 적혀 있지 않은 것은 그대로 통합니다.

{table.works}

공포는 {actors.mobs.Goo}, {actors.mobs.Tengu}, {actors.mobs.King}이 한동안 공격하지 못하게 합니다. 이 틈에 물약을 마실 수 있습니다. 자장가는 별 도움이 안 됩니다. 옆에 있으면 곧 깨어납니다.

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- 보스가 한 번 움직이면 올라가는 계단이 물에 잠기며, 죽일 때까지 그대로입니다. 물에서는 턴마다 체력을 {goo.heal} 회복합니다.
- 단계: 공격하기 전에 {goo.pumpTurns}턴 동안 몸집을 불릴 수 있습니다(“!!!”). 몸집을 불린 뒤의 공격은 {goo.reach}칸까지 닿습니다.
- 공격에 맞으면 [점액](entry:actors.buffs.Ooze)을 뒤집어쓸 수 있습니다.

{advice}

- 잠들어 있을 때 멀리서 먼저 던지세요. [당신을 발견하기 전에는 피하지 못합니다](page:mechanics/combat#surprise). {items.rings.RingOfShadows}를 끼거나 공중에 떠 있거나 투명화 상태가 아닌 한, 걸어서 다가가면 반드시 깨어납니다.
- “!!!”가 뜨면 상대와의 거리가 적어도 {goo.away}칸이 되도록 물러나세요. [발을 옮겨야 하는 순간 모은 힘이 사라집니다](entry:actors.mobs.Goo). 그만큼 물러날 수 없다면 그 자리에서 계속 때리세요.
- 마른 땅으로 유인하세요. [물에서는 체력을 회복합니다](entry:actors.mobs.Goo).
- 점액은 저절로 없어지지 않습니다. 물에 들어가 [씻어 낸](entry:actors.buffs.Ooze) 다음 다시 물 밖으로 끌어내세요.
- {items.potions.PotionOfLiquidFlame}이 통합니다. [불에 면역이 아닙니다](entry:actors.mobs.Goo). 단, [물에 닿으면 불이 꺼집니다](entry:actors.buffs.Burning).

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- 막힘 없는 직선 위라면 거리에 상관없이 공격합니다. 당신이 보이는데 맞힐 수 없으면 순간이동합니다.
- 단계: {tengu.attacks}번째 공격부터는, 옆 칸에 있으면 공격 대신 순간이동해 달아난 뒤 다시 셉니다. 순간이동할 때마다 투기장의 바닥이 눈에 보이는 맹독다트 함정으로 바뀔 수 있습니다. 벽을 따라 난 칸은 바뀌지 않습니다.
- 투기장의 문은 잠겨 있고, {items.keys.IronKey}는 바깥 방의 보물 상자에 있습니다.

{advice}

- 먼저 열쇠를 챙기세요. [열쇠가 든 보물 상자는 바깥 방에 있습니다](entry:items.keys.IronKey).
- 함정을 피해 일부러 돌아가지 마세요. [새 함정은 눈에 보이며](entry:actors.mobs.Tengu), 먼 칸을 누르면 영웅이 알아서 피해 갑니다. 한 걸음을 더 걸을 때마다 공격을 한 번 더 받습니다.
- 근접 공격밖에 없다면 그냥 바짝 붙으세요. [거리를 벌려도 공격은 닿습니다](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- 턴마다 서 있는 자리에 유독 가스를 내뿜습니다.
- 단계: 걸어 다닐 때만 돌이 떨어지고(옆에 있는 캐릭터를 마비시킬 수 있습니다), 비활성 함정을 밟으면 자신을 수리합니다.
- 죽일 때까지 뒤의 입구가 닫힙니다.

{advice}

- 옆에 붙어서 물러나지 마세요. [옆 칸에 있으면 걷지 않습니다](entry:actors.mobs.DM300). 떨어지면 따라오면서 돌을 떨어뜨리고 수리합니다.
- 치료 수단을 챙기고, 회복하러 물러나지 말고 그 자리에서 쓰세요. [턴마다 가스를 더 내뿜습니다](entry:actors.mobs.DM300).
- 다가오는 동안에는 원거리 공격을 하고, 그다음 근접전을 하세요. [마비는 통합니다](page:tactics/bosses#what-works). 멀리서 {items.potions.PotionOfParalyticGas}을 던지고, 묶여 있는 동안 원거리 공격을 하되 가스에는 들어가지 마세요.
- 공포는 쓰지 마세요. 걸어가 버리며, 비활성 함정 위에서는 [자신을 수리합니다](entry:actors.mobs.DM300).
- {items.potions.PotionOfPurity}을 마시면 {purity.turns}턴 동안 [유독 가스와 마비로부터 보호받습니다](entry:actors.buffs.GasesImmunity). 근접 전투로 싸움을 끝낼 때 좋습니다.

## {actors.mobs.King} {#king}

{table.king}

{rules}

- 갑옷이 두껍습니다. 부하가 모자라면 공격하는 대신 제단으로 걸어가 {actors.mobs.King.Undead}를 소환합니다. 제단 두 곳을 번갈아 씁니다.
- 단계: 체력이 낮을수록 동시에 있을 수 있는 부하가 많아집니다([표](entry:actors.mobs.King)).

{advice}

- 제단으로 걸어가는 동안에는 공격하지 않으니 따라가며 때리세요. [부하가 모자라면 소환하러 갑니다](entry:actors.mobs.King).
- 부하부터 정리하지 마세요. [다시 소환할 뿐입니다](entry:actors.mobs.King).
- 마법 막대가 있으면 쓰세요. [마법 막대는 명중 판정을 하지 않고 갑옷이 피해를 줄이지 못합니다](page:mechanics/combat#attack-order).
- 부하에게 둘러싸이지 마세요. 부하의 공격은 당신을 [마비시킬](entry:actors.mobs.King.Undead) 수 있습니다.
- 부하는 왕이 죽어도 남아 계속 공격합니다. 그냥 떠나도 됩니다. 처치해도 [경험치를 주지 않습니다](entry:actors.mobs.King.Undead).

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- 계단을 벗어나면 두 주먹과 함께 나타나고 계단은 사라집니다. 본체는 움직이지도 공격하지도 않습니다.
- 단계: 주먹이 살아 있는 동안에는 훨씬 적은 피해를 받습니다([비율](entry:actors.mobs.Yog)). 본체를 죽이면 주먹도 죽습니다.
- 본체를 근접 무기나 투척 무기로 맞히면 옆에 {actors.mobs.Yog.Larva}가 생깁니다.
- {actors.mobs.Yog.RottingFist}은 물에서 체력을 회복합니다. {actors.mobs.Yog.BurningFist}은 떨어진 곳에서 공격하며 주위에 불을 지릅니다.

{advice}

- 본체보다 주먹을 먼저 처치하세요. [주먹이 살아 있을 때 본체를 때리면 대부분 헛수고입니다](entry:actors.mobs.Yog).
- 본체에는 마법 막대를 쓰세요. [애벌레는 근접 공격과 투척 공격이 명중할 때만 생깁니다](entry:actors.mobs.Yog.Larva).
- {actors.mobs.Yog.RottingFist}은 마른 땅으로 끌어내세요. [물에서는 체력을 회복합니다](entry:actors.mobs.Yog.RottingFist).
- 마법 막대나 투척 무기가 있으면 {actors.mobs.Yog.BurningFist}과는 떨어져서 싸우세요. [원거리 공격에는 시간이 두 배 걸립니다](entry:actors.mobs.Yog.BurningFist). 다가가는 것은 갑옷이 아주 두꺼울 때만 이득입니다.
- 이 주먹 곁에 서 있으면 턴마다 바닥에 다시 불이 붙으므로 물이 소용없습니다. 멀어진 다음 [물에 들어가세요](entry:actors.buffs.Burning).
- 전투 도중에 타이틀 화면으로 나갔다가 다시 불러오지 마세요. [원작에서 그대로 둔 버그 때문에 본체가 더 단단해집니다](entry:actors.mobs.Yog). 꼭 멈춰야 한다면 페이지를 완전히 닫았다가 다시 여세요.
