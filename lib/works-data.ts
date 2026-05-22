export type Work = {
  slug: string;
  title: string;
  summary: string;
  thumbnail: string;
  description: string;
  image: string;
  links: { label: string; url: string }[];
};

export const works: Work[] = [
  {
    slug: "oneui-10-motion",
    title: "OneUI 10 모션 디자인",
    summary: "삼성전자 OneUI 10 시스템 전반의 모션 언어 설계 및 스펙 작성",
    thumbnail: "/works/work-1-thumb.png",
    description:
      "OneUI 10 업데이트를 위한 시스템 전반의 모션 언어를 설계했습니다. 전환 애니메이션, 제스처 피드백, 마이크로인터랙션 등 수십 개의 컴포넌트에 일관된 움직임의 원칙을 적용하여 사용자 경험의 완성도를 높였습니다. After Effects 및 프로토타입 툴로 개발팀과 긴밀히 협업하며 스펙 문서를 작성하였습니다.",
    image: "/works/work-1-thumb.png",
    links: [
      { label: "Behance에서 보기", url: "https://behance.net" },
    ],
  },
  {
    slug: "samsung-health-motion",
    title: "삼성 헬스 모션 디자인",
    summary: "Samsung Health 앱 리뉴얼의 핵심 인터랙션 및 페이지 트랜지션 설계",
    thumbnail: "/works/work-2-thumb.png",
    description:
      "Samsung Health 앱 전면 리뉴얼 프로젝트에서 핵심 화면의 인터랙션과 페이지 트랜지션을 담당했습니다. 운동 기록, 수면 분석, 홈 대시보드 등 주요 플로우에 물리 기반 스프링 애니메이션을 도입하여 앱의 생동감을 살렸습니다.",
    image: "/works/work-2-thumb.png",
    links: [
      { label: "Dribbble에서 보기", url: "https://dribbble.com" },
    ],
  },
  {
    slug: "personal-branding",
    title: "개인 브랜딩 & 포트폴리오",
    summary: "모션 디자이너로서의 개인 브랜드 아이덴티티와 포트폴리오 사이트 직접 개발",
    thumbnail: "/works/work-3-thumb.png",
    description:
      "개인 브랜드 아이덴티티를 구축하고 Next.js 기반의 포트폴리오 사이트를 직접 개발했습니다. 바로 이 사이트입니다. GSAP과 Framer Motion을 활용한 인터랙티브 애니메이션, 반응형 레이아웃, 접근성을 고려한 구조로 설계하였습니다.",
    image: "/works/work-3-thumb.png",
    links: [
      { label: "GitHub에서 보기", url: "https://github.com" },
    ],
  },
];
