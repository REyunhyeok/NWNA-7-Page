# NWNA-7-Page — 새말새몸짓 기본학교 7기 커뮤니티 & 아카이브

새말새몸짓 기본학교 7기 동지들이 **AI 스킬을 공유**하고, **학습 자료를 쌓고**, **함께 프로젝트를 시작**하는 허브입니다.

| 기능 | 경로 | 설명 |
| --- | --- | --- |
| 소개 | `/`, `/about` | 랜딩 페이지(실시간 통계) · 7기 비전과 여정 |
| 회원 | `/signup`, `/login`, `/profile`, `/admin/requests` | 한 페이지 가입 신청(아이디·비밀번호·이름·이메일 인증·기수) → 운영진 승인, 아이디 또는 이메일 로그인, 프로필·비밀번호 변경 |
| AI 스킬 | `/skills` | 프롬프트/Claude 스킬/에이전트 공유 · 검색 · 카테고리 · 좋아요 · 댓글 · 원클릭 복사 |
| 동지 홈페이지 | `/sites` | 각자 만든 홈페이지 소개 · 방문 링크 · 사용 기술 · 좋아요 · 피드백 댓글 |
| 드라이브 | `/drive` | 폴더별 파일 업로드(드래그앤드롭, 진행률) · 다운로드 · 검색 |
| 동지들 | `/members` | 멤버 디렉터리 · 운영진(ADMIN) 권한 지정/탈퇴 처리 |

## 📊 개발 현황

> 마지막 업데이트: **2026-11-29** · 기준 커밋 `9ad1227` · 이 섹션은 작업이 진행될 때마다 갱신합니다.

### 한눈에 보기

| 항목 | 상태 |
| --- | --- |
| 전체 진행도 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ **약 90%** — 기능 + 디자인 v4(awwwards 느낌) 완료, 운영 확인 남음 |
| 현재 단계 | **운영 배포 확인** — 새 디자인 반영 배포, 대표 주소로 공유 미리보기 확인 |
| 운영 주소 | `basicschool7-git-main-re-yunhyeok.vercel.app` (아직 정상 배포 전) |
| 브랜치 | `main` = 배포 대상 · `claude/funny-knuth-mbqg69` = 개발 브랜치 (현재 둘이 같음) |

### 기능별 진행 상황

| 기능 | 구현 | 로컬 테스트 | 운영 확인 | 비고 |
| --- | :---: | :---: | :---: | --- |
| 랜딩 페이지 (`/`) | ✅ | ✅ | ⏳ | 동지·스킬·자료 수 실시간 통계 |
| 소개 페이지 (`/about`) | ✅ | ✅ | ⏳ | 비전·여정 문구는 7기에 맞게 수정 필요 |
| **가입 신청 + 운영진 승인** | ✅ | ✅ | ⏳ | **신규** · 이메일 인증번호, 기수 선택, `/admin/requests`에서 승인·거절, 결과 메일. 로컬은 메일 대신 로그로 확인 |
| 로그인 (아이디 또는 이메일) | ✅ | ✅ | ⏳ | 승인 대기·거절·서버 오류를 각각 다르게 안내 |
| 로그인 / 로그아웃 | ✅ | ✅ | ⏳ | 이메일+비밀번호, 14일 세션 |
| 프로필·비밀번호 변경 (`/profile`) | ✅ | ✅ | ⏳ | |
| 동지 목록·운영진 관리 (`/members`) | ✅ | ✅ | ⏳ | 운영진 지정/해제, 탈퇴 처리 |
| AI 스킬 게시판 (`/skills`) | ✅ | ✅ | ⏳ | 검색·카테고리·정렬·좋아요·댓글·복사 |
| 동지 홈페이지 게시판 (`/sites`) | ✅ | ✅ | ⏳ | **신규** · 소개 작성·수정·삭제, 좋아요, 피드백, 검색 |
| 드라이브 — 로컬 디스크 모드 | ✅ | ✅ | — | 업로드·다운로드·삭제 확인 |
| 드라이브 — Vercel Blob 모드 | ✅ | ❌ | ⏳ | **운영에서 처음 확인 필요** (로컬엔 Blob 토큰 없음) |
| 모바일 화면 | ✅ | ✅ | ⏳ | 375px 폭 가로 스크롤 없음, 햄버거 메뉴 |
| 공유 미리보기 (OG 이미지·텍스트) | ✅ | ✅ | ⏳ | 카카오톡 등에 링크 공유 시 이미지+제목+설명 표시 |
| 디자인 v2 (새말새몸짓 정체성·네이비/흑백·명조 제목) | ✅ | ✅ | ⏳ | `design-system/MASTER.md` |
| 디자인 v3 (Taste Skill 규칙: 한 화면 한 섹션·문구·움직임·강조 연출) | ✅ | ✅ | ⏳ | 관문 검사 `GATE: OPEN 9` → 이후 2건 수정 |
| **디자인 v4** (awwwards 느낌: 큰 고딕·흑백·알약 버튼·아이콘 제거) | ✅ | ✅ | ⏳ | **신규** · `design-system/MASTER.md` §9 |
| **오류 안내 개선** | ✅ | ✅ | ⏳ | **신규** · 첫 오류 칸 포커스, 입력칸 연결, 고치는 법 안내, 오류 화면 |
| **한글 줄바꿈** | ✅ | ✅ | ⏳ | **신규** · 13개 화면 단어 중간 끊김 0건 |
| **회원 홈 대시보드** (`/` 로그인 시) | ✅ | ✅ | ⏳ | **신규** · 최근 스킬·홈페이지·자료·새 동지 |
| 동지 검색 (`/members`) | ✅ | ✅ | ⏳ | **신규** · 이름·소개·GitHub |

✅ 완료 · ⏳ 대기 · ❌ 아직 안 함

### 배포 진행 상황 (Vercel)

- [x] GitHub 저장소를 Vercel 프로젝트(`basicschool7`)로 가져오기
- [x] 코드를 `main`에 병합
- [x] `vercel.json` 추가 — 프레임워크를 Next.js로 고정
- [ ] **Settings → Build and Deployment → Framework Preset을 `Next.js`로 변경** (현재 `Other`라서 `public` 폴더 에러)
- [x] 커밋 작성자를 저장소 주인으로 변경 → `main` push 시 자동 배포
- [ ] 자동 배포 결과 확인 (Deployments 탭)
- [ ] Storage: Neon(Postgres) 연결 → `DATABASE_URL`
- [ ] Storage: Blob 연결 → `BLOB_READ_WRITE_TOKEN`
- [ ] 환경 변수: `NEXTAUTH_SECRET`, `ADMIN_USERNAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`
- [ ] **(지금 할 일)** 메일 환경 변수: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` (아래 '메일 설정') — 없으면 가입 인증번호가 나가지 않음
- [ ] (정리) 더 이상 쓰지 않는 `COHORT_INVITE_CODE` 환경 변수 삭제
- [ ] 운영에서 관리자 로그인·스킬 등록·파일 업로드 확인
- [ ] 카카오톡 미리보기 확인 (안 바뀌면 카카오 공유 디버거에서 캐시 초기화)
- [ ] 운영 사이트에서 가입 신청 → 인증 메일 수신 → 승인 메일 수신까지 한 번 확인
- [ ] 단톡방에 주소 공유 (가입은 신청 후 운영진 승인)

### 알려진 이슈

| 이슈 | 영향 | 대응 |
| --- | --- | --- |
| 빌드 실패: `No Output Directory named "public"` | 배포 안 됨 | 프로젝트 생성 시 Framework가 `Other`로 감지됨. `vercel.json` 추가 완료, 대시보드에서 Preset 변경 후 재배포 필요 |
| ~~Claude가 만든 커밋은 Vercel 자동 배포가 안 됨~~ | ✅ 해결 | 커밋 작성자를 저장소 주인(REyunhyeok)으로 변경 → 이제 `main`에 push하면 자동 배포 |
| Blob 업로드 경로 미검증 | 운영 드라이브 업로드 실패 가능성 | 첫 배포 후 작은 파일로 업로드·다운로드 테스트 |
| 스킬·홈페이지 상세를 열 때마다 조회수 증가 | 새로고침해도 조회수가 오름 | 추후 사용자별 1회 집계로 개선 |
| ~~모바일에서 상단 메뉴가 화면을 넘침~~ | ✅ 해결 | 모바일 햄버거 메뉴로 교체 |
| Vercel 개별 배포 주소는 잠겨 있음 | 그 주소로 공유하면 "Protected Deployment" 미리보기 | 대표(Production) 주소로 공유하거나 Deployment Protection 끄기 |
| Taste Skill 관문 검사 미해결 항목 | 기능에는 영향 없음 | "네 공간" 카드 4개가 같은 모양(card-layout), 휴대폰에서 섹션 간격 차이(section-gaps), marquee 정지 버튼 포커스 판정(focus-visible), marquee 줄 1건(키트 자체) |
| 로컬 DB가 꺼지면 로그인 화면이 "비밀번호가 맞지 않아요"로 안내 | 원인을 잘못 알려 줌 | 서버 오류와 비밀번호 오류를 구분해 안내하도록 개선 필요 |
| ~~`5005c48` Production 배포 실패~~ | ✅ 해결 (`851cbbc` 배포 성공) | 작업 브랜치 Preview와 Production이 동시에 DB 구조를 바꾸다 부딪친 것으로 추정 → `vercel.json`에서 작업 브랜치 Preview 배포를 끔 |
| 실제 메일 발송 미검증 | 테스트 환경에 SMTP가 없어 로그 모드로만 확인 | Vercel에 SMTP 설정 후 직접 가입 신청해 확인 |
| 아이디 중복은 코드에서만 막음 | 같은 순간에 같은 아이디로 두 명이 신청하면 둘 다 접수될 수 있음 | 운영진 승인 단계에서 확인. DB 유니크 제약은 경고 없는 마이그레이션 방법을 정한 뒤 추가 |
| `npm audit` 남은 항목 | Next 14의 서버 액션 DoS·SSRF 등(높음), zod·postcss | Next 15/16, zod 4 메이저 업그레이드 필요. 이미지 최적화 RCE(심각)는 `images.unoptimized`로 경로 차단 |
| 붓글씨 로고 파일 없음 | 상단바에 엠블럼(91×105px)+글자로 대신 표시 | 로고 원본(PNG 600px 이상 또는 SVG)을 받으면 `src/components/layout/Logo.tsx`만 교체 |
| 한글 파일명 다운로드 미검증 | 테스트 환경에선 이름이 "download"로 저장됨 | 서버는 원래 이름+영문 대체 이름을 모두 보냄. 실제 브라우저에서 확인 필요 |
| 홈페이지 썸네일이 글자 이미지 | 실제 사이트 화면이 아님 | 추후 스크린샷/대표 이미지 업로드 지원 |

### 다음 할 일 (우선순위 순)

1. Vercel 첫 배포 성공시키기 (위 체크리스트)
2. 운영에서 전체 기능 점검, 특히 Blob 업로드
3. 소개 페이지 문구를 7기 실제 내용으로 교체
4. 스킬 본문 Markdown 렌더링, 북마크
5. 공지사항 / 팀 프로젝트 모집 게시판
6. 비밀번호 재설정 메일, 로그인 시도 횟수 제한

### 변경 이력

| 날짜 | 커밋 | 내용 |
| --- | --- | --- |
| 2026-11-29 | `9ad1227` | 가입 인증번호 유효 시간 3분, 남은 시간 표시 |
| 2026-11-29 | `b4cb64b` | 작업 브랜치 Preview 배포 끄기 (Production 빌드 실패 원인으로 추정되는 동시 DB 반영 방지), Production 재배포 |
| 2026-11-28 | `3162ae4` | **가입 방식 변경** — 한 페이지 가입 신청(이메일 인증·기수 선택) + 운영진 승인(`/admin/requests`), 아이디 로그인, 보안 업데이트(next 14.2.35, next-auth 4.24.15, nodemailer 10.4.1) |
| 2026-11-28 | `b14187e` | **디자인 v4** — awwwards 느낌: 큰 고딕 디스플레이 제목, 흑백, 알약 버튼, 장식 아이콘 전부 제거 |
| 2026-11-28 | `99ca842` | **디자인 v3** — Taste Skill 규칙 반영: 한 화면 한 섹션, 실제 앱 화면을 쓴 첫 화면, 문구 규칙, 움직임, 강조 연출(marquee-row·word-highlight), 이용 규칙 중심 소개 페이지 |
| 2026-11-28 | `a1a636f` | 외부 스킬 Taste Skill 설치 기록 추가 (이후 세션 한정으로 바꿔 제거) |
| 2026-11-28 | `5e2dbb2` | **디자인 v2** — 새말새몸짓 정체성, 네이비·흑백, 명조 제목, 한글 줄바꿈, 오류 안내 개선, OG 이미지 교체 |
| 2026-11-28 | `0624a27` | **ui-ux-pro-max 기반 전면 재설계** — 디자인 시스템, 다크 모드, 회원 대시보드, 모바일 메뉴, SVG 아이콘, 접근성 |
| 2026-11-14 | `d720b3e` | **공유 미리보기(OG) 이미지·텍스트**, 파비콘 추가 |
| 2026-11-14 | `4b0ecbc` | 커밋 작성자를 저장소 주인으로 바꿔 Vercel 자동 배포 활성화, 배포 현황 갱신 |
| 2026-11-14 | `c494317` | README 개발 현황 갱신 (홈페이지 게시판) |
| 2026-11-14 | `7585219` | **동지 홈페이지 소개 게시판(`/sites`) 추가** · 링크를 http/https로 제한 |
| 2026-11-14 | `246be64` | README에 개발 현황 섹션 추가, 갱신 규칙(`CLAUDE.md`) |
| 2026-11-14 | `d5eb38c` | `vercel.json` 추가 — Vercel에서 Next.js로 인식되도록 고정 |
| 2026-11-14 | `a714fcb` | Vercel 대응: SQLite → PostgreSQL, 파일 저장을 Vercel Blob/로컬 디스크 자동 선택, `vercel-build` 스크립트 |
| 2026-11-14 | `6884e9c` | 첫 구현: 로그인·7기 인증 가입, AI 스킬 게시판, 파일 드라이브, 랜딩·소개, 동지 목록·프로필 |
| — | `afe04dd` | 저장소 생성 |

## 기술 스택

- **Next.js 14 (App Router) + TypeScript** — 페이지·API·서버 액션을 한 프로젝트에서
- **Tailwind CSS** — 디자인 토큰은 `tailwind.config.ts`, 공통 클래스(`.btn-*`, `.card`, `.input`)는 `src/app/globals.css`
- **Prisma + PostgreSQL** — 로컬은 Docker/로컬 Postgres, 배포는 Neon
- **파일 저장소** — Vercel Blob (`BLOB_READ_WRITE_TOKEN` 있을 때) / 로컬 디스크 (없을 때)
- **NextAuth (Credentials, JWT 세션)** + bcrypt 비밀번호 해시
- **zod** — 모든 폼 입력 서버측 검증

## 디렉토리 구조

```
prisma/
  schema.prisma          # User, Skill(+Like/Comment), Site(+Like/Comment), FileItem
  seed.ts                # 최초 관리자 + 예시 스킬
src/
  middleware.ts          # 로그인 필요 경로 보호
  lib/
    auth.ts              # NextAuth 설정, requireUser()
    prisma.ts            # Prisma 싱글턴
    storage.ts           # 파일 저장소 (Vercel Blob / 로컬 디스크 자동 선택)
    validators.ts        # zod 스키마, 카테고리/폴더 상수
    utils.ts
  app/
    page.tsx             # 랜딩
    about/               # 소개
    (auth)/login, signup # 로그인 / 가입 신청 (이메일 인증)
    admin/requests/      # 가입 신청 승인·거절 (운영진)
    skills/              # 목록, new, [id], [id]/edit, actions.ts(서버 액션)
    sites/               # 동지 홈페이지 게시판 (구조는 skills와 동일)
design-system/MASTER.md  # 디자인 시스템 기준 문서
    drive/               # 드라이브
    members/, profile/   # 회원 관리
    api/auth/[...nextauth]/  # NextAuth 엔드포인트
    api/files/           # POST 등록, [id] GET 다운로드 / DELETE 삭제, upload-token(Blob 직접 업로드 토큰)
  components/            # Navbar, UserMenu, SubmitButton, skills/*, drive/* …
```

## 로컬 실행

```bash
docker run -d --name gibon7-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=gibon7 -p 5432:5432 postgres:16
npm install
cp .env.example .env      # 값 수정: NEXTAUTH_SECRET, ADMIN_*, SMTP_* (로컬은 MAIL_TRANSPORT="log")
npm run setup             # DB 테이블 생성 + 관리자 계정 시드
npm run dev               # http://localhost:3000
```

- 관리자 로그인: `.env`의 `ADMIN_USERNAME`(또는 `ADMIN_EMAIL`) / `ADMIN_PASSWORD`
- 가입 테스트: `.env`에 `MAIL_TRANSPORT="log"`를 두면 인증번호 메일 내용이 서버 로그에 찍힙니다
- 가입 신청 승인: 관리자로 로그인 → 오른쪽 위 이름 → **가입 신청 관리** (`/admin/requests`)
- DB 들여다보기: `npm run db:studio`

## 디자인 시스템

- 기준 문서: [`design-system/MASTER.md`](design-system/MASTER.md) (v2)
- **색**: 네이비 `#1B2A4A` · 흰색 · 검은색 계열만. 붉은색은 오류 안내에만
- **글꼴**: 제목 Noto Serif KR, 본문 Pretendard (npm 패키지로 사이트에 직접 포함)
- 색은 `src/app/globals.css`의 semantic 토큰(`bg-primary`, `text-secondary` …)만 사용 → 라이트/다크 자동 대응
- 공통 컴포넌트: `src/components/ui/`(PageHeader, FieldError, EmptyState, Avatar, SearchForm, SortTabs), `layout/`(상단바·모바일 메뉴·로고), `detail/`(좋아요·댓글)
- 폼 오류는 `useFocusFirstError` + `errorProps` + `FieldError` 조합으로 처리

## 공유 미리보기 (OG) 수정 방법

- **제목·설명 문구**: `src/lib/site.ts`의 `SITE`
- **이미지**: `scripts/og/og-image.html`을 고친 뒤 `node scripts/og/generate.cjs` → `public/og.png` 재생성
- 공유 링크의 기본 주소는 Vercel 운영 도메인을 자동으로 씁니다. 커스텀 도메인을 연결하면 환경 변수 `SITE_URL`에 넣어주세요.

## 인증·권한 정책

- **가입 = 신청 + 운영진 승인.** 한 페이지에서 아이디·비밀번호·이름을 적고, 이메일로 받은 6자리 인증번호를 확인하고, 기본학교 기수를 고릅니다. 신청 계정은 `PENDING`이며 운영진이 이름과 기수를 확인해 승인하면 `ACTIVE`가 됩니다.
- 인증번호는 3분 유효(화면에 남은 시간 표시), 5번 틀리면 잠김, 같은 이메일은 60초에 한 번·1시간에 5번까지 발송. 인증을 마친 이메일은 서명된 토큰(30분)으로 확인해 바꿔치기를 막습니다.
- 승인 전·거절된 계정은 로그인할 수 없고, 동지 목록과 숫자에도 잡히지 않습니다. 새 신청은 운영진 이메일(+`ADMIN_NOTIFY_EMAIL`)로 알림이 가고, 승인·거절 결과는 신청자에게 메일로 갑니다.
- `/skills`, `/sites`, `/drive`, `/members`, `/profile`, `/admin/*`, `/api/files/*`는 로그인 필수 (`src/middleware.ts`), `/admin/*`은 운영진만.
- 링크는 http/https 주소만 허용합니다.
- 스킬·홈페이지·댓글·파일은 **작성자 본인 또는 ADMIN**만 수정/삭제.
- 업로드 파일은 랜덤 UUID 이름으로 저장되고, 항상 `attachment`로만 내려가 브라우저에서 실행되지 않습니다.

## 배포 가이드 (Vercel)

1. Vercel 프로젝트 → **Storage** 탭에서 **Neon(Postgres)** 와 **Blob** 스토어를 만들어 프로젝트에 연결
   → `DATABASE_URL`, `BLOB_READ_WRITE_TOKEN` 이 자동으로 환경 변수에 들어갑니다.
2. **Settings → Environment Variables** 에 `NEXTAUTH_SECRET`, `ADMIN_USERNAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`,
   그리고 아래 **메일 설정**의 `SMTP_*`, `MAIL_FROM` 추가 (`NEXTAUTH_URL`은 Vercel이 자동 감지)
3. 배포하면 `vercel-build` 스크립트가 **스키마 반영 → 관리자 시드 → 빌드**를 자동으로 수행합니다.

업로드는 브라우저가 Blob에 직접 올리므로 Vercel 함수의 4.5MB 요청 제한과 무관하게 `MAX_UPLOAD_MB`까지 올릴 수 있습니다.

## 메일 설정 (가입 인증번호·승인 알림)

SMTP 서버라면 무엇이든 됩니다. Gmail 예시:

1. Google 계정 → **보안** → **2단계 인증** 켜기
2. Google 계정 → 검색창에 **앱 비밀번호** → 이름(예: gibon7) 입력 → 만들어진 16자리를 복사
3. Vercel **Environment Variables** 에 추가

| 변수 | 값 |
| --- | --- |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | 보내는 Gmail 주소 |
| `SMTP_PASS` | 2번의 앱 비밀번호 16자리 |
| `MAIL_FROM` | `새말새몸짓 기본학교 7기 <보내는 Gmail 주소>` |
| `ADMIN_NOTIFY_EMAIL` | (선택) 새 신청 알림을 받을 메일 |

Gmail은 하루 약 500통까지 보낼 수 있어 이 규모에는 충분합니다. 설정이 없으면 가입 화면이 "메일 발송 설정이 아직 안 되어 있어요"라고 안내하고, `/admin/requests` 위쪽에도 경고가 보입니다.

## 다음 단계 아이디어

- 스킬 본문 Markdown 렌더링(`react-markdown`), 스킬 북마크
- 프로젝트 팀 모집 게시판, 공지사항
- 파일 미리보기(PDF/이미지), 버전 관리
- 비밀번호 재설정 메일, 로그인 시도 횟수 제한
