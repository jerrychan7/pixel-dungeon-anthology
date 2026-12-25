import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: '네 직업 비교',
  classColumn: '직업',
  health: '체력',
  strength: '힘',
  weapon: '무기',
  carried: '그 밖의 소지품',
  quickslot: '퀵슬롯',
  known: '처음부터 감정됨',
  unlock: '해금',
  none: '없음',
  always: '선택 가능',
  unlockShort: '{boss} 처치 후',
  quantity: '{item} × {n}',
  common:
    '모든 직업은 이 밖에 {armor}(착용 상태), {food} 하나, {keyring}도 가지고 시작합니다. 시작 장비는 모두 감정된 상태입니다.',
  unlockHuntress:
    '{huntress} 직업은 {boss}({depth}층)을 한 번 처치하기 전까지 잠겨 있습니다. 어느 게임에서 어떤 직업으로 처치해도 됩니다.',
  traits: '직업 특성',
  quoted: '“{text}”',
  warrior1: '전사는 힘 {str}, 다른 직업은 힘 {base}에서 시작합니다.',
  warrior2: '{sword}는 재련할 수 있습니다. {upgrading} 항목을 참고하세요.',
  warrior3:
    '투척할 때는 무기의 힘 요구치가 {points} 더 높은 것으로 계산해 정확도를 정합니다. 피해와 투척에 걸리는 시간에는 영향이 없습니다.',
  warrior4: '어떤 음식이든 먹으면 체력도 최대 {heal}만큼 회복합니다.',
  warrior5: '{potion}을 감정한 상태로 시작합니다.',
  mage1: '{wand}는 마법 분해를 할 수 있습니다. {upgrading} 항목을 참고하세요.',
  mage2:
    '마법사에게서 더 빨리 충전되는 것은 강화한 마법 막대뿐입니다. 한 번 충전하는 시간은 {base}턴을 마법 막대의 강화 수치에 하나를 더한 값의 제곱근으로 나눈 것입니다. 강화하지 않은 마법 막대는 시작할 때의 마법 막대를 포함해 다른 직업과 똑같은 속도로 충전됩니다. 게임의 설명에는 이 조건이 나오지 않습니다. 망가진 마법 막대는 강화하지 않은 것으로 칩니다.',
  chargeLevel: '마법 막대 강화 수치',
  chargeMage: '마법사: 충전당 턴',
  chargeOther: '다른 직업',
  mage3:
    '어떤 음식이든 먹으면, 장착했거나 배낭에 넣어 둔 모든 마법 막대의 충전량이 각각 {charge} 회복됩니다.',
  mage4:
    '마법 막대를 무기로 장착할 수 있는 것은 마법사뿐입니다. 힘 요구치는 없습니다. 근접 피해는 {wands}에서 확인하세요.',
  mage5: '{scroll}를 감정한 상태로 시작합니다.',
  rogue1: '시작 반지는 이미 끼고 있는 {ring} +{level}입니다.',
  rogue2: '아직 모르는 종류의 반지를 끼면 종류는 알게 되지만 강화 수치는 알 수 없습니다.',
  rogue3:
    '착용한 갑옷의 힘 요구치를 초과한 힘 하나마다 회피가 {bonus}씩 늘어납니다. 어떤 갑옷이든 적용되며, 가벼운 갑옷일수록 초과 힘이 더 많이 남을 뿐입니다. 게임의 설명에는 가벼운 갑옷만 언급됩니다.',
  rogue4:
    '걸어가면서 숨겨진 칸을 발견할 확률이 더 높습니다. 레벨 {first}에서 {low}, 레벨 {last}부터 {high}이고, 다른 직업은 {otherLow}와 {otherHigh}입니다. 저장한 게임을 불러온 뒤에는 레벨 {first}로 계산합니다. {noticing} 항목을 참고하세요.',
  rogue5: '허기가 {other}턴이 아니라 {rogue}턴마다 늘어납니다. 참고: {hunger}.',
  rogue6: '{scroll}를 감정한 상태로 시작합니다.',
  huntress1: '시작 체력이 {health}입니다. 다른 직업은 {base}입니다.',
  huntress2: '{boomerang}은 던진 뒤 돌아오며, 다른 투척 무기와 달리 강화할 수 있습니다.',
  huntress3:
    '초과 힘이 투척 무기에는 추가 피해를 주지만 근접 무기에는 주지 않습니다. 다른 직업과는 반대입니다. 투척할 때는 정확도와 속도도 무기의 힘 요구치가 {points} 낮은 것으로 계산합니다.',
  huntress4:
    '이슬 하나로 회복하는 체력이 {extra} 더 많습니다. {first}–{every}층에서는 {near}, {from}층부터는 {far}입니다. 다른 직업은 각각 {otherNear}, {otherFar}입니다.',
  huntress5: '정확히 {distance}칸 떨어진 몬스터는 벽 너머에 있어도 보입니다.',
  throwEquip:
    '{rogue}과 {huntress}은 투척 무기를 무기 칸에 장착할 수도 있습니다. 다른 직업은 할 수 없습니다.',
  armorTitle: '직업 갑옷 능력',
  armorFrom: '이 능력은 {armor}에 있습니다.',
  subclassTitle: '세부 직업과 전직의 서',
  tomeWhere:
    '세부 직업은 {tome}를 읽으면 얻으며, 직업마다 둘 중 하나를 고릅니다. 이 책은 {depth}층의 보스 {tengu}가 떨어뜨립니다. 예외는 아래에 있습니다.',
  tomeBadge: '전직의 서를 처음 주우면 그 직업의 전직 배지를 얻습니다.',
  choices: '세부 직업: {first}, {second}.',
  gladiator:
    '근접 무기로 명중한 공격만 셉니다(맨손, 마법 막대, 투척 무기는 제외). 연속 타격의 {from}번째 명중부터는 명중할 때마다 방어력을 뺀 뒤의 피해에서 일정 비율을 더합니다. 처음에는 {bonus}, 그 뒤로 한 번 더 명중할 때마다 {step}씩 늘어납니다. 다음 명중이 너무 늦으면 연속 타격이 끊깁니다. 참고: {combo}.',
  berserkerFury:
    '체력을 잃은 뒤 남은 체력이 최대치의 {share} 이하이면 {fury} 상태가 됩니다. 근접 무기, 맨손, 투척 무기 모두 피해가 {factor}배가 되며, 체력이 다시 {share}를 넘을 때까지 유지됩니다. 체력이 {share} 이하일 때 이 세부 직업을 선택하거나, 영웅의 도약에 치른 체력 때문에 그 이하가 되어도 같은 상태가 됩니다.',
  berserkerSpeed:
    '주위 칸에 캐릭터가 {from}명 이상 있으면 근접 공격이 빨라집니다. 아군도 포함합니다(게임의 설명에는 적이라고 나옵니다). {from}명일 때 공격 시간이 {two} 줄고, 한 명 늘 때마다 {each}씩 더 줄며, 여덟 칸이 모두 차면 {eight} 줄어듭니다. 투척에는 영향이 없습니다. 참고: {speed}.',
  warlock:
    '경험치를 얻을 때마다 발동하며, {experience}으로 얻는 경우도 포함합니다. 게임의 설명에는 적을 처치한 뒤라고 나오지만, 경험치를 주지 않는 처치는 아무 효과가 없습니다. {first}–{every}층에서는 체력을 {min} 회복하고, 그 뒤 {every}층마다 {step}씩 더 회복하며, {from}층부터는 {max} 회복합니다. 허기도 {hunger}턴만큼 줄어듭니다.',
  battlemage:
    '무기 칸에 마법 막대를 장착해야 합니다. 피해를 준 공격은 먼저 그 마법 막대의 충전량을 {charge} 회복하고, 그다음 현재 충전량을 피해에 더합니다. 더하는 값은 빈 마법 막대의 {empty}부터 마법 막대의 최대 충전량까지입니다(시작 마법 막대는 {cap}, 강화하면 최대 {most}). 가득 찬 마법 막대는 충전량이 늘지 않고, 강화한 것이라면 내구도가 하나 줄어듭니다.',
  battlemageMark: '투척이 명중하면 {sniper}처럼 대상에 표식도 남깁니다.',
  assassin:
    '당신을 아직 발견하지 못한 몬스터에게는 근접 공격(맨손 포함)과 투척 무기가 추가 피해를 주며, 공격이 강할수록 더 많이 추가될 수 있습니다. 예를 들어 {damage}의 피해를 줄 공격에는 {min}–{max}의 피해가 추가됩니다. 마법 막대 발사에는 추가 피해가 없고, {exempt}도 이 추가 피해를 받지 않습니다. 참고: {surprise}.',
  freerunnerSpeed:
    '굶주리지 않았고 힘이 갑옷의 힘 요구치 이상이면 평소의 {speed}배 속도로 이동합니다.',
  freerunnerEvasion:
    '같은 조건에서, 어딘가로 가는 중(공격하거나 물건을 주우러 걸어가는 것 포함)에는 회피가 {evasion}배가 됩니다. 공격을 맞으면 걸음이 멈추고, 다시 걷기 전까지 이 보너스가 사라집니다. 가만히 서 있거나 제자리에서 공격할 때는 보너스가 없습니다.',
  sniper:
    '투척 무기는 대상의 방어력을 무시합니다. 투척이 명중하면 그 무기의 평소 공격 시간의 {mark}배 동안 대상에 표식이 남습니다. 다음 투척이 표식이 있는 대상을 향하면 걸리는 시간이 평소의 {half}입니다. 다음에 어떤 캐릭터에게든 투척하면 이전 표식은 사라집니다. 귀검을 포함한 근접 공격에는 아무 이점이 없습니다.',
  wardenBark:
    '높게 자란 풀이나 식물 위에 올라서면 최대 체력의 삼분의 일(소수점 이하 버림)만큼 {barkskin} 효과를 얻습니다. 이 수치는 방어력에 더해지며 턴마다 하나씩 줄어듭니다.',
  wardenLoot:
    '누가 또는 무엇이 식물을 발동시키든, 씨앗({seed})과 이슬({dew})이 남을 수 있습니다. 높게 자란 풀에서 더 얻는 것은 없습니다.',
  allTitle: '모든 영웅 공통',
  growth:
    '레벨이 오를 때마다 최대 체력, 정확도, 회피가 늘고 힘은 늘지 않습니다. 늘어나는 양과 레벨마다 필요한 경험치는 {levels} 항목을 참고하세요.',
  cap: '최대 레벨은 없습니다. 레벨 {limit} 초과부터는 어떤 몬스터도 경험치를 주지 않습니다. {experience}으로는 여전히 레벨이 오릅니다.',
  searching:
    '탐색은 {distance}칸 이내를 확인하며, 그곳에 숨겨진 것은 반드시 찾습니다. 아무것도 없으면 {turns}턴이 걸립니다. 무언가를 찾으면 {long}턴이 걸릴 수 있으며, 그 확률은 레벨 {first}에서 {low}, 레벨 {last}부터 {high}입니다({rogue}은 {rogueLow}와 {rogueHigh}). {ring}는 범위를 바꿉니다. 걸어가며 발견하기: {noticing}.',
  regeneration: '굶주리지 않으면 {turns}턴마다 체력을 {health} 회복합니다. 참고: {regen}.',
  strengthLinks: '힘: {potion}으로 올립니다. 참고: {short}, {damage}.',
  lowStrength: '힘이 부족할 때',
  spareStrength: '당신의 피해',
  comboLink: '연속 타격 표',
  armorShared: '직업 갑옷 능력 공통',
  armorKit: '직업 갑옷은 {depth}층에서 {king}이 떨어뜨리는 {kit}로 만듭니다.',
  upgradingSection: '“Upgrading items”',
  noticingSection: '“Noticing hidden things”',
  levelsSection: '“Experience and hero levels”',
  wandsLink: '마법 막대 페이지',
} satisfies WikiTranslation<typeof en>;
