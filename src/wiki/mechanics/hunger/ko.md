<!-- en: 861ac6730dc1 -->
## 허기가 늘어나는 방식 {#growth}

모든 영웅에게는 허기 수치가 있습니다. 영에서 시작해 {interval}턴마다 {gain}씩 오르고, 음식을 먹으면 내려갑니다.

| 단계 | 허기 수치 | 도달하는 턴 | {rogue} |
|---|---|---|---|
| 배고픔 | {hungry} | {hungryAfter} | {rogue.hungry} |
| 굶주림 | {starving} | {starvingAfter} | {rogue.starving} |

{rogue}은 허기가 {rogue.interval}턴마다만 오릅니다. 표는 새로 시작한 영웅이 각 단계에 도달하는 턴을 나타냅니다. 첫 증가는 영 번째 턴에 일어납니다. 음식을 먹어 영까지 내린 뒤 다시 셀 때는 길어야 증가 간격 한 번만큼 더 걸립니다. {shadows} 상태(시야에 적이 없는 채로 {garden}의 빛 속에 서 있을 때)에서는 간격이 {interval}턴이 아니라 {shadows.interval}턴입니다({rogue}: {shadows.rogue}).

## 단계별 영향 {#stages}

**배고픔**: 메시지와 아이콘이 나타날 뿐, 다른 영향은 없습니다.

**굶주림**:

- {interval}턴마다({rogue}: {rogue.interval}) {starve.chance} 확률로 체력을 {starve.damage} 잃으며, 하던 행동도 중단됩니다. 굶어 죽을 수 있습니다. 단 하나의 예외로, {paralysis} 상태이고 체력이 하나만 남았으면 피해를 받지 않습니다. 평균적으로 약 {starve.average}턴에 체력을 하나 잃습니다({rogue}은 더 느립니다).
- 체력이 더는 자연 재생되지 않고, 체력이 찰 때까지 하는 휴식도 멈춥니다.
- {freerunner}의 회피와 속도 보너스가 사라집니다.

## 자연 재생 {#regeneration}

굶주림 상태가 아니고 체력이 가득 차 있지 않으면 {regen.interval}턴마다 체력을 하나 회복합니다. {ringMending}는 이 간격을 줄이며, 강화 수치가 마이너스인 반지는 간격을 늘립니다.

| 반지의 강화 수치 | 체력 하나를 회복하는 턴 수 |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## 음식별 포만 효과 {#food}

음식을 먹는 데는 {eat.turns}턴이 걸립니다. 표는 허기 수치가 얼마나 내려가는지 보여 줍니다. 영 아래로는 내려가지 않으며, 남는 분량은 버려집니다. 예를 들어 허기 수치가 {meal.before}일 때 {ration.name}을 먹으면 {meal.after}이 남습니다.

| 음식 | 감소하는 허기 |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: {mystery.side} 확률로 나쁜 효과({burning}, {roots}, {poison}, {slowName} 중 하나)가 생깁니다. 굽거나 얼리면 사라집니다.
- {carpaccio.name}: {carpaccio.side} 확률로 좋은 효과({invisibility}, {barkskin}, 상태 이상 해제 또는 체력 회복)가 생깁니다.
- {warrior}는 식사할 때마다 체력을 최대 {warrior.heal} 회복합니다. {mage}는 음식을 먹으면 마법 막대가 충전됩니다.

## 허기를 바꾸는 그 밖의 일 {#other-changes}

- 체력의 우물 물 마시기: 허기 수치가 영이 됩니다.
- {ankh}로 부활: 무엇에게 죽었든 허기 수치가 영부터 다시 시작합니다.
- {warlock}가 경험치를 얻을 때(처치 또는 경험의 물약): 허기 수치가 {warlock.energy} 내려가고 체력을 회복합니다({warlock.depth}층에서는 최대 {warlock.heal}, 더 깊은 층에서는 더 많이).
- 계단 오르내리기: 허기 수치가 {stairs} 오릅니다.
- {pickaxe}로 어두운 금 원석 캐기: {pickaxeCost} 오릅니다.
- {metabolism}의 상형문자가 당신을 치료할 때: {metabolismCost} 오릅니다.

마지막 세 가지는 굶주림 상태가 되면 허기를 더 올리지 않으며, 이때 이 상형문자는 치료도 하지 않습니다.

## {ringSatiety} {#ring-of-satiety}

한 번에 오르는 양은 {gain}에서 반지의 강화 수치를 뺀 값이며, 반지 두 개의 효과는 합산됩니다. 예를 들어 +{satiety.example} 반지를 끼면 한 번에 {satiety.exampleGain}씩 오릅니다. 강화 수치가 마이너스인 반지를 끼면 더 빨리 배고파집니다. 더 높은 강화 수치도 같은 규칙을 따릅니다. 표는 {rogue}이 아닌 영웅의 경우입니다.

| 반지의 강화 수치 | 한 번에 오르는 양 | 배고픔이 되는 턴 | 굶주림이 되는 턴 |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## 음식을 얻는 곳 {#food-sources}

- 모든 영웅은 {ration.name} 하나를 가지고 시작합니다.
- 각 층이 생성될 때 음식이 하나 놓입니다({floor.ration} 확률로 {ration.name}, {floor.pasty} 확률로 {pasty.name}). 단, 다음 층은 제외됩니다: {floors.none}.
- 창고와 구덩이 방에는 음식이 더 있을 수 있습니다.
- {shops.all}층의 상점은 {overpriced.name}을 각각 {shops.rations}개씩 팝니다. 상점의 모든 상품은 [층별 정보](page:floors)에 있습니다. {shopFloor21}
- 음식을 떨어뜨리는 몬스터도 있습니다. [몬스터 문서](page:monsters)를 참고하세요.
- “{noFood}” 도전에서는 바닥에 놓일 음식이 금화로 바뀝니다.
