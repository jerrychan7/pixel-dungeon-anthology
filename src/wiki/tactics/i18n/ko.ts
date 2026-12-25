import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '“{rules}”에는 게임 규칙이 실제로 하는 일을 적습니다. “{advice}”은 그 규칙에서 이끌어 낸 이 위키의 제안이며, 각 조언에는 근거가 적힌 곳으로 가는 링크와 함께 이유를 적습니다.',
  rules: '규칙',
  advice: '조언',
  newcomer: '화면이 낯설다면 {screen}과 {controls}을 먼저 읽으세요.',
  spoilerBosses: '이 페이지에는 각 보스의 행동 방식과 상대하는 방법이 나옵니다.',
  spoilerRegions: '이 페이지에는 각 지역의 위험, 퀘스트, 보스가 나옵니다.',
  boss: '보스',
  immune: '면역',
  resists: '저항',
  effect: {
    Paralysis: '마비',
    Terror: '공포',
    Sleep: '자장가',
    Poison: '중독',
    Burning: '불',
    ToxicGas: '유독 가스',
  },
} satisfies WikiTranslation<typeof en>;
