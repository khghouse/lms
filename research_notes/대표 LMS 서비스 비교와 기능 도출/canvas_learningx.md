# Instructure Canvas LMS 및 자이닉스 LearningX 제품 프로필 (2026년 11월 기준)

> 조사 방법 메모: 이 세션은 WebFetch가 막혀 있었다(en.wikipedia.org, cubite.io 등 모든 fetch가 DNS 차단). 그래서 모든 내용은 **웹 검색 결과 요약과 스니펫**에 기대고 있으며, 원문 페이지를 직접 읽어 확인하지 못했다. 수치는 출처마다 다른 경우가 많아 그대로 병기했다. onedtech.philhillaa.com, listedtech.com, kunews.ac.kr, namu.wiki는 모두 스니펫으로만 확인했으므로 "미검증"으로 본다.

---

## 1. 소개: Instructure 연혁, 제품 라인업, 오픈소스 여부

### Takeaway
Instructure는 2008년 설립, 2011년 Canvas 출시, 2015년 IPO, 2020년 Thoma Bravo 인수(비상장), 2021년 재상장, 2024년 KKR·Dragoneer의 48억 달러 비상장화를 거쳤다. 지금은 Canvas(LMS)·Canvas Studio(동영상)·Mastery(평가, 구 MasteryConnect)·Parchment(학위·성적증명)·IgniteAI(AI 계층)로 이뤄진 "학습 생태계" 회사다. Canvas 코어는 지금도 AGPLv3로 GitHub에 공개되어 있다. 다만 SaaS 상용판과는 기능 차이가 있다.

### Cited Findings
**연혁**
- 2008년 Brian Whitmer, Devlin Daley가 설립. 2011년 Canvas 출시 — [Multiples.vc](https://multiples.vc/private-comps/instructure); [Instructure LLM-info 페이지(스니펫)](https://www.instructure.com/about/llm-info)
- 2011년 출시 때 "Canvas Community Edition(CE)"을 AGPL 오픈소스로 무료 배포했다(지원은 커뮤니티가 담당) — [Campus Technology, 2011](https://campustechnology.com/Articles/2011/02/01/New-LMS-from-Instructure-Goes-Open-Source.aspx)
- 2015년 NYSE 상장(티커 INST) — [ListEdTech 블로그(스니펫, 미검증)](https://listedtech.com/blog/instructure-from-lms-to-learning-ecosystem/)
- 2019년 Portfolium(e-포트폴리오)와 MasteryConnect(K-12 평가) 인수 — [ListEdTech(스니펫, 미검증)](https://listedtech.com/blog/instructure-from-lms-to-learning-ecosystem/)
- Thoma Bravo 인수: 2019년 12월 약 20억 달러에 발표, 2020년 3월 24일 완료(SEC 8-K) — [SEC 8-K 2020](https://www.sec.gov/Archives/edgar/data/1355754/000119312520083235/d902911dex991.htm); [SEC DEFA14A 2019](https://www.sec.gov/Archives/edgar/data/1355754/000119312519305821/d816713ddefa14a.htm)
- 2021년 2차 IPO(약 29억 달러 평가, Thoma Bravo 지분 약 84%) — [Multiples.vc / 검색 요약](https://multiples.vc/private-comps/instructure)
- 2024년 초 Parchment 인수 완료. 한 집계 사이트는 2023년 10월, 8.35억 달러로 적고 있어 일자·금액이 엇갈린다 — [Multiples.vc](https://multiples.vc/private-comps/instructure); [dexteragent 프로필](https://dexteragent.ai/companies/instructure-1771899407)
- 2024년 7월 25일 KKR가 48억 달러, 주당 23.60달러 전액 현금으로 인수한다고 발표. Dragoneer도 참여. 2024년 11월 거래 완료와 함께 NYSE 상장 폐지. Thoma Bravo는 지분을 남기지 않고 전량 매각. CEO Steve Daly 유임. 직원 약 1,700명. 2028년 매출 10억 달러 목표 — [Nasdaq 보도자료](https://www.nasdaq.com/press-release/instructure-be-acquired-kkr-48-billion-2024-07-25); [Private Equity Wire](https://www.privateequitywire.co.uk/kkr-and-dragoneer-complete-4-8bn-take-private-of-edtech-firm-instructure/); [Utah Business](https://www.utahbusiness.com/press-releases/2024/11/14/kkr-dragoneer-acquire-instructure/); [Higher Ed Dive](https://www.highereddive.com/news/instructure-kkr-acquisition-ed-tech/723082/)
- KKR 인수 후인 2025년 9월에 추가 정리해고가 있었다는 보도(Substack 분석, 신뢰도 낮음) — [Brendon Beebe Substack](https://brendonbeebe.substack.com/p/what-happened-to-instructure-the)

**제품 라인업**
- 회사 소개: "Canvas LMS, Mastery 평가 도구, Parchment 학위·성적 인증 뒤에 있는 교육 소프트웨어 회사". Canvas Studio도 주요 제품 — [CLIMB 요약](https://climbtheladder.com/what-is-instructure-the-company-behind-canvas-lms/); [akta.pro 프로필](https://akta.pro/company-profiles/0002dg9/instructure)
- IgniteAI: 2025년 7월 23일 InstructureCon 2025에서 OpenAI와의 글로벌 파트너십과 함께 발표. Instructure 제품과 서드파티 도구의 AI 기능을 묶어 조율하는 계층이며 AWS Bedrock 위에서 돈다. MCP(Model Context Protocol)로 파트너 에이전트를 붙일 수 있다 — [Instructure 보도자료](https://www.instructure.com/press-release/instructure-delivers-safe-simple-ai-promise-igniteai-and-major-ecosystem-updates); [InstructureCon 2025 발표 블로그](https://www.instructure.com/resources/blog/instructurecon-2025-partner-product-announcements); [OpenAI 파트너십 PR](https://tools.prnewswire.com/en-us/live/20813/release/20250724EN36795)
- 2025년 11월 Canvas 릴리스에 IgniteAI 1차 기능 반영. 발표 시점에 교육자 3만 명 이상이 IgniteAI Agent를 사용 중 — [TMCnet 2025-12-11](https://www.tmcnet.com/usubmit/2025/12/11/10304336.htm)
- IgniteAI Agent 정식 출시는 2026년 3월 12일. 미국 고객은 2026년 6월 30일까지, 그 외 지역은 9월 30일까지 무료이고 이후 유료(Canvas Plus/Next) — [TMCnet 2026-03-12](https://www.tmcnet.com/usubmit/2026/03/12/10347102.htm); [OnEdTech(스니펫, 미검증)](https://onedtech.philhillaa.com/p/instructure-releases-the-igniteai-agent-now-the-real-test-begins)
- 2026년 4월 "New & Next" 쇼케이스에서 Canvas를 3개 티어로 개편: **Canvas Core**(기존 LMS. 기존 고객은 자동 편입), **Canvas Plus**(Studio 인터랙티브 비디오, Impact 메시징·참여 도구, 고급 분석, 확장 AI), **Canvas Next**(Plus 전체 + IgniteAI Agent, 관리자용 자연어 데이터 질의, 학생용 AI 학습도구) — [Instructure 보도자료](https://www.instructure.com/press-release/instructure-introduces-simplified-canvas-tiers-and-ecosystem-updates-new-next); [Jotform 블로그](https://www.jotform.com/blog/canvas-lms-features/); [Instructure 웨비나](https://www.instructure.com/resources/webinars/new-next-showcase-next-generation-canvas-and-beyond)
- InstructureCon 2026(켄터키 루이빌, 주제 "Education in the Making"): 양방향 MCP 지원(첫 연동 파트너 Wooclap), 에이전트 파일 업로드(화이트보드 사진을 Canvas 콘텐츠로 변환), 프롬프트 빌더, AI 튜터 에이전트 "Athena"(Canvas 바깥에서 연동), 맞춤 대시보드 빌더, 과제 도구 개선(2026년 9월 GA, 전 티어 제공) — [Wake Forest 리캡](https://canvas.wfu.edu/2026/08/instructurecon-2026-recap-ai-data-safety-and-whats-next-for-canvas-at-wake-forest/); [OnEdTech 컨퍼런스 노트 2026(스니펫, 미검증)](https://onedtech.philhillaa.com/p/instructurecon-conference-notes-2026); [July 2026 Canvas Updates](https://www.instructure.com/resources/blog/new-tools-elevate-teaching-learning-and-student-success-july-2026-product-updates)
- Phil Hill 계열 분석가는 InstructureCon 2026 발표가 "점진적"이고 Agent의 효과는 아직 입증되지 않았다고 평가 — [OnEdTech(스니펫, 미검증)](https://onedtech.philhillaa.com/p/instructurecon-conference-notes-2026)

**오픈소스(AGPL)**
- 공식 GitHub 위키 FAQ: Canvas는 상업적 이중 라이선스다. 오픈소스 커뮤니티에는 AGPLv3, 다수 고객에게는 구독형으로 제공한다. GitHub 코드는 운영 코드와 같은 날 푸시된다(FAQ 작성 시점 기준) — [instructure/canvas-lms Wiki FAQ](https://www.github.com/instructure/canvas-lms/wiki/FAQ)
- 오픈소스판은 `release/2026-03-11.30` 같은 날짜 기반 stable 태그로 배포된다. SaaS판과 기능이 갈라져 일부 기능은 오픈소스 저장소에 없다. 자체 호스팅 지원은 제한적이다(2차 자료) — [schema-knowledgebase 분석](https://schema-knowledgebase.pages.dev/research-and-evaluation/open-edx-competitor/codebase/01-canvas-lms)
- Docker Hub에 공식 이미지 instructure/canvas-lms가 있다 — [Docker Hub](https://hub.docker.com/r/instructure/canvas-lms)

### Inferences
- New Quizzes, Canvas Studio, Mastery Connect, Impact, IgniteAI 같은 고부가 기능은 Instructure 클라우드 전용 서비스(LTI 형태)다. 그래서 오픈소스 Canvas를 직접 호스팅하면 "Classic Canvas + Classic Quizzes" 수준에 머물 가능성이 높다. LearningX 같은 파생 제품이 독자 동영상·출석 모듈을 만들어야 했던 이유도 이것으로 보인다.
- AGPL의 네트워크 조항 때문에, Canvas 코드를 수정해 SaaS로 서비스하는 파생 제품은 이론상 수정분을 공개할 의무가 있다. LearningX가 이 의무를 어떻게 처리하는지(별도 LTI 모듈로 분리했는지 등)는 확인하지 못했다.
- 2026년 티어 개편(Core/Plus/Next)은 AI 기능을 유료 상위 티어로 묶어 ARPU를 올리려는 KKR 체제의 수익화 전략으로 해석된다.

### Gaps
- Instructure의 2025·2026 매출: 비상장 전환 뒤 공시가 없어 찾지 못했다(상장 당시인 2023 회계연도 매출 약 5.3억 달러는 학습 지식일 뿐 이번 검색으로 확인하지 못함).
- Canvas Studio, Mastery Connect의 2026년 기능 변화는 별도 자료를 찾지 못했다.

---

## 2. 2026 Canvas 데이터 유출 사고와 영향

### Takeaway
2026년 4~5월 ShinyHunters가 **Free-For-Teacher(FFT) 계정의 취약점**을 거쳐 Canvas 클라우드에 침입했다. 이름·이메일·학번·Inbox 메시지가 유출됐다(공격자 주장 2.75억 명·3.65TB·8,809~9,000개 기관). 5월 7일에는 로그인 페이지가 변조되고 미국 대학 기말고사 기간에 대규모 장애가 났다. Instructure는 5월 11일 공격자와 "합의"(사실상 몸값 지불로 추정)했다. 이후 FFT를 영구 폐지했고 2026년 9월 30일 신원인증 기반 **Canvas Lite**로 대체했다.

### Cited Findings
- 타임라인: 4월 25일 ShinyHunters가 3.65TB 탈취를 주장. 4월 29일 Instructure가 무단 활동을 탐지하고 접근 차단, 외부 포렌식 투입. 5월 6일 "해결" 선언. 5월 7일 재공격으로 로그인 페이지가 랜섬 메시지로 바뀜. 공격자의 지불 기한은 5월 12일 — [Help Net Security](https://www.helpnetsecurity.com/2026/05/12/instructure-canvas-data-breach-shinyhunters-agreement/); [Wikipedia(스니펫)](https://en.wikipedia.org/wiki/2026_Canvas_data_breach); [Protos Labs 보고서](https://www.protoslabs.io/resources/shinyhunters-canvas-incident-full-report-may-2026)
- 원인: Instructure는 Free-For-Teacher 계정 관련 이슈를 악용당했다고 밝혔고 패치했다고 했다. 한 분석은 Stored XSS로 추정 — [Yahoo Tech](https://tech.yahoo.com/cybersecurity/articles/canvas-restored-hack-breach-traced-144251592.html); [Lexology](https://www.lexology.com/library/detail.aspx?g=2e1d8cda-44c9-48df-93b7-6af174cf1832); [thecybersecguru(2차)](https://thecybersecguru.com/analysis/instructure-canvas-breach-2026-stored-xss/)
- 유출 항목(Instructure 확인): 이름, 이메일(주로 기관 .edu), 학번, Canvas Inbox 사용자 간 메시지. 비밀번호·생년월일·정부 ID·금융정보·과제 제출물·학습 콘텐츠는 유출 증거가 없다고 발표 — [Trend Micro](https://www.trendmicro.com/en_us/research/26/e/What-Is-the-Instructure-Canvas-Breach.html); [Help Net Security](https://www.helpnetsecurity.com/2026/05/12/instructure-canvas-data-breach-shinyhunters-agreement/)
- 규모(주장과 확인치가 다름): 공격자는 2.75억 명·3.65TB를 주장. 다른 보도는 9,000개 학교·2.31억 명, 또는 50개국 8,809개 Canvas 고객이라 적었다. Privacy Rights Clearinghouse가 15건의 신고서를 집계한 확인 피해자는 약 18,400명. Instructure는 총 피해 규모를 공식 발표하지 않았다 — [tech-insider](https://tech-insider.org/canvas-lms-breach-shinyhunters-275-million-records-2026/); [docontrol](https://www.docontrol.io/blog/instructure-data-breach); [UC Berkeley Law BCLT](https://www.law.berkeley.edu/research/bclt/bclt-legal-analysis/instructure-canvas-breach/); [SoftwareSeni](https://www.softwareseni.com/one-platform-8809-schools-and-the-lms-concentration-risk/)
- 몸값: 5월 11일 공격자와 합의. 데이터 "반환"과 삭제의 "디지털 확인"을 받았다고 발표했으나 제3자 검증은 없다 — [Yahoo Tech](https://tech.yahoo.com/cybersecurity/articles/instructure-pays-ransom-shinyhunters-canvas-151501508.html); [Computing.co.uk](https://www.computing.co.uk/news/2026/security/canvas-owner-reaches-deal-with-shinyhunters)
- 장애: Instructure가 직접 내린 것과 기관이 스스로 연결을 끊은 것이 겹쳤다. 미국 대학 기말고사 직전이었고 하버드·예일 등도 영향. 일부 대학은 시험 일정을 조정했다. Caltech은 "제한적 사용" 지침을 냈다 — [아시아경제](https://view.asiae.co.kr/article/2026050916015403803); [투데이즈](https://www.todayz.co.kr/news/articleView.html?idxno=2065); [The California Tech](https://tech.caltech.edu/2026/05/19/canvas-breach-prompts-caution--limited-use-guidance-at-caltech/)
- 법적 여파: 2026년 5월 13일 집단소송 제기. 같은 그룹에 8개월 사이 두 번째로 확인된 침해(앞선 건은 2025년 Salesforce 계열 사건으로 추정) — [Lexology](https://www.lexology.com/library/detail.aspx?g=2e1d8cda-44c9-48df-93b7-6af174cf1832)
- FFT 폐지: 처음엔 가입과 접근을 일시 중단했다가 영구 폐지. 폐지 날짜는 5월 7일경 또는 6월 8일로 출처마다 다르다 — [bravelearn](https://bravelearn.com/canvas-free-for-teacher-is-gone-what-are-the-best-alternatives-in-2026/); [askbeforeyouapp](https://askbeforeyouapp.com/incidents/canvas-2026-05)
- **Canvas Lite**(FFT 후속): 2026년 9월 발표, 9월 30일 출시. canvaslite.instructure.com 별도 도메인. 교사는 ID와 셀피로 신원인증해야 하고 학생은 필요 없다. 과목당 500MB, Roll Call 출석·과목 분석·API 토큰은 제공하지 않는다. 지원은 셀프 가이드만, 데이터는 미국에 호스팅. FFT 콘텐츠는 자동 이전되지 않고 9월 30일~10월 6일에만 내보내기 가능 — [Instructure 보도자료](https://www.instructure.com/press-release/instructure-announces-canvas-lite-new-free-course-tool-built-educators); [Instructure Community](https://community.instructure.com/en/discussion/667092/built-for-individual-educators-built-with-security-in-mind-introducing-canvas-lite); [U of Delaware](https://sites.udel.edu/canvas/2026/09/canvas-free-for-teacher-users/); [Canvas Insider](https://www.canvasinsider.blog/p/the-final-days-of-free-for-teacher)
- 비판: Canvas Lite는 학군 IT 조달을 거치지 않으므로 FERPA "school official" 예외 요건을 우회할 수 있다는 우려 — [The Learning Standard](https://thelearningstandard.org/news/canvas-lite-launches-what-parents-and-teachers-need-to-know)
- InstructureCon 2026에서도 "데이터 안전"이 주요 주제였다 — [Wake Forest 리캡](https://canvas.wfu.edu/2026/08/instructurecon-2026-recap-ai-data-safety-and-whats-next-for-canvas-at-wake-forest/)
- 국내 반응: "국내 대학도 쓰는 플랫폼"이라는 보도가 나왔고 Canvas 엔진 기반 플랫폼을 쓰는 국내 대학이 다수라고 했다. 디지털타임스는 전국 320여 개 대학 중 2026년 정보보호 공시를 이행한 곳이 3곳뿐이라고 지적 — [시큐리티팩트](http://www.securityfact.co.kr/7397); [디지털타임스](https://www.dt.co.kr/article/12061858)

### Inferences
- 공격 경로가 "아무나 가입 가능한 무료 교사 계정이 기관 테넌트와 같은 멀티테넌트 클라우드에 있었다"는 점이라, LMS 개발자에게 주는 핵심 교훈은 **무료 셀프가입 테넌트의 격리**다(Canvas Lite가 별도 도메인과 신원인증으로 바뀐 이유). 한 플랫폼에 수천 개 기관이 몰려 있는 집중 리스크도 함께 드러났다.
- LearningX는 국내 대학별 인스턴스(구축형·별도 호스팅)로 운영되는 것으로 보이므로 Instructure 클라우드 침해의 직접 영향은 적었을 것으로 추정한다. 단, 확인하지 못했다.

### Gaps
- 국내 LearningX 대학이 실제로 피해를 입었는지에 대한 공식 발표는 찾지 못했다.
- 몸값 액수, 집단소송 진행 상황, 사고 뒤 고객 이탈(LMS 교체)을 정량적으로 다룬 자료는 찾지 못했다.

---

## 3. 자이닉스(Xinics) LearningX: 회사, Canvas 커스터마이징, 도입 대학

### Takeaway
자이닉스는 2000년 설립된 서울 구로구의 에듀테크 기업이다(직원 약 32명, 매출 약 92.9억 원). 2018년 국내 최초로 Canvas 오픈소스를 들여와 현지화한 **LearningX**를 출시했다. 핵심 차별점은 **동영상 시청 시간 기반 진도율 → 온라인 출결 자동 판정(출석/지각/결석)**, 오프라인 출결 통합, 한국형 학사 연동, 전용 모바일 앱(LearningX Student)이다. 서울대(New eTL), 한양대(HY-ON), 성균관대(i-Campus), 중앙대, 고려대(2025~) 등 주요 대학이 쓴다. 2025년 6월에는 Instructure가 별도 파트너 라이너스(Linus)를 통해 한국에 직접 진출해 경쟁 구도가 생겼다.

### Cited Findings
**회사**
- 설립 2000년 5월(15일 또는 18일로 자료가 다름), 대표 유선형, 직원 32명, 매출 약 92억 8,693만 원, 서울 구로구 — [캐치](https://www.catch.co.kr/Comp/CompSummary/098882); [사람인](https://www.saramin.co.kr/zf_user/company-info/view/csn/YVRYSWxkU2tnY3NFanJYMlJTQ3gvQT09/company_nm/(%EC%A3%BC)%EC%9E%90%EC%9D%B4%EB%8B%89%EC%8A%A4); [로켓펀치](https://www.rocketpunch.com/en/companies/xinics)
- 2018년 보도자료: 국내 최초로 Canvas를 도입해 국내 교육 환경에 맞게 로컬라이징·보완·최적화한 LearningX를 출시. 출시 당시 중앙대·부산외대가 사용 중. 자이닉스는 약 20년간 국내외 700여 개 대학·기업에 도입한 실적(회사 전체 제품 기준)을 내세움 — [뉴스와이어](https://www.newswire.co.kr/newsRead.php?no=878421); [스타트업투데이](http://www.startuptoday.kr/news/articleView.html?idxno=11135); [테크데일리](https://www.techdaily.co.kr/news/articleView.html?idxno=1269)
- 자이닉스 영문 가이드: "Extended Canvas LMS Platform – LearningX", "한국 이러닝 수업에 최적화된 LMS". 온라인 학습·학습 분석·출결 관리를 하나의 시스템에서 처리 — [Xinics LearningX LMS (ENG)](https://xinics.atlassian.net/wiki/spaces/XinicsleaningxEN/overview)
- 자이닉스와 Instructure의 공식 파트너 관계는 검색으로 확인되지 않았다. 2025년 6월 12일 Instructure는 **라이너스(Linus)**를 "한국 최초 공식 파트너"로 삼아 한국 진출을 발표했다(현지 인력 지원, 현지화 마케팅, 99.9% 가동률, API·LTI 표준 강조) — [더팀스](https://www.theteams.kr/news/detail/3483); [TechNode Global](https://technode.global/prnasia/instructures-canvas-lms-enters-south-korea-to-strengthen-universities-global-competitiveness/)

**한국형 커스터마이징**
- 동영상 시청 시간으로 진도를 체크하고, 과목 정책에 따라 온라인 출결이나 성적에 반영 — [Xinics Confluence: 강의 영상 시청 및 온라인 출결 확인](https://xinics.atlassian.net/wiki/spaces/Xinicsleaningx/pages/638451892)
- 학습 인정 비율은 보통 영상 재생시간의 95%이고 학교 정책에 따라 다름. 서울여대 매뉴얼은 90% 기준 — [Xinics Confluence](https://xinics.atlassian.net/wiki/spaces/Xinicsleaningx/pages/638451892); [서울여대 매뉴얼](https://www.swwu.ac.kr/cmm/fms/previewFile.do?atchFileId=FILE_000000000027473srSVB&fileSn=0)
- 출결 판정: 출석 인정 기간 안에 인정 비율을 채우면 "출석", 지각 인정 기간 안이면 "지각", 마감까지 못 채우면 자동 "결석" — [Xinics Confluence](https://xinics.atlassian.net/wiki/spaces/Xinicsleaningx/pages/638451892)
- 교수자 화면: 전체 평균 진도율과 학생별 진도율을 보고, [학습 인정] 버튼으로 수동 출석 처리 가능 — [Xinics Confluence 출결/학습현황](https://xinics.atlassian.net/wiki/plugins/viewsource/viewpagesrc.action?pageId=2291105912); [공주대 교수자 퀵가이드](https://cde.kongju.ac.kr/sites/M02089/file/Xinics%20LearningX_02.pdf)
- 모바일 앱 LearningX Student(구 앱과 2.0, 안드로이드 패키지 com.instructure.candroid.xinics2 → Canvas Student 앱 포크로 보임): 동영상 시청과 진도 체크, 출결 확인, 자료 열람·다운로드, 과제·퀴즈·토론 참여, 푸시 알림 — [App Store](https://apps.apple.com/us/app/learningx-student-%ED%95%99%EC%8A%B5%EC%9E%90-%EC%9A%A9/id1428254462); [Google Play](https://play.google.com/store/apps/details?id=com.instructure.candroid.xinics2.production&hl=en_US)
- 한양대 HY-ON: 2024-1학기부터 오프라인 출결 입력도 HY-ON LMS로 통합. 포털 HY-in, lms.hanyang.ac.kr, LearningX 앱으로 접속 — [한양위키 HY-ON](https://hyu.wiki/HY-ON); [한양대 ERICA 교수학습센터](https://ectl.hanyang.ac.kr/-37)
- 서울대 New eTL 가이드: 모바일 앱 LearningX Student를 안내하며, 일부 수업은 모바일에서 진도가 반영되지 않을 수 있다고 주의 — [서울대 New eTL 교수자 퀵가이드 PDF](https://mse.snu.ac.kr/wp-content/uploads/2025/07/etl-%EB%A7%A4%EB%89%B4%EC%96%BCv6.pdf)

**도입 대학(검증 수준 표시)**
| 대학 | 시스템명 | 근거 | 검증 수준 |
|---|---|---|---|
| 중앙대 | (e-class) LearningX | 2018 보도자료에 "사용 중" — [뉴스와이어](https://www.newswire.co.kr/newsRead.php?no=878421) | 보도자료로 확인 |
| 부산외대 | LearningX | 같은 보도자료 | 보도자료로 확인 |
| 서울대 | New eTL | 2022년 재구축 후 "new eTL"로 운영 — [서울대 정보화본부](https://ist.snu.ac.kr/en/e-learning/). LearningX Student 앱 안내 — [퀵가이드](https://mse.snu.ac.kr/wp-content/uploads/2025/07/etl-%EB%A7%A4%EB%89%B4%EC%96%BCv6.pdf) | 공식 페이지로 확인 |
| 한양대 | HY-ON | 2021-1학기 전면 도입, Canvas 2020 버전 국내 최초 적용, Xinics와 협력 구축 — [한양위키](https://hyu.wiki/HY-ON) | 학내 위키(준공식) |
| 성균관대 | i-Campus | LearningX 기반 가상수업시스템 구축 — [고대신문(스니펫)](https://www.kunews.ac.kr/news/articleView.html?idxno=43101); [i-Campus](https://icampus.skku.edu/) | 언론 스니펫(미검증) |
| 고려대 | Canvas(LearningX) | 블랙보드에서 LearningX로 전환, 2025학년도 3월 1일부터 적용 — [고대신문 "탈 많던 블랙보드, LearningX로 바뀐다"(스니펫)](https://www.kunews.ac.kr/news/articleView.html?idxno=43101); [고려대 공과대학 공지](https://eng.korea.ac.kr/square/notice_college_view.html?no=1328&page=1&key=) | 대학 공지와 학보 스니펫(미검증) |
| 영남대 | Learning X | 2024년 3월 신규 강의 포털 도입 — [UBS NEWS 유튜브](https://www.youtube.com/watch?v=ReuF7V2jSdw) | 학내 방송 |
| 서울여대 | LearningX | 학습자 매뉴얼 — [swwu.ac.kr](https://swwu.ac.kr/download/1615768381948/index.html) | 대학 자료 |
| 공주대 | LearningX | 교수자 퀵가이드 — [kongju.ac.kr](https://cde.kongju.ac.kr/sites/M02089/file/Xinics%20LearningX_02.pdf) | 대학 자료 |
| 경북대, 경상국립대, 경희대, 동서대, 동아대, 숭실대, 중부대 | LearningX | 나무위키 목록 — [나무위키 Canvas(스니펫)](https://namu.wiki/w/Canvas) | 미검증 |

- 고대신문(2023년 무렵): "서울대 등 10개 이상 국내 대학이 LearningX를 도입해 사용 중" — [고대신문(스니펫)](https://www.kunews.ac.kr/news/articleView.html?idxno=43101)

### Inferences
- LearningX의 본질은 "Canvas 오픈소스 + 한국 대학 학사 규정용 모듈(동영상 진도율, 출결 판정, 오프라인 출결, 학사·수강 연동, SSO 포털 연동) + 자체 모바일 앱"이다. 국내 시장에서 LMS를 만드는 개발자라면 **출결 판정 엔진(인정 비율, 출석·지각 기간, 수동 인정)**이 필수 기능이다. 원격수업 출석 인정을 요구하는 교육부 원격수업 운영 기준 때문으로 추정한다.
- Instructure와 라이너스의 직접 진출(2025.6)로 국내 시장은 "자이닉스 LearningX(현지화·구축형)" 대 "Instructure 공식 클라우드(라이너스)" 구도가 됐다. 2026년 유출 사고로 해외 클라우드에 대한 국내 대학의 경계심이 커졌다면 LearningX 쪽에 유리할 수 있다(추정).

### Gaps
- LearningX의 학사 연동(수강신청에서 과목·명단 자동 생성, 성적 전송) 구체 방식을 공식 문서로 확인하지 못했다. 앱 버전 기록의 "사이트 연동 기능 추가(2020)"만 확인됨.
- LearningX 도입 대학 총수(2026 기준) 공식 수치 없음. "10개 이상"(2023 고대신문)이 유일한 수치.
- 중앙대 현재 시스템명, 성균관대·고려대 원문 기사는 fetch 차단으로 직접 확인하지 못했다.
- 국내 학생들의 LearningX 불만을 직접 다룬 기사는 찾지 못했다(4번 항목 참고).

---

## 4. 이용 방법·결제 구조

### Takeaway
Canvas는 **기관 단위 연간 구독(FTE·사용자 수 기반, 협상가)**으로 판매되며 공개 가격표가 없다. 공공 조달 자료로 보면 대략 FTE당 연 3.5~24달러 수준이다. 호스팅은 AWS 기반 Instructure 클라우드 SaaS가 기본이다. 2026년부터는 Core/Plus/Next 티어로 판매하고 AI·Studio·분석은 상위 티어에 묶였다. 개인 교사용 무료 FFT는 2026년 폐지되고 Canvas Lite로 대체됐다. LearningX의 가격은 공개되지 않았다.

### Cited Findings
- 공개 가격표 없이 기관과 협상한 구독으로 판매 — [learnstream 블로그](https://learnstream.io/blog/canvas-lms-cost/); [Jotform](https://www.jotform.com/blog/canvas-lms-features/); [toollers](https://toollers.com/pricing/canvas-lms-pricing/)
- 2020년 Omnia Partners(미국 공공 조달 컨소시엄) 계약 요율표: 연간 사용자당 200~999명 구간 8.00달러에서 50,000명 이상 구간 3.50달러로, 규모가 클수록 단가가 내려가는 구조 — [Omnia Partners 계약 PDF](https://www.omniapartners.com/suppliers-files/E-J/Instructure/Contract_Documents/R201402/R201402_Instructure_PRC_2021_04_01.pdf)
- Texas A&M 시스템 구매 문서: 1,716 FTE에 연 41,407.08달러, 약 24.13달러/FTE(블로그 인용, 1건) — [learnstream](https://learnstream.io/blog/canvas-lms-cost/)
- 집계 사이트 추정(근거 불명): 2만 FTE 기관이 연 15만~40만 달러, 1.5만~3만 FTE가 35만~70만 달러, "학생당 연 5~25달러" — [learnstream](https://learnstream.io/blog/canvas-lms-cost/); [toollers](https://toollers.com/pricing/canvas-lms-pricing/)
- 프리미엄 헬프데스크 지원은 별도 과금(FTE당 연 3.50달러, 최소 3,000달러라는 자료) — [Wooclap 가격 분석(2025.6)](https://www-wooclap-com.translate.goog/en/blog/canvas-lms-pricing/?_x_tr_sl=en&_x_tr_tl=id&_x_tr_hl=id&_x_tr_pto=tc)
- 클라우드: 99.9% 연간 가동률과 자동 업데이트를 강조(한국 진출 보도자료). IgniteAI는 AWS Bedrock 기반 — [더팀스](https://www.theteams.kr/news/detail/3483); [Instructure 보도자료](https://www.instructure.com/press-release/instructure-delivers-safe-simple-ai-promise-igniteai-and-major-ecosystem-updates)
- 티어: Core(기존 기능, 기존 고객 자동 편입), Plus(Studio, Impact, 고급 분석, 확장 AI), Next(IgniteAI Agent 등). 모두 견적제. 미국은 2026년 6월 30일, 그 외는 9월 30일 이후 일부 AI 기능을 쓰려면 Plus가 필요 — [Instructure 보도자료](https://www.instructure.com/press-release/instructure-introduces-simplified-canvas-tiers-and-ecosystem-updates-new-next); [Instructure 웨비나](https://www.instructure.com/resources/webinars/new-next-showcase-next-generation-canvas-and-beyond); [toollers](https://toollers.com/pricing/canvas-lms-pricing/)
- 무료 계정: FFT는 2026년 폐지, Canvas Lite(무료, 신원인증, 과목당 500MB, 분석·API·출석 없음)로 대체 — 2번 항목 출처 참고
- 오픈소스 자체 호스팅(AGPL)은 무료지만 지원이 제한적 — [GitHub FAQ](https://www.github.com/instructure/canvas-lms/wiki/FAQ)
- LearningX 비용: 검색으로는 공개 가격 정보를 찾지 못했다(자이닉스 영업 문의 필요)

### Inferences
- 대학별 인스턴스(서울대 eTL, 한양대 lms.hanyang.ac.kr, 성균관대 icampus.skku.edu 등)가 따로 운영되는 것으로 보아, LearningX는 **대학별 구축형 또는 전용 호스팅 + 연간 유지보수** 모델일 가능성이 높다. 국내 대학 LMS 조달은 보통 나라장터 입찰과 구축비·유지보수비 구조이므로, 나라장터 공고를 찾으면 금액을 확인할 수 있을 것이다(미확인).
- 벤치마크 시사점: 가격 모델은 "FTE 구간별 단가 + 프리미엄 지원 + 애드온(Studio/Mastery/AI) 상위 티어" 구조가 업계 표준이다.

### Gaps
- 2026 티어별 실제 가격, Canvas Studio·Mastery Connect 단가: 공개 자료 없음.
- LearningX 구축비·연간 비용, 구축형과 SaaS 중 어느 형태인지: 공개 자료 없음.

---

## 5. 교사 이용 흐름 (Canvas 표준 + LearningX 확장)

### Takeaway
Canvas의 교사 흐름은 "SIS 연동으로 강좌 자동 생성 → Modules로 주차 구성 → Pages/Files로 자료 등록 → Assignments·Quizzes·Discussions로 활동 설계 → SpeedGrader로 채점·피드백 → Gradebook/Learning Mastery Gradebook으로 성적 관리 → Announcements/Inbox로 소통 → Analytics로 모니터링"이다. LearningX는 여기에 "동영상 강의 콘텐츠 → 진도율 → 온라인 출결 자동 판정 → 수동 인정"을 더한다.

### Cited Findings
- Canvas 공식 개요: Canvas는 과목 콘텐츠·과제·평가·소통을 한곳에서 관리하는 웹 기반 LMS — [Instructure Community: What is Canvas?](https://community.instructure.com/en/en/kb/articles/662716-what-is-canvas)
- Modules와 Mastery Paths: 모듈 구조에서 Mastery Paths를 만들고, 원본 항목의 Mastery Paths 탭에서 점수 구간별 조건부 항목을 연결하며, 구간별 학생 수를 확인할 수 있다. Mastery Paths는 Outcomes와 연동되지 않는다는 제약이 있다 — [Instructure Community: Mastery Paths](https://community.instructure.com/en/en/kb/articles/660914-how-do-i-use-mastery-paths-in-course-modules); [USU Mastery Paths](https://www.usu.edu/teach/help-topics/canvas/mastery-paths); [NUS 가이드](https://nus.atlassian.net/wiki/spaces/canvasinstructor/pages/59408391/Guide+to+Set+Up+Mastery+Paths)
- SpeedGrader: 제출물을 한곳에서 보고, 채점하고, 피드백을 남기는 도구. Grades에서 진입. 제출 이력과 피드백 옵션 제공. Willamette 가이드는 Gradebook, SpeedGrader, Attendance, Peer Review를 함께 다룬다 — [Willamette LibGuides](https://libguides.willamette.edu/c.php?g=1365050&p=10103913); [ECU 가이드](https://canvas.ecu.edu/instructor-guides-overview-videos/)
- 루브릭과 성과: 주·기관 학습성과(Outcomes)를 루브릭에 붙여 역량을 추적 — [USU Canvas](https://www.usu.edu/teach/help-topics/canvas/)
- Commons: 교수자가 콘텐츠를 저장하고 동료와 공유하는 학습객체 저장소 — [Willamette/USU 스니펫](https://www.usu.edu/teach/help-topics/canvas/)
- Blueprint와 템플릿: 중앙에서 콘텐츠를 관리하고 일관성을 확보 — [Canvas + Studio 데모](https://www.instructure.com/resources/videos/canvas-studio-product-demo)
- New Quizzes: LTI(외부 도구)로 만들어져 퀴즈 설정 일부는 Assignments 화면, 나머지는 New Quizzes 빌더에서 해야 하는 분리 구조(Stanford) — [Stanford Canvas Help](https://canvashelp.stanford.edu/hc/en-us/articles/4408960870547-Concerns-About-Transition-to-New-Quizzes-Tool-in-Canvas)
- New Quizzes 접근성·편의 제공(accommodations) 기능은 사용자 호평 — [Canvas Community](https://community.canvaslms.com/t5/Canvas-Question-Forum/Any-suggestions-for-improving-quiz-features/td-p/570327)
- IgniteAI Agent(Next 티어): 한 번의 프롬프트로 Canvas 작업(일괄 날짜 변경, 콘텐츠 생성 등)을 수행하는 대화형 비서. 파일 업로드로 콘텐츠를 생성하고 프롬프트 빌더 제공 — [Wake Forest 리캡](https://canvas.wfu.edu/2026/08/instructurecon-2026-recap-ai-data-safety-and-whats-next-for-canvas-at-wake-forest/)
- LearningX 교수자: 강의 콘텐츠에 동영상 등록 → 진도율 확인(평균과 개인) → 출결 자동 판정 → [학습 인정]으로 수동 출석 — [Xinics Confluence](https://xinics.atlassian.net/wiki/plugins/viewsource/viewpagesrc.action?pageId=2291105912); [공주대 퀵가이드](https://cde.kongju.ac.kr/sites/M02089/file/Xinics%20LearningX_02.pdf); [서울대 New eTL 교수자 퀵가이드](https://mse.snu.ac.kr/wp-content/uploads/2025/07/etl-%EB%A7%A4%EB%89%B4%EC%96%BCv6.pdf)

### Inferences (Canvas 공식 Instructor Guide를 이번 세션에서 직접 열지 못했다. 아래 단계는 Canvas의 널리 알려진 구조를 정리한 것이며, 위 출처로 일부만 확인됨)
1. **강좌 개설**: 관리자가 SIS(학사)와 연동(SIS Import CSV/API, 또는 LTI·OneRoster 계열)하면 학기·과목·분반·수강생이 자동으로 생성되고 교수가 배정된다. 교수는 "Unpublished" 상태의 빈 과목을 받는다. 이전 학기 과목에서 Import/Copy하거나 Blueprint 과목에서 동기화된 콘텐츠를 받을 수 있다.
2. **Modules 구성**: 주차·단원별 모듈 안에 Pages·Files·Assignments·Quizzes·Discussions·External URL·External Tool(LTI)을 넣는다. 선수조건과 완료 요건, 잠금 날짜, Mastery Paths(점수 구간별 분기)를 설정한다.
3. **Pages/Files**: Rich Content Editor로 위키형 페이지를 작성하고, Files에 자료를 올린다(용량 쿼터). Canvas Studio로 동영상을 녹화하거나 업로드하고, 영상 안 퀴즈와 캡션을 단다(Plus 티어).
4. **Assignments**: 제출 유형(온라인 텍스트, 파일, URL, 미디어, 외부도구), 마감·가용 기간, 학생별 날짜 예외(Assign To), 그룹 과제(Group Set), 동료평가(Peer Review 자동·수동 배정, 익명), 루브릭(Outcome 연결), 표절검사 LTI(Turnitin 등).
5. **Quizzes**: Classic Quizzes에서 New Quizzes(LTI)로 이전하는 중. 문항 유형 다양(서술, 매칭, 수식, 핫스팟 등), Item Bank(문항은행) 공유, 응시 시간·횟수, 접근성 편의 제공.
6. **SpeedGrader 채점**: 제출물 인라인 주석(DocViewer), 루브릭 채점, 텍스트·음성·영상 피드백, 익명·중재 채점(Moderated Grading), 성적 게시 정책(수동 공개).
7. **Gradebook**: 과제 그룹 가중치, 지각·미제출 정책, 성적 기준(Grading Scheme), 성적 내보내기·SIS 전송. **Learning Mastery Gradebook**은 성과(Outcome) 기준으로 숙달도를 표시한다.
8. **소통**: Announcements(공지, 예약 게시), Discussions(스레드, 채점형, 그룹 토론), Inbox(대화형 메시지, 미제출자에게 메시지 보내기), Calendar(Scheduler 예약).
9. **Analytics**: 과목 분석(New Analytics: 참여·성적 추이), 학생 컨텍스트 카드, Impact(Plus 티어)로 공지 도달·도구 사용 분석.
10. **LearningX 추가**: 주차별 동영상 강의를 등록하고 출석·지각 인정 기간과 인정 비율(90~95%)을 설정 → 학생 진도율을 모니터링 → 출결부(온라인·오프라인 통합)를 학사 출결로 전송(추정).

### Gaps
- Canvas Instructor Guide(community.canvaslms.com) 원문을 확인하지 못해 각 기능의 세부 설정 항목은 검증하지 못했다. 특히 Learning Mastery Gradebook과 Blueprint 상세는 이번 검색에서 근거를 찾지 못했다.
- LearningX의 성적·출결이 학사로 전송되는 방식은 미확인.

---

## 6. 학생 이용 흐름

### Takeaway
학생은 로그인 → Dashboard(과목 카드와 To-do 사이드바) → 과목 Home·Modules → 과제 제출 → SpeedGrader 피드백·성적 확인 → Calendar로 일정 관리, 그리고 모바일 앱(Canvas Student) 순으로 쓴다. 보호자는 Canvas Parent, 교사는 Canvas Teacher 앱을 쓴다. 국내 LearningX 학생은 "LearningX Student" 앱으로 동영상을 보고 진도·출결을 확인하는 것이 핵심 흐름이다.

### Cited Findings
- LearningX Student 앱: 동영상 시청과 진도 체크, 출결 확인, 자료 열람·다운로드, 과제·퀴즈·토론 참여와 평가 결과 확인, 푸시 알림 — [App Store](https://apps.apple.com/us/app/learningx-student-%ED%95%99%EC%8A%B5%EC%9E%90-%EC%9A%A9/id1428254462); [Google Play](https://play.google.com/store/apps/details?id=com.instructure.candroid.xinics2.production&hl=en_US)
- 학생 출결 표시: 출석/지각/결석 자동 판정 — [Xinics Confluence](https://xinics.atlassian.net/wiki/spaces/Xinicsleaningx/pages/638451892); [서울여대 학습자 매뉴얼](https://swwu.ac.kr/download/1615768381948/index.html)
- 서울대 New eTL: 모바일에서는 일부 수업 진도가 반영되지 않을 수 있다고 안내 — [서울대 New eTL 퀵가이드](https://mse.snu.ac.kr/wp-content/uploads/2025/07/etl-%EB%A7%A4%EB%89%B4%EC%96%BCv6.pdf)
- 모바일 앱 이슈: "Until" 날짜가 지난 New Quiz 제출물을 학생이 모바일 앱에서 볼 수 없는 알려진 문제 — [GRCC Known Canvas Issues](https://supportdesk.grcc.edu/TDClient/53/Portal/KB/ArticleDet?ID=4903)
- Canvas Next 티어: 학생용 AI 학습 도구(AI가 만든 학습자료) — [Jotform](https://www.jotform.com/blog/canvas-lms-features/)
- 학생들은 교수마다 Canvas를 다르게 써서(일관성 부족) 불편해한다 — [Columbia Chronicle](https://columbiachronicle.com/campus/students-frustrated-by-inconsistence-canvas-use-by-instructors/)

### Inferences (Canvas Student Guide를 직접 확인하지 못함, 일반 구조)
1. **Dashboard**: 카드 보기(과목별 색상과 알림 배지), 목록 보기(Planner형 주간 할 일), 최근 활동 보기. 오른쪽 사이드바에 To-Do(마감 임박 과제)와 Coming Up.
2. **과목 진입**: 교수가 설정한 Home(Modules, Syllabus, 페이지 등)에서 모듈 순서대로 학습. 선수조건을 채우지 않으면 잠김. Mastery Paths 결과에 따라 다른 항목이 열림.
3. **과제 제출**: 파일·텍스트·URL·미디어 녹화·Google Drive/OneDrive LTI 제출, 재제출, 그룹 제출, 동료평가 수행.
4. **퀴즈 응시**: 시간 제한, 다중 응시, 결과 공개 정책.
5. **피드백 확인**: Grades 페이지에서 점수, 루브릭, 교수 주석(DocViewer), 댓글. "What-if" 점수 시뮬레이션.
6. **Calendar**: 전 과목 마감을 통합 표시, 개인 일정 추가, 예약(Scheduler), iCal 피드.
7. **Inbox·알림**: 알림 설정(이메일, 푸시, SMS)을 채널과 빈도별로 조정.
8. **모바일 앱**: Canvas Student(과제 제출, 성적, 알림), Canvas Teacher(채점·공지·명단), Canvas Parent(K-12 보호자: 자녀 성적·마감·알림 기준 설정).

### Gaps
- Canvas Student, Teacher, Parent 앱의 2026년 기능 변화와 평점은 확인하지 못했다.

---

## 7. 기능 목록 전체와 강점

### Takeaway
Canvas의 강점은 (1) 깔끔한 UI와 SpeedGrader 중심의 채점 워크플로, (2) 가장 넓은 LTI·API 생태계(파트너 1,000곳 이상), (3) 오픈 표준과 오픈소스 코어, (4) Blueprint/Commons를 통한 기관 단위 콘텐츠 거버넌스, (5) Mastery Paths와 Outcomes 기반 개별화·성과평가, (6) 99.9% 클라우드 가용성과 자동 업데이트, (7) 2025~26년 IgniteAI와 MCP 기반 AI 확장이다.

### Cited Findings
- 생태계: 100개국 이상 약 2억 명 학습자, 파트너 1,000곳 이상 — [Utah Business(KKR 종결 보도)](https://www.utahbusiness.com/press-releases/2024/11/14/kkr-dragoneer-acquire-instructure/)
- API와 LTI 표준으로 외부 에듀테크와 연동. 99.9% 연간 가동률, 자동 업데이트, AI 기반 참여 향상과 위험군 예측 — [더팀스](https://www.theteams.kr/news/detail/3483)
- Mastery Paths(성과 기반 개별화), SpeedGrader(통합 채점), Commons(공유 저장소), Blueprint(중앙 콘텐츠 관리) — 5번 항목 출처 참고
- IgniteAI: OpenAI 파트너십, AWS Bedrock, MCP로 파트너 에이전트 연동, 양방향 MCP(Wooclap) — [Instructure 보도자료](https://www.instructure.com/press-release/instructure-delivers-safe-simple-ai-promise-igniteai-and-major-ecosystem-updates); [Wake Forest](https://canvas.wfu.edu/2026/08/instructurecon-2026-recap-ai-data-safety-and-whats-next-for-canvas-at-wake-forest/)
- G2 평점 4.5/5(리뷰 1,836건) — [G2](https://www.g2.com/products/canvas-lms)
- 미국 대학 사이에서 Blackboard보다 Canvas를 선호한다는 학생 여론(Cal Poly Pomona, 2020) — [The Poly Post](https://thepolypost.com/news/2020/10/26/students-dissatisfied-with-blackboard-platform-prefer-canvas/)
- 미국 대학의 Blackboard→Canvas 이전 사례(Anthology의 Blackboard Learn 지원 종료 결정이 계기) — [Univ. of Richmond](https://provost.richmond.edu/about/learning-management-system.html); [KU](https://technology.ku.edu/news/article/2021/06/01/ku-moving-canvas)

### Inferences: 기능 인벤토리 (벤치마크용 체크리스트. 출처를 따로 단 것 외에는 Canvas의 일반 기능 목록이며 이번 세션에서 원문 검증 못함)
- **과목 구조**: Course Home, Modules(선수조건, 완료 요건, 잠금), Syllabus, Pages(위키, 버전 이력), Files(쿼터), Course Navigation 커스터마이징, Sections, Cross-listing, Course Templates, Blueprint Courses(잠금 항목 동기화), Course Copy/Import(Common Cartridge, QTI), Commons.
- **평가**: Assignments(다양한 제출 유형, Assign To 개별 날짜), Group Assignments, Peer Review, Rubrics, Outcomes(학습성과 계층), Classic/New Quizzes, Item Banks, Survey, Moderated/Anonymous Grading, Plagiarism LTI, Mastery Paths, Mastery Connect(K-12 표준기반 평가 애드온).
- **채점**: SpeedGrader(DocViewer 주석, 음성·영상 피드백, 루브릭), Gradebook(가중치, 지각·미제출 정책, 성적 게시 정책, Final Grade Override), Individual Gradebook(접근성), Learning Mastery Gradebook, Grade passback to SIS.
- **소통·협업**: Announcements, Discussions(스레드, 채점형, 그룹), Inbox(Conversations), Collaborations(Google/Microsoft), Groups(학생 그룹 공간), Conferences(BigBlueButton/Zoom LTI), Calendar와 Scheduler, Notifications.
- **미디어**: Canvas Studio(녹화, 캡션, 영상 퀴즈, 분석). Plus 티어.
- **분석**: New Analytics, Course/Student Analytics, Canvas Data 2(데이터 웨어하우스 추출), Impact(Plus), Intelligent Insights/AI 분석(Next).
- **관리·통합**: SIS Import, SSO(SAML/CAS/LDAP/OIDC), REST API와 GraphQL, LTI 1.3/Advantage, Developer Keys, Live Events, Theme Editor, Roles/Permissions 세분화, Sub-accounts 계층, Data Services.
- **모바일**: Canvas Student, Teacher, Parent 앱.
- **AI(2025~26)**: IgniteAI(요약, 루브릭 생성, 토론 요약, 번역 등), IgniteAI Agent(Next), Athena 튜터, MCP 연동.
- **LearningX 한국형 추가**: 동영상 진도율, 온라인 출결 자동 판정, 오프라인 출결 통합, 학사 연동, 포털 SSO, 한국어 현지화, LearningX Student 앱.

### Gaps
- Canvas 공식 "기능 전체 목록" 페이지와 Release Notes를 직접 열지 못해, 2026년 기준으로 각 기능의 유무와 이름이 바뀌었는지 검증하지 못했다.

---

## 8. 약점과 불만

### Takeaway
주요 약점은 (1) New Quizzes의 LTI 분리 구조와 기능 공백, 이전 과정의 혼란, (2) 비싸고 불투명한 가격과 AI 기능의 상위 티어 유료화, (3) K-12에서 Google Classroom보다 복잡하고 학습 곡선이 가파름, (4) 교수마다 다른 과목 구성으로 학생 경험이 일관되지 않음, (5) 2026년 대형 유출과 멀티테넌트 집중 리스크, (6) PE(KKR) 소유 뒤 해고와 수익화 압력이다. 국내에서는 LearningX의 모바일 진도 미반영, 동영상 출결 오류 같은 문제가 보고된다.

### Cited Findings
- Stanford: New Quizzes는 LTI로 만들어져 "매우 분절적이고 혼란스러운" 설계이며, 설정이 Assignments 화면과 New Quizzes 빌더로 나뉜다 — [Stanford Canvas Help](https://canvashelp.stanford.edu/hc/en-us/articles/4408960870547-Concerns-About-Transition-to-New-Quizzes-Tool-in-Canvas)
- 커뮤니티 불만: New Quizzes 불만의 대부분은 LTI 기반이라는 데서 나온다. 퀴즈 변경이 "제대로 테스트되지 않았다". Classic Quizzes 개선 요청은 New Quizzes에 집중한다는 이유로 거절됐다 — [Canvas Community: Is LTI the wrong platform for New Quizzes?](https://community.canvaslms.com/t5/New-Quizzes-Users/Is-LTI-the-wrong-platform-for-New-Quizzes/td-p/527679); [Canvas Community 아카이브](https://community.canvaslms.com/t5/Archived-Questions/ARCHIVED-Your-Quiz-changes-were-made-without-proper-software/m-p/453151); [NEW quizzes - improvement?](https://community.canvaslms.com/t5/New-Quizzes-Discussion/NEW-quizzes-improvement/m-p/546473)
- K-12 교사 칼럼: Google Classroom보다 "훨씬 덜 사용자 친화적이고 정돈되지 않았다". 여름에 교육받고 한두 달 만에 전면 전환해야 했다 — [The Plaid Press, 2022](https://theplaidpress.com/2022/09/23/we-never-thought-we-would-miss-google-classroom)
- G2 공통 불만: 내비게이션 문제, 가파른 학습 곡선 — [G2](https://www.g2.com/products/canvas-lms)
- 학생: 교수별로 Canvas를 다르게 써서 불편 — [Columbia Chronicle](https://columbiachronicle.com/campus/students-frustrated-by-inconsistence-canvas-use-by-instructors/)
- 가격 불투명, 견적제. AI 기능은 무료 기간 뒤 Plus/Next로 묶임 — [toollers](https://toollers.com/pricing/canvas-lms-pricing/); [Instructure 웨비나](https://www.instructure.com/resources/webinars/new-next-showcase-next-generation-canvas-and-beyond)
- 보안: 2026 유출, 8개월 사이 두 번째 침해, 수천 기관 집중 리스크 — [Lexology](https://www.lexology.com/library/detail.aspx?g=2e1d8cda-44c9-48df-93b7-6af174cf1832); [SoftwareSeni](https://www.softwareseni.com/one-platform-8809-schools-and-the-lms-concentration-risk/)
- PE 소유 뒤 2025년 9월 추가 해고 보도(신뢰도 낮음) — [Substack](https://brendonbeebe.substack.com/p/what-happened-to-instructure-the)
- 국내(LearningX): 서울대 New eTL은 모바일에서 일부 수업 진도가 반영되지 않을 수 있다고 공식 안내 — [서울대 퀵가이드](https://mse.snu.ac.kr/wp-content/uploads/2025/07/etl-%EB%A7%A4%EB%89%B4%EC%96%BCv6.pdf)
- 국내 LMS 일반 불만(제품명 불명, Canvas 아님): 전북대 설문에서 신 LMS 불만족 65.1%(배속 재생 불가, 온라인 출석체크 오류). 경기대는 서버 다운과 출결 처리 부정확 — [전북대신문](http://www.jbpresscenter.com/news/articleView.html?idxno=500526); [경기대신문](https://kgunews.com/news/view.php?idx=1258)
- 고대신문 기사 제목 "탈 많던 블랙보드, LearningX로 바뀐다": 이전 Blackboard에 대한 불만이 LearningX 전환의 배경 — [고대신문(스니펫)](https://www.kunews.ac.kr/news/articleView.html?idxno=43101)

### Inferences
- 국내 학생 불만은 "Canvas 자체 UX"보다 **동영상 진도·출결 판정의 신뢰성(모바일 미반영, 배속 금지, 오류 시 결석 처리)**과 **시험·마감 시점 서버 부하**에 몰리는 경향이 있는 것으로 보인다. 진도율 출결 엔진의 정확성과 이의제기 흐름이 한국형 LMS의 품질을 가르는 지점이다.

### Gaps
- LearningX만을 대상으로 한 국내 학생 불만 기사나 설문은 찾지 못했다(에브리타임 등 커뮤니티는 접근 불가).
- Reddit(r/Teachers, r/k12sysadmin) 등 K-12 현장 불만은 검색 결과에 없었다.

---

## 9. 점유율과 고객 수

### Takeaway
북미 고등교육에서 Canvas는 **기관 수 기준 약 41%(2023~24년), 등록생 기준 약 50%(2024년 말)**로 1위다. 2025년 봄 Edutechnica 기준으로는 2~4위 합계를 처음 넘어섰다. K-12 북미 점유율 추정치는 25~32%로 Google Classroom과 1·2위를 다투지만 출처별 편차가 크다. 전 세계 고객 수는 "8,000곳 이상, 100개국 이상" 또는 유출 사고 보도 기준 "8,809개 고객/50개국"이며, Instructure는 "약 2억 명 학습자"를 주장한다. 국내 Canvas 계열(LearningX) 대학 수는 "10곳 이상"(2023)만 확인된다.

### Cited Findings
- Phil Hill/OnEdTech Year-End 2024: 미국·캐나다 등록생 기준 Canvas 50%, D2L Brightspace 20%, Anthology Blackboard 12%, Moodle 9%. 기관 수 기준 Canvas 41% — [OnEdTech YE2024(스니펫, 미검증)](https://onedtech.philhillaa.com/p/state-of-higher-ed-lms-market-for-us-and-canada-year-end-2024-edition)
- YE2023: Canvas 기관 수 41%, 등록 47%. Blackboard 18%에서 17%로 하락 — [OnEdTech YE2023(스니펫, 미검증)](https://onedtech.philhillaa.com/p/state-of-lms-market-us-canada-year-end-2023)
- 다른 2차 자료는 2024년 가을 Canvas를 39%로 제시(측정 시점과 방법 차이로 추정), 또 다른 자료는 약 43% — [cubite(스니펫)](https://cubite.io/blogs/lms-market-share-2026); [everything-pr](https://everything-pr.com/higher-ed-enablement-instructure-d2l-anthology)
- Edutechnica 2025년 봄: Canvas가 처음으로 차순위 3개사 합계를 넘었다. Canvas·D2L 증가, Blackboard·Moodle·Sakai 감소 — [Edutechnica](https://edutechnica.com/2025/05/26/lms-data-spring-2025-updates/)
- Canvas는 R1 연구대학과 대형 주립대에서 압도적. D2L은 캐나다와 미국 커뮤니티칼리지에서 강세 — [everything-pr](https://everything-pr.com/higher-ed-enablement-instructure-d2l-anthology)
- 글로벌 지역별 비교 참고 — [e-Literate: Academic LMS Market Share across four global regions](https://eliterate.us/academic-lms-market-share-view-across-four-global-regions/)
- OnEdTech YE2025판은 이번 검색에서 찾지 못했다
- K-12(북미) 추정: Canvas 등록 기준 32%와 도입 기준 28%(Edsby 분석), 또는 약 25%(대형 학군 선호). 한 시장보고서는 12~14%로 정의가 다른 것으로 보인다. Schoology 21~22%, Google Classroom 15~28%(활성 도입 수 3,387로 1위라는 자료도 있음). 세 제품 합계가 북미 K-12 도입의 75% 이상 — [Edsby K-12 LMS Landscape 2026](https://www.edsby.com/k12-lms-market-landscape-2026-consolidation-breaches-and-adoption-trends/commentary/); [ListEdTech K-12 Compass(스니펫)](https://compass.listedtech.com/a74xk-k12-mql0-inst-vb8n3-rwpxd/)
- 고객 수(상충): 2020년 약 4,000개 기관, "7,000개 이상 기관", "100개국 이상 K-12·고등교육·기업 고객 8,000곳 이상", 이상치 "30,000곳·3천만 명"(신뢰도 낮음) — [검색 요약: CLIMB, akta.pro, checkthat.ai](https://climbtheladder.com/what-is-instructure-the-company-behind-canvas-lms/)
- Instructure 자체 발표: 100개국 이상 약 2억 명 학습자, 파트너 1,000곳 이상 — [Utah Business](https://www.utahbusiness.com/press-releases/2024/11/14/kkr-dragoneer-acquire-instructure/)
- 유출 사고 보도: 50개국 8,809개 Canvas 고객, 또는 약 9,000개 학교. 공격자 주장 1.5만 기관(아태 포함) — [SoftwareSeni](https://www.softwareseni.com/one-platform-8809-schools-and-the-lms-concentration-risk/); [디지털타임스](https://www.dt.co.kr/article/12061858); [시큐리티팩트](http://www.securityfact.co.kr/7397)
- 국내: LearningX는 "서울대 등 10개 이상 대학"(2023 고대신문). 나무위키 목록은 12곳 이상(미검증). 2025년 6월 라이너스를 통한 Instructure 직접 진출 이후의 도입 실적은 확인되지 않음 — [고대신문(스니펫)](https://www.kunews.ac.kr/news/articleView.html?idxno=43101); [나무위키(스니펫)](https://namu.wiki/w/Canvas); [더팀스](https://www.theteams.kr/news/detail/3483)

### Inferences
- 유출 사고에서 확인된 "8,809개 고객"은 Instructure가 공개한 적 없는 실제 고객 수에 가장 가까운 독립 수치로 보인다. FFT 계정이 포함됐는지는 불명확하다.
- 3번 항목 표의 검증된 도입 사례(서울대·한양대·성균관대·중앙대·고려대·영남대·서울여대·공주대·부산외대)를 합치면 국내 LearningX 도입 대학은 2026년 기준 최소 9곳(검증)에서 15곳 이상(미검증 포함)으로 추정된다. 서울대·고려대·성균관대·한양대·중앙대가 포함되므로 국내 상위권 대학에서 Canvas 계열이 사실상 우위다.

### Gaps
- OnEdTech/ListEdTech 2025년 말 수치, 유출 사고 뒤 이탈률(2026년 가을 LMS 교체 발표 수): 확인 못함.
- 글로벌(유럽, 아태) 점유율 최신치: e-Literate 과거 분석 외에는 없음.
- 국내 대학 LMS 시장 전체 점유율(무들 기반 Ubion 코스모스, 블랙보드 등 대비): 공식 통계 없음.
