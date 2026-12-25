import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: 웹 에디션',
    pageTitle: 'Pixel Dungeon Anthology: 웹 에디션',
    description:
      '브라우저에서 픽셀 던전을 무료로 플레이하고, 여러 언어로 된 완전한 위키도 이용해 보세요. 픽셀 던전과 그 변형 게임을 모은 비공식 웹 모음집입니다.',
    language: '언어',
    unreviewed: '일부 번역 원어민 미검수',
    close: '닫기',
    sourceCode: '이 버전의 소스 코드',
    licenses: '라이선스',
    unofficial:
      '이 프로젝트는 비공식 팬 작품이며, 원작자 Watabou 및 각 변형 게임 제작자와는 관련이 없습니다.',
  },
  PixelDungeon: {
    name: '픽셀 던전',
    play: '시작',
    wiki: '위키',
    portedFrom: '{game}에서 이식',
  },
} satisfies Translation<typeof en, 'ko'>;
