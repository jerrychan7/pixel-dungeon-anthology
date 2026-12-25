<!-- en: 8a37b421b978 -->
## 공격 한 번이 처리되는 순서 {#attack-order}

근접 공격과 투척 공격은 모두 다음 순서로 처리됩니다.

- 명중 판정을 합니다. 빗나가면 공격은 거기서 끝납니다.
- 대상의 갑옷을 굴려 이번에 얼마나 막을지 정합니다.
- 공격자의 피해를 굴리고 막은 수치를 뺍니다. 최저는 영입니다.
- 공격자의 추가 효과를 적용합니다. 무기에 부여된 마법, {gladiator}의 연속 타격 피해, {battlemageName}의 마법 막대 충전량 등입니다.
- 대상의 효과를 적용합니다. 자신을 발견하지 못한 몬스터에게 주는 {assassinName}의 추가 피해, 그리고 영웅이 맞을 때의 {ringThorns}, {earthroot}, 갑옷의 상형문자입니다.
- 이 피해의 원인에 저항이나 면역이 있으면 피해가 줄어든 뒤 체력이 깎입니다.

마법 막대는 명중 판정을 하지 않으며, 갑옷이 그 피해를 줄이지 못합니다.

## 명중 여부 {#hit-chance}

양쪽은 각각 영부터 자신의 정확도(또는 회피) 사이에서 무작위로 수를 하나 뽑습니다. 공격자의 수가 방어자의 수보다 작지 않으면 공격이 명중합니다.

| 정확도 대비 회피 | 일반 공격 | 마법 공격 |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

정확도를 A, 회피를 D라고 하면 공식은 다음과 같습니다.

- A가 D 이상이면 명중률은 1 − D ÷ (2 × A)입니다. 예를 들어 정확도 {ex.hit.attack}, 회피 {ex.hit.defense}이면 명중률은 {ex.hit.chance}입니다.
- A가 D 미만이면 명중률은 A ÷ (2 × D)입니다. 예를 들어 정확도 {ex.hit.attack}, 회피 {ex.miss.defense}이면 명중률은 {ex.miss.chance}이고, 마법 공격이면 {ex.miss.magic}입니다.

몬스터의 마법 공격은 공격자가 뽑은 수에 {magicFactor}가 적용됩니다. {eye}의 시선(옆 칸에서도), 그리고 떨어진 곳에서 쓰는 {shaman}의 번개, {warlock}의 암흑 화살, {burningFist}의 공격이 여기에 해당합니다. 뒤의 세 가지는 옆 칸에서는 일반 공격을 합니다. 갑옷은 마법 공격의 피해를 줄이지 못하며, {ringThorns}, {earthroot}, 갑옷의 상형문자도 마법 공격에는 작용하지 않습니다.

몬스터별 명중률은 당신이 맞히는 경우와 맞는 경우 모두 [몬스터 문서](page:monsters)에 있습니다.

## 기습 공격 {#surprise}

몬스터가 지난 자기 턴에 당신을 발견하지 못했다면 회피는 영으로 계산되고, 공격은 반드시 명중합니다. 잠든 몬스터, 문이나 모퉁이 때문에 당신을 볼 수 없었던 몬스터, {invisibility} 상태에서 하는 공격이 모두 해당합니다. 맞았다고 해서 바로 당신을 발견하지는 않습니다. 몬스터의 턴이 먼저 와야 합니다. {paralysis} 상태나 {frost} 상태인 몬스터도 회피가 영입니다. {mimic}과 {wraith}은 나타나자마자 당신을 발견합니다.

{assassinName}는 자신을 발견하지 못한 몬스터에게 추가 피해를 줍니다. 여기서 기준이 되는 피해는 갑옷을 빼고 공격자의 추가 효과까지 적용한 뒤의 값입니다. 추가 피해는 하나부터 그 피해보다 하나 적은 수까지의 값이며, 예를 들어 피해가 {assassin.damage}이면 {assassin.extra}입니다. 피해가 아주 작으면 {assassin.small}이며, 갑옷이 전부 막았을 때도 마찬가지입니다. {exempt}에게는 이 추가 피해가 적용되지 않습니다.

{yog}는 본체가 언제나 당신을 발견하지 못한 것으로 처리되므로, 본체를 향한 공격은 모두 명중합니다.

## 당신의 정확도와 회피 {#accuracy-evasion}

첫 레벨 영웅의 정확도는 {hero.accuracy}, 회피는 {hero.evasion}이며, 레벨이 오를 때마다 각각 {level.accuracy}, {level.evasion}씩 늘어납니다. 예를 들어 레벨 {ex.level}의 정확도는 {ex.levelAccuracy}입니다.

먼저 더합니다. {rogue}이 초과 힘이 있는 갑옷을 입으면 초과한 힘 한 점마다 회피가 {rogueEvasion}씩 늘어납니다. 그다음 아래의 배율을 곱하고 소수점은 버립니다.

- {ringAccuracy}의 강화 수치마다 정확도 {ring.accuracy}. {ringEvasion}의 강화 수치마다 회피 {ring.evasion}. 강화 수치만큼 거듭 곱하므로, 예를 들어 +{ex.ringLevel} 정확성의 반지는 {ex.ringTwice}입니다.
- 무기마다 다른 정확도는 [무기 문서](page:weapons)에 있습니다. {weightstone}로 정확도 쪽으로 무게중심을 조절한 무기는 정확도에 {imbue.accuracy}가 한 번 더 곱해집니다.
- 옆 칸의 적에게 던질 때: 정확도 {adjacentThrow}.
- {warrior}가 던질 때는 정확도를 계산할 때 힘 요구치를 {warrior.throw} 높게 봅니다. {huntress}이 던질 때는 정확도와 속도를 계산할 때 힘 요구치를 {huntress.throw} 낮게 봅니다.
- {paralysis} 상태일 때: 회피 {paralysed}.
- 굶주림 상태가 아니고, 입은 갑옷의 힘 요구치를 채우며, 이동 같은 행동을 하는 중인 {freerunnerName}: 회피 {freerunner.evasion}.

계산 예:

- +{ex.ringLevel} 정확성의 반지를 낀 레벨 {ex.level} 영웅의 정확도는 {ex.ringAccuracy}입니다.
- 갑옷의 초과 힘이 {ex.rogueSpare}이고 강화 수치가 하나인 회피의 반지를 낀 첫 레벨 {rogue}의 회피는 {ex.rogueEvasion}입니다.

## 갑옷 {#armor}

맞을 때마다 갑옷은 영부터 방어력까지의 정수만큼 피해를 막으며, 각 값이 나올 확률은 같습니다. 방어력 = 단계 × ({armor.tier} + 강화 수치, 상형문자가 있으면 {armor.glyph} 추가)입니다. 예를 들어 상형문자가 있는 +{ex.plate.level} {plate}은 {ex.plate.tier}단계이므로 방어력이 {ex.plate.value}입니다. 망가진 갑옷은 강화되지 않은 것으로 계산합니다. {barkskin}은 방어력에 더해집니다.

몬스터의 방어력도 같은 방식으로 굴립니다. {sniper}의 투척 공격은 대상의 갑옷을 무시합니다.

갑옷은 가스, 연소, 중독, 허기처럼 명중으로 받는 것이 아닌 피해는 막지 않습니다. 다음 세 가지 예외에는 방어력도 적용됩니다.

- 쇠덫 함정: 출혈의 세기가 영부터 방어력의 절반까지의 수만큼 줄어듭니다.
- {bomb} 폭발: 피해가 영 이상 방어력 미만의 수만큼 줄어듭니다.
- 죽어 가는 {skeleton}의 폭발: 피해가 영부터 방어력의 절반까지의 수만큼 줄어듭니다.

## 당신의 피해 {#damage}

- 맨손: 힘이 {unarmed.threshold} 이하이면 언제나 {unarmed.weak}이고, 힘이 {unarmed.strength}이면 {unarmed.strong}입니다.
- 무기를 들었을 때: 무기의 최소 피해와 최대 피해 사이의 값이며, 양 끝보다 가운데 값이 더 자주 나옵니다. [무기 문서](page:weapons)를 참고하세요.
- 힘이 무기의 요구치를 넘으면 영부터 초과 힘까지의 수를 더합니다. {huntress}은 던질 때만, 다른 직업은 근접 공격을 할 때만 이 효과를 받습니다.
- {fury} 상태에서는 굴린 피해에 {fury.factor}가 적용되고(소수점 버림), 그 뒤에 갑옷 수치를 뺍니다. 예를 들어 {ex.rolled}이 나오고 {ex.blocked}를 막으면 평소에는 {ex.plain}, 격노 상태에서는 {ex.furious}의 피해를 줍니다. {berserkerName}는 원인이 무엇이든 체력을 잃은 뒤 남은 체력이 최대 체력의 {fury.health} 이하이면 이 상태가 됩니다. 체력이 다시 그 선을 넘으면 상태가 풀립니다.
- 마법 막대로 때리는 {battlemageName}는 마법 막대의 현재 충전량을 더합니다. 공격이 피해를 주고 마법 막대가 가득 차 있지 않으면 충전량이 먼저 하나 회복됩니다. 가득 차 있으면 그 대신 내구도가 더 닳습니다. 예를 들어 충전량이 {mage.charges}인 가득 찬 {missileWand}는 {mage.extra}를 더합니다.
- 근접 무기로 연달아 때리는 {gladiator}는 추가 피해를 줍니다. 아래의 연속 타격 표를 참고하세요.

### 연속 타격 표 {#combo}

근접 무기로 연달아 때리는 {gladiator}는 {combo.from}번째 명중부터 추가 피해를 줍니다. 다음 명중까지 걸린 시간이 표의 턴 수를 넘으면 처음부터 다시 셉니다.

| 명중 순번 | 추가 피해 | 다음 명중까지 최대 턴 |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

그 뒤로는 명중할 때마다 추가 피해가 {combo.step}씩 늘고, 허용되는 턴 수는 {combo.shrink}턴씩 줄어듭니다. 예를 들어 {combo.last}번째 명중에서 피해가 {ex.combo.damage}이면 {ex.combo.extra}가 더해집니다. 턴마다 한 번씩 때리면 연속 타격은 {combo.last}번째 명중에서 끝납니다. 한 번 때리는 데 {combo.window1}턴을 넘게 걸리는 무기로는 연속 타격을 이어 갈 수 없습니다.

## 힘이 부족할 때 {#low-strength}

아이템의 힘 요구치가 당신의 힘보다 얼마나 높은지 셉니다. 부족한 힘 한 점마다 거듭 곱합니다. 무기와 갑옷은 따로 계산합니다.

| 부족한 힘 | 무기: 남는 정확도 | 무기: 공격 시간 |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| 부족한 힘 | 갑옷: 남는 회피 | 갑옷: 걷는 시간 |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

예를 들어 힘이 두 점 부족한 첫 레벨 영웅의 정확도는 {ex.shortAccuracy}입니다. 힘이 부족해도 무기의 피해와 갑옷의 방어력은 낮아지지 않습니다.

## 공격 속도 {#attack-speed}

공격 한 번에는 무기 고유의 시간(맨손은 한 턴, [무기 문서](page:weapons) 참고)이 걸리며, 여기에 다음을 곱합니다.

- 위에서 설명한 힘 부족의 배율.
- 속도 쪽으로 무게중심을 조절한 무기: {imbue.speed}.
- {berserkerName}는 주위 여덟 칸에 캐릭터가 {berserker.from}명 이상 있으면, 아군과 적을 가리지 않고 한 명마다 근접 공격 시간이 {berserker.share}씩 줄어듭니다. 두 명이면 시간이 {berserker.two}, 여덟 칸이 모두 차면 {berserker.eight}입니다.
- {ringHaste}의 강화 수치마다 당신이 하는 모든 행동이 {ring.haste} 빨라집니다.
- {slowName} 상태에서는 시간에 (1 + 남은 턴 ÷ {slow.divisor})를 곱합니다. {slow.turns}턴 남았으면 {slow.factor}, {slow.half}턴 남았으면 {slow.halfFactor}입니다.
- {sniper}나 {battlemageName}가 던져서 명중시키면 대상에 표식이 남고, 그 대상에게 다음에 던질 때는 시간이 {sniperMark}입니다. 표식은 그 무기의 평소 공격 시간의 {markLasts} 동안만 유지되므로 곧바로 다시 던지세요.

예를 들어 {spear}은 힘이 충분하면 공격 한 번에 {ex.spear.fit}턴, 힘이 한 점 부족하면 {ex.spear.short}턴이 걸립니다.

{crippleName} 상태는 걷기에만 영향을 주며(시간 {cripple}) 공격에는 영향이 없습니다. 굶주림 상태가 아니고 입은 갑옷의 힘 요구치를 채우는 {freerunnerName}는 {freerunner.speed}의 속도로 달립니다.
