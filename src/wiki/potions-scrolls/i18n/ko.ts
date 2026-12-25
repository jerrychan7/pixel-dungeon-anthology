import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: '가능한 겉모습',
  scrollLooks: '가능한 룬',
  drinking: '마시기',
  throwing: '던지기',
  reading: '읽기',
  where: '얻는 곳',
  potionShare: '무작위 물약 중 비율',
  scrollShare: '무작위 주문서 중 비율',
  notRandom: '무작위로 나오지 않음',
  notSold: '판매하지 않음',
  startKnown: '처음부터 감정된 상태로 시작하는 직업: {classes}',
  region: '층',
  count: '개수',
  average: '평균',
  quota: '게임 전체에서 지역마다 따로 배정되는 개수:',
  lost: '{depth}층에는 그 층에 배정된 것이 놓이지 않으므로, 그 몫은 사라집니다.',
  inShop: '모든 상점에서 적어도 {n}개를 팝니다.',
  inRoom: '다음 방이 있는 층에는 이 물약도 하나 놓입니다: {room}',
  brew: '{pot}: 이 씨앗 {n}개를 넣으면 {chance} 확률로 이 물약이 나옵니다: {seed}',
  brewOne:
    '{pot}: 이 씨앗 하나와 다른 씨앗 {others}개를 넣으면 {chance} 확률로 이 물약이 나옵니다: {seed}',
  fromWell: '{well}에 다음 아이템을 던져 넣으면 얻습니다: {from}',
  fromAltar: '다음 방에서 캐릭터를 충분히 제물로 바치면 받는 보상입니다: {room}',
  noHealing: '“{challenge}” 도전에서는 금화로 바뀝니다.',
  potionRandom:
    '어느 색이 어느 물약인지는 게임마다 새로 섞입니다. 감정하기 전까지는 물약을 색으로 부릅니다.',
  potionUnknownPrice: '감정하지 않은 물약은 가격이 모두 같습니다:',
  potionThrowRule:
    '던진 물약은 떨어진 곳에서 깨집니다. 우물이나 낭떠러지에서는 깨지지 않습니다. 자기 발밑에 던지는 것은 마시는 것과 같습니다.',
  potionAsk: '감정한 뒤에는 {harmful}을 마시거나 {helpful}을 던지기 전에 게임이 먼저 확인합니다.',
  potionWell:
    '{well}에 던져 넣은 물약은 다른 물약이 되어 나옵니다. 예외: {strength}과 {might}은 둘 다 {might}이 되어 나옵니다.',
  healDrink: '체력을 모두 회복하고 다음 효과를 없앱니다: {effects}',
  expDrink: '레벨이 {n} 오릅니다.',
  strengthDrink: '힘 +{n}(영구).',
  mightDrink: '힘 +{str}, 최대 체력 +{hp}(영구).',
  buffDrink: '{turns}턴 동안 {effect} 상태가 됩니다.',
  invisibilityEnds:
    '시야에 적이 있을 때 근접 공격, 마법 막대 사용, 주문서 읽기, 전사의 갑주로 하는 도약을 하면 풀립니다. 투척 무기를 써도 풀리지 않습니다.',
  noEffectThrown:
    '다음 물약은 자기 발밑이 아닌 곳에 던지면 깨지기만 할 뿐 누구에게도 효과가 없고, 감정되지도 않습니다: {list}',
  breaksInSight: '다음 물약은 깨지는 것을 보면 감정됩니다: {list}',
  asDrunk: '다음 물약은 마시면 자기 발밑에서 깨집니다: {list}',
  gasSpread:
    '퍼지는 구름을 내뿜습니다. 트인 곳에서는 최대 {tiles}칸을 덮고 약 {turns}턴 뒤에 사라집니다. 벽이 있으면 둘 다 달라집니다.',
  toxicHurts:
    '구름 속의 캐릭터(당신 포함)는 면역이 아니면 턴마다 피해를 받습니다. 최대 체력이 높고 층이 깊을수록 피해가 커집니다:',
  maxHealth: '최대 체력 {n}',
  paralyses:
    '구름 속의 캐릭터(당신 포함)는 면역이 아니면 {effect} 상태가 되고, 이 상태는 구름을 벗어난 뒤에도 {turns}턴 동안 이어집니다. 피해를 받으면 일찍 풀릴 수 있습니다.',
  gasesCancel:
    '{toxic}에서 나온 가스와 {paralytic}에서 나온 가스가 만나면, 앞의 가스는 자신보다 옅은 뒤의 가스를 없애고 자신은 옅어지지 않습니다.',
  flameBreaks:
    '칸에 불을 붙입니다. 태울 것이 없으면 {turns}턴 동안 탑니다. 불은 옆에 있는 풀이나 문처럼 타는 것으로 번집니다.',
  burningDoes:
    '불 속의 캐릭터는 면역이 아니면 {effect} 상태가 되어, 최대 {turns}턴 동안 턴마다 {damage}의 피해를 받습니다. 날고 있지 않으면 물로 불이 꺼집니다. 당신이 불타는 동안에는 배낭에 바로 들어 있는 주문서가 타 버릴 수 있습니다.',
  frostBreaks: '{reach}칸 이내의 칸을 얼리고(벽 너머는 제외) 그곳의 불을 끕니다.',
  frozenDoes:
    '그곳의 캐릭터(당신 포함)는 면역이 아니면 {turns}턴 동안 {effect} 상태가 되어 행동할 수 없습니다. 어떤 피해든 받으면 풀립니다. 몸에 붙은 불도 꺼집니다.',
  purityClears:
    '{reach}칸 이내에서 {toxic}, {paralytic}에서 나온 가스를 없앱니다. 없앨 가스가 있었거나 당신이 그 범위 안에 있을 때만 감정됩니다.',
  scrollRandom:
    '어느 룬이 어느 주문서인지는 게임마다 새로 섞입니다. {wipe}는 항상 같은 모습입니다.',
  scrollUnknownPrice: '감정하지 않은 주문서는 가격이 모두 같습니다:',
  scrollRule:
    '주문서를 읽으면 한 턴이 걸리고 그 주문서가 감정됩니다({mirror}는 {image}이 하나라도 나타나야 감정됩니다). 실명 상태에서는 읽을 수 없습니다.',
  scrollBurns:
    '바닥에 그대로 놓인 주문서는 불에 타지만, {wipe}는 타지 않습니다. {holder}에 든 주문서는 당신이 불타도 안전합니다.',
  scrollChallenge: '“{challenge}” 도전에서는 {upgrade}와 {wipe}를 제외한 주문서가 금화로 바뀝니다.',
  identifyRead: '아이템 하나를 골라 감정합니다.',
  mappingRead: '숨겨진 문과 함정을 포함해 층 전체를 드러냅니다.',
  rechargeRead: '지니고 있는 모든 마법 막대의 충전량을 가득 채웁니다.',
  uncurseRead:
    '착용한 장비와 배낭에 바로 들어 있는 아이템(배낭 속 가방 안의 것은 제외)의 저주를 해제하고, {effect} 상태를 없앱니다.',
  teleportRead: '당신을 이 층의 무작위 위치로 옮깁니다.',
  teleportFails: '다음 층에서는 이동하지 않고 주문서만 소모됩니다: {floors}',
  challengeRead:
    '이 층의 몬스터가 당신의 위치를 알아채고 다가오며, 모든 {mimic}이 정체를 드러냅니다. 또한 시야 안의 몬스터는 당신에게서 떨어진 칸 수와 같은 턴 동안 {effect} 상태가 됩니다.',
  terrorRead:
    '시야 안의 몬스터가 {effect} 상태가 되어 {turns}턴 동안 당신에게서 달아납니다. 첫 턴이 지난 뒤에 피해를 받으면 풀립니다.',
  lullabyRead: '시야 안의 몬스터가 잠들어, 무언가가 깨울 때까지 깨지 않습니다.',
  psionicRead:
    '시야 안의 몬스터가 피해를 받고 {target}턴 동안 {effect} 상태가 됩니다. 당신도 {hero}턴 동안 같은 상태가 됩니다.',
  psionicDamage: '피해는 몬스터의 최대 체력에 따라 다릅니다:',
  mirrorRead:
    '당신 옆의 빈 칸에 당신의 {image}을 최대 {images}개 만듭니다. 거울상은 당신에게서 하나씩 미끄러져 나와, 스스로 볼 수 있는 몬스터와 싸웁니다.',
  mirrorImage:
    '거울상은 각각 체력 {health}만 지니며, 한 번 공격을 명중시키면 사라집니다. 정확도는 당신과 같고, 피해는 나타날 때 한 번 정해진 값을 씁니다. {toxic}에서 나온 가스와 {burning} 상태는 거울상에게 피해를 주지 않습니다.',
  upgradeRead:
    '아이템 하나를 고릅니다. 강화 수치가 {n} 오르고 저주가 해제됩니다. 망가진 아이템은 강화 수치가 오르는 대신 수리됩니다.',
  enchantRead:
    '무기나 갑옷 하나를 고릅니다. 무작위 마법 또는 상형문자가 부여되고, 저주가 해제되며 수리됩니다.',
  wipeRead:
    '보스를 제외하고 이 층의 다른 캐릭터를 모두 죽입니다. 퀘스트 NPC와 상점 주인도 죽습니다. 경험치와 전리품에는 평소 규칙이 적용됩니다.',
  wipeShop: '판매 중인 상품은 무료가 되고, 모든 {mimic} 보물 상자는 평범한 아이템 더미가 됩니다.',
  wipeBurns:
    '당신이 불타는 동안 이 주문서가 배낭에 바로 들어 있는 경우: 불이 이 주문서를 고르면 {chance} 확률로 타 버립니다.',
  wipeBag: '다른 주문서처럼 {holder}에 들어가며, 그 안에 있으면 당신이 불타도 타지 않습니다.',
  shopkeeper:
    '{shopkeeper}이 시야에 있을 때 다음 주문서를 읽으면 주인이 떠나고 상품이 사라집니다: {list}',
  unaffected: '효과 없음: {list}',
  resisted: '피해가 줄어들 수 있음: {list}',
  whenDrunk: '마실 때',
  inFrost: '얼어붙는 범위 안',
  rageCondition: '시야 안의 몬스터, 턴 수는 떨어진 칸 수와 같음',
  onEnemies: '시야 안의 몬스터',
  onYou: '읽는 사람',
  shopOnFloors: '상점 가격({floors}층)',
  immunityBlocks:
    '면역인 동안에는 {gas}에서 나온 가스가 당신에게 피해를 주지 않고, 다음 상태도 되지 않습니다: {list}',
  images: '시야에 있는 당신의 {image}도 다음 주문서의 영향을 받습니다: {list}',
  deaf: '다음은 다가오지 않습니다: {list}',
  wipeSkeleton: '{skeleton}은 죽을 때 그대로 터지며, 당신이 피해를 입을 수 있습니다.',
  noneChance: '하나도 없음',
  shopRandomPotions: '모든 상점은 무작위 물약 {n}개도 팝니다.',
  shopRandomScrolls: '모든 상점은 무작위 주문서도 팝니다: {n}개',
  laboratory: '{room}에 놓인 물약: {n}개. 일부는 그 층에 따로 배정된 것일 수 있습니다.',
  library: '{room}에 놓인 주문서: {n}개. 일부는 그 층에 따로 배정된 것일 수 있습니다.',
  brewQuest:
    '{seed}은 {wandmaker}의 퀘스트 중 하나에서 찾아 달라고 하는 물건입니다. 물약으로 끓여 버리면 그 퀘스트를 끝낼 수 없습니다.',
  brewMore:
    '{n}개를 초과하는 씨앗 묶음을 {pot}에 한꺼번에 넣으면 전부 소모되고 물약은 하나만 나옵니다. 무작위 물약이 나올 확률은 씨앗 개수분의 일이므로, 씨앗이 많을수록 씨앗에 맞는 물약이 나오기 쉽습니다.',
  foundNone: '{depth}층에는 하나도 없습니다.',
  frozenElemental: '{elemental}은 얼어붙는 순간 {damage}의 피해도 받습니다.',
  pickRule:
    '다음 주문서는 아이템을 골라야 합니다: {list}. 감정하지 않은 주문서는 선택을 포기하고 확인하면 주문서가 소모되고 한 턴이 지납니다. 감정한 주문서는 배낭으로 돌아가며 턴이 지나지 않습니다.',
  mindVisionRule:
    '{effect} 상태인 동안에는 다음 주문서를 읽을 때 이 층의 모든 몬스터와 {shopkeeper}도 시야 안에 있는 것으로 칩니다: {list}',
  rageMeans:
    '{effect} 상태라고 앞을 못 보는 것은 아닙니다. 이동할 때 함정 같은 위험한 칸을 더는 피하지 않게 될 뿐입니다.',
  labFloors: '{floors}층에서 자주 볼 수 있는 방: {room}',
  foundSplit: '실험실이 자주 있는 일반 층에서는 약 {lab}, 그 밖의 일반 층에서는 약 {other}',
  foundEven: '일반 층에서 약 {chance}',
  quotaFloorTitle: '따로 배정된 것 하나가 어느 한 층에 놓일 확률:',
  upgradeMayStrip:
    '마법 부여나 상형문자가 있는 아이템은 강화하면 그것이 사라질 수 있습니다. 확률: {page}',
  potionRulesTitle: '모든 물약의 공통 규칙',
  scrollRulesTitle: '모든 주문서의 공통 규칙',
  potionRiskTitle: '감정하지 않은 물약 마시기',
  scrollRiskTitle: '감정하지 않은 주문서 읽기',
  riskWhat: '일어나는 일',
  riskShare: '비율',
  potionRiskNote:
    '비율은 무작위로 생성되는 물약을 기준으로 하며, {strength}처럼 따로 배정되는 것은 세지 않습니다. 이미 감정한 종류는 감정하지 않은 물약일 수 없으므로 비율이 달라집니다.',
  scrollRiskNote:
    '비율은 무작위로 생성되는 주문서를 기준으로 하며, {upgrade}처럼 따로 배정되는 것은 세지 않습니다. 표의 줄끼리는 겹칩니다. 이미 감정한 종류는 감정하지 않은 주문서일 수 없으므로 비율이 달라집니다.',
  riskToxic: '발밑에 유독 가스: {potion}',
  riskParalytic: '발밑에 마비 가스: {potion}',
  riskFlame: '몸에 불이 붙음: {potion}',
  riskFrost: '몸이 얼어붙음: {potion}',
  riskSafe: '해로운 일 없음',
  riskChallenge: '이 층의 몬스터가 당신에게 몰려옴: {scroll}',
  riskBlind: '당신이 실명(시야 안의 몬스터는 피해를 받음): {scroll}',
  riskTeleport: '이 층의 다른 곳으로 이동: {scroll}',
  riskPick: '아이템을 골라야 함, 포기하고 확인하면 주문서 낭비: {scroll}',
  riskShop: '시야 안의 상점 주인이 떠나고 상품이 사라짐: {scroll}',
  inGas: '그 가스 속',
  inFire: '그것이 붙인 불 속',
  ordinaryFloors: '일반 층은 보스 층도 아니고 상점이 있는 층도 아닌 층입니다.',
  potionShopkeeper:
    '다음 물약을 {shopkeeper}에게 던져 깨뜨리면 주인이 떠나고 상품이 사라집니다: {list}',
} satisfies WikiTranslation<typeof en>;
