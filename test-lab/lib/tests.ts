export type Choice = { text: string; score: number };
export type Question = { text: string; choices: Choice[] };
export type Quiz = {
  slug: string;
  title: string;
  description: string;
  emoji: string;
  questions: Question[];
  results: { min: number; title: string; description: string }[];
};

export const tests: Quiz[] = [
  {
    slug: 'dialect',
    title: '사투리 능력고사',
    description: '지역별 사투리 표현, 얼마나 알고 있을까?',
    emoji: '🗣️',
    questions: [
      { text: '“마”라는 말의 느낌으로 가장 가까운 것은?', choices: [{ text: '친근하게 부르는 말', score: 2 }, { text: '놀라움을 표현하는 말', score: 1 }, { text: '정중한 인사말', score: 0 }] },
      { text: '“겁나게 좋다”의 뜻은?', choices: [{ text: '매우 좋다', score: 2 }, { text: '조금 좋다', score: 1 }, { text: '무섭고 싫다', score: 0 }] },
      { text: '“얼라”는 누구를 가리킬까?', choices: [{ text: '아이', score: 2 }, { text: '어른', score: 0 }, { text: '친구', score: 1 }] }
    ],
    results: [
      { min: 0, title: '사투리 새싹', description: '아직은 표준어가 편한 단계! 하나씩 익혀봐요.' },
      { min: 3, title: '사투리 탐험가', description: '제법 귀에 익은 표현들이 있네요.' },
      { min: 5, title: '사투리 고수', description: '지역 말맛을 잘 아는 사투리 고수예요!' }
    ]
  },
  {
    slug: 'kkondae',
    title: '꼰대력 테스트',
    description: '나도 모르게 옛날 방식만 고집하고 있을까?',
    emoji: '🧓',
    questions: [
      { text: '후배가 내 방식과 다르게 일하면?', choices: [{ text: '이유를 듣고 맡긴다', score: 0 }, { text: '내 방식도 알려준다', score: 1 }, { text: '일단 내 방식대로 하라고 한다', score: 2 }] },
      { text: '“요즘 애들은 말이야”라는 말을 자주 하나요?', choices: [{ text: '거의 안 한다', score: 0 }, { text: '가끔 한다', score: 1 }, { text: '자주 한다', score: 2 }] },
      { text: '퇴근 후 연락은?', choices: [{ text: '급한 일 아니면 다음 날', score: 0 }, { text: '상황에 따라 다르다', score: 1 }, { text: '업무니까 바로 답해야 한다', score: 2 }] }
    ],
    results: [
      { min: 0, title: '수평 소통러', description: '상대의 방식과 경계를 존중하는 편이에요.' },
      { min: 3, title: '잠재적 꼰대', description: '좋은 의도라도 상대의 입장을 한 번 더 살펴봐요.' },
      { min: 5, title: '전통의 수호자', description: '내 기준이 모두의 기준은 아닐 수 있어요!' }
    ]
  },
  {
    slug: 'love-style',
    title: '연애 유형 테스트',
    description: '연애할 때 드러나는 나의 소통 스타일',
    emoji: '💗',
    questions: [
      { text: '연락이 늦어지면 나는?', choices: [{ text: '상대 사정을 기다린다', score: 0 }, { text: '무슨 일인지 물어본다', score: 1 }, { text: '불안해서 계속 확인한다', score: 2 }] },
      { text: '갈등이 생겼을 때?', choices: [{ text: '차분히 대화한다', score: 0 }, { text: '시간을 갖고 이야기한다', score: 1 }, { text: '감정이 먼저 앞선다', score: 2 }] },
      { text: '데이트 계획은?', choices: [{ text: '함께 정한다', score: 0 }, { text: '상대에게 주로 맡긴다', score: 1 }, { text: '내가 원하는 대로 정한다', score: 2 }] }
    ],
    results: [
      { min: 0, title: '든든한 안정형', description: '대화와 신뢰를 바탕으로 관계를 만들어가요.' },
      { min: 3, title: '섬세한 배려형', description: '상대의 마음을 살피는 만큼 내 마음도 표현해봐요.' },
      { min: 5, title: '열정 가득형', description: '마음이 큰 만큼 서로의 속도를 맞추는 게 중요해요.' }
    ]
  },
  {
    slug: 'social-sense',
    title: '눈치력 테스트',
    description: '말하지 않아도 분위기를 잘 읽는 편일까?',
    emoji: '👀',
    questions: [
      { text: '모임에서 대화가 끊겼다면?', choices: [{ text: '자연스럽게 질문을 던진다', score: 0 }, { text: '잠시 분위기를 본다', score: 1 }, { text: '휴대폰을 본다', score: 2 }] },
      { text: '친구의 표정이 어두워 보이면?', choices: [{ text: '괜찮은지 조심스럽게 묻는다', score: 0 }, { text: '먼저 기다려준다', score: 1 }, { text: '평소처럼 행동한다', score: 2 }] },
      { text: '단체 채팅방에서 의견이 갈리면?', choices: [{ text: '양쪽 의견을 듣는다', score: 0 }, { text: '상황을 지켜본다', score: 1 }, { text: '내 의견부터 강하게 말한다', score: 2 }] }
    ],
    results: [
      { min: 0, title: '분위기 레이더', description: '상황을 세심하게 살피는 편이에요.' },
      { min: 3, title: '적당한 눈치력', description: '필요할 때 한 번 더 주변을 살펴보면 좋아요.' },
      { min: 5, title: '마이웨이 매력러', description: '눈치보다 솔직함이 앞서는 타입일 수 있어요.' }
    ]
  }
];

export function getTest(slug: string): Quiz | undefined {
  return tests.find((test) => test.slug === slug);
}
