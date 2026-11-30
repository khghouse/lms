# Moodle · 유비온 코스모스(Coursemos)/코스모스 LXP · Blackboard(Learn Ultra) · D2L Brightspace 제품 프로파일 (2026년 11월 말 기준)

> 조사 환경 메모: 이 세션에서는 moodle.org, stats.moodle.org, docs.moodle.org, moodle.com, businesswire.com, chickstockfi.com 등 다수 호스트가 네트워크 정책으로 **직접 접속 불가**였다. 따라서 대부분의 수치는 **웹 검색 스니펫 기반**이며 원문 대조를 하지 못했다. 원문을 직접 확인하지 못한 항목은 "(스니펫, 미검증)"으로 표시했다. onedtech.philhillaa.com, listedtech.com도 스니펫만 확인했다.

## 1. 소개: 운영사·연혁·대상·오픈소스 여부·2025–2026 주요 변화

### Takeaway
Moodle은 GPL 오픈소스 LMS로 2025년 4월 5.0 → 2025년 10월 5.1 → 2026년 4월 5.2로 반년 주기 릴리스를 이어 왔고, AI 서브시스템(공급자/배치 플러그인 구조)이 버전마다 확장되고 있다(5.3 LTS는 2026년 10월 목표). Blackboard는 모회사 Anthology가 2025년 9월 Chapter 11을 신청한 뒤 비(非)교수학습 사업을 매각하고 2026년 3월 부채 없는 독립 회사 "Blackboard"로 재출범했으며, 2026년 11월 공동창업자 Matthew Pittinsky가 CEO로 복귀했다. D2L은 상장사(TSX)로 FY2026(2026년 1월 결산) 기준 1,500여 고객·2,100만 사용자, AI 제품군 "Lumi"를 확장 중이다. 유비온(2000년 설립, 코스닥)은 Moodle 기반 대학 LMS "코스모스"로 국내 대학 시장 1위를 주장하며 2026학년도부터 AI 학습경험플랫폼 "코스모스 LXP"로 전환을 추진 중이다.

### Cited Findings

#### Moodle (Moodle HQ / MoodleCloud / Workplace / Partners)
- Moodle 5.1은 2025년 10월 출시; 강좌·활동 단위 AI 접근 제어(교사가 강좌별로 AI 기능 on/off, 활동별 설정), AI 공급자 범위 확대 — [Moodle Docs 5.1 New features](https://docs.moodle.org/501/en/New_features); [Catalyst AU 블로그](https://www.catalyst-au.net/blog/improved-educators-experience-moodle-5-1) (스니펫, 미검증)
- AI 서브시스템 구조: 외부 AI 서비스에 연결하는 **Provider 플러그인**과 사용자 UI를 제공하는 **Placement 플러그인**이 중앙 Manager를 통해 통신. 5.1 코어 Provider는 OpenAI, Azure AI(사용자 문서상 DeepSeek 추가), 코어 Placement로 Course Assistance(aiplacement_courseassist) — [moodledev.io 5.1 AI plugin type](https://moodledev.io/docs/5.1/apis/plugintypes/ai); [Moodle Docs 5.1 AI subsystem](https://docs.moodle.org/501/en/AI_subsystem) (스니펫)
- Moodle 5.2는 2026년 4월 20일 출시 발표(Matt Porritt). 활동 페이지 리프레시(완료 상태 명확화), **다중 채점자(multi-marker) 워크플로**, 로그인 페이지 재설계·대시보드 단순화, AI 공급자에 **Google Gemini·Amazon Bedrock** 추가, 코어에 React 기반 도입, Moodle Design System 정렬, Composer 설치 지원, 비동기 강좌 초기화 — [Catalyst CA: Moodle 5.2 Has Arrived](https://www.catalyst-ca.net/blog/moodle-5-2-has-arrived-discover-whats-new); [eLeDia: What's New in Moodle 5.2](https://eledia.de/en/neu-in-moodle-5-2/); [Moodle Docs 5.2 New features](https://docs.moodle.org/502/en/New_features) (스니펫)
- Moodle 5.3은 **LTS** 릴리스로 문서화(목표일 2026년 10월 5일, 작성 시점 WIP 표기), 새 REST API용 OAuth 2 인증·개인 액세스 토큰, Boost 테마 다크 모드가 하이라이트 — [Moodle Docs 5.3 New features](https://docs.moodle.org/503/en/New_features); [Moodle Docs 5.3 AI subsystem](https://docs.moodle.org/503/en/AI_subsystem) (스니펫; 2026년 11월 현재 정식 출시 여부는 원문 미확인)
- Moodle Workplace(기업용 배포판)는 "rolling new features" 방식으로 기능을 업데이트하는 별도 문서 트랙이 있음 — [Moodle Docs: Moodle Workplace new features rolling](https://docs.moodle.org/503/en/Moodle_Workplace_new_features_rolling) (스니펫)
- 서드파티 AI 플러그인 예: local_ai_manager(독일권 개발)가 5.1 지원, 2026년 2월 릴리스 — [Moodle Plugins: AI Manager](https://moodle.org/plugins/local_ai_manager/2.5/39792) (스니펫)

#### 유비온 코스모스 / 코스모스 LXP
- 유비온은 2000년 1월 설립, 2014년 코넥스 상장 후 2022년 11월 코스닥 이전상장 — [이투데이](https://www.etoday.co.kr/news/view/2186449); [이코노미스트](https://economist.co.kr/article/view/ecn202209230009) (스니펫)
- 회사 IR 자료 연혁에 "2010 Moodle LMS 사업 런칭" 기재. 해외 SaaS 전략도 Moodle 기반 — [유비온 IR(2025.07.01) 사업현황 및 성장전략](https://file.alphasquare.co.kr/media/pdfs/company-ir/20250701%EC%9C%A0%EB%B9%84%EC%98%A8_%EC%82%AC%EC%97%85%ED%98%84%ED%99%A9_%EB%B0%8F_%EC%84%B1%EC%9E%A5%EC%A0%84%EB%9E%B5.pdf); [이코노미스트](https://economist.co.kr/article/view/ecn202209230009) (스니펫)
- 코스모스는 2016년 론칭, 학습관리 + 역량관리·상담관리·진로/취업지원 통합 LMS로 소개 — [이코노미스트 2022](https://economist.co.kr/article/view/ecn202209230009) (스니펫)
- 대학 LMS 매뉴얼 URL 경로에 `/local/ubion/`, `/local/ubmanual/`이 나타남(=Moodle의 local 플러그인 구조 사용 정황) — 예: [GIST LMS 모바일앱 매뉴얼](https://lms.gist.ac.kr/local/ubion/manual/contents/manual_f_e/mobileAppKo.pdf), [성신여대 학생가이드](https://slearn.sungshin.ac.kr/local/ubmanual/pdf/ko/StudentGuide.pdf)
- 코스모스 LXP: LMS·EMS·IBT 솔루션을 하나로 묶은 플랫폼, AI 맞춤형 학습경로·AI 실시간 번역 강조. 2026학년도 1학기부터 5개 대학(서울시립대·강원대·전북대 등) 운영, 2026년 7월 IR 기준 AI-LXP 전환 대학 8곳 — [이데일리: 코스모스LXP 주요 국립대 잇따라 도입](https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=02755206645386272); [네이트뉴스 2026.03.23](https://news.nate.com/view/20260323n12064); [치킨스탁 IR 분석](https://www.chickstockfi.com/analysis/229) (스니펫, 미검증)
- 2026년 5월 "코스모스 LXP 대학 도입 확대", 2026년 9월 K-ICT WEEK 2026 출품 보도 — [네이트뉴스 2026.05.27](https://m.news.nate.com/view/20260527n25565); [네이트뉴스 2026.09.08](https://m.news.nate.com/view/20260908n26888) (스니펫)
- 2025년 2월 세종대와 '코스모스 AI 챗봇' 도입 MOU; AI 비전 라운지 개관 — [서울신문](https://m.seoul.co.kr/news/2025/02/18/20250218500032); [뉴스1](https://www.news1.kr/amp/industry/general-industry/5940506) (스니펫)
- 라온시큐어와 디지털 교육 신원인증 협약 — [헤럴드경제](https://biz.heraldcorp.com/article/10642175) (스니펫)
- 베트남·우즈베키스탄 현지법인 보유, 2026년 7월 기준 직원 170명(구인 포털 표기) — [알바몬 기업정보](https://www.albamon.com/jobs/detail-company/mxJ3F-lxJ8m4MCKkeDHmXg==) (스니펫, 신뢰도 낮음)
- 2026년 상반기 역대 최대 실적 달성(IR 분석 글 제목) — [치킨스탁](https://www.chickstockfi.com/analysis/229) (제목만 확인, 수치 미확인)

#### Blackboard (구 Anthology)
- Anthology Inc.와 일부 자회사가 **2025년 9월 29일** 텍사스 남부 연방파산법원에 Chapter 11 신청 — [BankruptcyData](https://www.bankruptcydata.com/feeds/blog/anthology-bankruptcy-news); [Davis Polk](https://www.davispolk.com/experience/anthology-chapter-11-restructuring)
- 매각: Enterprise Operations 사업 → **Ellucian**, Lifecycle Engagement·Student Success 사업 → **Encoura** — [Davis Polk](https://www.davispolk.com/experience/anthology-chapter-11-restructuring); [Campus Technology 2026.03.03](https://campustechnology.com/articles/2026/03/03/anthology-rebrands-as-blackboard-following-financial-restructuring.aspx)
- 회생계획 2026년 2월 27일 발효, 약 **16억 달러** 차입금 소멸, 2026년 3월 2일 부채 없는(debt-free) "Blackboard"로 Chapter 11 졸업·사명 변경 — [Yahoo Finance/Business Wire 보도자료](https://finance.yahoo.com/news/blackboard-formerly-anthology-emerges-debt-140000617.html); [The Journal](https://thejournal.com/articles/2026/03/03/blackboard-emerges-as-stand-alone-company-following-financial-restructuring.aspx)
- 소유구조: 선순위(super-priority) 채권의 출자전환(debt-for-equity)으로 대주단이 T&L 사업 지배; Phil Hill은 Oaktree·Nexus가 지배권을 갖는다고 보도. 최종 지분표는 공개자료에서 확인 어려움 — [CreditSights](https://know.creditsights.com/us-bankruptcy-anthology-chapter-11-bookend/); [OnEdTech(Phil Hill)](https://onedtech.philhillaa.com/p/anthology-declares-bankruptcy-blackboard-to-remain-as-the-core) (스니펫, 미검증)
- 존속 제품: Blackboard LMS, Ally(접근성), Illuminate, Evaluate(강의평가), Institutional Effectiveness — [Campus Technology 2026.11.10](https://campustechnology.com/articles/2026/11/10/matthew-pittinsky-returns-to-the-helm-at-blackboard.aspx)
- 2026년 3월엔 Bruce Dahlgren CEO 유지·Pittinsky "향후 복귀" 발표 → **2026년 11월 10일 보도: 공동창업자 Matthew Pittinsky CEO 복귀** — [Campus Technology 2026.11.10](https://campustechnology.com/articles/2026/11/10/matthew-pittinsky-returns-to-the-helm-at-blackboard.aspx); [Yahoo Finance](https://finance.yahoo.com/news/blackboard-formerly-anthology-emerges-debt-140000617.html)
- 첫 사용자 컨퍼런스 "Building Blackboard Together(BbT)" 2026년 7월 13–15일 댈러스, 리프레시된 브랜드 공개; 전담 커버리지 지원 모델 도입 — [Campus Technology 2026.11.10](https://campustechnology.com/articles/2026/11/10/matthew-pittinsky-returns-to-the-helm-at-blackboard.aspx) (스니펫)
- ListEdTech는 "Blackboard Reborn: Is this EdTech's 'Steve Jobs Moment'?" 분석 게재 — [ListEdTech](https://www.listedtech.com/?p=18971) (제목만, 미검증)

#### D2L Brightspace
- FY2026(2026년 1월 31일 종료): 사용자 2,100만+, 고객 1,500+, 40개국+; 구독·지원 매출 1억 9,840만 달러(+10%), 총매출 2억 1,750만 달러(+6%) — [Barchart: D2L Q4/FY2026 결과](https://www.barchart.com/story/news/1101224/d2l-inc-announces-fourth-quarter-and-fiscal-2026-financial-results); [Yahoo Finance](https://finance.yahoo.com/markets/stocks/articles/d2l-inc-dtlif-q4-2026-190050175.html)
- Lumi ARR 연말 350만 달러+ (Q3 말 약 200만 달러) — 위와 동일 (어닝콜 기반, 스니펫)
- 고정환율 순매출유지율(NRR) 100.9%(전년 102.7%), K-12 제외 시 103.7%; 미국 K-12 이탈(churn)이 이례적으로 높았음 — [Barchart](https://www.barchart.com/story/news/1101224/d2l-inc-announces-fourth-quarter-and-fiscal-2026-financial-results)
- FY2027 가이던스: 구독·지원 매출 2.12–2.14억 달러, 총매출 2.31–2.34억 달러, 조정 EBITDA 3,300–3,500만 달러 — 위와 동일
- Lumi 제품군: Lumi Chat, Lumi Feedback, **Lumi Tutor(강좌 맥락 인식 학습자 AI 도우미)**가 2025년 9월 릴리스에 도입; 2026 상반기 Lumi Quiz·Ideas·Summary·Remix 개선; **Lumi Assistant(베타)** — 다단계 관리·교수 작업을 대화형으로 처리 — [D2L Community 2025.09 릴리스 노트](https://community.d2l.com/brightspace-pt-BR/discussion/8132/brightspace-release-notes-september-2025-lumi-expands); [D2L What's New 2026 Jan–Jun](https://www.d2l.com/whats-new); [D2L 뉴스룸: Lumi Assistant Beta](https://www.d2l.com/newsroom/new-d2l-lumi-assistant-beta-helps-simplify-complex-administrative-and-instructional-workflows/)
- Lumi 최초 공개(2024년 7월, 콘텐츠 생성 AI) — [Campus Technology 2024.07.09](https://campustechnology.com/articles/2024/07/09/d2l-introduces-ai-product-for-learning-content-creation.aspx)

### Inferences
- 세 글로벌 제품 모두 2025–2026년의 핵심 경쟁축은 "AI 내장"이며, 구현 방식이 다르다: Moodle은 **공급자 중립 플러그인 아키텍처**(기관이 OpenAI/Azure/Gemini/Bedrock/DeepSeek 등 선택, 강좌·활동 단위 on/off), D2L은 **자사 브랜드 유료 애드온(Lumi, 별도 ARR 집계)**, Blackboard는 **AI Design Assistant 내장**(교수자 저작 보조 중심). LMS 신규 개발 시 "AI 공급자 추상화 + 기관/강좌 단위 정책 토글"은 사실상 표준 요구사항으로 볼 수 있다.
- Blackboard는 재무 리스크(부채)는 해소했으나 소유주가 채권단(사모 크레딧)으로 바뀌었고 범위가 T&L로 축소되어, 고객 입장에서는 제품 집중도는 올라갔지만 장기 투자 지속성은 아직 관찰 단계다.
- 유비온은 "Moodle 코어 + 한국 대학 특화 local 플러그인(출석·진도·학사연동·매뉴얼)" 방식의 대표적인 국산화 사례로, Moodle 위에 지역 요구를 얹는 사업 모델의 참조점이 된다.

### Gaps
- Moodle 5.3 LTS 정식 출시일(2026년 10월 목표)이 실제로 지켜졌는지 원문 확인 실패(moodle.org 접속 불가).
- Moodle HQ 지배구조·투자(예: 과거 투자 유치, 2025–2026 경영진 변화)는 조사하지 못함.
- 유비온 2025년/2026년 상반기 매출·영업이익 수치는 원문(IR PDF·치킨스탁) 접근 불가로 미확인.
- D2L FY2027 분기(2026년 2–10월) 실적, 2026년 하반기 사업 변화(인수·경영진)는 확인하지 못함.

## 2. 이용방법·결제 구조(기관 도입·가격)

### Takeaway
Moodle은 소프트웨어 자체는 무료(GPL)이고 비용은 호스팅·운영·커스터마이징에서 발생한다: ①자체 설치(무료+인프라/인력비), ②MoodleCloud(소규모 SaaS, 연간 선불, 사용자 수·저장공간 구간제), ③Moodle Partner/공인 서비스 제공자의 호스팅·구축 계약. Blackboard·D2L은 기관 단위 연간 구독(SaaS) 계약이 기본이며 공개 정가가 없다. 코스모스는 대학별 구축형(on-premise/전용 구축)과 구독형 클라우드(중소 대학 중심, 네이버클라우드 기반 사례 다수)를 병행한다.

### Cited Findings
#### Moodle
- MoodleCloud 요금제 구간(스니펫 기준): Starter 50명·1GB, Mini 100명·2.5GB, Small 200명·5GB, Medium 500명·20GB, Large(구 공지 1,000명; 타 출처 750명). 가격 예: Starter 약 US$160–170/년, Medium 약 US$1,210/년(제3자 블로그) — [MoodleCloud Pricing](https://www.moodlecloud.com/pricing/); [Moodle 뉴스: 1000 users 플랜](https://moodle.com/news/new-moodlecloud-plans-1000-users); [FreshLearn](https://freshlearn.com/blog/moodle-pricing) (스니펫, 출처 간 가격 불일치)
- 모든 플랜은 **연간 청구, 호주달러(AUD) 기준** 표기(예: Starter A$230/US$170) — [MoodleCloud Pricing](https://www.moodlecloud.com/?p=75) (스니펫)
- Stripe 연동 강좌 판매는 Small·Medium·Standard 플랜부터 가능 — [MoodleCloud Pricing](https://www.moodlecloud.com/pricing/) (스니펫)
- 무료 체험: 50명·1GB, 신용카드 불필요, 기간 제한 — [MoodleCloud Free Trial](https://www.moodlecloud.com/free-trial/) (스니펫)
- Standard 플랜은 사용자 수·저장공간을 언제든 증감 가능 — [MoodleCloud plans](https://www.moodlecloud.com/standard-plans) (스니펫)
- Moodle HQ는 별도 "Moodle hosting"(대규모 클라우드 호스팅) 서비스 페이지 운영 — [moodle.com/cloud](https://moodle.com/cloud); [moodle.com/us hosting](https://moodle.com/us/what-we-do/moodle-hosting) (스니펫; 가격 미공개)

#### 유비온 코스모스
- 중소 대학 중심 클라우드 수요 증가에 맞춰 **고도화 비용 부담이 없는 구독형 클라우드 학습 플랫폼** 제공, 해외 SaaS 진출 — [이코노미스트 2022](https://economist.co.kr/article/view/ecn202209230009) (스니펫)
- 네이버클라우드가 유비온 등과 함께 2020년 50여 개+ 대학에 클라우드 기반 LMS 공급, 2021년 전국 90여 개 대학 도입 — [디지털데일리 2021.01.10](https://www.ddaily.co.kr/page/view/2021011012370792799); [세계일보 2021.12.10](https://www.segye.com/newsView/20211210510929) (스니펫; 유비온 단독 수치 아님)

#### Blackboard / D2L
- 두 회사 모두 공개 정가표를 찾지 못함. D2L은 매출의 대부분이 "subscription and support revenue"(FY2026 1.984억 달러/총 2.175억 달러)로, 구독형 기관 라이선스가 기본 구조임을 보여 줌 — [Barchart](https://www.barchart.com/story/news/1101224/d2l-inc-announces-fourth-quarter-and-fiscal-2026-financial-results)
- D2L Lumi는 별도 ARR로 집계되는 애드온 — [Yahoo Finance Q4 FY2026](https://finance.yahoo.com/markets/stocks/articles/d2l-inc-dtlif-q4-2026-190050175.html)
- Blackboard AI Design Assistant 접근은 강좌 편집 권한 있는 역할로 제한(기관 설정) — [NDSU KB](https://kb.ndsu.edu/147043) (스니펫)

### Inferences
- D2L의 구독 매출 비중(약 91%)과 Lumi 별도 ARR은 "코어 LMS 구독 + AI/분석 등 프리미엄 모듈 업셀" 구조를 시사한다. 신규 LMS도 기관 연간 구독(FTE/사용자 구간) + 애드온 모델을 벤치마크할 수 있다.
- MoodleCloud는 50–1,000명급 소규모 기관/개인 강사를 겨냥한 사다리형 요금제이고, 대학·대기업은 파트너(국내의 경우 유비온 같은 SI/SaaS 업체)를 통해 도입하는 이원 구조다.
- 국내 대학의 코스모스 도입은 클라우드(네이버클라우드 등 국내 CSP) 구독형으로 이동 중이며, 이는 공공·교육 분야 클라우드 보안인증(CSAP) 요건과 관련될 가능성이 있다(미검증 추론).

### Gaps
- Blackboard·D2L의 실제 계약 단가(FTE당 가격 등)는 공개 자료 없음. 일부 미국 공립대 조달 문서에서 확인 가능하나 이번 조사에서 수집하지 못함.
- 코스모스 구축형 vs 구독형 가격, 계약 기간, 고객 중 클라우드 비율은 미확인.
- Moodle Partner 프로그램(현 명칭 "Moodle Certified Partner/Service Provider")의 2026년 현재 구조와 한국 내 공인 파트너 여부 미확인(moodle.com 접속 불가).
- MoodleCloud 현재(2026) 정확한 가격·Large 플랜 인원은 출처 간 불일치.

## 3. 교사 이용 흐름

### Takeaway
Moodle은 "강좌 생성 → 섹션(5.0부터 하위 섹션) → 활동/자원 추가 → 완료 조건·접근 제한 → 성적부 → 역량·배지"의 고전적 빌딩블록 모델, Blackboard Ultra는 단일 Course Content 페이지에서 학습 모듈·Documents·Tests/Assignments를 만들고 AI Design Assistant로 모듈·문항·이미지를 생성하는 흐름, D2L은 Content(모듈/토픽) + Assignments/Quizzes/Rubrics + Release Conditions(조건부 공개) + Intelligent Agents(자동 알림) 조합이다. 코스모스는 Moodle 흐름 위에 **동영상 시청 기반 온라인 출석·진도율**, 팀프로젝트, 학생관리 등 한국 대학 학사 관행 기능을 얹었다.

### Cited Findings
#### Moodle
- 5.1: 강좌·활동 단위 AI 사용 제어(교사가 강좌별로 AI on/off) — [Catalyst AU](https://www.catalyst-au.net/blog/improved-educators-experience-moodle-5-1) (스니펫)
- 5.2: 활동 페이지 리프레시(완료 상태 명확화, 주요 액션 배치 개선), 다중 채점자 워크플로(여러 채점자가 동일 제출물 채점), 비동기 강좌 초기화 — [Catalyst CA](https://www.catalyst-ca.net/blog/moodle-5-2-has-arrived-discover-whats-new); [eLeDia](https://eledia.de/en/neu-in-moodle-5-2/) (스니펫)
- AI Course Assistance placement(코어)로 강좌 내 텍스트 요약·설명 등 보조 — [moodledev.io](https://moodledev.io/docs/5.1/apis/plugintypes/ai) (스니펫)

#### Blackboard Learn Ultra
- AI Design Assistant: 학습 모듈 생성, 모듈·문서용 이미지 생성, 시험 문항 제안, 문제은행 생성; 강좌 편집 권한 보유 역할만 사용 — [NDSU KB: AI Design Assistant](https://kb.ndsu.edu/147043); [BU Academic Tech AI](https://www.bu.edu/excellence/programs/academictech/blackboard/ai/) (스니펫)
- 2026년 2–3월 릴리스: Documents용 AI Design Assistant(레이아웃 개선, 이미지 찾기/생성, 지식확인 문항 작성), Documents 블록 스타일, Microsoft Education(Teams·Teams Meetings) 통합 — [Southampton eLearn: Blackboard Ultra updates February 2026](https://elearn.soton.ac.uk/knowledge-base/blackboard-ultra-updates-february-2026/); [Blackboard 블로그: What's New January 2026](https://www.blackboard.com/blog/whats-new-in-blackboard-january-2026) (스니펫)
- Ultra 전용 도구: Progress Tracking, Discussion Analytics; 일부 Original 기능은 Ultra에서 폐지 — [BU: Original vs Ultra](https://www.bu.edu/excellence/programs/academictech/blackboard/original-vs-ultra/); [Baylor College of Medicine 비교표](https://cdn.bcm.edu/education/academic-faculty-affairs/faculty-resources/faculty-ed-tech/ed-tech-news/transitioning-to-blackboard-learn-ultra-courses) (스니펫)
- **Original Course View 지원 종료**: 한 대학은 2026년 12월 이후 미지원, 다른 대학은 2026년 1월 1일부터 전 강좌 Ultra 전환, 또 다른 대학은 2026 여름학기부터 전환 — [Rochester](https://tech.rochester.edu/blackboard-ultra-features/); [RPI](https://dotcio.rpi.edu/announcements/coming-soon-blackboard-learn-ultra-course-view); [BU CAS IT](https://www.bu.edu/casit/education-technology/blackboard-ultra-migration) (스니펫; 대학별 상이, 벤더 공식 EOL 일자 원문 미확인)

#### D2L Brightspace
- Intelligent Agents: 조건(예: 미접속, 활동 기준) 기반 자동 이메일/알림. 2026 상반기 Pulse 앱의 강좌 방문이 즉시 백엔드에 기록되어 Intelligent Agent 트리거가 Pulse 활동을 웹과 동일하게 처리; Learning Outcomes·Rubrics·Courses·Intelligent Agents·Calendar·Discussions·User Management API 개선 — [D2L What's New 2026 Jan–Jun](https://www.d2l.com/whats-new); [D2L EU What's New](https://www.d2l.com/en-eu/whats-new/)
- Lumi(교수자용): Lumi Quiz(문항 생성), Ideas(활동 아이디어), Summary, Remix, Lumi Feedback(피드백 초안), Lumi Assistant 베타(다단계 작업 대화형 처리) — [D2L What's New](https://www.d2l.com/whats-new); [D2L Community 2025.09](https://community.d2l.com/brightspace-pt-BR/discussion/8132/brightspace-release-notes-september-2025-lumi-expands); [D2L 뉴스룸](https://www.d2l.com/newsroom/new-d2l-lumi-assistant-beta-helps-simplify-complex-administrative-and-instructional-workflows/)

#### 코스모스
- 온라인 출석: 동영상 시청을 출석으로 인정, 강의실 '온라인출석부'에 시청 상태에 따라 자동 기록, 엑셀 다운로드 — [SNU 평생교육원(코스모스) 출석관리 매뉴얼](https://enttc.snu.ac.kr/local/ubion/manual/contents/manual_f/6.AttendanceManagement.pdf) (스니펫)
- 출석 기간·범위는 '온라인출석부 > 온라인출석부 설정'에서 지정; 사유 결석자는 교수자가 '출석인정' 버튼으로 변경 — 위 매뉴얼 (스니펫)
- 온라인출석부 미사용 강좌에서는 동영상 시청이 '학습진도'로 간주되어 영상 길이 대비 시청 비율로 표시 — 위 매뉴얼 (스니펫)
- 팀프로젝트 활동, 학생관리(수강생 관리) 별도 매뉴얼 존재 — [GIST 팀프로젝트 매뉴얼](https://lms.gist.ac.kr/local/ubion/manual/contents/manual_f/6.TeamProjectActivity.pdf); [성신여대 학생관리 매뉴얼](https://slms.sungshin.ac.kr/local/ubmanual/pdf/ko/6.StudentManagment.pdf); [성신여대 팀학습](https://slearn.sungshin.ac.kr/local/ubmanual/pdf/ko/5.TeamLearning.pdf); [CUP 학생관리](https://lms.cup.ac.kr/local/ubion/manual/contents/manual_f/7.ManagemetStudent.pdf)
- 코스모스 LXP: AI 맞춤형 학습경로, AI 실시간 번역 — [이데일리](https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=02755206645386272) (스니펫)

### Inferences
- 표준 Moodle 활동(Assignment, Quiz, Forum, Workshop, Lesson, H5P, SCORM 등)·완료 조건(Activity completion)·제한 접근(Restrict access)·역량(Competencies)·배지(Badges)는 Moodle의 오랜 코어 기능이나, 이번 세션에서는 docs.moodle.org 접근 불가로 원문 인용을 못 했다(일반 지식, 원문 대조 필요).
- 한국 대학 LMS의 차별 요구는 "동영상 시청 = 출석" 규정(원격수업 출석 인정 기준)과 학사정보 연동이다. 신규 LMS가 국내 대학을 노린다면 ①구간 시청 추적(seek 방지, 배속 제한), ②출석 인정 기간 설정, ③교수자 수동 출석인정, ④엑셀 출석부 반출, ⑤학사 수강정보 자동 동기화가 필수 기능 목록에 들어가야 한다.
- 세 글로벌 제품 모두 "조건부 공개(Moodle Restrict access / D2L Release Conditions / Bb Ultra 공개 조건)"와 "자동 개입(Moodle 알림·리포트 / D2L Intelligent Agents / Bb Progress Tracking)"을 갖추고 있어 이 두 가지는 기본 기능으로 봐야 한다.

### Gaps
- 코스모스의 학사시스템 연동(학적·수강신청·성적 전송) 방식에 대한 1차 자료를 찾지 못함.
- D2L 역량 기반 교육(Learning Outcomes/Awards) 세부 흐름, Release Conditions 문서 원문은 수집하지 못함(문서 사이트 미조회).
- Blackboard Ultra 성적부(Gradebook) 2026 변경 사항 세부는 미확인.

## 4. 학생 이용 흐름 및 모바일 앱

### Takeaway
학생은 공통적으로 대시보드/강좌 목록 → 강좌 콘텐츠 → 과제 제출·퀴즈 응시 → 성적·피드백 확인 → 알림의 흐름을 따르며, 각 벤더는 전용 앱(Moodle App, Blackboard App, D2L Pulse, 코스모스 앱)을 제공한다. 2026년에는 학습자용 AI 튜터(D2L Lumi Tutor), 모바일 활동의 분석 반영(Pulse), 대시보드 단순화(Moodle 5.2)가 눈에 띈다.

### Cited Findings
- Moodle 5.2: 로그인 페이지 재설계, 기본 대시보드 단순화, "My Courses"를 시작일 기준 정렬 — [Catalyst CA](https://www.catalyst-ca.net/blog/moodle-5-2-has-arrived-discover-whats-new) (스니펫); Moodle 5.1 학생용 새 기능 문서 존재 — [Moodle Docs 5.1 New for students](https://docs.moodle.org/501/en/New_for_students)
- Moodle 5.3(LTS): Boost 테마 다크 모드 — [Moodle Docs 5.3](https://docs.moodle.org/503/en/New_features) (스니펫)
- D2L Pulse: 2026 상반기부터 모바일 접근·참여 리포팅이 웹과 일치, 강좌 방문 즉시 백엔드 반영 — [D2L What's New](https://www.d2l.com/whats-new)
- D2L Lumi Tutor: 강좌 맥락을 아는 학습자 AI 도우미, Brightspace 안에서 개인화 학습 가이드 — [D2L Community 2025.09](https://community.d2l.com/brightspace-pt-BR/discussion/8132/brightspace-release-notes-september-2025-lumi-expands)
- Blackboard Ultra: 학생 진도 추적(Progress Tracking) — [BU Original vs Ultra](https://www.bu.edu/excellence/programs/academictech/blackboard/original-vs-ultra/) (스니펫)
- 코스모스 앱: App Store "코스모스"(id1142523906) 제공, 다수 대학(GIST, 순천대 등)이 동일 앱 사용 매뉴얼 배포 — [App Store 코스모스](https://apps.apple.com/KR/app/id1142523906); [GIST 모바일앱 매뉴얼](https://lms.gist.ac.kr/local/ubion/manual/contents/manual_f_e/mobileAppKo.pdf); [순천대 모바일앱 매뉴얼](https://lms.scnu.ac.kr/local/ubion/manual/contents/manual_f/mobileApp_ko.pdf)
- 코스모스 학생 가이드(성신여대) — [StudentGuide.pdf](https://slearn.sungshin.ac.kr/local/ubmanual/pdf/ko/StudentGuide.pdf)
- 학생 만족도 조사 예: Blackboard Ultra 학생 관점 조사 보고서(William Paterson Univ.) — [WPUNJ 학생 인식 보고서](https://itwiki.wpunj.edu/images/d/de/The_Perception_and_Satisfaction_of_Using_Blackboard_Ultra-Student_Perspectives.pdf) (내용 미열람)

### Inferences
- 코스모스 앱은 대학별 앱이 아닌 **단일 멀티테넌트 앱**에서 소속 대학을 선택하는 방식으로 보인다(여러 대학 매뉴얼이 동일 앱 ID를 안내). Moodle 공식 앱과 같은 구조다.
- 모바일에서의 동영상 시청이 출석·진도에 반영되려면 앱-서버 간 시청 로그 동기화가 핵심이며(Kollus 같은 VOD 솔루션 연동 사례 — [Kollus LMS 연동 가이드](https://catenoid-support.gitbook.io/kollus-vod-console-v2/serviceguide/features/lms)), D2L이 Pulse 활동을 Intelligent Agents에 실시간 반영한 것과 같은 맥락이다.

### Gaps
- Moodle App의 2026년 버전·오프라인 기능, Blackboard App 2026 개편, 코스모스 앱 기능 목록(푸시·오프라인 다운로드·QR 출석 등)은 원문 확인 못함.
- 앱 평점·다운로드 수 등 정량 지표 미수집.

## 5. 기능 목록 및 강점

### Takeaway
Moodle의 강점은 오픈소스·플러그인 생태계·세분화된 역할/권한 모델·풍부한 문항 유형·AI 공급자 선택권, D2L은 역량/성과 기반 교육·Intelligent Agents·학습분석·AI(Lumi)의 깊이, Blackboard는 대형 기관 운영 경험과 Ally(접근성)·Evaluate 등 주변 제품, 코스모스는 한국 대학 학사 관행(출석·진도·상담·역량·취업) 통합과 국내 지원 역량이다.

### Cited Findings
- Moodle AI: 공급자(OpenAI, Azure AI, DeepSeek, 5.2부터 Gemini·Amazon Bedrock) 선택, 강좌/활동 단위 제어 — [moodledev.io](https://moodledev.io/docs/5.1/apis/plugintypes/ai); [Catalyst CA](https://www.catalyst-ca.net/blog/moodle-5-2-has-arrived-discover-whats-new) (스니펫)
- Moodle 기술 기반 현대화: React, Design System, Composer 설치(5.2), 새 REST API + OAuth2/개인 액세스 토큰(5.3) — [eLeDia](https://eledia.de/en/neu-in-moodle-5-2/); [Moodle Docs 5.3](https://docs.moodle.org/503/en/New_features) (스니펫)
- Moodle 사용 규모: 등록 사이트 약 161,020, 강좌 약 4,783만, 사용자 약 4억 1,222만(날짜 불명 스냅샷), 2025년 12월 3일 "등록 사이트 사용자 5억 명+" 발표 — [moodle.org/stats](https://moodle.org/stats/); [Moodle 뉴스: 500 million users](https://moodle.com/news/500-million-users-on-registered-moodle-sites/) (스니펫)
- D2L: Lumi(Chat·Feedback·Tutor·Quiz·Ideas·Summary·Remix·Assistant), Intelligent Agents, Learning Outcomes·Rubrics API — [D2L What's New](https://www.d2l.com/whats-new); [D2L Community](https://community.d2l.com/brightspace-pt-BR/discussion/8132/brightspace-release-notes-september-2025-lumi-expands)
- Blackboard: AI Design Assistant(모듈·이미지·문항·문제은행), Documents 블록 스타일, Teams 통합, Progress Tracking, Discussion Analytics; 제품 포트폴리오 Blackboard LMS·Ally·Illuminate·Evaluate·Institutional Effectiveness — [NDSU KB](https://kb.ndsu.edu/147043); [Southampton](https://elearn.soton.ac.uk/knowledge-base/blackboard-ultra-updates-february-2026/); [Campus Technology 2026.11.10](https://campustechnology.com/articles/2026/11/10/matthew-pittinsky-returns-to-the-helm-at-blackboard.aspx)
- 코스모스: 학습관리 + 역량관리·상담관리·진로/취업지원 통합 — [이코노미스트](https://economist.co.kr/article/view/ecn202209230009); 동영상 출석·진도율 — [SNU 출석관리 매뉴얼](https://enttc.snu.ac.kr/local/ubion/manual/contents/manual_f/6.AttendanceManagement.pdf); LXP: LMS+EMS+IBT 통합, AI 학습경로·실시간 번역 — [이데일리](https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=02755206645386272); 디지털 신원인증(라온시큐어) — [헤럴드경제](https://biz.heraldcorp.com/article/10642175)
- 일부 교수자 평가: Brock University 샌드박스 조사에서 Brightspace가 직관적·사용 편리로 평가; George Mason 조사에서 대다수가 Brightspace를 기존 Blackboard보다 높게 평가 — [Brock 조사 결과](https://www.brocku.ca/pedagogical-innovation/wp-content/uploads/sites/53/Mission-LMS-Sandbox-Feedback-Survey-Results.pdf); [GMU LMS 조사](https://lms.gmu.edu/wp-content/uploads/2023/11/LMS-Sandbox-Testing-Survey.pdf) (스니펫)
- 벤더 사례: Sacred Heart University가 Blackboard를 두 번 재선택(벤더 마케팅) — [Blackboard 사례](https://www.blackboard.com/story/how-sacred-heart-university-chose-blackboard-lms-over-the-competition)

### Inferences
- LMS 개발 벤치마크용 "필수 기능 집합"(교차 공통): 강좌/섹션 구조, 콘텐츠(문서·동영상·SCORM/H5P·LTI 외부도구), 과제(루브릭·다중 채점자·표절검사 연동), 퀴즈(문제은행·다양한 문항 유형), 토론, 완료 조건·조건부 공개, 성적부(가중치·카테고리), 역량/성과·배지, 자동 알림 규칙, 학습분석(진도·참여), 접근성 검사(Ally 유사), 모바일 앱, AI 보조(저작·피드백·튜터), 역할/권한, 외부 연동 API(REST + OAuth2), SIS 연동.
- 한국 특화 추가 집합: 동영상 출석/진도율, 출석 인정 관리, 학사 연동, 상담·역량·취업 연계(비교과), 본인인증/디지털 신원.

### Gaps
- Moodle 문항 유형 전체 목록·권한(capabilities) 수, 플러그인 디렉터리 수(약 2,000개 이상으로 알려짐)는 moodle.org 접속 불가로 미검증.
- D2L 학습분석(Performance+ 등) 제품 현황 미확인.

## 6. 약점·불만

### Takeaway
Moodle은 UI가 복잡·혼란스럽고 교수자 교육 부담이 크다는 불만, Blackboard Ultra는 교수자 만족도가 갈리고 Original→Ultra 강제 전환과 기능 단절 부담, D2L Brightspace는 강좌 구축 학습곡선과 성적부가 불편하다는 평가가 반복된다. 코스모스는 공개된 불만 데이터가 희박하다. 대부분 대학별 조사라 일반화에 주의.

### Cited Findings
- Moodle: LSU 교수자 설문에서 응답자 절반이 Moodle을 떠나고 싶어 하고, 나머지 절반도 개선 조건부 잔류; 교육 부족으로 일부 교수자는 조교에게 Moodle 업무 전가 — [LSU Reveille](https://lsureveille.com/240738/news/a-future-without-moodle-half-of-lsus-faculty-are-unhappy-with-the-platform-survey-shows)
- Moodle: Brock University 샌드박스 조사에서 레이아웃이 무질서·혼란스럽다고 평가 — [Brock 조사](https://www.brocku.ca/pedagogical-innovation/wp-content/uploads/sites/53/Mission-LMS-Sandbox-Feedback-Survey-Results.pdf) (스니펫)
- Blackboard Ultra: 2023 가을 한 대학 교수자 조사에서 약 절반 불만족; Kean University 태스크포스 조사에서 Ultra가 Canvas·Brightspace보다 낮은 순위 — [WPUNJ 교수자 인식 보고서](https://itwiki.wpunj.edu/images/a/a4/The_Perception_and_Satisfaction_of_Using_Blackboard_Ultra-Faculty_Perspectives.pdf); [Kean LMS Task Force 2021](https://www.kean.edu/sites/default/files/2021-11/Learning%20Management%20System%20_Task%20Force%20Report_%20April%202021.pdf) (스니펫)
- Blackboard Ultra: 일부 Original 기능이 Ultra에서 폐지 — [BU Original vs Ultra](https://www.bu.edu/excellence/programs/academictech/blackboard/original-vs-ultra/)
- Brightspace: Cornell 평가에서 강좌 구축이 교수자에게 큰 적응 부담, 성적부가 특히 불편, 파일럿 교수자들이 전반적으로 Blackboard보다 선호하지 않음 — [Cornell Academic LMS Evaluation Report](https://it.cornell.edu/sites/default/files/Academic%20LMS%20Evaluation/Cornell%27s%20Academic%20LMS%20Evaluation%20Report_0.pdf) (스니펫)
- D2L 사업 측면: 미국 K-12 이탈 증가로 NRR 하락(100.9%) — [Barchart](https://www.barchart.com/story/news/1101224/d2l-inc-announces-fourth-quarter-and-fiscal-2026-financial-results)
- Blackboard 사업 측면: 시장 점유율 하락 추세("losing ground") — [Cubite LMS Market Share 2026](https://cubite.io/blogs/lms-market-share-2026) (2차 블로그)

### Inferences
- 공통 불만의 근원은 "복잡한 저작 UX"와 "성적부 사용성"이다. 신규 LMS가 차별화할 수 있는 지점은 ①단일 페이지 저작(Ultra식) + 일괄 편집, ②직관적 성적부(스프레드시트형, 일괄 입력, 가중치 시각화), ③기본값이 좋은 강좌 템플릿, ④교수자 온보딩 최소화다.
- Blackboard의 Original→Ultra 강제 전환은 "레거시 UI 이원 운영"의 비용을 보여 주는 사례로, 신규 제품은 초기부터 단일 UI 경로를 유지하는 것이 유리하다.

### Gaps
- 코스모스 사용자(교수·학생) 불만 자료(커뮤니티, 에브리타임 등)는 수집하지 못함. 서버 장애(2020 코로나 원격수업 초기 접속 폭주 등) 보도도 이번 조사에서 확인하지 못함.
- G2/Capterra 등 리뷰 사이트 평점은 미수집.

## 7. 점유율·고객 수

### Takeaway
전 세계 Moodle 등록 사이트는 약 16만, 사용자 4억+(2025년 12월 Moodle 발표 5억+)로 설치 기반 1위 오픈소스 LMS다. 북미 고등교육에서는 Canvas가 압도적 1위이고 Brightspace·Blackboard·Moodle이 측정 방식(등록생 수 vs 기관 수)에 따라 순위가 바뀐다(대략 등록생 기준 D2L 20%·Bb 12%·Moodle 9%; 기관 기준 Bb 15.7%·D2L 13.3%·Moodle 12.6%). 유럽은 Moodle이 오랫동안 지배적이라는 평가이며, 국내 대학에서는 유비온 코스모스가 1위(130여 개 대학 구축 IR 주장; 2022년 120개 대학; LXP 관련 "160여 개 대학/기관" 표기는 출처마다 대학·기관 혼용)다.

### Cited Findings
#### 글로벌·Moodle
- moodle.org/stats 스냅샷: 등록 사이트 161,020, 강좌 47,833,048, 사용자 412,226,523; 국가별 등록 1위 스페인(13,964), 2위 미국(12,404) — [moodle.org/stats](https://moodle.org/stats/) (스니펫, 날짜 미상)
- 2025년 12월 3일 Moodle 발표: 등록 사이트 사용자 5억 명 이상 — [Moodle 뉴스](https://moodle.com/news/500-million-users-on-registered-moodle-sites/) (스니펫; 스냅샷보다 최신으로 판단)
- 통계는 매일 갱신되나 일괄 점검으로 감소할 수 있고, 미등록 사이트가 많아 실제 규모는 더 큼 — [Moodle Docs: Moodle statistics](https://docs.moodle.org/503/en/Moodle_statistics) (스니펫)

#### 북미 고등교육
- OnEdTech(Phil Hill) 2024년 말 기준(2025년 2월 발행) 미국·캐나다 고등교육 **등록생 기준**: Canvas 약 50%, D2L Brightspace 20%, Blackboard 12%, Moodle 9% — [Cubite 요약](https://cubite.io/blogs/lms-market-share-2026) (2차 인용, 미검증)
- 미국 3,400개 기관 **기관 수 기준**: Canvas 53.4%(1,814곳), Blackboard 15.7%, D2L 13.3%, Moodle 12.6% — [Axiomflow 분석](https://axiomflow.app/blog/lms-distribution-us-higher-education) (2차 분석, 데이터 출처 미확인)
- Edutechnica Spring 2025 기준 Canvas 약 39%(타 3사 합보다 큼) — [UniversityHQ/Programs.com 등 요약](https://programs.com/resources/lms-statistics/) (2차, 미검증)
- 2023년 북미 LMS 시장(Hill): Canvas 41%, Blackboard 17%, Moodle 16%, Brightspace 16% — [Raccoon Gang 블로그](https://raccoongang.com/blog/best-lms-for-higher-education/) (2차)
- ListEdTech Instructure HED 페이지 — [ListEdTech Compass](https://compass.listedtech.com/zp81q-hed-xt3m-inst-a9wbl-k0y6d/) (내용 미열람)
- 2026년 북미 고등교육 점유율의 깨끗한 최신 수치는 찾지 못함 — 위 검색 결과 종합

#### D2L 고객 수
- 1,500+ 고객, 2,100만+ 사용자, 40개국+ (FY2026 말) — [Barchart](https://www.barchart.com/story/news/1101224/d2l-inc-announces-fourth-quarter-and-fiscal-2026-financial-results)

#### 유럽·아시아
- ListEdTech 유럽 분석(약 1,600개 고등교육기관 데이터): 유럽 시장은 오랫동안 Moodle이 지배 — [ListEdTech European LMS Market](https://www.listedtech.com/?p=798) (약 2016년 자료, 오래됨)
- .eu 도메인 LMS 사용 웹사이트 중 Moodle 약 93%(479개 사이트, 2025년 11월) — [Aguko](https://www.aguko.com/cat/lms/eu) (웹사이트 기준, 표본 작음)
- 독일 LMS 웹사이트 기준 점유율 통계 존재 — [Statista](https://statista.com/statistics/1415031/market-share) (내용 미열람)

#### 국내(코스모스)
- 2022년 3월 말 기준 전국 120개 대학 사용, 시장점유율 1위 — [이코노미스트 2022.09](https://economist.co.kr/article/view/ecn202209230009) (스니펫)
- 2026년 7월 기업설명회: 국내 대학 **130여 개**에 시스템 구축, 대학 LMS 시장 점유율 1위 — [치킨스탁 IR 분석](https://www.chickstockfi.com/analysis/229) (스니펫, 미검증)
- 2025년 12월 보도: 코스모스LXP가 국내 주요 대학과 기업 등 **160여 개 기관**에 도입 vs 2026년 9월 K-ICT WEEK 기사: **국내 160여 개 대학과 200여 개 기관·기업** 도입 — [네이트뉴스 2026.09.08](https://m.news.nate.com/view/20260908n26888); [이데일리](https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=02755206645386272) (스니펫; **출처 간 상충**)
- 네이버클라우드 협업: 2020년 50여 개+ 대학, 2021년 90여 개 대학(유비온 단독 아님) — [디지털데일리](https://www.ddaily.co.kr/page/view/2021011012370792799); [세계일보](https://www.segye.com/newsView/20211210510929)
- "2020년 약 40개 대학"이라는 수치는 이번 조사에서 확인하지 못함(검색 결과 없음).

### Inferences
- 코스모스 고객 수는 "대학 120곳(2022) → 130여 곳(2026 IR)"이 가장 일관된 대학 수치이며, "160여 곳"은 대학+기업·기관을 합친 표현일 가능성이 높다(IR의 130여 대학과 9월 기사의 160여 대학이 2개월 사이 30곳 증가해야 하므로 비현실적). 보고서에는 "대학 약 130곳(회사 IR, 2026.7), 대학·기관 합계 160여 곳(보도자료)"로 쓰는 것을 권장.
- 한국 4년제 대학이 약 190여 곳, 전문대 포함 약 330여 곳임을 감안하면(일반 지식, 미검증) 코스모스는 국내 대학의 대략 40%(전체 고등교육기관 기준) 전후로 추정되며, 이 외 국산 LMS(예: 자체개발·타사)와 Canvas/Moodle 직접 구축이 나머지를 차지한다 — 추정치, 검증 필요.
- 북미에서 D2L은 등록생 기준으로 Blackboard를 이미 추월했고, Blackboard는 기관 수 기준으로만 2위를 유지하는 것으로 보인다(대형 기관 이탈, 소형 기관 잔류 패턴 시사).
- Moodle은 국가별 등록이 스페인·미국 등에 분산되어 있으며, 북미 고등교육보다 유럽·중남미·아시아·K-12·기업 교육에서 비중이 큰 "롱테일" 설치 기반이다.

### Gaps
- moodle.org/stats의 2026년 현재 수치 및 한국 등록 사이트 수(접속 불가).
- 2026년 기준 ListEdTech/OnEdTech 북미 점유율 최신판(사이트 차단, 스니펫 없음).
- 아시아(일본·동남아) 고등교육 LMS 점유율 신뢰 자료 미발견.
- 국내 대학 LMS 점유율에 대한 독립 조사(교육부·KERIS·대학 정보공시 기반) 미발견; 유비온 주장치만 존재.
- Blackboard 전 세계 고객 수(재출범 후 공식 발표) 미확인.
