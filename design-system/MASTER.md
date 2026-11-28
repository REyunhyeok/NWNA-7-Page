# 기본학교 7기 디자인 시스템 (MASTER)

> ui-ux-pro-max 스킬의 추천 데이터(제품 유형·스타일·색·타이포·랜딩 패턴·UX 가이드)를 바탕으로 정리한 **단일 기준 문서**입니다.
> 페이지별 예외는 `design-system/pages/<page>.md`에 적고, 없으면 이 문서를 따릅니다.

## 1. 제품 분석

| 항목 | 내용 |
| --- | --- |
| 제품 유형 | 회원제 커뮤니티(Membership/Community) + 학습(Education) + 개발자 도구 톤 |
| 사용자 | 기본학교 7기 동지 (비개발자~개발자 혼합), 모바일 사용 비중 높음 |
| 핵심 행동 | 가입(인증 코드) → 스킬·홈페이지·자료 공유 → 서로 반응(좋아요·피드백) |
| 반드시 | 커뮤니티 활동 증거(숫자·최근 활동), 혜택을 숨기지 않기, 쉬운 가입 단계 |
| 피할 것 | 숨겨진 혜택, 커뮤니티 증거 없음, 과한 모션, 전문용어 남발, 이모지 아이콘 |

## 2. 스타일

- **Bento Grid + Swiss Minimalism** — 모듈형 카드, 여백, 명확한 위계, 개발자 친화 모노 포인트
- **Micro-interactions** — 150~250ms 색·그림자 전환, 레이아웃이 밀리는 hover(scale) 금지
- **Floating navbar** — 화면 가장자리에서 띄운 둥근 상단바

## 3. 색 (semantic token · `src/app/globals.css`)

| 토큰 | 라이트 | 다크 | 용도 |
| --- | --- | --- | --- |
| `background` | slate-50 `#F8FAFC` | slate-950 `#020617` | 페이지 바탕 |
| `surface` | `#FFFFFF` | slate-900 `#0F172A` | 카드, 상단바 |
| `muted` | slate-100 | slate-800 | 칩, 보조 배경 |
| `foreground` | slate-900 | slate-100 | 본문 |
| `secondary` | slate-600 | slate-300 | 보조 텍스트 (대비 4.5:1 이상) |
| `tertiary` | slate-500 | slate-400 | 메타 정보 |
| `border` / `border-strong` | slate-200 / 300 | slate-800 / 700 | 구분선 |
| `primary` | violet-700 `#6D28D9` | violet-400 `#A78BFA` | 브랜드·주요 버튼·링크 |
| `success` | emerald-600 | emerald-400 | 활동 중·완료 |
| `danger` | red-600 | red-400 | 삭제·오류 |
| `like` | rose-600 | rose-400 | 좋아요 |

- 색만으로 상태를 전달하지 않는다 (아이콘·텍스트 병행)
- 코드 블록은 두 모드 모두 어두운 배경(`slate-950`) 유지

## 4. 타이포그래피

| 역할 | 글꼴 | 비고 |
| --- | --- | --- |
| 제목·본문 | **Pretendard** | 한글 가독성, 제목 `tracking-tight` + `font-bold` |
| 코드·숫자·라벨 | **JetBrains Mono** | "Developer Mono" 조합, 통계·태그·eyebrow |

- 모바일 본문 최소 16px, 입력창 16px(iOS 확대 방지)
- 크기 단계: 12 / 14 / 16 / 18 / 24 / 30 / 36 / 48 / 60

## 5. 레이아웃·간격

- 컨테이너 `max-w-6xl`, 좌우 패딩 16px(모바일)·24px
- 카드 `rounded-2xl`, 버튼·입력 `rounded-xl`, 칩 `rounded-full`
- z-index 단계: 10(드롭다운) · 30(상단바) · 40(모바일 메뉴 배경) · 50(모바일 메뉴)
- 반응형 확인 폭: 375 / 768 / 1024 / 1440

## 6. 컴포넌트 규칙

| 규칙 | Do | Don't |
| --- | --- | --- |
| 아이콘 | `lucide-react` SVG, 크기 16/20/24 통일 | 이모지 아이콘 |
| 클릭 요소 | `cursor-pointer`, hover 시 색·테두리·그림자 변화 | 변화 없는 클릭 영역 |
| 전환 | `transition-colors duration-200` | 0ms 또는 500ms 초과 |
| 포커스 | `focus-visible:ring-2 ring-primary` | outline 제거 후 대체 없음 |
| 터치 | 최소 44×44px (`h-11`) | 작은 아이콘 버튼 |
| 아이콘 버튼 | `aria-label` 필수 | 이름 없는 버튼 |
| 비동기 | 버튼 비활성화 + "처리 중…" | 중복 제출 가능 |
| 삭제 | 확인 창 | 즉시 삭제 |
| 모션 | `prefers-reduced-motion` 존중 | 스크롤 하이재킹·패럴랙스 |

## 7. 페이지 패턴

- **랜딩(비회원 `/`)**: Hero(가치 제안 + 활동 지표) → Bento(4개 허브 + 실시간 수치) → 가입 3단계 → 가치 → 최종 CTA
- **홈(회원 `/`)**: 인사 + 빠른 실행 → 지표 → 최근 스킬 / 최근 홈페이지 / 최근 자료 / 새 동지
- **목록**: PageHeader(아이콘·설명·주요 버튼) → 필터 칩 + 검색 → 카드 그리드 → 빈 상태(EmptyState)
- **상세**: 뒤로가기 → 본문 카드 → 반응(좋아요) → 댓글

## 8. 배포 전 체크리스트

- [ ] 이모지 아이콘 없음, 아이콘 크기 일관
- [ ] 모든 클릭 요소 `cursor-pointer` + hover 피드백
- [ ] 키보드 포커스 표시
- [ ] 라이트·다크 모두 대비 4.5:1 이상, 테두리 보임
- [ ] 375px에서 가로 스크롤 없음, 고정 상단바에 가려지는 내용 없음
- [ ] 폼 라벨, 오류 메시지 `role="alert"`
- [ ] `prefers-reduced-motion` 존중
