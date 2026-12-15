// 실데이터 — 기존 joshua-site(metadata.json, PortfolioSection, ClientLogos)에서 이식.
// Education Data Rule: 이 파일의 사례·수치는 조쉬 제공 1차 자료 기반만 허용.

export const SITE = {
  name: 'JOSHUA',
  legalName: '주식회사 조슈아앤컴퍼니',
  nameKo: '조슈아앤컴퍼니',
  url: 'https://joshua.site',
  email: 'hello@joshua.site',
  phone: '010-8615-9060',
  tel: '02-3149-6920',
  address: '서울특별시 구로구 디지털로26길 43, 엘동 5층 502, 503호 (구로동, 대륭포스트타워8차)',
  bizNo: '189-87-03956',
  ceo: '김승권',
  sns: {
    youtube: 'https://www.youtube.com/@builderjoshkim',
    linkedin: 'https://www.linkedin.com/in/uxjosh/',
    threads: 'https://www.threads.com/@joshproductletter',
  },
} as const;

export const LOGOS = [
  { name: '삼성', src: '/logos/samsung.svg' },
  { name: 'LG전자', src: '/logos/lg.svg' },
  { name: 'SK하이닉스', src: '/logos/skhynix.svg' },
  { name: 'SK이노베이션', src: '/logos/skinnovation.svg' },
  { name: 'SK주식회사', src: '/logos/sk.svg' },
  { name: '카카오뱅크', src: '/logos/kakaobank.svg' },
  { name: '카카오모빌리티', src: '/logos/kakaomobility.svg' },
  { name: '델 테크놀로지스', src: '/logos/dell.svg' },
  { name: '세일즈포스', src: '/logos/salesforce.svg' },
  { name: '신한', src: '/logos/shinhan.svg' },
  { name: '이노션', src: '/logos/innocean.svg' },
  { name: '뷰티셀렉션', src: '/logos/beautyselection.png' },
  { name: 'LG U+', src: '/logos/lguplus.svg' },
  { name: '밀리의서재', src: '/logos/millie.png' },
  { name: '월급쟁이부자들', src: '/logos/weolbu.png' },
] as const;

export interface Project {
  slug: string;
  title: string;
  hook?: string; // 수치 훅 헤드라인 (피처 카드용)
  description: string;
  category: string;
  year: string;
  image: string;
}

export const PROJECTS: Project[] = [
  {
    slug: 'sk-knowledge-ax',
    title: 'SK그룹 전사 경영 지식 AX 전환 및 멀티모달 오케스트레이션',
    hook: '지식자산 75,000건, 전사 경영 지식이 답하기 시작하다',
    description:
      'SK그룹의 핵심 지식 자산 7만 5천 건을 RAG 기반으로 체계화하고, 선대회장의 화법과 음성으로 응답 및 발표자료를 자동 생성하는 엔터프라이즈 AX 시스템입니다.',
    category: 'Enterprise AX',
    year: '2026',
    image: '/portfolio/ax-2026-02.png',
  },
  {
    slug: 'sk-culture-diagnosis',
    title: 'SK그룹 22개 계열사 조직문화 진단 통합 분석 및 데이터 인텔리전스 대시보드',
    hook: '8주에서 1일로, 22개 계열사 조직문화 진단 자동화',
    description:
      '22개 계열사 약 3만 4천 건 응답 데이터를 PPT로 수기 정리하며 8주가 소요되던 조직문화 진단 사이클을, Raw XLS 업로드만으로 5개 영역 점수·주관식 분석·Heatmap·Alert까지 1일 내 자동화한 SK그룹 전사 조직문화 인텔리전스 대시보드입니다.',
    category: 'Data Intelligence',
    year: '2026',
    image: '/portfolio/ax-2026-70.png',
  },
  {
    slug: 'sk-icheon-forum',
    title: 'SK그룹 임원 리더십 포럼 AI 페르소나 라이브 인터랙션 시스템',
    hook: '이천포럼, 사장단 토론에 AI 페르소나가 라이브로 답하다',
    description:
      '사장단 토론이 사회자 진행에 전적으로 의존하던 SK 이천포럼에서, 사전 학습된 AI 페르소나가 라이브 아바타로 응답하고 모더레이터가 단일 컨트롤 패널에서 송출·자막·패널을 실시간 조정할 수 있도록 구축한 컨버세이셔널 AI 시스템입니다.',
    category: 'Conversational AI',
    year: '2026',
    image: '/portfolio/ax-2026-60.png',
  },
  {
    slug: 'sk-ai-capability-platform',
    title: 'SK그룹 전사 AI 역량 혁신 플랫폼 및 구성원 활동 데이터 인텔리전스',
    description:
      'SK그룹 교육 조직의 AI 내재화를 가속하기 위해 4단계 역할 기반 권한 체계와 AI 에이전트 마켓플레이스, 성과 정량 측정 시스템을 통합한 엔터프라이즈 AX 거버넌스 플랫폼입니다.',
    category: 'AX Governance',
    year: '2026',
    image: '/portfolio/ax-2026-12.png',
  },
  {
    slug: 'sk-hrd-orchestration',
    title: 'SK그룹 HRD 교육운영 지능화 및 AI 에이전트 오케스트레이션 시스템',
    description:
      '복잡한 교육과정 관리와 신규 담당자의 온보딩을 돕기 위해 Slack 연동 Q&A, D-day 기반 마일스톤 자동 생성 및 체크리스트 추적 기능을 통합한 SK그룹 전사적 AX 솔루션입니다.',
    category: 'Enterprise AX',
    year: '2026',
    image: '/portfolio/ax-2026-21.png',
  },
  {
    slug: 'sk-pi-dashboard',
    title: 'SK그룹 교육그룹 전사 성과지표(PI) 실시간 통합 관리 및 데이터 인텔리전스',
    description:
      'SK그룹 교육 영역의 11개 핵심 성과지표(KPI)를 실시간으로 통합 조망하고 데이터 기반의 빠른 의사결정을 지원하기 위해 수작업 프로세스를 자동화한 엔터프라이즈 PI 대시보드입니다.',
    category: 'Data Intelligence',
    year: '2026',
    image: '/portfolio/ax-2026-30.png',
  },
  {
    slug: 'sk-offline-education',
    title: 'SK그룹 인재개발 AI 오케스트레이션 및 오프라인 교육 운영 통합 플랫폼',
    description:
      '15개 계열사, 수만 명 대상의 오프라인 집합교육 운영 시 발생하는 학습자 취합, 분과 편성, 좌석 배치, 7종 인쇄물 제작 및 AI 설문 분석을 통합 오케스트레이션하는 엔터프라이즈 운영 대시보드입니다.',
    category: 'Enterprise AX',
    year: '2026',
    image: '/portfolio/ax-2026-42.png',
  },
  {
    slug: 'sk-creative-ai-qa',
    title: 'SK그룹 사내 교육 플랫폼 AI 멀티모달 이미지 생성 및 자동 QA 시스템',
    description:
      '교육 홍보물 제작 시간을 수일에서 수 분으로 단축하기 위해 멀티모달 AI 기반 이미지 생성 워크플로우와 Vision QA 자동 품질 검증 파이프라인을 구축한 창의적 AX 솔루션입니다.',
    category: 'Creative AI & AX',
    year: '2026',
    image: '/portfolio/ax-2026-52.png',
  },
  {
    slug: 'sk-ceo-signal',
    title: 'SK그룹 CEO 시그널 인텔리전스 및 일일 자동 브리핑 시스템',
    description:
      '다양한 채널에 분산된 시장·경쟁사 시그널을 페르소나별 코멘트와 경쟁사 매트릭스까지 자동 큐레이션하여 매일 텔레그램으로 자동 브리핑하는 CEO 전용 인사이트 인텔리전스 플랫폼입니다.',
    category: 'Data Intelligence',
    year: '2026',
    image: '/portfolio/ax-2026-80.png',
  },
  {
    slug: 'sk-english-coach',
    title: 'SK그룹 글로벌 비즈니스 영어 자료 작성·발표 통합 코칭 AI 에이전트',
    description:
      '직무·산업별 영문 콘텐츠 큐레이션과 발음 코칭, 압박 Q&A 롤플레잉, 사내 글로서리 연동까지 단일 에이전트로 통합한 글로벌 비즈니스 커뮤니케이션 AI 코칭 솔루션입니다.',
    category: 'AI Coaching',
    year: '2026',
    image: '/portfolio/ax-2026-90.png',
  },
];

export interface Education {
  year: string;
  client: string;
  title: string;
  description: string;
  image?: string;
}

export const EDUCATION: Education[] = [
  { year: '2026', client: '카카오뱅크', title: "임원 대상 'AI Agent 시대' 특강", description: '카카오뱅크 임원진을 대상으로 AI 에이전트가 가져올 비즈니스 패러다임 전환과 금융 서비스의 미래를 다뤘습니다. 의사결정자가 반드시 알아야 할 AI 도입 전략과 실행 우선순위를 제시했습니다.', image: '/portfolio/education/IMG_0340.webp' },
  { year: '2026', client: '카카오모빌리티', title: '디자인과 AI 에이전트', description: '프로덕트 디자이너 관점에서 AI 에이전트를 활용한 디자인 워크플로우 혁신과 사용자 경험 설계 방법론을 공유했습니다.' },
  { year: '2026', client: '신한은행', title: 'AI Transformation 전략 및 실습', description: '금융권의 AI Transformation 전략 수립부터 실무 적용까지, 실습 중심의 워크숍을 진행했습니다. 참가자들이 직접 AI 에이전트를 구축하며 업무 자동화의 가능성을 체득했습니다.', image: '/portfolio/education/IMG_0627.jpg' },
  { year: '2025', client: 'SK이노베이션', title: 'Claude Co-Work 강의', description: 'SK이노베이션 구성원을 대상으로 Claude를 활용한 협업·자동화 방법론을 강의했습니다. 실제 업무 시나리오에 바로 적용 가능한 Claude Co-Work 프레임워크를 전수했습니다.', image: '/portfolio/education/IMG_0344.jpg' },
  { year: '2026', client: 'LG전자', title: 'AI 시대의 디자인 & Figma MCP 디자인 자동화', description: 'AI 시대 디자이너의 역할 재정의와 Figma MCP를 활용한 디자인 자동화 워크플로우를 다뤘습니다.' },
  { year: '2025', client: '삼성전자', title: 'AI 교육 영상 콘텐츠 정기 납품', description: '삼성전자 사내 AI 교육 프로그램에 정기적으로 영상 콘텐츠를 납품하고 있습니다. 임직원의 AI 리터러시 향상을 위한 실무형 커리큘럼을 지속 제작합니다.' },
  { year: '2025', client: '밀리의 서재', title: '멀티에이전트 시스템 강의', description: '여러 AI 에이전트가 협업하는 멀티에이전트 시스템 설계 방법과 콘텐츠·서비스 영역에서의 적용 사례를 다뤘습니다.', image: '/portfolio/education/IMG_0872.jpg' },
  { year: '2025', client: '뷰티셀렉션', title: '8주 Claude Code 트레이닝', description: '8주간의 집중 트레이닝으로 비개발자도 Claude Code로 실제 업무 자동화 도구를 직접 만들 수 있도록 지원했습니다. 조직의 AI 역량을 내재화하는 장기 프로그램입니다.' },
  { year: '2025', client: '월급쟁이부자들', title: '멀티에이전트 & Claude Co-Work 자동화 사례', description: '멀티에이전트 시스템과 Claude Co-Work을 활용한 실제 자동화 사례를 공유하고, 콘텐츠·운영 업무에 즉시 적용 가능한 워크플로우를 함께 설계했습니다.', image: '/portfolio/education/IMG_0723.webp' },
  { year: '2025', client: 'SK하이닉스', title: 'AI 활용 기업 교육', description: 'SK하이닉스 임직원을 대상으로 실무에 바로 적용 가능한 AI 활용법과 자동화 사례를 강의했습니다. 제조업 환경에서의 생산성 향상 시나리오를 함께 모색했습니다.', image: '/portfolio/education/IMG_0346.jpg' },
  { year: '2025', client: '삼성금융연수원', title: 'AI 활용 기업 교육', description: '삼성금융 계열사 임직원을 대상으로 금융 업무 환경에 특화된 AI 활용 방법과 보안을 고려한 도입 가이드라인을 제시했습니다.' },
  { year: '2025', client: '충남대학교', title: 'AI RISE 학술회 초청 강의', description: '충남대학교 AI RISE 학술회에 초청 연사로 참여해, 산업 현장의 AI 에이전트 도입 사례와 학계가 주목해야 할 실무 이슈를 공유했습니다.', image: '/portfolio/education/IMG_0345.jpg' },
];

/* 2026년 교육·강연 이력. hello@joshua.site 메일(일정 확정·교안 전달·강사료 정산 기록)로 확인한 건만 싣는다.
   금액·에이전시·담당자 정보는 싣지 않는다. 최종 확인 2026-12-15. */
export interface EduLog {
  date: string; // MM.DD, 기간이면 MM.DD–MM.DD, 날짜 미상이면 MM월
  org: string;
  title: string;
  status?: 'ongoing' | 'upcoming';
}

/* 2027년 일정과 날짜 미정 건은 오너 요청(2026-12-15)으로 실었다. 정기 갱신 때 지우지 말 것.
   날짜가 정해지면 고치고, 끝나면 완료로 옮긴다. */
export const EDU_2026_NEXT: EduLog[] = [
  { date: '11–12월', org: 'HD현대중공업', title: '사외 생성형 AI 실습교육 · 20회 40시간 정규 과정', status: 'ongoing' },
  { date: '12.16', org: 'AXYZ Alliance Summit 2026', title: '엔터프라이즈 패널 토크 모더레이터 · AI 운영관리(보안·통제·거버넌스)', status: 'upcoming' },
  { date: '2027.01.08', org: '영신디엔씨', title: '전사 워크숍 AX 강연', status: 'upcoming' },
  { date: '일정 협의 중', org: '폴스타오토모티브코리아', title: '팀 AI 역량 교육 · 8시간', status: 'upcoming' },
];

export const EDU_2026_DONE: EduLog[] = [
  { date: '12.10', org: 'COMEUP 2026', title: 'Future Talk · AI를 도입했는데 왜 회사는 그대로일까' },
  { date: '12.04', org: '신한금융그룹', title: '그룹 AX 컨퍼런스 강연' },
  { date: '12.03', org: '텔레칩스', title: '임직원 명사특강 · 해커톤 이후 AI를 실무로 연결하기' },
  { date: '12.03', org: '하나은행 리포랩', title: '리포랩 3기 데모데이 사회' },
  { date: '11.27', org: '엘리스그룹 이어드림스쿨', title: 'AI 분석·개발 교육생 대상 현직자 특강' },
  { date: '11.24–25', org: 'LG전자 UX연구소', title: '디자이너를 위한 AI 디자인 워크숍 2일 과정' },
  { date: '11.18', org: '연세대학교', title: 'AI 리더십 최고위과정 6기 · AI 네이티브가 되는 방법' },
  { date: '11.07', org: '코리아 AI 아카데미', title: 'AIX 프로티어 후속 세미나 · AI 네이티브가 되는 방법' },
  { date: '10.30', org: '한국증권금융', title: '임직원 AI 특강 · AI 네이티브가 되는 방법' },
  { date: '10.29', org: '리스페이스', title: '기업 고객 초청 행사 강연' },
  { date: '10.21', org: '경기창조경제혁신센터', title: '창업가정신포럼 · AI 네이티브 컴퍼니를 만드는 방법' },
  { date: '10.17', org: '인텔', title: '인텔 AI 세미나 강연' },
  { date: '10월', org: 'LG인화원', title: 'LG그룹 임원교육 EnDP · AI for Company' },
  { date: '09–10월', org: '한국엔젤투자협회', title: '강남구 초기창업자 AX 창업가 과정 · 6주' },
  { date: '09.17', org: '글로벌 스타트업 센터', title: '외국인 창업가 대상 AI 워크숍' },
  { date: '09.12', org: 'AI 컨닝데이', title: 'AI에게 정복당하지 않고 정복하는 방법' },
  { date: '09.07·11', org: '고용노동부 미래내일 일경험', title: '리모트 인턴십 AI 활용력 특강 · 대학생 108명' },
  { date: '09.03', org: 'KB금융그룹', title: 'CIO·IT 경영진 대상 AI 특강' },
  { date: '09.01', org: '아산나눔재단', title: '전 직원 AX 실습 워크숍' },
  { date: '08.27', org: '한빛미디어', title: '도서 세미나 · 클로드 코드로 내 일상을 10x 레버리지하기' },
  { date: '08.27', org: '서울시 미래청년일자리', title: '클로드로 끝내는 스마트 워크 특강' },
  { date: '08.20', org: 'AI Summit Seoul 2026', title: 'AI 네이티브 컴퍼니 강연 · AI Native 팀 패널 모더레이터' },
  { date: '08.18', org: '강남 취·창업허브센터', title: '강남 스타트업 포럼 · AI 네이티브 기업을 만드는 방법' },
  { date: '07.30', org: '크래프톤', title: 'AI Frontier Cofathon 패널 토크 사회' },
  { date: '07.30', org: '한빛미디어', title: '『클로드 에이전트 협업의 기술』 웨비나' },
  { date: '07.21', org: '딥테크 창업사관학교', title: '보육기업 대표 대상 AI 네이티브 기업 구현 세미나' },
  { date: '07월', org: 'SK아카데미', title: 'SK그룹 신입구성원 AI 에이전트 부트캠프' },
  { date: '07.04', org: '서울메타위크 메타콘', title: 'AI Native Company · 나만의 AI 직원들과 일하는 법' },
  { date: '06.26', org: '하이브랩', title: 'UI/UX 직군 특강 · 피그마 MCP와 LLM으로 디자인 자동화' },
  { date: '06.26', org: 'ETRI', title: '클로드 코드와 멀티 에이전트로 일상 자동화하기 세미나' },
  { date: '06.25', org: '플로우 AX Festa', title: 'AX 리더십 패널 토크' },
  { date: '06.18', org: 'LG유플러스', title: 'AI 인사이트 강연 · AI 네이티브 기업의 현주소와 방향' },
  { date: '06.18', org: '아이티인포', title: '델 파트너 고객 세미나 · AI 네이티브 조직을 만드는 방법' },
  { date: '06.09–08월', org: '한국엔젤투자협회', title: '강남구 예비창업자 솔로프리너 과정 · 10주' },
  { date: '06.04–09.03', org: 'LG인화원', title: 'LG그룹 임원교육 EnDP · AI for Company 4회' },
  { date: '06.02', org: '델 테크놀로지스', title: '파트너사 마케터 대상 세미나 연사' },
  { date: '05.27', org: '델 테크놀로지스', title: '마케팅팀 특강 · AI 에이전트로 AI Native Company 도약하기' },
  { date: '05.22', org: '삼성생명', title: '입사 1주년 임직원 143명 대상 강연' },
  { date: '05.21', org: 'Claude Bloom 밋업', title: 'AI Native Company 구축하는 방법' },
  { date: '05.15', org: '현대건설 기술교육원', title: '직업훈련생 대상 생성형 AI 문서 자동화 실습' },
  { date: '04–05월', org: 'LG전자 UX연구소', title: 'AI 시대 디자이너의 역할 세미나 · 바이브코딩 2일 워크숍' },
  { date: '04.30', org: '구름', title: 'COMMIT WORKSHOP · Claude Code와 일상 자동화 7시간' },
  { date: '04.29', org: '누리미디어', title: '클로드 코워크 입문과 실습' },
  { date: '04.25', org: 'SK이노베이션', title: '계열사 임원 AX 역량 강화 AIM 과정 · Claude Cowork 실습' },
  { date: '04.24', org: 'SK하이닉스', title: '임원 AI Leadership 워크숍' },
  { date: '04.23', org: '전자신문인터넷', title: 'AI 네이티브 기업 사례·전략 세미나 연사' },
  { date: '04.21', org: '카카오모빌리티', title: '프로덕트 디자이너 대상 바이브코딩·피그마 MCP 실습' },
  { date: '04.20', org: 'SK mySUNI', title: 'AI CAMP · 클로드 코드와 바이브 코딩 2일 워크숍' },
  { date: '04.14', org: '삼성금융연수원', title: '디지털 임원 연구회 · AI 에이전트 라이브 시연' },
  { date: '03월', org: '밀리의 서재', title: '임직원 150명 대상 Claude Code·Cowork 업무 자동화 실습' },
  { date: '03.20', org: '월급쟁이부자들', title: 'Claude Cowork 실무와 서브에이전트 오케스트레이션' },
  { date: '02.20', org: '카카오뱅크', title: '리더 200명 대상 AI 에이전트 특강' },
  { date: '02.05–04.09', org: '뷰티셀렉션', title: 'Claude Code 업무 자동화 사내 과정 · 9회' },
  { date: '02.03', org: 'MKYU', title: '플러스 휴먼 스쿨 라이브 강의 · AI 활용 케이스 스터디' },
  { date: '01.28', org: '충남대학교', title: 'RISE 사업단 AI 에이전트 특강' },
  { date: '01.21', org: '데브멘토', title: '솔로프리너 수익화 강연' },
  { date: '01월', org: '신한은행', title: '동계 청년 인턴 대상 AI 일잘러들의 협업 방식' },
];

export const EDU_2026_ONLINE: EduLog[] = [
  { date: '온라인', org: '휴넷', title: 'Claude Cowork로 시작하는 바이브 워킹 입문' },
  { date: '온라인', org: '한국능률협회', title: '직장인과 리더를 위한 클로드 코워크 활용법' },
  { date: '온라인', org: '클래스101', title: '2시간 업무 자동화 소수정예 클래스' },
  { date: '온라인', org: '패스트캠퍼스', title: '바이브코딩으로 시작하는 1인 비즈니스 가이드' },
  { date: '온라인', org: '알라딘 아카데미', title: '클로드 코드와 일상 자동화' },
];

/* 2026 이력의 기관명 → 로고. 공식 사이트·CI 페이지에서 받은 파일만 쓴다(직접 그리거나 글자로 대신하지 않는다).
   행사·과정명이 기관명인 경우는 주최 기관의 로고를 쓴다. 없는 기관은 로고 칸 없이 기관명만 나온다. */
export const EDU_LOGO: Record<string, string> = {
  'LG전자 UX연구소': '/logos/lg.svg',
  '신한금융그룹': '/logos/edu/shinhangroup.svg',
  'LG유플러스': '/logos/lguplus.svg',
  '델 테크놀로지스': '/logos/dell.svg',
  'SK이노베이션': '/logos/skinnovation.svg',
  'SK하이닉스': '/logos/skhynix.svg',
  '카카오모빌리티': '/logos/kakaomobility.svg',
  '밀리의 서재': '/logos/millie.png',
  '월급쟁이부자들': '/logos/edu/weolbu.png',
  '카카오뱅크': '/logos/kakaobank.svg',
  '뷰티셀렉션': '/logos/edu/beautyselection.png',
  '신한은행': '/logos/shinhan.svg',
  '크래프톤': '/logos/edu/krafton.svg',
  'MKYU': '/logos/edu/mkyu.png',
  'AXYZ Alliance Summit 2026': '/logos/edu/axyz.svg',
  '폴스타오토모티브코리아': '/logos/edu/polestar.svg',
  'HD현대중공업': '/logos/edu/hdhhi.svg',
  '엘리스그룹 이어드림스쿨': '/logos/edu/elice.png',
  '텔레칩스': '/logos/edu/telechips.svg',
  'COMEUP 2026': '/logos/edu/comeup.png',
  '연세대학교': '/logos/edu/yonsei.png',
  '코리아 AI 아카데미': '/logos/edu/koreaaiacademy.png',
  '한국증권금융': '/logos/edu/ksfc.png',
  '리스페이스': '/logos/edu/respace.png',
  '경기창조경제혁신센터': '/logos/edu/gccei.png',
  '인텔': '/logos/edu/intel.svg',
  '한국엔젤투자협회': '/logos/edu/kban.png',
  '글로벌 스타트업 센터': '/logos/edu/globalstartup.png',
  '고용노동부 미래내일 일경험': '/logos/edu/moel.png',
  'KB금융그룹': '/logos/edu/kbfg.png',
  '아산나눔재단': '/logos/edu/asan.png',
  '한빛미디어': '/logos/edu/hanbit.png',
  '서울시 미래청년일자리': '/logos/edu/seoul.png',
  'AI Summit Seoul 2026': '/logos/edu/aisummit.png',
  '강남 취·창업허브센터': '/logos/edu/gangnam.png',
  '딥테크 창업사관학교': '/logos/edu/deeptech.png',
  '하이브랩': '/logos/edu/hivelab.png',
  'ETRI': '/logos/edu/etri.svg',
  '플로우 AX Festa': '/logos/edu/flow.svg',
  '아이티인포': '/logos/edu/itinfo.png',
  '삼성생명': '/logos/edu/samsunglife.png',
  'Claude Bloom 밋업': '/logos/edu/claude.svg',
  '현대건설 기술교육원': '/logos/edu/hdec.svg',
  '구름': '/logos/edu/goorm.svg',
  '누리미디어': '/logos/edu/nurimedia.svg',
  '전자신문인터넷': '/logos/edu/etnews.svg',
  'SK mySUNI': '/logos/edu/mysuni.png',
  '삼성금융연수원': '/logos/edu/samsungfin.png',
  '충남대학교': '/logos/edu/cnu.png',
  '데브멘토': '/logos/edu/devmento.png',
  '휴넷': '/logos/edu/hunet.svg',
  '한국능률협회': '/logos/edu/kma.svg',
  '클래스101': '/logos/edu/class101.svg',
  '패스트캠퍼스': '/logos/edu/fastcampus.svg',
  '알라딘 아카데미': '/logos/edu/aladin.png',
  'SK아카데미': '/logos/sk.svg',
  'LG인화원': '/logos/lg.svg',
};

/* 로고별 표시 폭(px). 비율이 제각각인 로고가 같은 무게로 보이도록 잉크 영역 면적을 맞춰 계산했다
   (목표 면적 2300px², 최대 높이 26px·폭 118px. 폭 = √(면적×가로세로비)). 로고를 추가하면 함께 넣는다. */
export const EDU_LOGO_W: Record<string, number> = {
  '/logos/edu/beautyselection.png': 118,
  '/logos/dell.svg': 118,
  '/logos/edu/aisummit.png': 90,
  '/logos/edu/aladin.png': 57,
  '/logos/edu/asan.png': 107,
  '/logos/edu/axyz.svg': 101,
  '/logos/edu/class101.svg': 118,
  '/logos/edu/claude.svg': 103,
  '/logos/edu/cnu.png': 78,
  '/logos/edu/comeup.png': 99,
  '/logos/edu/deeptech.png': 118,
  '/logos/edu/devmento.png': 106,
  '/logos/edu/elice.png': 83,
  '/logos/edu/etnews.svg': 118,
  '/logos/edu/etri.svg': 78,
  '/logos/edu/fastcampus.svg': 118,
  '/logos/edu/flow.svg': 89,
  '/logos/edu/gangnam.png': 71,
  '/logos/edu/gccei.png': 104,
  '/logos/edu/globalstartup.png': 89,
  '/logos/edu/goorm.svg': 95,
  '/logos/edu/hanbit.png': 118,
  '/logos/edu/hdec.svg': 114,
  '/logos/edu/hdhhi.svg': 117,
  '/logos/edu/hivelab.png': 113,
  '/logos/edu/hunet.svg': 75,
  '/logos/edu/intel.svg': 67,
  '/logos/edu/itinfo.png': 104,
  '/logos/edu/kban.png': 105,
  '/logos/edu/kbfg.png': 118,
  '/logos/edu/kma.svg': 91,
  '/logos/edu/koreaaiacademy.png': 92,
  '/logos/edu/krafton.svg': 29,
  '/logos/edu/ksfc.png': 97,
  '/logos/edu/mkyu.png': 99,
  '/logos/edu/moel.png': 91,
  '/logos/edu/mysuni.png': 89,
  '/logos/edu/nurimedia.svg': 100,
  '/logos/edu/polestar.svg': 98,
  '/logos/edu/respace.png': 118,
  '/logos/edu/samsungfin.png': 76,
  '/logos/edu/samsunglife.png': 90,
  '/logos/edu/seoul.png': 95,
  '/logos/edu/shinhangroup.svg': 110,
  '/logos/edu/telechips.svg': 112,
  '/logos/edu/yonsei.png': 86,
  '/logos/kakaobank.svg': 117,
  '/logos/kakaomobility.svg': 112,
  '/logos/lg.svg': 26,
  '/logos/lguplus.svg': 91,
  '/logos/millie.png': 107,
  '/logos/shinhan.svg': 94,
  '/logos/sk.svg': 33,
  '/logos/skhynix.svg': 49,
  '/logos/skinnovation.svg': 79,
  '/logos/edu/weolbu.png': 118,
};

export const TEAM = [
  { name: '조쉬', role: 'CEO / Visionary', description: 'AI 오케스트레이션 총괄 및 비즈니스 전략 설계. 다양한 기업의 AX 혁신을 이끌고 있습니다.', image: '/team-josh.png' },
  { name: '정재호', role: '개발팀장 / FDE', description: '다양한 산업군의 비즈니스 워크플로우를 기술적으로 해석하고 최적의 AI 아키텍처를 구현합니다.', image: '/team-jaeho.jpg' },
  { name: '이안', role: '개발 스태프', description: '프로덕트 구현과 운영을 담당하며, 요구사항을 빠르고 견고한 코드로 옮깁니다.', image: '/team-ian.webp' },
] as const;

export const FAQS = [
  { q: '조슈아앤컴퍼니는 어떤 기업에게 적합한가요?', a: 'AI를 도입했지만 현업에서 쓰이지 않는 기업, 어디서부터 시작할지 정하지 못한 기업, 구성원이 직접 AI로 일하게 만들고 싶은 기업에 맞습니다. 교육이나 구축 중 하나만 먼저 시작하셔도 됩니다.' },
  { q: '개발 지식이 전혀 없어도 의뢰할 수 있나요?', a: '물론입니다. 조슈아앤컴퍼니는 비개발자도 이해할 수 있는 언어로 소통하며, 기획부터 설계, 개발, 교육까지 전 과정을 책임지고 리드합니다.' },
  { q: '프로젝트 기간은 보통 얼마나 걸리나요?', a: '프로젝트 규모에 따라 다르지만, MVP(최소 기능 제품) 기준 보통 4주~8주 정도 소요됩니다. 첫 유스케이스가 현업 화면에 올라가는 시점이 기준입니다.' },
  { q: '유지보수는 어떻게 진행되나요?', a: '프로젝트 종료 후에도 안정화 기간을 제공하며, 필요 시 월 단위 유지보수 계약을 통해 지속적인 업데이트와 모니터링을 지원합니다.' },
] as const;
