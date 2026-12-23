// ko 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: '소개',
  },
  AmuletScene: {
    amulet: '옌더의 부적',
    text: '당신은 마침내 옌더의 아뮬렛을 거머쥐었습니다. 이 힘을 이용해서 당신은 세상을 손에 넣거나 아니면 평화와 번영을 가져다 주는 등 여러 가지 일을 할 수 있습니다. 어쨌든, 당신의 인생은 완전히 바뀔 것이고, 게임은 여기서 끝날 겁니다. 아니면, 아주 잠시 필멸자로 남을 수도 있고요.',
    exit: '오늘은 여기까지',
    stay: '아직 할 일이 남았다',
  },
  BadgesScene: {
    title: '당신이 획득한 배지',
  },
  ExitButton: {
    back: '뒤로',
  },
  InterlevelScene: {
    descending: '내려가는 중',
    ascending: '올라가는 중',
    loading: '로드 중',
    resurrecting: '부활 중',
    returning: '돌아오는 중',
    falling: '떨어지는 중!',
    fileNotFound: '파일을 찾지 못함. 어떠한 이유로...',
    error: '무언가 잘못 되었다...',
  },
  RankingsScene: {
    title: '최고 랭킹',
    noGames: '아직 한 번도 모험하지 않았습니다.',
    total: '총 모험 횟수:',
    noInfo: '추가 정보가 없습니다.',
  },
  StartScene: {
    load: '불러 오기',
    newGame: '새 게임 시작',
    erase: '현재 게임 삭제',
    really: '정말 게임을 새로 시작 하시겠습니까?',
    warning: '현재 게임 진행 상황은 지워집니다.',
    yes: '네, 새로운 게임 시작',
    no: '아니오, 메인 메뉴로',
    winTheGame: '"도전"을 해제하려면, 아무 직업으로 게임을 클리어 하세요.',
  },
  SurfaceScene: {
    gameOver: '게임 오버',
  },
  TitleScene: {
    play: '시작',
    rankings: '랭킹',
    badges: '배지',
    about: '소개',
    settings: '설정',
  },
} satisfies Translation<typeof en, 'ko'>;
