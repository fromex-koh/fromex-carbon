# 다음 릴리스 변경사항

<!--
일반 변경사항은 불릿(-)으로 작성하세요.
아래 예시는 형식 안내용 주석이며 실제 릴리즈 내용으로 수집되지 않습니다.
프론트엔드 전달 항목은 ## 구분자, ### 작업명, - 라벨: 내용 순서로 작성하세요.
한 라벨에 여러 줄을 넣으려면 다음 줄을 들여쓴 - 로 이어서 쓰세요(아래 대상 참고).

## [Diff 확인]

### 퍼블리싱 인덱스 표 헤더 고정
- 대상: app/page.tsx
- 변경: 버전 업데이트·인계 자산 표 헤더에 sticky 적용
- 결과: 표를 스크롤해도 헤더가 영역 상단에 남는다
- 커밋: [변경사항 보기](https://github.com/fromex-koh/fromex-carbon/commit/{commit-hash})

## [신규 추가]

### 릴리스 메타데이터 생성기
- 대상: scripts/compute-asset-versions.mjs
  - scripts/git-info.mjs
- 적용: 신규 파일 추가

## [덮어쓰기]

### GNB 메뉴 상수
- 대상: lib/const.ts
- 적용: 지정한 파일만 교체

릴리스 성공 후 내용은 자동으로 비워집니다.
-->

## [Diff 확인]

### 로그인 화면 개선
- 대상: app/(site)/login/components/login-card.tsx
  - app/(site)/login/page.tsx
- 변경: 제목·안내 문구를 page.tsx 에서 LoginCard 안으로 옮김 — 탭에 따라 안내 문구가 바뀜 (DESCRIPTIONS)
  - 기업회원 탭: 안내 상자와 하단 회원가입 줄 제거, [ONE 플랫폼으로 로그인] 버튼 + 이동 안내 한 줄로 단순화
  - 기관회원 탭: 안내 문구·입력칸 placeholder 를 시안 문구로 맞추고, 제출 버튼 라벨을 [기관회원 로그인] 으로 변경, 회원가입 줄은 이 탭에서만 노출
  - 탭 전환 시 패널이 다시 그려지며 페이드 인 (key={tab}, 모션 감소 설정 시 생략)
  - 화면 루트에 data-hide-footer 를 달아 푸터 숨김, LoginBackground 배치
- 주의: 코드 안 TODO 3곳은 미연동 — 기보 ONE 이동 URL, 기관회원 로그인 API, 아이디 저장
- 결과: 유효성 검사 규칙과 모달 연결은 그대로
- 커밋: [변경사항 보기](https://github.com/fromex-koh/fromex-carbon/commit/d14db1537721bd2bba75889c6259ed5044afa69b)

### 푸터 숨김 규칙 추가
- 대상: app/layout.tsx
- 변경: main 에 group/shell, FooterBar 에 group-has-[[data-hide-footer]]/shell:hidden 추가
- 결과: 페이지 루트에 data-hide-footer 를 단 화면에서만 푸터가 숨는다 (현재 /login 만 사용)
  - 다른 화면은 속성이 없어 영향 없음
- 커밋: [변경사항 보기](https://github.com/fromex-koh/fromex-carbon/commit/456fc80804c50723433459cb7334ed7bb895b510)

### 헤더 투명 처리 함수 추가
- 대상: lib/utils.ts
- 변경: SITE_HEADER · updateHeaderBackground · resetHeaderBackground 추가 (cn 은 그대로)
  - 운영 사이트(kibo.or.kr/carbon) 홈과 같은 동작 — 스크롤 200px 이하면 헤더 투명
- 결과: nav-bar.tsx 는 수정하지 않음, 사이트 상단 헤더만 대상이라 본문 header 에는 영향 없음
- 커밋: [변경사항 보기](https://github.com/fromex-koh/fromex-carbon/commit/d463f25f0eb8a2561340f544047dd15886785bc2)

### 로그인 모달 화면 하단 흰 여백 제거
- 대상: app/(site)/login/find-account/page.tsx
  - app/(site)/login/agency-signup-guide/page.tsx
  - app/(site)/login/leader-supplement-notice/page.tsx
- 변경: 빈 배경 div 에 flex-1 추가 — 남은 높이를 채워 푸터 위 흰 여백이 사라짐
- 결과: 모달 확인용 퍼블리싱 화면에만 적용, 실제 서비스 화면 영향 없음 (모달 컴포넌트 무수정)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/fromex-carbon/commit/69b3931b2eb0780e7431d355c5354973db89f996)

## [신규 추가]

### 로그인 배경
- 대상: app/(site)/login/components/login-background.tsx
  - public/login/light/*.svg (10개)
  - public/login/dark/*.svg (10개)
- 화면: /login
- 주의: 이 배경을 넣은 화면에서는 상단 헤더가 투명해진다 (nav-bar.tsx 가 아니라 이 컴포넌트가 바꾼다)
  - 스크롤 200px 이하는 투명, 넘으면 원래 배경, 화면을 나가면 자동으로 원래대로 돌아온다
  - 배경을 감싸는 부모 div 에 relative 가 없으면 배경 위치가 틀어진다
  - 로그인 카드를 감싸는 div 에도 relative 가 없으면 배경이 카드를 덮는다
- 커밋: [변경사항 보기](https://github.com/fromex-koh/fromex-carbon/commit/cc465262cab27797a741aef94344f600262de882)
- 적용: 신규 파일 추가
