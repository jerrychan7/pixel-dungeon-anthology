<!-- en: f7bc77697729 -->
## 기습과 문 {#surprise}

{rules}

- 당신을 발견하지 못한 몬스터는 피하지 않으므로 공격이 반드시 명중합니다([기습 공격](page:mechanics/combat#surprise)). 잠든 몬스터도 마찬가지입니다.
- 닫힌 문은 시야를 가립니다.

{advice}

- 몬스터가 쫓아오면 닫힌 문 바로 옆에서 기다리세요. 문을 지나 들어오는 순간에는 아직 당신을 보지 못했으므로 당신의 일격은 [빗나가지 않습니다](page:mechanics/combat#surprise). 빠른 몬스터({actors.mobs.Crab}, {actors.mobs.Bat})는 당신을 먼저 볼 수도 있습니다.
- 잠든 몬스터에게는 멀리서 무언가를 던지세요. [당신을 모르는 몬스터는 피하지 않습니다](page:mechanics/combat#surprise). {items.rings.RingOfShadows}를 끼거나 공중에 떠 있거나 투명화 상태가 아닌 한, 걸어서 다가가면 반드시 깨어납니다. 깨어나는 데 몬스터의 한 턴이 들어 여전히 당신이 먼저 치지만, 몬스터는 피할 수 있습니다.

## 탐색 {#searching}

{rules}

- 비밀의 문과 숨겨진 함정은 발견하기 전까지 보이지 않습니다. 탐색하면 옆에 있는 것은 반드시 찾습니다. 지나가면서 발견하는 것은 운에 달렸습니다([숨겨진 것 발견하기](page:mechanics/levelling#noticing)).

{advice}

- 막다른 곳이나 긴 벽을 따라서는 탐색하세요. [옆에 있는 비밀의 문은 반드시 찾습니다](page:mechanics/levelling#noticing).

## 휴식 {#resting}

{rules}

- {regen}턴마다 체력을 하나 회복합니다. [단, 굶주림 상태에서는 회복하지 않습니다](page:mechanics/hunger#regeneration).
- 휴식은 체력이 가득 찰 때까지 이어지며, 새로운 적이 나타나거나 피해를 받거나 굶주림 상태가 되면 멈춥니다.
- 처치한 몬스터는 [서서히 다시 채워집니다](page:floors).

{advice}

- 전투가 끝난 뒤 굶주림 상태가 아니면 다음 문을 열기 전에 쉬세요. [체력은 시간이 지나면 돌아옵니다](page:mechanics/hunger#regeneration).
- 필요 이상으로 오래 쉬지 마세요. 시간이 흐르면 [허기가 늘고](page:mechanics/hunger#growth), 음식은 한정되어 있습니다.
- {items.food.Food} 하나는 약 {food.turns}턴을 버티게 해 주며, 그동안 [회복되는](page:mechanics/hunger#regeneration) 체력은 {food.heal}뿐입니다. 체력을 많이 잃었다면 치료 수단을 쓰세요.

## 음식 {#food}

{rules}

- {items.food.Food}은 허기를 {food.energy} 줄여 줍니다. 허기가 {hungry}이 되면 배고픔, {starving}이 되면 굶주림 상태가 되어 체력을 잃습니다([단계](page:mechanics/hunger#stages)).
- 보스 층, 마지막 상점이 있는 층, 맨 아래층에는 음식이 없고, 다른 층에는 모두 하나씩 있습니다([음식을 얻는 곳](page:mechanics/hunger#food-sources)).

{advice}

- 배고픔 상태가 된 뒤에 먹고, 그 전에는 먹지 마세요. [허기는 영 아래로 내려가지 않으므로](page:mechanics/hunger#food) 일찍 먹으면 일부가 버려집니다.
- 굶주리기 전에 드세요. 굶주린 영웅은 [자연 재생이 되지 않고 체력을 잃습니다](page:mechanics/hunger#stages).
- 층을 왔다 갔다 하지 마세요. [계단을 이용할 때마다 허기가 늘어납니다](page:mechanics/hunger#other-changes).

## 모르는 물약 시험하기 {#testing-potions}

{rules}

- {items.potions.PotionOfToxicGas}, {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfParalyticGas}은 마신 사람을 다치게 하거나 묶어 둡니다. 감정된 뒤에는 마시기 전에 게임이 확인을 받습니다.
- 던지면 감정되는 것도 있습니다([물약이 감정되는 방법](page:mechanics/identification#potions)).
- 유독 가스는 [깊은 층일수록 피해가 큽니다](page:floors).

{advice}

- 읽으려는 주문서는 물약을 시험하기 전에 읽으세요. {items.potions.PotionOfLiquidFlame}은 [배낭 속 주문서를 태울 수 있습니다](entry:actors.buffs.Burning).
- 주변에 몬스터가 없을 때 물에 서거나 바로 옆에 물을 두고 마시세요. [물은 불을 끕니다](entry:actors.buffs.Burning).
- 가까이에 문이 있어도 좋습니다. 유독 가스라면 밖으로 나가세요. 닫힌 문은 [가스를 막아 줍니다](page:floors). 둘 다 갖출 수 없다면 물을 택하세요.
- 마비되면 움직일 수 없고 [회피도 나빠집니다](page:mechanics/combat#accuracy-evasion).
- {actors.mobs.npcs.Shopkeeper} 앞에서는 물약이나 주문서를 시험하지 마세요. [물건을 챙겨 떠나 버립니다](entry:actors.mobs.npcs.Shopkeeper).
- {items.potions.PotionOfStrength}은 감정되는 즉시 마시세요. [힘은 영구히 늘어납니다](entry:items.potions.PotionOfStrength).
- 물약은 일찍 시험하세요. [유독 가스는 깊이 내려갈수록 더 아픕니다](page:floors).
- 던지는 편이 더 안전하지만 [그렇게 감정되는 것은 일부 종류뿐이며](page:mechanics/identification#potions), 던진 {items.potions.PotionOfStrength}은 사라집니다.

## 모르는 주문서 읽기 {#testing-scrolls}

{rules}

- 주문서는 읽으면 감정됩니다. 아이템에 작용하는 주문서는 착용했거나 지닌 아이템 중 하나를 고르게 합니다([주문서가 감정되는 방법](page:mechanics/identification#scrolls)).
- {items.scrolls.ScrollOfChallenge}는 층의 모든 몬스터를 당신에게 끌어들이고, {items.scrolls.ScrollOfTeleportation}는 당신을 같은 층의 다른 곳으로 보냅니다.
- [실명](entry:actors.buffs.Blindness) 상태에서는 읽을 수 없습니다.

{advice}

- 읽을 때는 감정 안 된 장비나 강화하고 싶은 장비를 지니세요. [아이템을 고르게 하는 주문서](page:mechanics/identification#scrolls)는 고를 것이 있어야 쓸모가 있습니다.
- 근처의 몬스터부터 정리하세요. {items.scrolls.ScrollOfChallenge}는 [층 전체를 불러 모읍니다](entry:items.scrolls.ScrollOfChallenge).

## 저주받은 장비 {#curses}

{rules}

- 저주받은 무기, 갑옷, 반지는 [벗거나 뺄 수 없습니다](page:mechanics/identification#cursed). 무작위로 생성되는 장비 중에는 저주받은 것이 있습니다([발견하는 아이템의 강화 수치](page:mechanics/identification#found-levels)).

{advice}

- 급하지 않다면 감정 안 된 장비는 착용하지 마세요. [착용하고서야 알게 된 저주 장비는 벗을 수 없습니다](page:mechanics/identification#cursed).
- 저주받은 아이템에 발이 묶였다면 {items.scrolls.ScrollOfRemoveCurse}를 먼저 쓰세요. {items.scrolls.ScrollOfUpgrade}로도 [풀 수 있지만](page:mechanics/identification#cursed) 수가 적으므로, 계속 쓸 장비에만 가치가 있습니다.

## 열쇠와 특수한 방 {#rooms}

{rules}

- 잠긴 방의 {items.keys.IronKey}는 같은 층에 생성됩니다.
- {rooms.STORAGE}, {rooms.TRAPS}, {rooms.POOL} 중 하나가 있는 층에는 각각에 맞는 물약인 {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfLevitation}, {items.potions.PotionOfInvisibility}도 생깁니다.

{advice}

- 잠긴 문을 만나면 이 층에서 열쇠를 찾으세요. [열쇠는 이 층에 있습니다](entry:items.keys.IronKey).
- 이 세 방 중 하나가 있는 층에서는, 거기서 발견한 모르는 물약을 버리거나 함부로 마시지 마세요. [그 방에 필요한 물약이 그 가운데 있습니다](entry:items.potions.PotionOfLiquidFlame).
- {actors.mobs.Piranha}와는 문간에서 싸우지 마세요. 안쪽 첫 칸이 물이라 거기 있는 당신을 물 수 있습니다. 문간에 무언가를 내려놓아 문이 닫히지 않게 한 뒤, 한 칸 물러나 던지세요. [물 밖으로 나오지 못합니다](entry:actors.mobs.Piranha).

## 강화의 주문서를 쓸 곳 {#upgrading}

{rules}

- 첫 지역에서 {items.scrolls.ScrollOfUpgrade}가 몇 장 나오는지는 정해져 있지 않습니다([나오는 수](entry:items.scrolls.ScrollOfUpgrade)).
- 강화하면 무기나 갑옷의 힘 요구치가 낮아집니다. 무기는 단계가 높을수록 강화할 때마다 최대 피해가 더 많이 늘어납니다([강화](page:mechanics/levelling#upgrading)).
- 강화한 장비는 [닳으며](page:mechanics/levelling#durability), 다시 강화하면 수리됩니다.
- 마법이 부여된 무기나 상형문자가 새겨진 갑옷은 +{enchant.lose}부터 강화할 때 [부여된 마법이 사라질 수 있습니다](page:mechanics/levelling#enchantment-loss).

{advice}

- 계속 쓸 높은 단계의 장비에 주문서를 쓰세요. [강화할 때마다 더 많이 좋아집니다](page:mechanics/levelling#upgrading). 대가도 있습니다. [강화 수치가 높을수록 빨리 닳습니다](page:mechanics/levelling#durability).
- 힘이 모자라 쓰기 어려운 장비는 강화로 해결할 수 있습니다. [강화할 때마다 힘 요구치가 낮아집니다](page:mechanics/levelling#upgrading).
- 한 장을 남겨 둔다면 장비가 망가지기 전에 쓰세요. [강화하면 내구도가 회복되지만](page:mechanics/levelling#durability), 망가진 장비에 쓰면 수리만 되고 [강화 수치는 오르지 않습니다](entry:items.scrolls.ScrollOfUpgrade).
- 다른 방법: 강화된 {items.weapon.melee.ShortSword}로 재련하기, [마법 막대](page:wands) 합치기, {actors.mobs.npcs.Blacksmith}의 [재련](entry:actors.mobs.npcs.Blacksmith)(같은 종류 두 개를 남겨 두세요).

## 무덤, 해골 잔해, 보물 상자, 석상 {#dangers}

{rules}

- 무덤을 열면 당신의 위, 아래, 양옆의 빈 칸마다 {actors.mobs.Wraith}이 하나씩 나타납니다. 일부 보물 상자는 {actors.mobs.Mimic}입니다.

{advice}

- 마법 막대에 {actors.mobs.Wraith}마다 한 번씩 쓸 충전량이 생길 때까지 무덤은 닫아 두고, 주위의 빈 칸이 적은 자리에서 여세요. [마법 막대는 명중 판정을 하지 않으며](page:mechanics/combat#attack-order), 근접 공격은 거의 맞지 않습니다.
- 해골 잔해를 뒤지기 전에 가장 가까운 문을 봐 두세요. 안에 저주받은 아이템이 있으면 {actors.mobs.Wraith}이 [나타납니다](page:mechanics/identification#cursed). 밖으로 나가 문 바로 옆에서 기다리면, 들어오는 순간의 일격은 [빗나가지 않습니다](page:mechanics/combat#surprise).
- 다쳤을 때는 보물 상자를 열지 마세요. [미믹일 수 있습니다](entry:actors.mobs.Mimic).
- {actors.mobs.Statue}은 준비될 때까지 두세요. [피해를 받기 전에는 움직이지 않습니다](entry:actors.mobs.Statue). 단, 석상이 시야에 있을 때 {items.scrolls.ScrollOfTerror}나 {items.scrolls.ScrollOfLullaby}를 읽어도 움직이기 시작합니다.
- 다쳤을 때는 {rooms.ALTAR}의 불에 가까이 가지 마세요. [몬스터를 끌어들입니다](entry:rooms.ALTAR).

## 이슬병과 위층으로 가기 {#dew-vial}

{rules}

- 체력이 다했을 때 자동으로 마시는 것은 가득 찬 {items.DewVial}뿐입니다. 많이 차 있을수록 각 분량의 회복량이 큽니다.
- 체력이 가득할 때 {items.Dewdrop} 위를 지나가면 이슬병에 담깁니다.
- 떠난 층은 바닥의 모든 것까지 그대로 보존됩니다.

{advice}

- 체력이 가득할 때 이슬을 모으고, 거의 찬 이슬병은 아껴 두세요. [가득 찬 것만이 목숨을 구합니다](entry:items.DewVial).
- 들고 갈 수 없거나 아직 쓸 수 없는 것은 두고 갔다가 나중에 가지러 오세요. 층은 떠날 때 그대로 남습니다. 다만 계단을 이용하면 [허기가 늘어납니다](page:mechanics/hunger#other-changes).
