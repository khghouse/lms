# 국내 K-12 LMS 디자인 기초와 서비스 공통 패턴 (KRDS, 에듀테크 사례, 타이포, 접근성, 연령대별 UI)

> 조사 환경 메모: 이 세션은 krds.go.kr, blog.pulip.com, a11ykr.github.io 등 대부분의 사이트 접속이 막혀 있었다. 직접 열어 확인한 페이지는 GitHub의 제3자 KRDS 요약 문서 1건뿐이다. 나머지는 검색 엔진 결과 요약에 기대었으므로 〔검색 요약〕으로 표시했다. 출처 없이 학습 지식이나 추론에 기댄 내용은 〔추정〕으로 표시했다. 아래 URL은 사용자가 브라우저에서 직접 열어 검증할 수 있다.

## 1. KRDS(대한민국 정부 디자인 시스템): 정의, 적용 범위, 토큰, 공개 자료, 교육청 사례, 민간 에듀테크 참고 가치

### Takeaway
KRDS는 행정안전부가 운영하는 범정부 UI/UX 디자인 시스템으로, 2025년 1월 16일 정식 서비스를 시작했고 2025년 하반기에 모바일앱과 디지털 취약계층(고령자, 외국인) 대응 컴포넌트로 고도화했다. Pretendard GOV 서체, 본문 17px, 행간 1.5배 이상, 명도 대비 4.5:1 이상, 일반 모드와 "선명한 화면 모드" 두 토큰 레이어라는 기초값은 공공 교육 서비스뿐 아니라 민간 K-12 LMS가 그대로 빌려 써도 될 만큼 학교 현장(학부모 고령층, 다문화 가정 포함)에 맞는 출발점이다.

### Cited Findings
**정의와 연혁**
- 행정안전부는 '범정부 UI/UX 디자인시스템'(KRDS) 서비스를 2025년 1월 16일 정식 개시한다고 1월 15일 발표했다. 공공 누리집과 앱 개발용 디자인 모음과 소스코드를 제공한다. 〔검색 요약〕 — [정보통신신문](https://www.koit.co.kr/news/articleView.html?idxno=127823); [뉴데일리](https://biz.newdaily.co.kr/site/data/html/2025/01/15/2025011500273.html); [머니투데이 2025.01.15](https://www.mt.co.kr/economy/2025/01/15/2025011508352674346)
- 기존 "디지털 정부서비스 UI/UX 가이드라인"이 2025년 1월 16일 "한국 디자인 시스템(KRDS)"으로 명칭이 바뀌었고, 문서는 디자인 요소의 수치(스타일), 컴포넌트, 패턴으로 구성된다. 〔검색 요약〕 — [디자인 컴패스: 대한민국 정부 UI/UX 디자인 시스템 개시](https://designcompass.org/2025/01/22/krds-start/); [디자인 컴패스 2024.04 KRDS 소개(영문)](https://designcompass.org/en/2024/04/17/krds/)
- 2025년 6월 행안부는 12월까지 KRDS 고도화 사업을 추진한다고 밝혔다. 내용은 모바일앱으로 적용 범위 확대, 고령자와 외국인 등 디지털 취약계층을 고려한 컴포넌트 개발, 8개 주요 기관 누리집 직접 연계, 헬프데스크 인력 투입, AI 기반 적용 여부 분석 도구 개발이다. 〔검색 요약〕 — [ZDNet Korea 2025.06.24](https://zdnet.co.kr/view/?no=20250624151101); [머니투데이 2025.06.24](https://www.mt.co.kr/economy/2025/06/24/2025062408225048706); [데일리안](https://www.dailian.co.kr/news/view/1513960/%ED%96%89%EC%95%88%EB%B6%80-%EA%B3%B5%EA%B3%B5-%EB%88%84%EB%A6%AC%EC%A7%91%EC%95%B1-%EB%94%94%EC%9E%90%EC%9D%B8-%ED%86%B5%ED%95%A9-%EA%B3%A0-2025)

**적용 범위**
- 적용 대상은 "행정, 공공기관이 구축, 운영하는 모든 웹사이트 및 모바일 웹/앱"이며, 원문은 행정안전부 「디지털 정부서비스 UI/UX 가이드라인(2025.08)」(약 17,200줄 분량)이다. 접근성 기준으로 KWCAG와 WCAG 2.1 AA를 함께 언급한다. 서비스 패턴은 필수(Do), 권장(Better), 우수(Best) 3단계로 준수 수준을 나눈다. (제3자 요약 문서, 직접 열람) — [GitHub gjh999/egov-support-skill: KRDS UI/UX 가이드라인(2025.08) 요약](https://github.com/gjh999/egov-support-skill/blob/main/Docs/krds-uiux-%EA%B0%80%EC%9D%B4%EB%93%9C%EB%9D%BC%EC%9D%B8(2025.08)-%EC%9A%94%EC%95%BD.md)

**타이포그래피 토큰**
- KRDS 디자인 에셋은 반드시 Pretendard GOV 서체를 내려받아 써야 하며, 표준형 스타일에서 국문과 영문 모두 Pretendard GOV를 기본으로 쓴다. 기본 본문 크기는 17px이다. 〔검색 요약〕 — [KRDS 디자이너 시작하기](https://www.krds.go.kr/html/site/outline/outline_02.html); [KRDS 타이포그래피](https://www.krds.go.kr/html/site/style/style_03.html)
- 본문 글자 크기 17px 이상(기관 자체 상징 서체는 16px 이상), 행간은 글자 크기의 1.5배 이상, 굵기는 2종 이상 구분, 제목은 본문보다 굵거나 크게. 토큰 기준 root font-size는 62.5%(10px). (제3자 요약, 직접 열람) — [GitHub KRDS 가이드라인 요약](https://github.com/gjh999/egov-support-skill/blob/main/Docs/krds-uiux-%EA%B0%80%EC%9D%B4%EB%93%9C%EB%9D%BC%EC%9D%B8(2025.08)-%EC%9A%94%EC%95%BD.md)
- 공식 타이포그래피 페이지는 검색 시점 기준 수정 시점이 오래되어(약 684일 전 표시) 최신 2025 가이드와 차이가 있을 수 있다. 〔검색 요약〕 — [KRDS 타이포그래피](https://www.krds.go.kr/html/site/style/style_03.html)

**색상 토큰과 고대비 모드**
- Primary 색상 #256EF4, hover #0B50D0. 단, 요약 문서는 이를 "본 프로젝트 기준값"이라고 밝혀 공식 토큰값과의 일치 여부는 원문 대조가 필요하다. Gray 스케일은 `--krds-gray-*` 토큰명만 있고 값은 없다. 디자인 토큰 수는 약 1,835개. (제3자 요약, 직접 열람) — [GitHub KRDS 가이드라인 요약](https://github.com/gjh999/egov-support-skill/blob/main/Docs/krds-uiux-%EA%B0%80%EC%9D%B4%EB%93%9C%EB%9D%BC%EC%9D%B8(2025.08)-%EC%9A%94%EC%95%BD.md)
- KRDS는 mode 토큰(color, border-width, shadow)을 고대비 테마 전환용 시맨틱 토큰으로 정의한다. "선명한 화면 모드"에서는 본문 명도 대비 15:1, 제목과 라벨, 아이콘 7:1, 보조 수단 4.5:1을 목표로 한다. 일반 모드와 선명한 화면 모드를 두 토큰 레이어로 동시에 운영한다. 〔검색 요약〕 — [KRDS 디자이너 시작하기](https://www.krds.go.kr/html/site/outline/outline_02.html); [oh-my-design.kr KRDS 정리](https://oh-my-design.kr/design-systems/krds)
- 일반 기준은 본문 텍스트와 배경 명도 대비 4.5:1 이상이며, 포커스 링 가시성(`:focus-visible`)이 필수 체크 항목이다. 포커스를 4px halo로 설명하는 제3자 정리도 있으나 공식 수치는 미확인. 〔검색 요약〕 — [GitHub KRDS 적용 가이드](https://github.com/gjh999/egov-support-skill/blob/main/Docs/krds-%EC%A0%81%EC%9A%A9-%EA%B0%80%EC%9D%B4%EB%93%9C.md)
- KRDS 사이트에 "디지털 포용" 항목이 별도 유틸리티 페이지로 있다. 〔검색 요약〕 — [KRDS 디지털 포용](https://www.krds.go.kr/html/site/utility/utility_04.html)

**컴포넌트와 패턴 목록** (제3자 요약, 직접 열람 — [GitHub KRDS 가이드라인 요약](https://github.com/gjh999/egov-support-skill/blob/main/Docs/krds-uiux-%EA%B0%80%EC%9D%B4%EB%93%9C%EB%9D%BC%EC%9D%B8(2025.08)-%EC%9A%94%EC%95%BD.md))
- 아이덴티티: 공식 배너, 운영기관 식별자, 헤더, 푸터
- 탐색: 건너뛰기 링크, GNB, 브레드크럼, 사이드 메뉴, 콘텐츠 내 탐색, 페이지네이션, 탭바
- 레이아웃과 표현: 구조화 목록, 긴급 공지, 달력, 디스클로저, 모달, 배지, 아코디언, 이미지, 캐러셀, 탭
- 액션: 링크, 버튼(primary, secondary, tertiary 계층, xsmall부터 xlarge까지 크기)
- 선택: 라디오, 체크박스, 셀렉트, 태그
- 입력: 텍스트 입력, 텍스트 영역, 날짜 입력, 파일 업로드
- 기본 패턴: 개인 식별 정보 입력, 입력폼, 첨부파일, 필터링과 정렬
- 서비스 패턴: 방문, 검색, 로그인, 신청, 정책 정보 확인

**공개 Figma와 코드**
- KRDS 디자인 시스템 Figma 파일은 KRDS 사이트 "시작하기 > 피그마 마켓플레이스 및 리소스 다운로드"에서 받을 수 있다고 강의 페이지가 안내한다(2차 정보). 〔검색 요약〕 — [인프런 KRDS 강의](https://www.inflearn.com/course/exclusive-reveal-com)
- KRDS 기반 오픈소스 파생물 예: Jekyll 테마. — [GitHub leejongyoung/jekyll-theme-krds](https://github.com/leejongyoung/jekyll-theme-krds)
- 국내 디자인 시스템 갤러리에 KRDS와 정부24의 색, 타이포, 컴포넌트가 정리되어 있다. 〔검색 요약〕 — [오빠두 디자인 시스템 갤러리: KRDS](https://www.oppadu.com/tools/design-systems-site/brand/krds.html); [오빠두: 정부24](https://www.oppadu.com/tools/design-systems-site/brand/gov24.html)
- 개발자 커뮤니티(GeekNews)에서도 KRDS 공개가 화제가 되었다(댓글 12개). 〔검색 요약〕 — [GeekNews](https://news.hada.io/topic?id=18866)

**교육청 적용 사례**
- 경기도교육청은 2025년 4월 공식 누리집을 새로 열며 "누리집 전반의 일관된 디자인과 사용자 경험 제공을 위해 도교육청 자체 지침을 수립해 적용"했다고 밝혔다. 〔검색 요약〕 — [디지털타임스 2025.04.28](http://www.dt.co.kr/contents.html?article_no=2025042802109958082010)
- 에이전시 블로그 실무 사례에서 경기도교육청 AI 교육 플랫폼 구축 시 KRDS를 전면 도입하고 자체 브랜드 컬러를 더해 확장한 방식, AI(생성형) UI/UX 구축을 소개한다. 〔검색 요약, 페이지 접속 차단〕 — [플립보드(풀입) 블로그: AI교육 플랫폼의 AI(Gen) UI/UX 구축과 KRDS 디자인 시스템 실무사례](https://blog.pulip.com/ai%EA%B5%90%EC%9C%A1-%ED%94%8C%EB%9E%AB%ED%8F%BC%EC%9D%98-aigen-ui-ux-%EA%B5%AC%EC%B6%95%EA%B3%BC-krds-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C-%EC%8B%A4%EB%AC%B4%EC%82%AC%EB%A1%80/)

### Inferences
- 〔추정〕 민간 K-12 LMS라도 교육청 계약이나 공공 납품(예: 교육청 플랫폼 연동, 공공 조달)을 노린다면 KRDS 토큰 구조(기본 모드와 선명한 화면 모드 2 레이어, 시맨틱 토큰)를 그대로 따르는 편이 심사와 연동에 유리하다. 경기도교육청 사례처럼 "KRDS 골격 + 자체 브랜드 컬러" 확장이 현실적 패턴이다.
- 〔추정〕 Claude Design에서 시작할 기초 토큰 제안: 서체 Pretendard(공공 납품 버전은 Pretendard GOV), 성인 화면 본문 16~17px, 행간 1.5 이상, 텍스트 대비 4.5:1 이상, 고대비 테마 토글. Primary 색은 브랜드에 맞추되 #256EF4 계열 파랑은 정부 서비스와 혼동될 수 있어 교사용 행정 화면 외에는 차별화하는 것을 고려.
- 〔추정〕 KRDS 컴포넌트 목록에는 LMS 핵심 요소(과제 카드, 성적 표/그리드, 진도 표시, 채팅/댓글, 학생 아바타, 음성 버튼)가 없으므로 이 부분은 자체 정의가 필요하다. 반면 "긴급 공지", "달력", "파일 업로드", "필터링과 정렬", "로그인" 패턴은 LMS 공지, 시간표, 과제 제출, 성적 필터, 학교 계정 로그인에 바로 대응된다.
- 〔추정〕 2025년 고도화의 "고령자, 외국인 고려 컴포넌트"는 조손 가정과 다문화 가정 보호자 화면 설계에 참고 가치가 높다.

### Gaps
- krds.go.kr 접속이 막혀 공식 색상 팔레트 전체 hex 값, 타이포 스케일(제목 단계별 px), 간격과 그리드, 브레이크포인트, 버튼 크기 px, 터치 영역 기준을 직접 확인하지 못했다. 사용자가 [KRDS 타이포그래피](https://www.krds.go.kr/html/site/style/style_03.html), [KRDS 디자이너 시작하기](https://www.krds.go.kr/html/site/outline/outline_02.html)에서 확인 필요.
- KRDS 공식 Figma Community 파일 URL과 공식 GitHub 저장소 주소를 출처로 확인하지 못했다. 〔추정〕 KRDS 사이트 "리소스 다운로드"에서 Figma와 코드(HTML/CSS/JS)를 함께 배포하는 것으로 보인다.
- 2025년 고도화 결과물(모바일앱 컴포넌트, 취약계층 컴포넌트, AI 적용 점검 도구)의 실제 공개 여부와 2026년 현재 버전은 확인하지 못했다.
- 교육부나 시도교육청이 KRDS를 의무 적용한다는 정책 문서는 찾지 못했다. 행안부 발표가 대부분이다.

## 2. 국내 에듀테크 회사의 디자인 시스템과 UX 케이스 스터디 공개 글

### Takeaway
국내 에듀테크 기업 중 디자인 시스템 구축기를 상세히 공개한 사례는 검색으로 거의 확인되지 않았다. 확인 가능한 것은 매스프레소(콴다) Medium 팀블로그의 UX 개선 글과 디자이너 인터뷰, 클라썸(Firework Design)과 엘리스의 디자인 시스템 조직 존재(채용 공고) 정도이며, 클래스팅, 아이스크림미디어, 뤼이드, 호두랩스, 웅진씽크빅, 천재교육의 공개 디자인 시스템 문서는 찾지 못했다.

### Cited Findings
- 매스프레소(콴다)는 Medium 팀블로그를 운영하며 "유저에게 한 발짝 더 가까이, 콴다 홈 화면 UX개선 이야기" 케이스 스터디를 공개했다. 〔검색 요약〕 — [매스프레소 블로그: 콴다 홈 화면 UX 개선](https://blog.mathpresso.com/%EC%BD%B4%EB%8B%A4%EC%9D%98-%ED%99%88-%ED%99%94%EB%A9%B4-ux%EA%B0%9C%EC%84%A0-2cdf1773960d)
- 같은 블로그의 Product Designer 인터뷰에 "콴다 디자인 시스템 프로젝트"가 언급되나 세부 내용은 확인하지 못했다. Product Design Lead 인터뷰도 있다. 〔검색 요약〕 — [매스프레소 블로그: 전 세계 4,500만 명이 사용하는 서비스를 디자인하다](https://blog.mathpresso.com/%EB%A7%A4%ED%94%84%EC%9D%B8-%EC%A7%91%EC%A4%91%ED%83%90%EA%B5%AC-%EC%A0%84-%EC%84%B8%EA%B3%84-4-500%EB%A7%8C-%EB%AA%85-%EC%82%AC%EC%9A%A9-%EC%84%9C%EB%B9%84%EC%8A%A4%EB%A5%BC-%EB%94%94%EC%9E%90%EC%9D%B8%ED%95%98%EB%8B%A4-25524507d2a8); [매스프레소 블로그: Product Design Lead 인터뷰](https://blog.mathpresso.com/콴다에-스토리를-불어넣는-product-design-총괄을-만나다-426246826086)
- 매스프레소 블로그에는 스토어 이미지 리뉴얼로 다운로드를 6% 올린 사례(2021) 글도 있다. 〔검색 요약〕 — [서핏: 매스프레소 팀블로그 모음](https://www.surfit.io/author/%EB%A7%A4%EC%8A%A4%ED%94%84%EB%A0%88%EC%86%8C%20%ED%8C%80%EB%B8%94%EB%A1%9C%EA%B7%B8)
- 클라썸은 디자인 챕터 내 디자인옵스(DesignOps) 파트가 "Firework Design"이라는 디자인 시스템을 구축, 관리하고 플랫폼 간 디자인 언어를 통합한다(채용 공고). 〔검색 요약〕 — [원티드: 클라썸 디자인 옵스(디자인 시스템) 디자이너](https://www.wanted.co.kr/wd/188563)
- 엘리스는 디자인 시스템 디자이너 공고에서 "디자인 토큰, 컬러, 타이포그래피, 그리드, 아이콘, 컴포넌트 체계를 재정립"하고 "잘 만들어진 디자인 패턴"을 정의한다고 밝혔다. 〔검색 요약〕 — [원티드: 엘리스 디자인 시스템 디자이너](https://www.wanted.co.kr/wd/350900)
- 클래스팅 공식 블로그는 교사 활용 사례, 에듀테크 인사이트, 연수 소식 중심이며 디자인 시스템 글은 확인되지 않았다. 클래스101(Vibrant Design System)은 다른 회사이므로 혼동 주의. 〔검색 요약〕 — [오빠두 디자인 시스템 갤러리: 클래스101](https://www.oppadu.com/tools/design-systems-site/brand/class101.html)

### Inferences
- 〔추정〕 국내 K-12 에듀테크 디자인 시스템은 대부분 사내용으로 비공개다. 따라서 Claude Design 설정 시 직접 참고할 "공개 토큰"은 KRDS가 사실상 유일한 국내 레퍼런스이고, 에듀테크 회사 자료는 채용 공고에 드러난 범위(토큰, 컬러, 타이포, 그리드, 아이콘, 컴포넌트, 패턴)를 체크리스트로 쓰는 정도가 현실적이다.
- 〔추정〕 클래스팅, 아이스크림에듀(홈런), 웅진씽크빅(스마트올), 천재교육(밀크T) 등은 실제 앱 화면을 직접 캡처해 패턴을 분석하는 것이 공개 글보다 유용하다(앱 스토어 스크린샷, Mobbin 같은 화면 아카이브 활용).

### Gaps
- 클래스팅, 아이스크림미디어/아이스크림에듀, 뤼이드(산타), 호두랩스, 웅진씽크빅, 천재교육의 디자인 시스템 구축기나 UX 케이스 스터디 공개 글은 검색에서 찾지 못했다(사이트 직접 열람 불가).
- 클라썸 Firework Design, 콴다 디자인 시스템의 세부 토큰이나 공개 문서 여부 미확인.
- 국내 디자인 컨퍼런스(예: 토스 Simplicity, 배민/우아콘, 원티드 컨퍼런스, 디자인 컴패스 행사)의 에듀테크 발표 자료는 이번 조사에서 확인하지 못했다.

## 3. 타이포그래피: 국내 UI 서체 관행, 라이선스, 한글 가독성, 저학년용 서체

### Takeaway
국내 UI 서체의 사실상 표준은 Pretendard(SIL OFL 1.1, 본고딕 기반 재설계)이며 공공용으로 Pretendard GOV가 있다. 가독성 기준은 KRDS의 본문 17px 이상, 행간 1.5배 이상이 공신력 있는 수치다. 저학년 교재용으로는 교육부와 KERIS가 OFL로 배포한 "학교안심" 글꼴(13서체 24종)이 있으나 UI 본문용 가독성 검증 자료는 찾지 못했다.

### Cited Findings
- Pretendard는 SIL Open Font License 1.1로 배포되며 글꼴 단독 판매를 제외한 상업적 사용, 수정, 재배포가 가능하다. 수정본 단독 유료 판매도 금지된다. 〔검색 요약〕 — [GitHub orioncactus/pretendard](https://github.com/orioncactus/pretendard); [산돌구름 Pretendard](https://www.sandollcloud.com/font/16951.html)
- 공공 서비스용 변형 Pretendard GOV가 있으며 공식 저장소가 "대한민국 공공 서비스 환경에 적합"하다고 안내한다. 〔검색 요약〕 — [GitHub orioncactus/pretendard](https://github.com/orioncactus/pretendard)
- Pretendard는 본고딕(Noto Sans KR / Source Han Sans)을 기반으로 자소를 다듬어 재설계한 글꼴이다. 〔검색 요약〕 — [산돌구름 폰트 추천 글](https://www.sandollcloud.com/font-recommendations/article/389)
- 나눔글꼴, Noto 등 대기업 제공 무료 글꼴은 대개 OFL로 배포된다(일반론). 〔검색 요약〕 — [더위키: OFL](https://thewiki.kr/w/OFL); [Google Fonts FAQ](https://developers.google.com/fonts/faq?hl=ko)
- KRDS 기준: 본문 17px 이상(자체 상징 서체는 16px 이상), 행간 1.5배 이상, 굵기 2종 이상. (제3자 요약, 직접 열람) — [GitHub KRDS 가이드라인 요약](https://github.com/gjh999/egov-support-skill/blob/main/Docs/krds-uiux-%EA%B0%80%EC%9D%B4%EB%93%9C%EB%9D%BC%EC%9D%B8(2025.08)-%EC%9A%94%EC%95%BD.md)
- 교육부는 학교의 글꼴 저작권 분쟁을 막기 위해 "학교 안심글꼴" 13서체(24종)를 신규 개발, 보급했다. OFL이라 개인, 일반 기업 등 이용 대상과 목적 제한이 없다. 〔검색 요약〕 — [대한민국 정책브리핑: 학교 안심폰트](https://www.korea.kr/news/customizedNewsView.do?newsId=148950990); [교육플러스: 학교 안심폰트 13서체(24종)](https://www.edpl.co.kr/news/articleView.html?idxno=8476); [정책브리핑: 학교 안심글꼴 24종](https://www.korea.kr/news/policyNewsView.do?newsId=148912775)
- 학교안심 글꼴은 KERIS 교육저작권지원센터에서 내려받는다. "학교안심 받아쓰기"는 바른 글씨 연습용 본문 글꼴, "학교안심 돋보기"는 작은 크기에서도 또렷하다고 소개되나 이는 배포처 설명이다. 〔검색 요약〕 — [KERIS 교육저작권지원센터](https://copyright.keris.or.kr/); [학교안심 지우개 다운로드](https://copyright.keris.or.kr/wft/fntDwnldView?fntGrpId=GFT202312110000000000019); [폰트모아: 학교안심 돋보기](https://fontmoa.com/fonts/hakgyoansimdotbogi); [Free Font Pick: 학교안심 받아쓰기](https://freefontpick.tdtd.io/font/104)

### Inferences
- 〔추정〕 권장 서체 전략: UI 전반은 Pretendard(가변 폰트, 다이내믹 서브셋 웹폰트 제공) 하나로 통일하고, 저학년 화면의 제목, 칭찬 배지, 학습 카드 등 "표정"이 필요한 곳에만 학교안심 계열 글꼴을 포인트로 쓴다. 본문과 버튼 라벨은 손글씨 계열 대신 Pretendard 유지(손글씨체는 작은 크기에서 판독성이 떨어질 가능성).
- 〔추정〕 저학년 학생 화면 본문은 성인 기준(16~17px)보다 크게, 18~20px 이상과 행간 1.6 이상을 출발점으로 잡고 실제 기기에서 테스트할 것을 권한다. 이는 국내 공식 기준이 아니라 일반적 아동 UI 관행에서 나온 추정치다.
- 〔추정〕 숫자가 많은 교사용 성적, 출결 표에는 Pretendard의 tabular figures(고정폭 숫자) 기능을 켜면 열 정렬이 좋아진다.

### Gaps
- 초등 저학년 대상 화면 글자 크기, 행간에 대한 국내 공식 연구나 KERIS 지침은 찾지 못했다.
- Noto Sans KR 라이선스 원문(OFL 1.1로 알려짐)은 이번 검색에서 1차 출처로 확인하지 못했다.
- 국내 주요 에듀테크 서비스별 실제 사용 서체 조사 자료는 찾지 못했다.

## 4. 접근성: KWCAG 2.2 중 화면 설계 단계에서 반영할 항목, 저학년과 다문화 가정 고려

### Takeaway
KWCAG 2.2는 4원칙, 14지침, 33개 검사항목으로 2022년 개정되었다(24개에서 9개 추가). 화면 설계 단계에서 디자이너가 직접 결정해야 하는 항목은 명도 대비(텍스트 4.5:1, 큰 텍스트 3:1), 색에 무관한 인식, 초점 이동과 표시(2.2에서 "표시"가 추가되어 강화), 조작 가능(컨트롤 크기), 단일 포인터 입력과 포인터 취소, 레이블 제공, 반복 입력 정보, 접근 가능한 인증, 찾기 쉬운 도움 정보, 표의 구성이다.

### Cited Findings
- KWCAG 2.2는 4개 원칙, 14개 지침, 33개 검사항목으로 구성되며 2022년 개정에서 9개가 추가되어 24개에서 33개가 되었다. 〔검색 요약〕 — [codeslog: KWCAG 2.2 Explained](https://www.codeslog.com/en/posts/kwcag-22-guide/); [요즘IT(위시켓)](https://yozm.wishket.com/magazine/detail/1942)
- 개정일을 2022년 12월 28일로 적은 자료가 있고, "2025년 개정"이라는 주장은 부정확하며 다음 검토는 2027년경으로 예상된다는 정리도 있다(자료 간 표현 차이). 〔검색 요약〕 — [mulder21c: KWCAG 2.2 변경 사항 개요](https://mulder21c.io/understanding-kwcag-22-changes-intro/); [codeslog](https://www.codeslog.com/en/posts/kwcag-22-guide/)
- 6.1.2 항목 이름이 "초점 이동"에서 "초점 이동과 표시"로 바뀌었고, 시각적으로 인식 가능한 초점 표시에 시간 제한이 없어야 한다는 내용이 추가됐다. 2.2에서는 포커스 요소가 시각적으로도 명확히 구분되도록 디자인해야 한다. 〔검색 요약〕 — [mulder21c: KWCAG 2.2 변경 사항 개요](https://mulder21c.io/understanding-kwcag-22-changes-intro/); [pxd 기술블로그: 한국형 웹 콘텐츠 접근성 지침 2.2](https://tech.pxd.co.kr/post/%ED%95%9C%EA%B5%AD%ED%98%95-%EC%9B%B9-%EC%BD%98%ED%85%90%EC%B8%A0-%EC%A0%91%EA%B7%BC%EC%84%B1-%EC%A7%80%EC%B9%A8-2-2-228); [a11ychk: KWCAG 6.1.2 테스트 방법](https://www.a11ychk.com/en/guide/focus-order-and-visibility)
- KWCAG 2.2 비공식 원문 페이지와 WCAG 2.2 한국어 비공식 번역본이 공개되어 있다. 〔검색 요약, 접속 차단〕 — [a11ykr: 한국형 웹 콘텐츠 접근성 지침 2.2](https://a11ykr.github.io/kwcag22/); [a11ykr: WCAG 2.2 한국어 비공식 번역](https://a11ykr.github.io/docs/wcag2/)
- 한 KWCAG 점검 도구는 상호작용 요소의 최소 대각선 6mm를 검증한다고 설명한다(도구 제작자 설명, 항목 번호 표기가 원문과 다를 수 있음). 〔검색 요약〕 — [Chrome 웹스토어: KWCAG A11y Inspector](https://chromewebstore.google.com/detail/kwcag-a11y-inspector/ngcmkfaolkgkjbddhjnhgoekgaamjibo)
- WCAG 2.2는 최소 타깃 크기(2.5.8, 24×24 CSS px, AA)를 새로 두었다. 〔검색 요약〕 — [codeslog: WCAG 2.2's 6 New Criteria](https://www.codeslog.com/en/posts/wcag-22-new-criteria/); [W3C WCAG 2.2](https://w3.org/TR/WCAG/)
- WCAG 1.4.11 비텍스트 대비(3:1)는 컨트롤과 의미 있는 그래픽을 중등도 저시력 사용자가 구분하도록 하는 기준이다. 〔검색 요약〕 — [W3C Understanding Non-text Contrast](https://w3c.github.io/wcag21/understanding/non-text-contrast.html)
- WCAG 2.2 신규 기준 한국어 해설(포커스 가려짐 방지, 드래그 동작, 일관된 도움말, 중복 입력, 접근 가능한 인증). 〔검색 요약〕 — [NULI(네이버): WCAG 2.2에서 변경된 사항](https://nuli.navercorp.com/community/article/1133181); [NULI 신규 기준 해설 PDF](https://nuli.navercorp.com/data/blog/NULI_Understanding_New_Features-_KR.pdf)
- 시각적 웹 접근성 디자인 실무 해설(이모션글로벌). 〔검색 요약〕 — [디아이투데이: 모두를 위한 웹 디자인이란, 시각적 웹 접근성 A to Z](https://ditoday.com/?p=135782)
- 장애인차별금지법 등이 웹 접근성 준수를 법적으로 요구한다. 〔검색 요약〕 — [요즘IT(위시켓)](https://yozm.wishket.com/magazine/detail/1942)

**KWCAG 2.2 33개 항목 중 화면 설계 단계 체크리스트** 〔추정: 항목 번호와 이름, 수치는 학습 지식 기반이며 위 출처에서 원문 대조 필요〕
- 5.3.1 표의 구성: 성적표, 출결표는 제목 셀(행, 열 헤더)과 캡션을 디자인 단계에서 명시. 병합 셀 남용 금지.
- 5.3.3 명확한 지시사항 제공: "빨간 버튼을 누르세요"처럼 색, 모양, 위치만으로 지시하지 않기.
- 5.4.1 색에 무관한 콘텐츠 인식: 과제 상태(제출, 미제출, 지각)와 차트 계열을 색 외에 아이콘, 텍스트, 패턴으로도 구분.
- 5.4.3 텍스트 콘텐츠의 명도 대비: 4.5:1 이상, 큰 텍스트(18pt 이상 또는 굵은 14pt 이상)는 3:1 이상.
- 5.4.4 콘텐츠 간의 구분: 인접 콘텐츠를 테두리, 여백, 배경색 등으로 구분.
- 6.1.1 키보드 사용 보장, 6.1.2 초점 이동과 표시: 모든 컴포넌트에 focus 상태 스타일 정의(디자인 토큰에 focus ring 포함).
- 6.1.3 조작 가능: 컨트롤 대각선 6.0mm 이상(대략 44px 터치 타깃이면 여유 있게 충족), 컨트롤 간 여백 확보.
- 6.4.1 반복 영역 건너뛰기, 6.4.2 제목 제공, 6.4.3 적절한 링크 텍스트("더보기"만 쓰지 않기).
- 6.5.1 단일 포인터 입력 지원: 드래그, 멀티 터치 동작(예: 순서 맞추기 문제)에 버튼 대안 제공. 6.5.2 포인터 입력 취소. 6.5.3 레이블과 네임 일치.
- 7.2.2 찾기 쉬운 도움 정보: 도움말, 문의 위치를 모든 화면에서 같은 자리에.
- 7.3.1 오류 정정, 7.3.2 레이블 제공, 7.3.3 접근 가능한 인증(인지 기능 테스트 없이 로그인 가능, 예: 저학년 QR 로그인), 7.3.4 반복 입력 정보(이미 입력한 정보 재입력 요구 금지).

### Inferences
- 〔추정〕 저학년 학생에게 "접근 가능한 인증"은 특히 중요하다. 비밀번호 대신 QR 코드, 그림 비밀번호, 교사 발급 코드 로그인을 기본 패턴으로 설계할 근거가 된다.
- 〔추정〕 다문화 가정 보호자를 위해: 쉬운 한국어(짧은 문장, 한자어 줄이기), 아이콘과 텍스트 병기, 다국어 전환(최소 영어, 중국어, 베트남어 등), 가정통신문 번역 또는 음성 읽기 기능. KRDS 2025 고도화의 "외국인 고려 컴포넌트"와 방향이 같다.
- 〔추정〕 저학년 학생 화면은 대비 4.5:1을 넘어 KRDS 선명한 화면 모드 수준(본문 7:1 이상)을 기본값으로 삼는 것도 검토할 만하다. 교실 프로젝터, 저가 태블릿 화면에서 대비가 떨어지기 때문.

### Gaps
- KWCAG 2.2 원문(국가표준 KS X OT0003 계열 또는 과기정통부/NIA 고시본)을 직접 열람하지 못해 항목 번호, 6mm 기준, 3:1 예외 조건의 정확한 문구를 1차 출처로 확인하지 못했다.
- 국내 웹 접근성 인증 마크 심사에서 LMS류 서비스가 자주 지적받는 항목 통계는 찾지 못했다.
- 다문화 가정 학생과 보호자의 디지털 학습 플랫폼 이용 장벽에 대한 국내 조사 자료는 이번 조사 범위에서 찾지 못했다.

## 5. 사용자 집단별 UI 관행: 저학년, 중고등, 교사, 보호자

### Takeaway
연령대별 UI 관행을 국내 출처로 정리한 공개 자료는 이번 조사에서 찾지 못했다. 아래 내용은 대부분 KRDS 기준과 일반적인 아동, 교육 UX 관행에서 끌어낸 〔추정〕이며, 실제 국내 서비스(클래스팅, 하이클래스, e알리미, 아이스크림 홈런, 웅진 스마트올 등) 화면 검토로 보강해야 한다.

### Cited Findings
- KRDS는 기본 컴포넌트에 탭바(모바일 하단 탐색), 긴급 공지, 달력, 배지를 포함하며 2025년 고도화에서 모바일앱과 고령자, 외국인 대응 컴포넌트를 추가했다(보호자 모바일 화면과 직결). — [GitHub KRDS 가이드라인 요약](https://github.com/gjh999/egov-support-skill/blob/main/Docs/krds-uiux-%EA%B0%80%EC%9D%B4%EB%93%9C%EB%9D%BC%EC%9D%B8(2025.08)-%EC%9A%94%EC%95%BD.md); [ZDNet Korea 2025.06.24](https://zdnet.co.kr/view/?no=20250624151101)
- WCAG 2.2는 최소 타깃 크기 24×24 CSS px를 AA로 요구한다(저학년에게는 하한선일 뿐). — [codeslog: WCAG 2.2 새 기준](https://www.codeslog.com/en/posts/wcag-22-new-criteria/)

### Inferences
- 〔추정〕 저학년(초1~2, 일부 초3): 터치 타깃 48~56px 이상, 한 화면 한 과업, 아이콘 + 짧은 글 병기(글만, 아이콘만 단독 금지), 지시문 음성 읽기(TTS) 버튼, 큰 진행 표시와 즉각적 시각, 청각 피드백, 텍스트 입력 최소화(선택형, 음성 입력), QR이나 그림 로그인, 실수 되돌리기가 쉬운 구조, 광고성 요소와 외부 링크 배제.
- 〔추정〕 초등 고학년과 중고등: 성인 UI에 가까운 정보 밀도, 과제 마감과 진도 대시보드, 알림 묶음, 다크 모드, 키보드 단축키 일부. 중고등은 "유치한" 시각 요소를 거부하는 경향이 있어 저학년 테마와 분리된 테마 토큰(같은 컴포넌트, 다른 밀도와 장식)이 유용하다.
- 〔추정〕 교사: 데스크톱 우선, 높은 데이터 밀도(정렬과 필터가 되는 표, 일괄 선택과 일괄 처리), 키보드 탐색과 단축키, 수업 중 프로젝터 화면에 띄울 "발표 모드"(학생 개인정보 가리기), 수업 준비 시간 단축을 위한 템플릿과 복제 기능, 여러 학급 전환이 빠른 구조.
- 〔추정〕 보호자: 모바일 우선, 알림 중심(가정통신문, 설문, 결석 신고, 상담 예약), 읽음 확인과 회신 마감 표시, 다자녀 전환, 큰 글자와 쉬운 말, 다국어. 학교 알림 앱이 여러 개라는 피로를 줄이도록 "할 일"만 모아 보여주는 홈.
- 〔추정〕 디자인 시스템 구조 제안: 하나의 컴포넌트 라이브러리에 "밀도(density) 토큰"(compact, default, comfortable, kids)과 "테마 토큰"(기본, 선명한 화면, 저학년)을 두 축으로 두면 4개 사용자 집단을 하나의 시스템으로 운영할 수 있다.

### Gaps
- 국내 초등 저학년 대상 태블릿 학습 UI의 버튼 크기, 글자 크기 실증 연구나 가이드는 찾지 못했다.
- 국내 학부모 앱(e알리미, 하이클래스, 클래스팅) 사용성 비교 연구는 이번 조사에서 확인하지 못했다.
- AI 디지털교과서(2025 도입 후 지위 변경)의 학생 UI 설계 지침(KERIS 개발 가이드라인)을 확인하지 못했다.

## 6. 국내 교사들이 에듀테크 UI와 사용에 대해 반복적으로 말하는 불만과 기대

### Takeaway
2025~2026년 확인된 교사 불만은 UI 자체보다 행정 부담(구매 절차, 보안과 개인정보 검증 책임 전가)과 플랫폼, 학습데이터의 비표준화, 혼재에 집중된다. UI 측면 기대는 "편의성 제고", "플랫폼과 콘텐츠 표준화"로 요약된다.

### Cited Findings
- 테크빌교육 체더스가 2025년 5월 현직 교사 195명을 설문한 결과, 에듀테크 구매가 어려운 이유로 "예산 배정, 행정, 서류 부담"(57.9%)이 가장 많았고 "가격 부담"(37.0%)이 뒤를 이었다. 행정절차 간소화 요구가 높았다. 〔검색 요약〕 — [아크로팬: 체더스 교사 설문](http://kr.acrofan.com/detail.php?number=388498); [한국대학신문: 교사 10명 중 6명 "에듀테크, 절차 복잡해 구매 어렵다"](https://news.unn.net/news/articleView.html?idxno=579708)
- 교육부 에듀테크 정보 플랫폼 "에듀집"에 500여 개 소프트웨어가 올라 있고, 새 학기부터 보안과 개인정보 검증 책임이 교원에게 넘어가 "과잉 행정"이라는 지적이 나왔다(2026년 초 기사로 보임). 〔검색 요약〕 — [헤럴드경제: 새학기 에듀테크 검증 책임 맡은 교원들 분통](https://biz.heraldcorp.com/article/10670522); [에듀집](https://edzip.kr/)
- 고등학교 교사 639명 대상 연구(2025)에서 에듀테크 활용 방해 요인으로 교사 간 역량 격차와 관리 체계가 꼽혔고, "교사의 에듀테크 활용 편의성 제고를 위한 관리 체계 개선"이 우선 추진 전략으로 제시됐다. 〔검색 요약〕 — [KCI: 고등학교에서의 에듀테크 활용 실태 및 요구 분석](https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003197193)
- 교사가 꼽은 에듀테크 활용 과제로 "플랫폼, 학습콘텐츠 표준화"가 보도됐다. "다양한 플랫폼이 혼재되어 있고 학습데이터 표준이 정해지지 않아"라는 응답이 있었으나 수년 전 자료다. 〔검색 요약〕 — [교육플러스: 교사가 꼽은 에듀테크 활용 과제](https://www.edpl.co.kr/news/articleView.html?idxno=4042)
- 국가 차원의 에듀테크 활용 현황 조사 연구 보고서. 〔검색 요약〕 — [NKIS: 에듀테크 활용 교육의 현황 조사 및 활성화 방안 연구](https://www.nkis.re.kr/subject_view1.do?otpId=OTP_0000000000014996&otpSeq=0)

### Inferences
- 〔추정〕 UI 설계에 주는 함의: (1) 학교 통합 계정, SSO 연동 등 로그인과 학생 계정 발급 마찰 최소화, (2) 다른 플랫폼과의 데이터 내보내기, 가져오기(표준 형식) 지원을 눈에 띄게 배치, (3) 개인정보 처리 현황과 보안 인증 정보를 관리자 화면에 정리해 교사의 "검증 행정"을 덜어주는 화면, (4) 교사 역량 격차를 고려한 온보딩과 기본값 중심 설계(설정 없이 바로 수업에 쓸 수 있음).
- 〔추정〕 국내 교사 커뮤니티(인디스쿨 등)에서 반복되는 UI 불만으로는 플랫폼마다 다른 로그인, 학생 계정 일괄 생성의 번거로움, 학부모 알림 채널 중복, 수업 중 로딩과 오류가 흔히 언급되는 것으로 알려져 있으나 이번 조사에서 출처로 확인하지 못했다.

### Gaps
- "로그인할 플랫폼이 너무 많다"는 피로를 직접 수치화한 2025~2026년 설문은 찾지 못했다.
- AI 디지털교과서에 대한 교사의 UI, 사용성 평가(접속 오류, 화면 구성 등) 조사는 이번 검색에서 확인하지 못했다.
- 인디스쿨 등 교사 커뮤니티 원문은 접속 제한으로 확인하지 못했다.

## 7. 사용자가 직접 열어 볼 수 있는 레퍼런스 URL 모음

### Takeaway
KRDS 공식 사이트(스타일, 타이포, 디지털 포용 페이지)와 KWCAG 2.2 해설 문서, Pretendard와 학교안심 글꼴 배포처, 콴다 UX 케이스 스터디가 Claude Design 설정 전 직접 열어 볼 핵심 레퍼런스다. 이 세션에서는 대부분 열지 못했으므로 사용자가 브라우저에서 직접 확인해야 한다.

### Cited Findings
**KRDS와 공공 디자인**
- KRDS 디자이너 시작하기(에셋, Pretendard GOV, 모드 토큰) — [krds.go.kr outline_02](https://www.krds.go.kr/html/site/outline/outline_02.html)
- KRDS 타이포그래피 — [krds.go.kr style_03](https://www.krds.go.kr/html/site/style/style_03.html)
- KRDS 디지털 포용 — [krds.go.kr utility_04](https://www.krds.go.kr/html/site/utility/utility_04.html)
- KRDS 영문 개요 — [krds.go.kr eng outline_01](https://www.krds.go.kr/html/eng/outline/outline_01.html)
- 행정안전부 UI/UX 혁신 페이지 — [mois.go.kr](https://mois.go.kr/frt/sub/a06/b04/uixInnovation/screen.do)
- KRDS 가이드라인(2025.08) 제3자 요약 — [GitHub 요약](https://github.com/gjh999/egov-support-skill/blob/main/Docs/krds-uiux-%EA%B0%80%EC%9D%B4%EB%93%9C%EB%9D%BC%EC%9D%B8(2025.08)-%EC%9A%94%EC%95%BD.md)
- KRDS 색과 타이포 정리(DESIGN.md 형식) — [oh-my-design.kr KRDS](https://oh-my-design.kr/design-systems/krds)
- 디지털 정부 디자인 시스템 KRDS 프로젝트 소개 — [디아이투데이](https://ditoday.com/?p=122275)
- 교육 플랫폼 KRDS 적용 실무 사례 — [플립보드(풀입) 블로그](https://blog.pulip.com/ai%EA%B5%90%EC%9C%A1-%ED%94%8C%EB%9E%AB%ED%8F%BC%EC%9D%98-aigen-ui-ux-%EA%B5%AC%EC%B6%95%EA%B3%BC-krds-%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C-%EC%8B%A4%EB%AC%B4%EC%82%AC%EB%A1%80/)

**접근성**
- KWCAG 2.2 비공식 원문 — [a11ykr kwcag22](https://a11ykr.github.io/kwcag22/)
- KWCAG 2.2 변경 사항 개요 — [mulder21c.io](https://mulder21c.io/understanding-kwcag-22-changes-intro/)
- pxd 기술블로그 KWCAG 2.2 정리 — [tech.pxd.co.kr](https://tech.pxd.co.kr/post/%ED%95%9C%EA%B5%AD%ED%98%95-%EC%9B%B9-%EC%BD%98%ED%85%90%EC%B8%A0-%EC%A0%91%EA%B7%BC%EC%84%B1-%EC%A7%80%EC%B9%A8-2-2-228)
- NULI WCAG 2.2 변경 사항 — [nuli.navercorp.com](https://nuli.navercorp.com/community/article/1133181)
- W3C WCAG 2.2 — [w3.org/TR/WCAG](https://w3.org/TR/WCAG/)

**타이포그래피**
- Pretendard(및 Pretendard GOV) — [github.com/orioncactus/pretendard](https://github.com/orioncactus/pretendard)
- 학교안심 글꼴 — [KERIS 교육저작권지원센터](https://copyright.keris.or.kr/)

**에듀테크 케이스 스터디**
- 콴다 홈 화면 UX 개선 — [blog.mathpresso.com](https://blog.mathpresso.com/%EC%BD%B4%EB%8B%A4%EC%9D%98-%ED%99%88-%ED%99%94%EB%A9%B4-ux%EA%B0%9C%EC%84%A0-2cdf1773960d)
- 매스프레소 팀블로그 글 모음 — [서핏](https://www.surfit.io/author/%EB%A7%A4%EC%8A%A4%ED%94%84%EB%A0%88%EC%86%8C%20%ED%8C%80%EB%B8%94%EB%A1%9C%EA%B7%B8)
- 클라썸 디자인 시스템(Firework Design) 조직 설명 — [원티드 공고](https://www.wanted.co.kr/wd/188563)
- 엘리스 디자인 시스템 재정립 범위 — [원티드 공고](https://www.wanted.co.kr/wd/350900)

### Inferences
- 〔추정〕 Claude Design에 디자인 시스템을 등록할 때 KRDS 사이트에서 받은 Figma 에셋과 토큰(또는 oh-my-design.kr의 DESIGN.md 형식 정리)을 기반 입력으로 넣고, 브랜드 색과 저학년 테마만 덮어쓰는 방식이 가장 빠르다. Claude Design에 디자인 시스템 등록 실습 글도 국내 커뮤니티에 있다. — [GPTers: 클로드 디자인 디자인 시스템 등록하기 실습](https://www.gpters.org/llm-service/post/claude-design-design-system-SEMhQaG7xNQDADC); [브런치: 클로드 디자인 시스템으로 브랜드 디자인 구축하기](https://brunch.co.kr/@wybook/2288)

### Gaps
- KRDS 공식 Figma Community 파일 URL과 공식 코드 저장소 URL은 이번 조사에서 출처로 확인하지 못했다(KRDS 사이트 "리소스 다운로드" 메뉴에서 확인 필요).
- 위 링크 중 krds.go.kr, a11ykr.github.io, blog.pulip.com은 이 세션 네트워크에서 차단되어 내용 검증을 검색 요약에 의존했다.
