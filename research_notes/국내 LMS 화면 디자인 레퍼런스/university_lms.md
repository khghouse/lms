# 국내 대학 LMS와 학습 플랫폼 화면 디자인 레퍼런스 (2025–2026)

> 조사 조건 메모
> - 이 세션에서 대학신문 사이트(www.hynews.ac.kr, www.kunews.ac.kr)는 WebFetch로 열리지 않았다(호스트 차단). 그 밖의 페이지도 원문을 열지 못했으므로, 아래 인용은 모두 웹 검색 결과 요약에 기댄 것이며 〔검색 요약〕으로 표시한다.
> - 스크린샷을 직접 보지 못했다. 색, 배치, 밀도 같은 시각적 묘사는 텍스트 출처에 있는 것만 적었고, Canvas와 Moodle 일반 지식에 기댄 추론은 〔추정〕으로 표시했다.
> - 서비스 계보 정리: 자이닉스 LearningX는 Instructure Canvas 기반이다(앱 패키지명이 com.instructure.candroid.xinics2, com.instructure.teacher.xinics2). 유비온 코스모스는 URL 경로(/local/ubion/, /local/ubonline/)와 연세대 LearnUs 앱 패키지명(kr.coursemos.yonsei)으로 보아 연세대 LearnUs도 코스모스 계열이다〔추정, URL 근거〕.

## 1. 정보 구조(IA): 대시보드, 전역 내비게이션, 강의실 내부 메뉴

### Takeaway
LearningX 계열(고려대, 한양대 HY-ON, 성균관대 i-Campus, 서울대 eTL 등)은 Canvas의 "대시보드(강좌 카드) + 강좌 내부 좌측 메뉴(주차학습(모듈), 과제 및 평가, 성적, 출결/학습 현황)" 구조를 따르고, 코스모스 계열(LearnUs 등)은 Moodle식 "강의실 홈 = 주차별 섹션 목록 + 성적/출석관리 하위 메뉴" 구조다. 두 계열 모두 출결을 성적과 분리된 별도 메뉴로 둔다.

### Cited Findings
**자이닉스 LearningX (Canvas 기반)**
- LearningX 대시보드는 카드 보기, 목록 보기, 최근 활동 중 하나를 고를 수 있고 수강 과목 카드가 표시되는 구조다 〔검색 요약〕 — [LearningX 학습자용 매뉴얼(서울여대)](https://www.swwu.ac.kr/download/1613715297116/index.html); [Xinics LearningX 학습자용 퀵 가이드(한국외대)](https://contents.cufs.ac.kr/contents/learningX-LMS/CUFS_LearningX_STU_manual_v3.pdf)
- 동영상 강의는 학교에 따라 '강의콘텐츠' 또는 '주차학습(모듈)' 메뉴에서 주차별로 학습하며, 출결 대상 동영상에는 출결 상태가 함께 표시된다 〔검색 요약〕 — [공용 LMS 및 LearningX 동영상 강의 확인 매뉴얼(서울여대)](https://www.swwu.ac.kr/download/1695082992277/index.html); [LearningX 학습자용 매뉴얼](https://www.swwu.ac.kr/download/1613715297116/index.html)
- 출결 현황은 '성적' 메뉴가 아니라 '출결/학습 현황(온라인 학습 현황)' 메뉴에서 확인하도록 안내된다 〔검색 요약〕 — [성적 확인하기, Xinics LearningX LMS Guide(Confluence)](https://xinics.atlassian.net/wiki/pages/viewpage.action?pageId=2307063838&navigatingVersions=true)
- 교수자는 '온라인출결현황' 메뉴에서 학생별 출결 상태를 조회한다 〔검색 요약〕 — [Xinics LearningX 교수자용 퀵 가이드(공주대)](https://cde.kongju.ac.kr/sites/M02089/file/Xinics%20LearningX_02.pdf)
- 과제는 '과제 및 평가' 메뉴에 모이고, 각 과제 우측에 SpeedGrader 진입 메뉴가 있다 〔검색 요약〕 — [Extended LMS Platform Quick Guide 교수(성균관대 i-Campus)](https://icampus.skku.edu/api/v1/files/5d4b832fc18f8164640f5c03/download?inline=true); [Quick Guide 교수자용(한동대)](https://lms.handong.edu/courses/879/files/16282/download?wrap=1)
- 일부 학교 매뉴얼은 해당 학기에 대시보드의 할 일 목록과 스케줄에서 동영상 강의 알림을 확인할 수 없어, 과목의 주차학습 메뉴에서 직접 확인해야 한다고 안내한다 〔검색 요약〕 — [LearningX 동영상 강의 확인 매뉴얼(서울여대)](https://www.swwu.ac.kr/download/1695082992277/index.html)
- 한양대 HY-ON에서 녹화 수업과 Zoom 실시간 강의는 교수가 정한 학습 요소를 충족하면 자동 출석 처리된다 〔검색 요약〕 — [LMS 란? (한양대 ERICA IC-PBL 교수학습센터)](https://ectl.hanyang.ac.kr/-37); [HY-ON, 한양 위키](https://hyu.wiki/HY-ON)
- 성균관대는 Canvas 기반 LMS를 쓰는 대학 목록에 포함된다 〔검색 요약, 2차 자료〕 — [학습 관리 시스템, 나무위키](https://namu.wiki/w/%ED%95%99%EC%8A%B5%20%EA%B4%80%EB%A6%AC%20%EC%8B%9C%EC%8A%A4%ED%85%9C)
- 서울대 eTL은 2022학년도 하계 계절학기부터 Canvas 기반 새 시스템으로 개편되어 2학기부터 본격 운영됐다 〔검색 요약〕 — [새롭게 개편된 eTL이 찾아갑니다, 대학신문](http://www.snunews.com/news/articleView.html?idxno=30908); [eTL, 서울대 교수학습개발센터](https://ctl.snu.ac.kr/ko/elearning/etl)

**유비온 코스모스 LMS (Moodle 계열)**
- 온라인출석부 메뉴 위치는 "강의실 홈 > 성적/출석관리 > 온라인출석부"이다 〔검색 요약〕 — [온라인출석부, 코스모스 고객지원](https://support.coursemos.kr/ko/manual/lms/professor/2.9/8d2d0c822bf9f320ffcd454d314b168f)
- 강좌 설정에서 '진도관리 사용여부'가 '예'여야 온라인출석부를 쓸 수 있고, 학습진도현황과 온라인출석부는 동시에 사용할 수 없다 〔검색 요약〕 — [강좌 설정, 코스모스 고객지원](https://support.coursemos.kr/ko/manual/lms/professor/3.9/b29c772f673da5f871c363303b4dc614); [온라인출석부, 코스모스 고객지원](https://support.coursemos.kr/ko/manual/lms/professor/2.9/8d2d0c822bf9f320ffcd454d314b168f)
- 연세대 LearnUs는 강의실에 들어가 주차(예: 1주차)를 클릭하면 교수가 올린 동영상과 강의자료가 같은 주차 안에 있는 구조다 〔검색 요약〕 — [LearnUS 사용법(연세대 공지 첨부)](https://devcms.yonsei.ac.kr/gld_new/notice/notice.do?mode=download&articleNo=112122&attachNo=96322); [LearnUs 가이드북](https://devcms.yonsei.ac.kr/sswy/board/notice.do?mode=download&articleNo=128870&attachNo=109279)

**KAIST KLMS**
- 포털(portal.kaist.ac.kr) 로그인 후 [KLMS] 바로가기, 또는 klms.kaist.ac.kr에서 포털 ID로 로그인하며, 사용법은 로그인 후 상단 MANUAL 메뉴에 있다 〔검색 요약〕 — [KAIST 교수학습혁신센터](https://celt.kaist.ac.kr/krcelt/html/sub05/050104.html)
- KLMS가 Moodle 3.9 커스텀 기반이라는 언급은 비공식 개인 GitHub 저장소에서만 확인된다 〔검색 요약, 비공식〕 — [kaist-bot, GitHub](https://github.com/IamGaonLee/kaist-bot)

**K-MOOC**
- 메인 화면 상단 검색창에서 강좌를 찾고, 강좌 소개 화면의 "수강신청" 버튼으로 등록한 뒤 "강의실 입장" 또는 우측 상단 "내 강의실 > 학습하기"로 들어간다 〔검색 요약〕 — [2025년 K-MOOC 동영상 강좌 수강 안내(서울대 KEKA)](http://keka.snu.ac.kr/en/notice/board?md=v&bbsidx=1390)
- 강좌 상세 페이지에 강좌 소개, 수업 목표, 주차별 커리큘럼(차시, 평가 방법)이 표 형태로 나온다 〔검색 요약〕 — [K-MOOC 강좌 상세 예시 14896](https://www.kmooc.kr/view/course/detail/14896)

### Inferences
- LearningX의 강좌 내부 IA는 Canvas 표준(좌측 어두운 전역 내비게이션 바: 계정, 대시보드, 강좌, 캘린더, 받은편지함 + 강좌 안의 2단 좌측 메뉴)을 거의 그대로 쓰고 메뉴명만 한국 대학 관행(주차학습, 출결/학습 현황, 온라인출결현황)으로 현지화한 것으로 보인다 〔추정, Canvas 일반 구조와 앱 패키지명 근거〕.
- 한국 LMS의 핵심 IA 차이는 "출결"이 1급 메뉴라는 점이다. Canvas 원형에는 동영상 진도 기반 출결이 없으므로, 우리 LMS도 출결/진도를 성적과 별도 메뉴로 두고 대시보드 할 일에 동영상 마감을 포함시키는 것이 좋다(서울여대 매뉴얼의 "대시보드 할 일에 동영상 알림이 안 뜸" 안내가 반면교사).
- 코스모스 계열은 "강의실 홈이 곧 주차 목록"인 1페이지형 구조라 학생에게 단순하지만, 교수자 기능은 "성적/출석관리" 같은 하위 메뉴로 깊이 들어간다 〔추정〕.

### Gaps
- 서울대 eTL, 고려대, 성균관대, 한양대 각각의 실제 강좌 메뉴 순서와 명칭 전체 목록은 원문 PDF를 열지 못해 확인하지 못했다.
- KLMS의 대시보드 구성과 내부 메뉴는 공개 자료에서 찾지 못했다.
- K-MOOC의 2025–2026 홈페이지 개편 여부는 확인하지 못했다.

## 2. 주요 화면 레이아웃: 동영상 진도와 출석, 과제 채점, 성적부, 질문 게시판

### Takeaway
동영상 학습 화면은 두 계열 모두 "진도율 % + 기간(출석/지각/결석) 판정 + 중복 재생 금지" 규칙을 화면에 노출하는 구조이며, 채점은 LearningX가 Canvas SpeedGrader(학생 목록, 이전/다음 학생 이동)를 그대로 제공한다. 클라썸은 강의 자료를 근거로 출처를 붙여 답하는 AI 조교가 Q&A 피드의 핵심이다.

### Cited Findings
**동영상 진도와 출석 (LearningX)**
- 대개 영상 재생 시간의 95% 이상 시청 시 학습 완료, 다른 학교는 마감 전 90% 이상 수강을 출석 기준으로 안내한다 〔검색 요약〕 — [LearningX 동영상 강의 확인 매뉴얼(서울여대)](https://www.swwu.ac.kr/download/1695082992277/index.html); [학습관리시스템(LMS) 학습자 최신 매뉴얼(2025), 서울여대](https://www.swwu.ac.kr/download/1740703714210/index.html)
- 진도가 화면에 바로 갱신되지 않으면 영상 하단 '학습상태확인' 버튼을 눌러 학습진행상태 기록을 갱신한다 〔검색 요약〕 — [LearningX 학습자용 매뉴얼(서울여대)](https://www.swwu.ac.kr/download/1613715297116/index.html)
- 열람 시작일부터 출석 마감일 이내에 학습 인정 비율을 채우면 '출석', 지각 인정 기간 안이면 '지각', 지각 기간을 설정하지 않으면 출석 기간이 지나는 즉시 '결석'으로 처리된다. 표시 상태로 출석, 지각, 결석, 출결 대상 아님이 쓰인다 〔검색 요약〕 — [Xinics LearningX 학습자용 퀵 가이드(한국외대)](https://www.cufs.ac.kr/uploads/CONTENTS/learningX-LMS/CUFS_LearningX_STU_manual_v3.pdf); [성적 확인하기, Xinics Confluence](https://xinics.atlassian.net/wiki/pages/viewpage.action?pageId=2307063838&navigatingVersions=true)
- 같은 계정으로 여러 강의를 동시에 띄우거나 두 개 이상의 브라우저에서 재생하면 진도 체크가 중단되어 출석으로 인정되지 않는다 〔검색 요약〕 — [LearningX 동영상 강의 확인 매뉴얼(서울여대)](https://www.swwu.ac.kr/download/1695082992277/index.html)

**동영상 진도와 출석 (코스모스, LearnUs)**
- 온라인출석부는 동영상 시청 기록을 출석 O, 결석 X, 지각 ▲ 기호로 관리하고, 주차별로 출석 기간을 설정한다 〔검색 요약〕 — [온라인출석부, 코스모스 고객지원](https://support.coursemos.kr/ko/manual/lms/professor/2.9/8d2d0c822bf9f320ffcd454d314b168f)
- 출석 인정 방식은 '진도율'(설정한 출석인정범위 이상 학습)과 '열람 여부'(재생만 해도 인정) 두 가지다 〔검색 요약〕 — [동영상, 코스모스 고객지원](https://support.coursemos.kr/ko/manual/lms/professor/3.2/d6e6ad5368aa786c1b2f7b6b79819ba6)
- 여러 대학이 "학습 인정은 PC와 모바일 앱(코스모스)에서만 가능, 모바일 웹 시청은 출석 불인정"이라고 안내한다. 여러 영상 동시 시청, PC와 모바일 동시 접속도 불인정이다 〔검색 요약〕 — [매뉴얼검색: 온라인출석부, 코스모스 고객지원](https://support.coursemos.kr/ko/search/manual/2?keyword=%EC%98%A8%EB%9D%BC%EC%9D%B8%EC%B6%9C%EC%84%9D%EB%B6%80); [FAQ검색: 학습진도현황](https://support.coursemos.kr/ko/search/faq/1?keyword=%ED%95%99%EC%8A%B5%EC%A7%84%EB%8F%84%ED%98%84%ED%99%A9)
- LearnUs는 진도 체크 대상 동영상에 학습기간이 있으며, "진도율은 PC에서 진행해야 안정적으로 체크된다"고 안내한다(모바일 시청 시 진도율 유의사항 공지, 2024-09-30) 〔검색 요약〕 — [LearnUs 가이드북](https://devcms.yonsei.ac.kr/sswy/board/notice.do?mode=download&articleNo=128870&attachNo=109279); [LearnUs YONSEI](https://ys.learnus.org/)

**과제 채점과 성적부 (LearningX)**
- '과제 및 평가' 메뉴에서 과제 우측의 SpeedGrader를 선택해 제출물을 열람, 채점하며, 학생 목록을 펼치거나 다음/이전 학생으로 이동하며 순차 평가한다 〔검색 요약〕 — [Extended LMS Platform Quick Guide 교수(성균관대)](https://icampus.skku.edu/api/v1/files/5d4b832fc18f8164640f5c03/download?inline=true); [Xinics LearningX 교수자용 퀵 가이드(공주대)](https://cde.kongju.ac.kr/sites/M02089/file/Xinics%20LearningX_02.pdf)
- 학생 성적 페이지 하단에 과제 그룹별 합계가 나열되고, 그룹별 백분율과 획득 점수 대 총점을 볼 수 있다. 과제 그룹으로 과제, 토론, 퀴즈를 묶는다(자료가 오래되어 최신 화면과 다를 수 있음) 〔검색 요약〕 — [성적 확인하기, Xinics Confluence](https://xinics.atlassian.net/wiki/pages/viewpage.action?pageId=2307063838&navigatingVersions=true)

**질문 게시판, AI 조교 (클라썸)**
- 클라썸 AI 조교는 LLM과 RAG로 교수진이 올린 강의 자료를 기반으로 답하고 답변과 출처를 함께 제공하며, 출처의 페이지와 위치까지 표시한다 〔검색 요약〕 — [클라썸 AI LMS 기능 블로그](https://business.classum.com/blog/classum-ai-lms-features); [ZDNet Korea 2025-05-15](https://zdnet.co.kr/view/?no=20250515181919)
- 울산대 사례: AI 조교가 학생 질문 731개에 응답, 유사 질문 추천 또는 답변 비율 96.8% (클라썸 자체 발표) 〔검색 요약〕 — [글로컬 대학 울산대학교의 LMS 교체 사례, 클라썸 블로그](https://business.classum.com/blog/ulsan-glocal-lms)
- 배화여대 응답률 약 90%, 한림대 김선정 교수 "조교를 하나 더 얻은 셈" (보도자료 기반, 수치 출처마다 상이) 〔검색 요약〕 — [AI타임스](https://www.aitimes.com/news/articleView.html?idxno=170467)

### Inferences
- 우리 LMS 동영상 화면에 꼭 필요한 요소: 진도율 바(인정 기준선 표시, 예 90/95%), 출석/지각 기간 타임라인, 현재 판정 배지(출석, 지각, 결석, 대상 아님), 수동 "학습상태 새로고침"이 필요 없도록 실시간 반영. 서울여대 매뉴얼의 '학습상태확인' 버튼은 진도 동기화 지연을 사용자에게 떠넘긴 패턴이라 피하는 것이 좋다.
- 교수자 출결 화면은 코스모스식 "학생 x 주차 매트릭스 + O, X, ▲ 기호" 표가 밀도 높고 익숙한 패턴이다〔추정〕. 색맹 대응을 위해 기호와 색을 함께 쓰는 것이 바람직하다.
- 채점은 SpeedGrader의 "좌측 제출물 뷰어, 우측 점수와 코멘트 패널, 상단 학생 전환" 패턴이 사실상 표준이다〔추정, Canvas 일반 구조〕.
- 클라썸에서 빌릴 패턴: AI 답변에 "강의 자료 몇 페이지" 출처 칩을 붙이고, 질문 작성 시 유사 질문을 먼저 추천하는 흐름.

### Gaps
- 클라썸 질문 피드 화면(카드 구성, 해시태그, 공감 버튼 등)의 구체적 레이아웃 텍스트 근거를 찾지 못했다. classum.com 제품 페이지를 직접 확인해야 한다.
- 코스모스 교수자용 성적부와 과제 채점 화면 구성은 확인하지 못했다.
- LearningX 교수자용 성적부(Gradebook) 그리드 화면의 현지화 여부는 확인하지 못했다.

## 3. 시각 스타일: 학교별 브랜드 테마, 서체, 밀도, 모바일 앱

### Takeaway
텍스트 출처로 확인된 시각 정보는 매우 적다. 확인된 것은 서울대 Canvas 전환 후 "인터페이스가 다채롭고 가독성이 높아졌다"는 학생 평가, 그리고 LearningX와 코스모스, LearnUs, KLMS 모두 별도 모바일 앱을 운영한다는 사실 정도다. 학교 테마 색, 서체, 강좌 카드 색 지정 방식은 스크린샷으로 직접 확인해야 한다.

### Cited Findings
- 서울대 Canvas 기반 eTL에 대해 계절학기 수강생이 "기존 eTL에 비해 인터페이스 디자인이 다채롭고 가독성도 높아졌다"고 평가했다 〔검색 요약〕 — [새롭게 개편된 eTL이 찾아갑니다, 대학신문](http://www.snunews.com/news/articleView.html?idxno=30908)
- 서울대 New eTL(2017, Moodle 기반) 개편 당시 설문에서는 새 인터페이스에 대한 긍정 평가와 적응 불편이 함께 나왔다 〔검색 요약〕 — [새단장한 온라인 학습 도우미, New eTL, 서울대뉴스](https://www.snu.ac.kr/snunow/snu_story?md=v&bbsidx=137825); [새로운 eTL을 소개합니다(가르침과 배움 35호)](https://s-space.snu.ac.kr/bitstream/10371/147544/1/%EA%B0%80%EB%A5%B4%EC%B9%A8%EA%B3%BC%EB%B0%B0%EC%9B%8035_3%EC%BA%A0%ED%8D%BC%EC%8A%A4%EC%86%8DCTL2.pdf)
- 강좌 카드 색상 변경 설정에 대한 정보는 검색 결과에서 확인되지 않았다 〔검색 요약〕 — [LearningX 데모 사이트](https://demo.learningx.kr/)
- LearningX Student 2.0 앱은 모바일 동영상 시청, 진도 체크, 출결 확인, 과제와 퀴즈 참여를 지원한다 〔검색 요약〕 — [LearningX Student 2.0, Google Play](https://play.google.com/store/apps/details?id=com.instructure.candroid.xinics2.production); [LearningX Student 2.0, App Store](https://apps.apple.com/us/app/learningx-student-2-0-%ED%95%99%EC%8A%B5%EC%9E%90-%EC%9A%A9/id6621208397)
- 교수자용 LearningX Teacher 2.0 앱이 별도로 있다 〔검색 요약〕 — [Google Play](https://play.google.com/store/apps/details?id=com.instructure.teacher.xinics2.production&hl=en_US); [App Store](https://apps.apple.com/us/app/-/id6621210631)
- LearnUs YONSEI 앱은 연세 포털 로그인, 강좌 검색과 수강신청, 자막 있는 동영상 시청, 문제 풀이, 강좌 게시판을 제공한다. 운영팀은 이동 중 강의 시청과 학습 정보 확인을 위해 전용 앱을 만들었고 만족도가 높아졌다고 말했다 〔검색 요약〕 — [LearnUs YONSEI, App Store](https://apps.apple.com/us/app/id1550248141); [LearnUs YONSEI, Google Play](https://play.google.com/store/apps/details?id=kr.coursemos.yonsei&hl=en_US); [한경 잡앤조이 인터뷰](https://magazine.hankyung.com/job-joy/article/202201173601d)
- KLMS 공식 앱에 동영상 학습과 진도관리 기능이 있다 〔검색 요약〕 — [KLMS (KAIST LMS), App Store](https://apps.apple.com/kr/app/klms-kaist-lms/id1543884770)
- 코스모스 LXP 앱이 2025–2026년에 별도 등록되어 있다 〔검색 요약, 앱 집계 사이트〕 — [코스모스 LXP 앱 정보(mwm.ai)](https://mwm.ai/apps/koseumoseu-lxp/6757424159)

### Inferences
- LearningX 계열은 Canvas 테마 에디터 방식(로고, 전역 내비게이션 바 색, 주요 버튼 색을 학교 색으로 교체)으로 브랜드를 입힌 것으로 보인다〔추정, Canvas 일반 기능〕. 강좌 카드는 Canvas 원형처럼 카드마다 색 또는 이미지가 붙는 형태일 가능성이 높다〔추정〕.
- 코스모스 계열은 학교마다 첫 화면 디자인(학교 로고, 배너)을 커스터마이즈한 Moodle 테마일 것으로 보인다〔추정, 학교별 도메인과 URL 구조 근거〕.
- 디자인 시사점: 학교 브랜드는 상단/좌측 바와 1차 버튼 색에만 적용하고, 출결/진도 상태 색(출석 초록, 지각 노랑, 결석 빨강 등)은 브랜드 색과 충돌하지 않는 고정 의미색으로 분리하는 것이 안전하다〔추정〕.

### Gaps
- 학교별 테마 색 HEX, 서체(본문 글꼴), 정보 밀도에 대한 텍스트 근거는 찾지 못했다. 사용자가 아래 4절의 매뉴얼 PDF를 열어 스크린샷으로 확인해야 한다.
- 클라썸, K-MOOC의 시각 스타일 근거는 확보하지 못했다.

## 4. 사용자 리뷰와 대학신문 기사: UI/UX 칭찬과 불만

### Takeaway
Blackboard에서 LearningX로 바꾼 고려대와 한양대 모두 "로그인 오류 감소" 같은 안정성 개선은 인정받았지만, 도입 초기 적응 부담과 오류로 한양대에서는 설문 응답자 절반 이상이 Blackboard가 더 편했다고 답했다. 반복되는 불만은 진도율 미반영(0% 기록), 모바일 진도 인정 문제, 앱 로그인 풀림과 알림 누락이다.

### Cited Findings
- 고려대: Blackboard의 로그인 과정과 알림 시스템 문제, 지속적 오류가 학생 불만을 샀고 원격교육센터가 LearningX로 전환했다 〔검색 요약〕 — [탈 많던 블랙보드, LearningX로 바뀐다, 고대신문](https://www.kunews.ac.kr/news/articleView.html?idxno=43101); [New Learning Management System at KU, The Granite Tower](https://www.thegranitetower.com/news/articleView.html?idxno=11838)
- 고려대: LearningX는 로그인 오류가 적다는 평가가 있었지만 iOS 앱에서 시험 중 파일 제출이 되지 않는 문제가 확인됐다 〔검색 요약〕 — [고대신문](https://www.kunews.ac.kr/news/articleView.html?idxno=43101)
- 한양대: 한대신문 설문(응답 113명)에서 53.1%가 이전 LMS인 Blackboard가 더 편하다고 답했고, 도입 한 달 뒤에도 오류가 이어졌다 〔검색 요약〕 — ['Learning X' 도입 한 달, 설문조사 응답자 중 절반이 '불편', 한대신문](http://www.hynews.ac.kr/news/articleView.html?idxno=10820)
- 한양대: 학교는 과제 제출 누락과 출석 오류를 교체 이유로 들었고, 학생들은 새 시스템 적응 교육이 충분히 필요하다고 지적했다 〔검색 요약〕 — [신규 LMS 'LearningX' 도입, 시의적 접근엔 물음표, 한대신문](https://hynews.ac.kr/news/articleView.html?idxno=10628); [차세대 LMS 학습자 온라인 교육 실시, 뉴스H](https://www.newshyu.com/news/articleView.html?idxno=1001093)
- 서울대: Canvas 기반 eTL 도입 초기 "강의를 다 들었는데도 진도율이 0%로 기록"되는 오류가 있었다 〔검색 요약〕 — [대학신문](http://www.snunews.com/news/articleView.html?idxno=30908)
- LearningX Student 2.0(Google Play 평점 4.3, 리뷰 약 1.11K): 로그인이 반복해서 풀리고 알림이 오지 않으며 위젯이 로그인을 요구한다는 불만, 서버 불안정과 UI/UX 흐름 문제 지적(고려대 이용자 리뷰) 〔검색 요약〕 — [LearningX Student 2.0, Google Play](https://play.google.com/store/apps/details?id=com.instructure.candroid.xinics2.production)
- 구버전 LearningX Student(App Store 평점 4.5)에서는 캘린더 크래시와 배속 기능 부재 불만이 있었다(2021년 리뷰) 〔검색 요약〕 — [LearningX Student, App Store](https://apps.apple.com/kr/app/learningx-student-%ED%95%99%EC%8A%B5%EC%9E%90-%EC%9A%A9/id1428254462)
- 코스모스 계열과 LearnUs는 모바일 웹 시청 시 출석 불인정, "진도율은 PC에서 진행해야 안정적"이라는 안내를 공식적으로 낸다(모바일 진도 반영 불안정을 운영 규칙으로 회피) 〔검색 요약〕 — [코스모스 고객지원 매뉴얼 검색](https://support.coursemos.kr/ko/search/manual/2?keyword=%EC%98%A8%EB%9D%BC%EC%9D%B8%EC%B6%9C%EC%84%9D%EB%B6%80); [LearnUs 가이드북](https://devcms.yonsei.ac.kr/sswy/board/notice.do?mode=download&articleNo=128870&attachNo=109279)
- 연세대 LearnUs의 진도와 모바일 불만을 다룬 연세춘추 기사나 학생 후기는 검색에서 찾지 못했다 〔검색 요약〕 — [LearnUs YONSEI, App Store](https://apps.apple.com/us/app/id1550248141)

### Inferences
- 피해야 할 패턴: (1) 진도가 서버에 늦게 반영되어 0%로 보이는 상태를 사용자에게 그대로 노출, (2) 기기(모바일 웹)에 따라 출석 인정 여부가 달라지는데 화면에서 이를 경고하지 않음, (3) 대시보드 할 일에서 동영상 마감 누락, (4) 앱 세션 만료로 인한 알림 누락.
- 빌릴 패턴: 동영상 플레이어 근처에 "이 기기에서 시청 시 출석 인정됨/안 됨"과 "마지막 동기화 시각"을 표시하면 위 불만 대부분을 화면 수준에서 줄일 수 있다〔추정〕.
- LMS 교체 시 반발의 상당 부분은 "익숙함 상실"과 초기 오류이므로, 우리 LMS도 교수자와 학생 온보딩 가이드(첫 화면 투어)를 설계 범위에 넣을 필요가 있다.

### Gaps
- 기사 원문(한대신문, 고대신문)을 직접 열지 못해 정확한 게재일과 설문 문항, 메뉴 복잡도에 대한 구체 인용은 확보하지 못했다. 사용자가 원문 확인 필요.
- 성균관대 i-Campus, KAIST KLMS, 클라썸, K-MOOC에 대한 학생 UI 불만 기사는 찾지 못했다.

## 5. 2025–2026 개편과 AI 기능, 그리고 직접 열어 볼 레퍼런스 URL

### Takeaway
2025–2026 변화의 중심은 화면 재배치보다 AI 기능 추가다. 유비온은 코스모스LMS를 코스모스LXP(최신 4.5)로 전면 고도화해 AI 튜터, AI 문항 생성, 학습 데이터 대시보드, 실시간 통번역을 넣었고 서울시립대, 강원대, 전북대 등 국립대가 도입했다. 클라썸은 출처를 보여주는 AI 조교와 학사 상담용 '클라썸 커넥트'로 확장했다. 구체적 화면 구성 변화는 텍스트 자료에 거의 없다.

### Cited Findings
- 유비온은 기존 '코스모스LMS'를 '코스모스LXP'로 전면 고도화했고, LMS와 EMS, IBT를 하나로 통합한 AI 기반 교육 플랫폼으로 소개한다 〔검색 요약, 업체 홍보성 기사〕 — [이데일리](https://www.edaily.co.kr/News/Read?newsId=02755206645386272&mediaCodeNo=257); [LXP로 성과 중심 교육 전환 이끌어](https://v.daum.net/v/WuWIQvIkRO)
- 주요 기능: 실시간 다국어 통번역 '코스모스 트랜스퍼', AI 튜터, AI 문항 생성, 학습 데이터 대시보드. 교수자는 AI 퀴즈 문항 자동 생성과 과제 자동 평가와 채점을 쓸 수 있다 〔검색 요약〕 — [네이트 뉴스 2026-05-27](https://m.news.nate.com/view/20260527n23774); [네이트 뉴스 2026-05-27(2)](https://m.news.nate.com/view/20260527n25565)
- '코스모스 LXP 4.5'는 AI 에이전트가 학습 분석과 수업 운영 지원의 중심에서 작동하도록 구조를 바꾼 버전으로 소개된다 〔검색 요약, 홍보성〕 — [LXP로 성과 중심 교육 전환 이끌어](https://v.daum.net/v/WuWIQvIkRO)
- 전북대, 강원대, 서울시립대에 전면 도입. "국내 160여 개 대학과 200여 개 기관" 수치는 LMS 전체 고객 기준으로 보이며 LXP 도입 수와 구분해야 한다 〔검색 요약〕 — [네이트 뉴스](https://m.news.nate.com/view/20260527n23774)
- 수업 맥락을 이해하는 'AI 튜터'로 11개 대학에서 AI 실시간 피드백과 자체 모의문항 풀이를 통해 학습량이 늘었다는 보도 〔검색 요약〕 — [전자신문 2026-10-20](https://www.etnews.com/20261020000279)
- 유비온은 K-ICT WEEK 2026에서 코스모스 LXP를 "경험 중심 학습" 플랫폼으로 소개했다 〔검색 요약〕 — [네이트 뉴스 2026-09-08](https://m.news.nate.com/view/20260908n26888)
- 클라썸은 2025년 10월 서울여대에 학사 규정, 공지, FAQ 데이터를 연동하고 출처를 제시하는 AI 학사 상담 '클라썸 커넥트'를 도입했다 〔검색 요약〕 — [벤처스퀘어](https://www.venturesquare.net/1008636); [매일일보](https://www.m-i.kr/news/articleView.html?idxno=1291000)
- 클라썸은 차세대 LMS 도입 사례 웨비나에서 대학 AX와 학습 경험 성과를 공유했다 〔검색 요약〕 — [플래텀](https://platum.kr/archives/258687)
- 연세대 LearnUs는 비교과 'AI 리터러시' 과정을 열었다(콘텐츠 측면, UI 개편 아님) 〔검색 요약〕 — [연세대 공지](https://www.yonsei.ac.kr/bbs/sc/58/944150/artclView.do)

### 직접 열어 볼 레퍼런스 URL 목록 (스크린샷 수집용)

**LearningX (Canvas 기반) 매뉴얼 PDF와 가이드**
- 서울여대 LearningX 학습자용 매뉴얼: https://www.swwu.ac.kr/download/1613715297116/index.html
- 서울여대 LMS 학습자 최신 매뉴얼(2025): https://www.swwu.ac.kr/download/1740703714210/index.html
- 서울여대 공용 LMS 및 LearningX 동영상 강의 확인 매뉴얼: https://www.swwu.ac.kr/download/1695082992277/index.html
- 서울여대 온라인(LMS) LearningX 학습자용 매뉴얼: https://swwu.ac.kr/download/1692931737725/index.html
- 한국외대 Xinics LearningX 학습자용 퀵 가이드 v3: https://contents.cufs.ac.kr/contents/learningX-LMS/CUFS_LearningX_STU_manual_v3.pdf
- 공주대 Xinics LearningX 교수자용 퀵 가이드(SpeedGrader, 온라인출결현황): https://cde.kongju.ac.kr/sites/M02089/file/Xinics%20LearningX_02.pdf
- 성균관대 i-Campus Extended LMS Platform Quick Guide 교수: https://icampus.skku.edu/api/v1/files/5d4b832fc18f8164640f5c03/download?inline=true
- 한동대 Quick Guide 교수자용: https://lms.handong.edu/courses/879/files/16282/download?wrap=1
- 고려대 사범대학 차세대 LMS 매뉴얼 공지: https://kuedu.korea.ac.kr/educa/notice/notice01.do?mode=view&articleNo=769450
- 자이닉스 LearningX 공식 가이드(Confluence, 성적 확인하기): https://xinics.atlassian.net/wiki/pages/viewpage.action?pageId=2307063838&navigatingVersions=true
- LearningX 데모 사이트(교수자 매뉴얼 링크 포함): https://demo.learningx.kr/
- 서울대 eTL 안내(교수학습개발센터): https://ctl.snu.ac.kr/ko/elearning/etl
- 한양대 ERICA LMS 소개: https://ectl.hanyang.ac.kr/-37
- 부산외대 전자출결 LMS 일원화 안내(앱 설치): https://www.bufs.ac.kr/bbs/board.php?bo_table=notice_aca&wr_id=716&page=2

**코스모스 (유비온) 매뉴얼**
- 코스모스 고객지원 교수자 매뉴얼, 온라인출석부: https://support.coursemos.kr/ko/manual/lms/professor/2.9/8d2d0c822bf9f320ffcd454d314b168f
- 코스모스 고객지원, 동영상: https://support.coursemos.kr/ko/manual/lms/professor/3.2/d6e6ad5368aa786c1b2f7b6b79819ba6
- 코스모스 고객지원, 이러닝콘텐츠: https://support.coursemos.kr/ko/manual/lms/professor/3.9/5ce937d3cd63073a7f15b0009aa6e87f
- 코스모스 고객지원, 강좌 설정: https://support.coursemos.kr/ko/manual/lms/professor/3.9/b29c772f673da5f871c363303b4dc614
- 김천대 "첫 사용자를 위한 LMS 가이드"(교수자 미니 가이드 PDF): https://cyber.gimcheon.ac.kr/local/ubion/manual/contents/manual_f/ProfessorMiniGuide.pdf
- 가톨릭관동대 LMS 매뉴얼 목록: https://tlms.cku.ac.kr/local/ubion/manual/
- 유한대 e-class 게시물: https://eclass.yuhan.ac.kr/mod/ubboard/article.php?id=1&bwid=17571

**연세대 LearnUs**
- LearnUs 메인: https://ys.learnus.org/ , 온라인 강좌 목록: https://ys.learnus.org/local/ubonline/index.php?lang=ko
- LearnUs 가이드북 PDF: https://devcms.yonsei.ac.kr/sswy/board/notice.do?mode=download&articleNo=128870&attachNo=109279
- LearnUS 사용법 PDF: https://devcms.yonsei.ac.kr/gld_new/notice/notice.do?mode=download&articleNo=112122&attachNo=96322

**KAIST KLMS**
- KAIST 교수학습혁신센터 KLMS 안내: https://celt.kaist.ac.kr/krcelt/html/sub05/050104.html

**앱스토어 페이지**
- LearningX Student 2.0 (Google Play): https://play.google.com/store/apps/details?id=com.instructure.candroid.xinics2.production
- LearningX Student 2.0 (App Store): https://apps.apple.com/us/app/learningx-student-2-0-%ED%95%99%EC%8A%B5%EC%9E%90-%EC%9A%A9/id6621208397
- LearningX Student 구버전 (App Store KR): https://apps.apple.com/kr/app/learningx-student-%ED%95%99%EC%8A%B5%EC%9E%90-%EC%9A%A9/id1428254462
- LearningX Teacher 2.0 (Google Play): https://play.google.com/store/apps/details?id=com.instructure.teacher.xinics2.production&hl=en_US
- LearningX Teacher 2.0 (App Store): https://apps.apple.com/us/app/-/id6621210631
- LearnUs YONSEI (App Store): https://apps.apple.com/us/app/id1550248141 , (Google Play): https://play.google.com/store/apps/details?id=kr.coursemos.yonsei&hl=en_US
- KLMS (App Store KR): https://apps.apple.com/kr/app/klms-kaist-lms/id1543884770
- 코스모스 LXP 앱 정보: https://mwm.ai/apps/koseumoseu-lxp/6757424159

**클라썸, K-MOOC**
- 클라썸 한국어 홈: https://www.classum.com/ko/
- 클라썸 AI LMS 기능 소개: https://business.classum.com/blog/classum-ai-lms-features
- 클라썸 울산대 LMS 교체 사례: https://business.classum.com/blog/ulsan-glocal-lms
- K-MOOC 홈: https://www.kmooc.kr/ , 강좌 상세 예시: https://www.kmooc.kr/view/course/detail/14896

**대학신문 기사 (원문 확인 권장)**
- 고대신문 "탈 많던 블랙보드, LearningX로 바뀐다": https://www.kunews.ac.kr/news/articleView.html?idxno=43101
- 한대신문 "'Learning X' 도입 한 달, 설문조사 응답자 중 절반이 '불편'": http://www.hynews.ac.kr/news/articleView.html?idxno=10820
- 한대신문 "신규 LMS 'LearningX' 도입, 시의적 접근엔 물음표": https://hynews.ac.kr/news/articleView.html?idxno=10628
- 서울대 대학신문 "새롭게 개편된 eTL이 찾아갑니다": http://www.snunews.com/news/articleView.html?idxno=30908
- The Granite Tower "New Learning Management System at KU": https://www.thegranitetower.com/news/articleView.html?idxno=11838

### Inferences
- 2025–2026 경쟁 축은 "AI 조교/튜터 + 교수자용 학습 분석 대시보드"다. 우리 교수자 대시보드에도 (1) 위험 학생(진도 미달, 결석 누적) 목록, (2) AI가 생성한 퀴즈 초안 검토 큐, (3) 학생 질문 중 AI가 답한 것과 교수 확인이 필요한 것의 구분을 넣는 것이 시장 흐름과 맞다〔추정〕.
- AI 답변 UI는 클라썸과 클라썸 커넥트처럼 "출처(강의 자료 페이지) 표기"가 신뢰의 핵심 요소로 반복 강조된다.

### Gaps
- 코스모스 LXP 4.5의 실제 화면(대시보드 레이아웃, AI 튜터 패널 위치)은 텍스트 자료에 없다. 유비온 제품 페이지 또는 앱스토어 스크린샷 확인 필요.
- LearningX의 2025–2026 AI 기능(AI 조교 등) 추가 여부는 이번 조사에서 확인하지 못했다.
- YouTube 사용법 영상 URL은 검색으로 확보하지 못했다. YouTube에서 "LearningX 사용법", "코스모스 LMS 사용법", "LearnUs 사용법"으로 검색 권장.
- 웹 페치가 막혀 모든 인용은 검색 요약 수준이며, 일부 수치(클라썸 응답률 90% 대 96.8%, 유비온 160여 개 대학)는 업체 발표에 근거한다.
