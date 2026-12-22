# 스무 개 LMS가 우리 LMS의 범위를 정한다

벤치마크한 20여 개 서비스는 하나의 제품군이 아니다. 네 가지 사업 모델로 갈린다. 첫째는 업무용 워크스페이스에 묶여 무료로 깔리는 범용 LMS(Google Classroom, Microsoft Teams for Education)이고, 둘째는 기관이 학생 수 단위로 연간 구독하는 고등교육 LMS(Canvas, Moodle, Blackboard, D2L Brightspace와 이를 한국 대학용으로 고친 LearningX, 코스모스)다. 셋째는 국가, 교육청 예산으로 학교에 무료로 주는 공공 플랫폼이고, 넷째는 교사가 무료로 쓰기 시작하면 학교, 교육청, 학부모 중 한 곳에서 돈을 받는 학급 앱(클래스팅, 하이클래스, 띵커벨, Seesaw, ClassDojo, ロイロノート 등)이다. 2026년 말 가장 큰 변화는 국가 공공 LMS가 사라진 것이다. **e학습터는 2026년 2월 28일 종료됐고, EBS 온라인클래스도 종료된 것으로 보인다(미확정).** 앞선 보고서 「학교 현장 LMS 활용 실태」는 두 서비스를 현행 서비스처럼 서술했는데, 이 보고서에서 바로잡는다. 기능은 이미 수렴했다. 과제, 퀴즈, 루브릭 채점, 성적부, 공지는 모든 제품에 있어서 차별화 요소가 못 된다. 차별화는 맥락 특화 기능에서 나온다. 저학년 QR 로그인과 가족 공개 포트폴리오(Seesaw), 수업 중 실시간 제출과 비교(ロイロノート), 동영상 진도율 출석(LearningX, 코스모스)이 그 예다. 또 하나는 해외 1위 제품도 비워 둔 영역, 즉 성취기준 기반 평가와 학생부 기록 보조다. 그래서 우리 LMS의 MVP는 다음으로 구성해야 한다. 교육청 통합 로그인과 CSV 명단으로 시작하는 과목, 분반 클래스, 과제, 퀴즈, 루브릭 채점과 '반환' 상태 모델, 나이스 양식으로 내보낼 수 있는 성적부, 학생 할 일 대시보드, 회신 수합이 되는 가정통신문, 교육부 학습지원 소프트웨어 필수기준을 충족하는 개인정보 체계, 서비스가 끝나도 데이터를 들고 나갈 수 있는 내보내기다. 차별화 기능으로는 성취기준 태깅, 관찰 기록에서 세특 초안까지 잇는 보조, 실시간 수업 활동, 교사가 통제하는 AI를 고른다. 화상회의, 표절검사, 행동 포인트, 자체 학습 콘텐츠는 외부 연동으로 대체하거나 뒤로 미룬다. 점유율 수치는 대부분 업체 발표나 검색 스니펫이라 근거가 약하다. 그래도 방향은 일관된다. 북미 K-12는 Classroom, Canvas, Schoology 세 제품이 75% 이상을 차지하고, 북미 대학은 Canvas가 등록생의 약 절반을 가져간다. 한국 대학은 코스모스와 LearningX가 나눠 갖고, 한국 초등 학부모 접점은 하이클래스가 거의 장악했다.

> **읽는 법과 한계.** 근거 노트는 2026년 11월 30일에 웹 검색으로 모았다. 조사 네트워크가 Google, Microsoft 공식 블로그, KERIS, moodle.org, seesaw.com, listedtech.com, 나무위키, 교육 전문지 다수를 DNS 수준에서 차단해 **1차 출처 원문 대부분을 직접 열지 못했다.** 그래서 이 보고서의 거의 모든 사실은 검색 결과 스니펫에 기대고 있다. 표시는 세 가지다. **〔업체 발표〕**는 회사가 스스로 밝힌 수치이고, **〔미검증〕**은 2차 인용, 3자 블로그, 맥락이 불분명한 스니펫이거나 출처끼리 충돌하는 수치다. **〔사전지식〕**은 조사자가 원래 알던 내용이라 이번 조사에서 다시 확인하지 못한 것으로, 주로 화면 단위의 이용 흐름이 여기에 해당한다. 표시가 없는 내용은 공식 도움말, 보도자료, 언론 보도로 확인했지만, 역시 스니펫을 통해 본 것이다. 의사결정 전에는 원문을 다시 확인해야 한다.
>
> **앞선 보고서 정정.** 앞선 보고서는 e학습터와 EBS 온라인클래스를 2020년 원격수업기의 중심 플랫폼으로 소개하면서 "2025~2026년 현재 이용 현황은 확인하지 못했다"고만 적어, 두 서비스가 지금도 운영 중인 것처럼 읽혔다. 새 노트에 따르면 **e학습터는 2026년 2월 28일 00시에 서비스를 종료했다**(화상수업은 2025년 12월 31일 먼저 종료). **EBS 온라인클래스는 2026년 1월 1일 종료로 표기된 2차 자료와 학교 사이트의 '서비스 종료 및 콘텐츠 다운로드 안내' 공지가 있지만, EBS 공식 공지 원문은 확인하지 못했다.** 이 밖에도 몇 가지를 고친다. Canvas 유출의 침입 경로(Free-For-Teacher 계정)는 Instructure가 직접 인정했다. 한양대 HY-ON이 LearningX 기반이라는 정보는 학내 위키로 확인됐다. 코스모스의 "2020년 약 40개 대학" 수치는 새 조사에서 재확인되지 않았다. ロイロノート의 "약 300만 명"은 일일 이용자가 아니라 누적 사용자로 보는 편이 맞다.
>
> **정정 (2026-12-23).** 이 보고서는 아이엠스쿨을 현행 서비스로 다루지만, **아이엠스쿨은 2026년 2월 28일에 모든 서비스를 종료했다** ([아이엠스쿨 서비스 종료 안내](https://iamservice.oc.toast.com/iamschoolkr/hc/mobile/notice/1146/?widget=)). 본문은 작성 당시 그대로 두었다. 아이엠스쿨의 분류, 요금, 기능, 이용자 수는 종료 전 기록으로 읽고, 보호자 알림 앱을 하이클래스와 아이엠스쿨이 차지했다는 서술은 하이클래스, e알리미, 학교종이로 바꿔 읽는다. 자세한 내용은 `reports/국내 LMS 화면 디자인 레퍼런스.md`에 있다.

## 2026년 시장은 '누가 돈을 내는가'로 네 갈래가 됐다

### 국가 공공 LMS의 퇴장과 그 빈자리

2020년 코로나 원격수업 때 한국 초중고의 표준 LMS는 KERIS(한국교육학술정보원)의 e학습터와 EBS의 EBS 온라인클래스였다. **LMS(Learning Management System, 학습관리시스템)**는 수업 자료 배포, 과제 제출, 평가, 진도 관리를 한곳에서 처리하는 소프트웨어다. 두 플랫폼은 2020년 4월 16일 오전 9시 동시접속자가 각각 66만 4천 명, 67만 5천 명에 이를 만큼 컸다 ([전자신문](https://www.etnews.com/20200416000230)). 그러나 e학습터는 "교육현장과 정책 다변화에 따라" 2026년 2월 28일 문을 닫았다. 자료 다운로드 기간은 2025년 9월 22일부터 2026년 2월 27일까지였고, **종료 뒤에는 자료를 복구할 수 없다고 안내됐다** ([e학습터 종료 안내](https://cls.edunet.net/); [대전자운중 가정통신문](https://jaunms.djsch.kr/boardCnts/view.do?m=0410&boardID=70501&boardSeq=9532960&lev=0&action=view)). 같은 KERIS의 '잇다'도 하루 전에 끝났다 ([잇다](https://itda.edunet.net/)). EBS는 2026년 11월 26일 개통한 AI 교육 플랫폼 'AI이솦'으로 무게중심을 옮겼다 ([ZDNet Korea](https://zdnet.co.kr/view/?no=20261126102309)).

빈자리는 시도교육청이 채우고 있다. 다만 대부분은 수업을 운영하는 LMS라기보다 **통합 로그인(SSO, 한 번 로그인으로 여러 서비스를 쓰는 방식) 포털 겸 에듀테크 유통 허브**에 가깝다. 경기 하이러닝은 AI 코스웨어가 붙은 LMS형이다. 서울 SEN스쿨과 인천 AIEP는 11개 시도가 함께 만든 SSO, 학습데이터 허브이고, 부산 펜즈는 SSO와 유료 라이선스를 배포하는 창구다. 정부가 주도하던 '디지털 교수, 학습 통합플랫폼' 사업은 이미 2022년 12월에 중단됐다 ([전자신문](https://www.etnews.com/20221222000183)). 초등학교 수업용 LMS 자리는 사실상 비어 있다. Google Classroom을 쓰는 초등 학급은 3.9%에 그친다 ([교육플러스](https://www.te.co.kr/news/article.html?no=27134) 〔미검증〕). 그 빈자리를 하이클래스(소통), 띵커벨(수업 도구), 교육청 허브가 조각조각 메우고 있다.

### 네 가지 사업 모델

| 유형 | 서비스 | 주 대상 | 돈을 내는 주체 | 계약 단위 |
|---|---|---|---|---|
| 워크스페이스 번들형 | Google Classroom, Microsoft Teams for Education | K-12 중심, 대학 일부 | 학교, 교육청(기본 무료, 상위 에디션, AI 유료) | 도메인/테넌트 연간 구독 |
| 기관 구독형 LMS | Canvas, Moodle, Blackboard, D2L Brightspace, Schoology, LearningX, 코스모스 | 대학, 미국 학군(K-12) | 대학, 학군 | 학생 수(FTE) 구간 연간 계약, 한국은 구축형+유지보수 |
| 공공 무료형 | e학습터(종료), EBS 온라인클래스(종료 추정), 하이러닝, SEN스쿨, AIEP, 펜즈 | 초중고 | 국가, 교육청 예산 | 교육청 SaaS 구독 또는 구축 |
| 교사 확산형 학급 앱 | 클래스팅, 하이클래스, 아이엠스쿨, 띵커벨, 클래스카드, 클래스123, Seesaw, ClassDojo, ロイロノート | 초등, 중등 교실, 학부모 | 학교(Seesaw, 로이로, 클래스팅 AI), 교육청(하이클래스), 교사 개인(띵커벨, 클래스카드), 학부모(ClassDojo) | 학생 수 과금, 학기 이용권, 학부모 월 구독 |

**K-12**는 유치원부터 고등학교 3학년까지, 즉 대학 이전의 학교 교육을 가리키는 미국식 표현이다. **FTE(Full-Time Equivalent)**는 시간제 학생까지 정규 학생 수로 환산한 값으로, 대학 LMS 가격을 매기는 기준이 된다.

### 2025~2026년에 판을 흔든 여섯 사건

첫째, **Canvas 대규모 유출**이다. 2026년 4~5월 해킹 그룹 ShinyHunters가 Canvas 클라우드에 침입했고, Instructure는 누구나 가입할 수 있던 무료 교사 계정(Free-For-Teacher) 관련 이슈가 악용됐다고 밝혔다 ([Yahoo Tech](https://tech.yahoo.com/cybersecurity/articles/canvas-restored-hack-breach-traced-144251592.html)). 이름, 이메일, 학번, 사용자 간 메시지가 유출됐고, 5월 7일에는 로그인 페이지가 변조되어 미국 대학 기말고사 기간에 장애가 났다. Instructure는 5월 11일 공격자와 "합의"했다 ([Help Net Security](https://www.helpnetsecurity.com/2026/05/12/instructure-canvas-data-breach-shinyhunters-agreement/)). 둘째, **Blackboard의 파산과 재출범**이다. 모회사 Anthology가 2025년 9월 29일 Chapter 11(미국 파산보호)을 신청했고, 2026년 3월 2일 부채 없는 독립 회사 Blackboard로 다시 출발했다 ([Davis Polk](https://www.davispolk.com/experience/anthology-chapter-11-restructuring); [Yahoo Finance](https://finance.yahoo.com/news/blackboard-formerly-anthology-emerges-debt-140000617.html)). 셋째, **Google의 AI 기본값 번복**이다. Google은 2026년 11월 3일, 학교가 관리하는 K-12 학생 계정에서 Gemini와 Google 검색을 관리자가 켤 때까지 기본으로 꺼 두겠다고 발표했다. 8월에 밝힌 '기본 켜짐' 계획을 뒤집은 것이다 ([TechCrunch](https://techcrunch.com/2026/11/03/google-will-let-schools-disable-its-ai-tools-but-not-without-sacrificing-search/)). 넷째, **Microsoft의 무료 모델 종료**다. 무료 Office 365 A1은 2028년 1월 1일 은퇴하고, 이를 대신할 무료 A0에는 Teams가 없다 ([Microsoft Learn](https://learn.microsoft.com/en-us/training/educator-center/instructor-materials/microsoft-365-education-portfolio)). 다섯째, **Seesaw의 무료판 축소**다. 2026년 6월 30일부터 무료 플랜은 학급 1개, 학생 35명으로 줄었다 ([Seesaw](https://seesaw.com/pricing-packages/free-changes/)). 여섯째, **한국의 학습지원 소프트웨어 선정 기준**이다. 교육부가 2025년 12월 29일 기준을 발표했고, 2026학년도부터 학생 개인정보를 처리하는 수업용 SW는 필수기준을 충족하고 학교운영위원회 심의를 거쳐야 쓸 수 있다 ([아시아경제](https://www.asiae.co.kr/en/article/2025122913481600188)). 여섯 사건을 관통하는 메시지는 하나다. 구매 기준이 기능 목록에서 **보안, 통제, 연속성**으로 옮겨 가고 있다.

### 개발자를 위한 용어 정리

| 용어 | 뜻 |
|---|---|
| SIS(Student Information System) | 학적, 성적, 출결을 관리하는 학교 행정 시스템. 한국에서는 교육행정정보시스템 **나이스(NEIS)**가 이 역할을 한다 |
| 성적부(Gradebook) | 과제, 시험 점수를 모아 가중치를 매겨 최종 성적을 내는 표 |
| 루브릭(Rubric) | 평가 기준과 수준별 점수를 표로 정리한 채점 기준표. 한국 **수행평가**(과제, 발표, 실험 같은 수업 중 활동 평가)의 기본 도구다 |
| 성취기준 | 학생이 도달해야 할 능력을 국가가 문장으로 정하고 코드를 붙인 기준 |
| 세특 | 학교생활기록부의 '교과 세부능력 및 특기사항'. 교사가 과목별로 학생을 서술하며 대입 자료로 쓰인다 |
| LTI 1.3 | LMS 안에서 외부 학습 도구를 실행하고 명단, 성적을 주고받는 국제 표준(1EdTech) |
| OneRoster | 학교, 학급, 학생 명단과 성적을 CSV나 REST API로 주고받는 국제 표준 |
| xAPI / LRS | 학습 활동을 "누가-무엇을-했다" 문장으로 기록하는 표준과, 그 기록을 쌓는 저장소 |
| 교육디지털원패스 | 나이스 기반의 교육 분야 공공 통합 인증 계정 |
| 학운위 | 학교운영위원회. 교원, 학부모, 지역위원이 학교 운영을 심의하는 법정 기구 |
| 진도율 출석 | 동영상 강의를 영상 길이 대비 일정 비율 이상 시청하면 출석으로 인정하는 한국 대학, 원격과정의 관행 |
| MCP(Model Context Protocol) | AI 에이전트가 외부 데이터, 도구에 접속하는 개방형 프로토콜. 2026년 LMS들이 앞다퉈 지원을 발표했다 |

## 서비스별 프로필: 무엇이고, 어떻게 사고, 어떻게 쓰나

각 프로필은 일곱 항목(소개, 도입, 결제, 교사 흐름, 학생, 학부모 흐름, 주요 기능, 강점, 약점, 점유율, 사용자 수)으로 정리했다. 이용 흐름 가운데 공식 매뉴얼 원문으로 확인하지 못하고 제품 구조를 일반 지식으로 재구성한 부분에는 〔사전지식〕을 붙였다.

### 워크스페이스 번들형: 무료로 깔고 AI와 저장공간으로 돈을 번다

#### Google Classroom (Google Workspace for Education)

**소개.** Google이 2014년 내놓은 K-12 중심 무료 LMS다(10주년 회고 기준). 학교용 Gmail, Docs, Drive, Meet를 묶은 Google Workspace for Education의 한 앱이다 ([Google 블로그](https://blog.google/products-and-platforms/products/education/google-classroom-turns-ten/)). 2025년 6월 ISTE에서 Gemini in Classroom을 모든 에디션에 무료로 열었고, 교사용 기능 30여 개를 함께 발표했다 ([Google 블로그 ISTE 2025](https://blog.google/products-and-platforms/products/education/gemini-iste-2025/)). 2026년에는 발표가 이어졌다. 1월에는 역할별 대시보드형 홈(관리자는 참여 지표, 교사는 학급 인사이트, 학생은 마감과 우선순위), 과제 안 오디오, 비디오 녹음, 학습 기준(learning standards) 태깅을 내놓았다. 6월에는 Gemini 앱 안의 Classroom 앱과, 외부 에듀테크가 Classroom 데이터에 접속할 수 있는 Classroom MCP 서버를 예고했다 ([Google 블로그 Bett 2026](https://blog.google/products-and-platforms/products/education/bett-2026-gemini-classroom-updates/); [Google 블로그 ISTE 2026](https://blog.google/products-and-platforms/products/education/iste-2026-educator-updates/)). 그런데 11월에 K-12 학생 계정의 AI를 기본으로 끄는 쪽으로 방향을 틀었다. AI를 모두 끄면 검색까지 막히는 구조라 논란이 됐다 ([TechCrunch](https://techcrunch.com/2026/11/03/google-will-let-schools-disable-its-ai-tools-but-not-without-sacrificing-search/)).

**도입, 결제.** 기본판 Education Fundamentals는 자격을 갖춘 기관에 무료이고, 유료 에디션은 모두 연간 구독이다. 2025~26년에 Education Plus는 사용자당 연 5달러에서 **6달러**로, Teaching and Learning Add-on은 48달러에서 **60달러**로 올랐다. "유료 학생 4명당 교직원 1명 무료" 혜택도 끝났다 ([Google Compare Editions](https://edu.google.com/workspace-for-education/editions/compare-editions/); [Trafera](https://www.trafera.com/blog/2025-google-workspace-for-education-pricing-and-licensing-updates)). Education Standard는 학생당 연 약 3달러로 알려져 있다 〔미검증: 3자 출처〕. 고급 AI는 Google AI Pro for Education(사용자당 월 20달러, 18세 이상)으로 따로 판다 ([Workspace Help](https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/ai-pro-for-education)). 유료 전환을 유도하는 지점은 분명하다. 원본성 보고서(표절 검사)는 무료판에서 학급당 과제 5개로 제한된다. SIS로 성적을 내보내는 기능과 보호자 과제 미리보기 링크는 상위 에디션에서만 쓸 수 있다 ([Classroom Help: 원본성](https://support.google.com/edu/classroom/answer/9335816?hl=en); [Classroom Help: SIS](https://support.google.com/edu/classroom/answer/9356588?hl=en)). 계약 주체는 학교나 교육청 같은 도메인 관리자다. 한국에서는 교육청별 Workspace 도메인 아래에서 학교 관리자가 학년도 조직단위(OU)를 만들고 CSV로 학생 계정을 일괄 생성하는 방식이 흔하다 ([doldol.kr](https://doldol.kr/116) 〔미검증: 개인 블로그〕).

**교사 흐름.** 교사는 먼저 클래스를 만들고 수업 코드, 링크, 이메일로 학생을 초대한다. 관리자가 OneRoster 호환 SIS를 연결해 두었다면 학생, 공동교사, 성적 카테고리, 성적 기간이 자동으로 들어온다(성적 카테고리는 OneRoster 1.2 필요) ([Classroom Help: SIS](https://support.google.com/edu/classroom/answer/9356588?hl=en)). 다음으로 수업(Classwork) 탭에서 주제(Topic)별로 자료, 과제, 퀴즈(Google Forms)를 올리고, 기한, 점수, 루브릭을 정해 예약 게시한다. 채점 도구에서는 코멘트 뱅크(자주 쓰는 피드백 모음)와 원본성 보고서를 쓴다. **성적은 '반환(returned)' 상태가 되어야 학생과 SIS에 보이고, 임시 성적은 내보내지지 않는다** ([Classroom Help](https://support.google.com/edu/classroom/answer/9356588?hl=en)). 마지막으로 학급별 보호자 요약 메일을 켠다. 주제, 예약 게시, 가중치 같은 세부 단계는 공식 문서 원문으로 확인하지 못했다 〔사전지식〕.

**학생, 학부모 흐름.** 학생은 학교 계정으로 로그인해 새 홈에서 다가오는 마감과 우선순위를 확인한다 ([TechTimes](https://www.techtimes.com/articles/321679/20260727/google-classroom-rolls-out-role-aware-homepage-more-150-million-users.htm)). 과제를 열어 자동으로 배포된 Docs 사본을 편집하거나 사진, 파일을 첨부해 제출하고, 반환되면 점수, 루브릭, 비공개 댓글을 본다 〔사전지식〕. 보호자는 앱 없이 교사가 켠 요약 메일만 받는다. 초대를 수락하고 받을 빈도를 고르는데, **요약에 성적은 들어가지 않는다** ([Classroom Help: 보호자 요약](https://support.google.com/edu/classroom/answer/6386354?hl=en)).

**주요 기능.** 과제, 퀴즈, 자료, 루브릭(2019~), 코멘트 뱅크(2018~), 원본성 보고서, 연습 세트(유료), SIS 명단, 성적 동기화, 보호자 요약, Classroom API를 갖췄다. 관리자 콘솔에서는 OU별로 AI를 켜고 끈다. 교사는 수업 자료에 근거한 NotebookLM 노트북과 Gems를 학생에게 배정할 수 있다 ([Google 10 years](https://blog.google/products-and-platforms/products/education/google-classroom-turns-ten/); [devicebase](https://devicebase.net/en/google-gemini/updates/educators-can-now-create-and-assign-notebooklm-and-gems-in-google-classroom/7t7) 〔미검증〕). 교사가 배정한 Gemini 노트북에서 학생이 나눈 대화를 교사가 요약이나 전문으로 볼 수 있다는 2차 보도도 있다 ([브런치](https://brunch.co.kr/@ainote/184) 〔미검증〕).

**강점, 약점.** 강점은 쉽고, 무료이고, Google 앱과 붙어 있다는 점이다. Capterra 약 2,900건 리뷰의 평균은 4.6점이다 ([Capterra](https://capterra.com/p/186631/Google-Classroom/reviews/)). 반복되는 약점은 기본 수준의 성적부와 분석, **성취기준 기반 채점의 부재**, 채점 기간 관리의 어려움, 오래된 과제, 공지를 찾기 어려운 점, 부족한 커스터마이즈, 보호자가 성적을 볼 수 없는 점, 알림 지연이다 ([Capterra](https://capterra.com/p/186631/Google-Classroom/reviews/); [G2](https://www.g2.com/products/google-classroom/reviews?qs=pros-and-cons)). 국내에서는 초등학교가 생성형 AI 사용을 금지하는데 학생이 AI 요약에 자동으로 노출된다는 지적과 ([AI타임스](https://www.aitimes.com/news/articleView.html?idxno=216998)), 학생 데이터 주권 우려가 나왔다 ([전자신문](https://www.etnews.com/20260113000040)).

**점유율, 사용자 수.** 가장 자주 인용되는 수치는 "1.5억 명 이상"이다. 이는 등록 기준이고 월간 활성 사용자(MAU)가 아니다 ([TechTimes](https://www.techtimes.com/articles/321679/20260727/google-classroom-rolls-out-role-aware-homepage-more-150-million-users.htm) 〔업체 발표 인용〕). 앱 트래커는 전 세계 월간 사용자를 6,300만 명으로 추정한다 ([Udonis](https://www.blog.udonis.co/mobile-marketing/mobile-apps/most-used-apps) 〔미검증〕). 북미 K-12에서는 도입 기관 수 기준 1위다(비교 절 참조). 한국에서는 2025년 국정감사 자료 기준으로 전국 초중고 약 23만 학급 중 **15.8%(3만 6,603학급)**가 썼다. 학교급별로는 초 3.9%, 중 25.4%, 고 28.7%로 올라간다 ([교육플러스](https://www.te.co.kr/news/article.html?no=27134) 〔미검증: 스니펫, 전체 학급 수 표기 깨짐〕). 자체 플랫폼 '다채움'이 있는 충북은 3.2%에 그쳤다 ([뉴스1](https://www.news1.kr/local/sejong-chungbuk/5940489) 〔미검증〕).

#### Microsoft Teams for Education (→ Microsoft Classroom)

**소개.** 업무 협업 도구 Teams 안에 '클래스 팀'을 만들고, 그 안에 여러 기능을 묶은 구조다. Assignments(과제), Grades(성적), Classwork(자료 허브, 2023), OneNote Class Notebook(교사 전용, 협업, 학생별 섹션이 나뉜 공유 노트), Insights(참여 분석), Learning Accelerators(읽기 유창성 등 연습 도구)가 들어 있다 ([Microsoft Tech Community](https://techcommunity.microsoft.com/blog/educationblog/introducing-teams-classwork-the-one-stop-shop-for-managing-your-class-resources/3767025)). 2026년 1월에는 수업 설계를 돕는 Copilot Teach 모듈과 13세 이상 학생용 Study and Learn Agent를 발표했다 ([Microsoft Education Blog](https://www.microsoft.com/en-us/education/blog/2026/01/introducing-microsoft-innovations-and-programs-to-support-ai-powered-teaching-and-learning/)). 2026년 11월에는 **채널, 채팅, 탭이 없는 독립형 Microsoft Classroom 앱**을 발표했다. 2027년 초 프리뷰를 거쳐 북반구 2027년 개학기에 정식 출시할 예정이고, 기존 Teams Assignments는 그대로 동작한다 ([Neowin](https://www.neowin.net/news/microsoft-announces-classroom-a-new-standalone-learning-app-with-ai-features/); [Windows Report](https://windowsreport.com/microsoft-unveils-classroom-a-new-education-platform-with-copilot-ai-assignments-grades-and-more/)). 협업 도구 위에 LMS를 얹은 구조가 교사에게 복잡하다는 지적에 Microsoft가 스스로 답한 것으로 읽힌다.

**도입, 결제.** 무료 Office 365 A1은 웹 직판이 2026년 11월 5일, 리셀러, 볼륨 판매가 2027년 5월 1일 끝나고 **2028년 1월 1일 최종 은퇴**한다. 유료 라이선스를 사면 학생에게 무료로 주던 혜택(Student Use Benefit)도 같은 날 끝난다. 대신 나오는 무료 A0에는 Office 앱과 Minecraft Education은 있지만 **메일, SharePoint, Teams가 없다**. 그래서 Teams를 쓰려면 A2 이상을 사야 한다 ([Microsoft Learn](https://learn.microsoft.com/en-us/training/educator-center/instructor-materials/microsoft-365-education-portfolio)). 테넌트당 100TB였던 기본 저장공간도 없어진다 ([Windows Report](https://windowsreport.com/microsoft-is-retiring-office-365-a1-and-removing-100-tb-of-free-storage-for-schools/)). 리셀러 표기 가격은 A3 교직원 연 69.60달러, 학생 51.60달러, A5 교직원 129.60달러, 학생 96.00달러다. 하지만 다른 보도는 다른 수치를 내놓아 출처끼리 충돌한다 ([o365hq](https://o365hq.com/blog/microsoft-365-education-licensing-a1-a3-a5-faculty-vs-student-and-the-student-use-benefit) 〔미검증〕). 한국에서는 대전, 세종, 경남 교육청이 소속 학생, 교직원에게 무료 Microsoft 365 계정을 만들어 주는 시스템을 운영한다 ([대전](https://dje.ees.spin-atc.com/); [세종](https://o365.sje.go.kr/); [경남](https://sw-ms.gne.go.kr/)). 그런데 Teams에 로그인하려면 라이선스가 할당돼 있어야 해서, 교사 계정은 되는데 학생 계정은 안 된다는 문의가 나온다 ([Microsoft Q&A](https://learn.microsoft.com/ko-kr/answers/questions/5073728/ms)). 2028년 이후에는 교육청의 무료 Teams 제공 모델이 비용 압박을 받을 가능성이 크다(조사자 추론).

**교사 흐름.** 교사가 '수업' 유형의 팀을 만들고 팀 코드나 링크로 학생을 초대한다. **코드는 승인 없이 바로 가입되고 무제한 재사용할 수 있으며, 링크는 교사가 가입 요청을 승인해야 한다** ([Microsoft Support](https://support.microsoft.com/en-US/education/invite-students-or-educators-to-join-with-a-link-or-code)). 채널, Classwork, Class Notebook을 꾸린 뒤 Assignments로 과제, Forms 퀴즈, Reading Progress를 출제한다. 과제 제목과 설명을 넣으면 AI가 루브릭 초안을 만들고, 과제마다 AI 사용 허용 지침도 지정할 수 있다 ([Microsoft Support: AI 루브릭](https://support.microsoft.com/education/copilot/getting-started-creating-rubrics-with-ai)). 채점 화면에서는 AI가 피드백 초안을 제안하는데, **Copilot은 점수를 매기지 않고 교사가 반드시 검토해야 한다.** 이 기능에는 Copilot 라이선스가 필요하다 ([Microsoft Support: AI 피드백 FAQ](https://support.microsoft.com/en-US/education/ai-feedback-suggestions-responsible-ai-faq)). 그다음 Grades와 Insights로 결과를 확인하고, 채널 회의로 화상 수업을 연다. School Data Sync(SDS)로 명단을 동기화하는 단계와 회의 녹화 단계는 〔사전지식〕이다.

**학생, 학부모 흐름.** 학생은 학교 계정으로 로그인해 팀 코드로 가입하고, 활동 피드와 Assignments 탭에서 과제를 제출한 뒤 피드백과 루브릭을 확인한다 〔사전지식〕. Reading Progress 과제를 제출하면 Reading Coach가 학생이 어려워한 단어를 자동으로 찾아 추가 연습을 준다 ([Microsoft Literacy](https://www.microsoft.com/en-au/education/educators/Literacy-Solutions)). 2025~26년 보호자 기능 현황은 확인하지 못했다.

**주요 기능.** Assignments, Grades, Classwork, Class Notebook, Learning Accelerators(Reading, Math, Search, Speaker Progress), A1을 포함한 전 라이선스에 무료인 Insights Premium, 정서 체크인 Reflect, 화상회의, 채팅이 있다. **Microsoft 365 LTI(LTI 1.3)**로 Assignments, OneDrive, OneNote, Reflect를 Canvas, Schoology 같은 다른 LMS 안에 넣고 성적을 그 LMS의 성적부로 보낸다. 구 LTI 링크는 2026년 9월 17일 이후 동작하지 않는다 ([Microsoft LTI](https://learn.microsoft.com/en-us/microsoft-365/lti/?view=o365-worldwide)). 2026년 가을에는 재사용할 수 있는 협업 그룹, 제출 취소 금지 설정, 플래시카드, 빈칸, 매칭 학습 활동이 추가됐다 ([Microsoft Tech Community](https://techcommunity.microsoft.com/blog/educationblog/whats-new-in-microsoft-edu-%E2%80%93-october-2026/4516290)).

**강점, 약점.** 강점은 협업, 화상, Office 통합이다. 직업학교 사례 연구에서도 대부분의 교사가 학생이 과제를 내기 쉽다고 답했다. 하지만 같은 연구에서 21.4%는 "교사, 학생 모두에게 사용자 친화적"이라는 데 동의하지 않았다 ([ACM](https://dl.acm.org/doi/fullHtml/10.1145/3606150.3606163)). 기능을 조합해 수업 흐름을 만드는 데 실험 시간이 많이 들고 ([Common Sense Education](https://www.commonsense.org/education/reviews/microsoft-teams)), 학습자 활동을 추적하는 기능이 약해 완전한 LMS로는 한계가 있다는 평가가 있다 ([USC Scalar 2020](https://scalar.usc.edu/works/c2c-digital-magazine-spring--summer-2020-/evaluating-ms-teams-teaching)).

**점유율, 사용자 수.** Microsoft는 교육용 Teams 사용자 수를 따로 공개하지 않는다. "약 1억 명의 학생"은 저신뢰 3자 통계다 ([electroiq](https://electroiq.com/stats/microsoft-teams-statistics/) 〔미검증〕). Teams 전체 MAU는 약 3.6억 명(2025년 6월)인데 업무용이 포함된 수치다 ([Wikipedia](https://en.wikipedia.org/wiki/Microsoft_Teams)). 북미 K-12 LMS 점유율 상위권에는 이름이 없고, 한국 학급 사용률 통계도 찾지 못했다.

### 기관 구독형: 대학이 FTE로 사고, 한국 벤더가 출석 규칙을 덧붙인다

#### Canvas (Instructure)

**소개.** Instructure는 2008년에 설립되어 2011년 Canvas를 내놓았다. 2024년 11월 KKR, Dragoneer가 48억 달러에 인수하면서 비상장사가 됐다 ([Nasdaq](https://www.nasdaq.com/press-release/instructure-be-acquired-kkr-48-billion-2024-07-25)). 제품은 Canvas LMS, Canvas Studio(동영상), Mastery(K-12 평가), Parchment(학위, 성적 증명), IgniteAI(AI 계층)로 구성된다. **Canvas 코어는 AGPLv3 오픈소스로 GitHub에 공개돼 있다.** 다만 상용 구독과 함께 운영하는 이중 라이선스이고 ([GitHub Wiki FAQ](https://www.github.com/instructure/canvas-lms/wiki/FAQ)), New Quizzes, Studio 같은 고부가 기능은 클라우드 전용이다(조사자 추론). 2026년 4월에는 상품을 Core(기존 LMS), Plus(Studio, Impact, 고급 분석, 확장 AI), Next(Plus 전체 + IgniteAI Agent, 관리자 자연어 데이터 질의, 학생 AI 학습도구) 세 티어로 개편했다 ([Instructure 보도자료](https://www.instructure.com/press-release/instructure-introduces-simplified-canvas-tiers-and-ecosystem-updates-new-next)). 2026년 4~5월 유출 사고 뒤에는 무료 교사 계정 FFT를 없앴다. 대신 9월 30일 **Canvas Lite**를 내놓았다. 별도 도메인을 쓰고, 교사는 신분증과 셀피로 본인 인증을 해야 하며, 과목당 500MB에 출석, 분석, API 토큰은 없다 ([Instructure 보도자료](https://www.instructure.com/press-release/instructure-announces-canvas-lite-new-free-course-tool-built-educators)). 공격자는 2.75억 명, 3.65TB를 주장했지만 Instructure는 전체 피해 규모를 공식 발표하지 않았다 ([UC Berkeley Law BCLT](https://www.law.berkeley.edu/research/bclt/bclt-legal-analysis/instructure-canvas-breach/) 〔미검증: 주장치〕).

**도입, 결제.** 공개 가격표가 없다. 기관과 협상해 연간 구독을 맺는다. 미국 공공조달 컨소시엄 Omnia Partners의 2020년 계약 요율표를 보면 연간 사용자당 200~999명 구간은 8.00달러, 5만 명 이상 구간은 3.50달러로, 규모가 클수록 단가가 내려간다 ([Omnia Partners PDF](https://www.omniapartners.com/suppliers-files/E-J/Instructure/Contract_Documents/R201402/R201402_Instructure_PRC_2021_04_01.pdf)). Texas A&M 시스템 문서에서는 FTE당 약 24달러가 확인된다 ([learnstream](https://learnstream.io/blog/canvas-lms-cost/) 〔미검증: 블로그 인용 1건〕). 2026년부터 일부 AI 기능은 무료 기간(미국 6월 30일, 그 외 9월 30일)이 끝나면 Plus 이상에서만 쓸 수 있다 ([TMCnet](https://www.tmcnet.com/usubmit/2026/03/12/10347102.htm)).

**교사 흐름.** 관리자가 학사(SIS)를 연동하면 학기, 과목, 분반, 수강생이 자동으로 만들어진다. 교사는 Modules로 주차를 구성하고 선수조건과 완료 요건을 건다. **Mastery Paths**로는 점수 구간마다 다른 다음 활동을 연결한다 ([Instructure Community](https://community.instructure.com/en/en/kb/articles/660914-how-do-i-use-mastery-paths-in-course-modules)). 이어 Pages, Files로 자료를 올리고, Assignments(제출 유형, 학생별 기한, 그룹 과제, 동료평가, 성과와 연결된 루브릭)와 Quizzes, Discussions를 만든다. 채점은 **SpeedGrader**에서 한다. 제출물을 한 화면에서 보며 주석, 루브릭, 음성 피드백을 단다 ([Willamette](https://libguides.willamette.edu/c.php?g=1365050&p=10103913)). 끝으로 Gradebook과 성과 기준 숙달도를 보여 주는 Learning Mastery Gradebook으로 성적을 관리하고, Announcements, Inbox로 소통한다. New Quizzes는 외부 도구(LTI)로 만들어져 설정이 Assignments 화면과 퀴즈 빌더 두 곳으로 나뉜다 ([Stanford](https://canvashelp.stanford.edu/hc/en-us/articles/4408960870547-Concerns-About-Transition-to-New-Quizzes-Tool-in-Canvas)). 세부 설정 항목은 Instructor Guide 원문으로 검증하지 못했다 〔사전지식〕.

**학생, 학부모 흐름.** 학생은 Dashboard의 과목 카드와 To-do 사이드바에서 시작해 모듈 순서대로 학습한다(선수조건을 채우지 않으면 잠긴다). 과제를 내고 Grades에서 점수, 루브릭, 주석을 확인하며, 'what-if' 점수 시뮬레이션과 통합 캘린더를 쓴다 〔사전지식〕. 앱은 Canvas Student, Teacher, Parent로 나뉜다. Canvas Parent에서 K-12 보호자는 자녀의 성적과 마감을 보고 알림 기준을 정한다 〔사전지식〕. 학생들은 교수마다 Canvas를 다르게 구성해 경험이 일관되지 않은 것을 불편해한다 ([Columbia Chronicle](https://columbiachronicle.com/campus/students-frustrated-by-inconsistence-canvas-use-by-instructors/)).

**주요 기능.** 과목 구조(Modules, Pages, Blueprint 중앙 템플릿 동기화, Commons 공유 저장소), 평가(Assignments, 동료평가, 루브릭, Outcomes 성과 계층, New Quizzes와 문항은행, 익명, 중재 채점), 채점(SpeedGrader, Gradebook, Learning Mastery Gradebook), 소통(공지, 토론, Inbox, 캘린더), 분석(New Analytics, Canvas Data 2), 통합(SIS Import, SAML, OIDC SSO, REST, GraphQL API, LTI 1.3 Advantage)을 갖췄다 〔사전지식: 기능 목록 원문 미검증〕. 2025~26년에는 IgniteAI(OpenAI 파트너십, AWS Bedrock, MCP)가 더해졌다. InstructureCon 2026에서는 양방향 MCP와 AI 튜터 'Athena'를 발표했다 ([Instructure 보도자료](https://www.instructure.com/press-release/instructure-delivers-safe-simple-ai-promise-igniteai-and-major-ecosystem-updates); [Wake Forest](https://canvas.wfu.edu/2026/08/instructurecon-2026-recap-ai-data-safety-and-whats-next-for-canvas-at-wake-forest/)).

**강점, 약점.** 강점은 SpeedGrader 중심의 채점 흐름, 파트너 1,000곳이 넘는 가장 넓은 LTI, API 생태계 ([Utah Business](https://www.utahbusiness.com/press-releases/2024/11/14/kkr-dragoneer-acquire-instructure/)), 오픈 표준, Outcomes, Mastery Paths다. G2에서는 1,836건 리뷰 평균 4.5점이다 ([G2](https://www.g2.com/products/canvas-lms)). 약점도 분명하다. New Quizzes의 분절된 구조가 있고, K-12 교사들은 Google Classroom보다 "훨씬 덜 사용자 친화적"이라고 평가한다 ([The Plaid Press](https://theplaidpress.com/2022/09/23/we-never-thought-we-would-miss-google-classroom)). 학습곡선이 가파르고, 가격이 불투명하며, AI는 상위 티어에 묶였다. 2026년 유출은 한 플랫폼에 수천 기관이 몰린 **집중 리스크**도 드러냈다 ([SoftwareSeni](https://www.softwareseni.com/one-platform-8809-schools-and-the-lms-concentration-risk/)). 앞선 보고서가 짚었듯 Mastery Paths와 Outcomes가 서로 연동되지 않는 점도 한계다 ([Instructure Community](https://community.instructure.com/en/en/kb/articles/660914-how-do-i-use-mastery-paths-in-course-modules)).

**점유율, 사용자 수.** 북미 고등교육에서 등록생의 약 50%, 기관 수의 약 41%를 차지한다(2024년 말) ([OnEdTech](https://onedtech.philhillaa.com/p/state-of-higher-ed-lms-market-for-us-and-canada-year-end-2024-edition) 〔미검증: 스니펫〕). 2025년 봄 Edutechnica 집계에서는 처음으로 2~4위 합계를 넘어섰다 ([Edutechnica](https://edutechnica.com/2025/05/26/lms-data-spring-2025-updates/)). Instructure는 100개국 이상에서 학습자 약 2억 명을 주장한다 ([Utah Business](https://www.utahbusiness.com/press-releases/2024/11/14/kkr-dragoneer-acquire-instructure/) 〔업체 발표〕). 유출 보도에 나온 "50개국 8,809개 고객"이 실제 고객 수에 가장 가까운 독립 수치로 보인다 ([SoftwareSeni](https://www.softwareseni.com/one-platform-8809-schools-and-the-lms-concentration-risk/) 〔미검증〕).

#### LearningX (자이닉스)

**소개.** 자이닉스는 2000년에 설립된 서울 구로의 에듀테크 기업이다(직원 32명, 매출 약 92.9억 원) ([캐치](https://www.catch.co.kr/Comp/CompSummary/098882) 〔미검증: 기업정보 사이트〕). 2018년 국내 최초로 Canvas 오픈소스를 한국 대학 환경에 맞게 고친 **LearningX**를 출시했다 ([뉴스와이어](https://www.newswire.co.kr/newsRead.php?no=878421) 〔업체 보도자료〕). 핵심은 Canvas에 한국 대학 학사 규정용 모듈을 얹은 것이다. 동영상 진도율로 출결을 자동 판정하고, 오프라인 출결을 통합하고, 학사, 포털과 연동하며, 전용 앱 LearningX Student를 제공한다. 자이닉스와 Instructure의 공식 파트너 관계는 확인되지 않았다. Instructure는 2025년 6월 라이너스(Linus)를 한국 첫 공식 파트너로 삼아 직접 진출했다 ([더팀스](https://www.theteams.kr/news/detail/3483)).

**도입, 결제.** 가격은 공개되지 않았다. 서울대 eTL, 한양대 lms.hanyang.ac.kr처럼 대학마다 인스턴스가 따로 있는 것으로 보아, **대학별 구축형 또는 전용 호스팅에 연간 유지보수를 붙이는 모델**로 추정된다(조사자 추론). 이런 구조라면 Instructure 클라우드 침해의 직접 영향은 적었을 것으로 보이지만 확인하지는 못했다.

**교사 흐름.** 교수자는 주차별 동영상을 등록하고 출석, 지각 인정 기간과 인정 비율을 정한다. 인정 비율은 보통 재생시간의 95%이고 학교마다 다르다(서울여대는 90%). 기간 안에 비율을 채우면 '출석', 지각 인정 기간 안에 채우면 '지각', 마감까지 못 채우면 자동으로 '결석'이 된다 ([Xinics Confluence](https://xinics.atlassian.net/wiki/spaces/Xinicsleaningx/pages/638451892); [서울여대 매뉴얼](https://www.swwu.ac.kr/cmm/fms/previewFile.do?atchFileId=FILE_000000000027473srSVB&fileSn=0)). 교수자는 전체 평균 진도율과 학생별 진도율을 보고, [학습 인정] 버튼으로 출석을 수동 처리한다 ([공주대 퀵가이드](https://cde.kongju.ac.kr/sites/M02089/file/Xinics%20LearningX_02.pdf)). 한양대는 2024년 1학기부터 오프라인 출결 입력도 LMS로 통합했다 ([한양위키](https://hyu.wiki/HY-ON)). 나머지 흐름은 Canvas와 같다.

**학생, 학부모 흐름.** 학생은 LearningX Student 앱으로 동영상을 보며 진도를 채우고, 출결을 확인하고, 자료, 과제, 퀴즈, 토론에 참여하며, 푸시 알림을 받는다 ([App Store](https://apps.apple.com/us/app/learningx-student-%ED%95%99%EC%8A%B5%EC%9E%90-%EC%9A%A9/id1428254462)). 서울대는 **모바일에서 일부 수업의 진도가 반영되지 않을 수 있다**고 공식 안내한다 ([서울대 New eTL 퀵가이드](https://mse.snu.ac.kr/wp-content/uploads/2025/07/etl-%EB%A7%A4%EB%89%B4%EC%96%BCv6.pdf)). 대학 LMS라 학부모 기능은 없다.

**주요 기능, 강점, 약점.** Canvas 코어에 동영상 진도율, 온라인 출결 자동 판정, 오프라인 출결 통합, 학사, 포털 SSO, 한국어 현지화, 전용 앱이 더해진다. 강점은 한국 대학 학사 규정에 맞춘 출결이다. 고려대가 Blackboard에서 LearningX로 옮긴 이유로 "불안정한 모바일 환경, 출석 기능 부재, 해외 본사 응대 지연, 영어 UI"를 든 것과 정확히 맞물린다 ([고대신문](https://www.kunews.ac.kr/news/articleView.html?idxno=43101) 〔미검증: 스니펫〕). 약점은 출결 판정의 신뢰성(모바일 진도 미반영)이다. 국내 대학 LMS에서 반복되는 배속 재생 금지와 출석 오류 불만도 같은 축에 있다 ([전북대신문](http://www.jbpresscenter.com/news/articleView.html?idxno=500526), 제품명 불명).

**점유율, 사용자 수.** 2023년 무렵 "서울대 등 10개 이상 대학"이 쓴다는 보도가 유일한 총계다 ([고대신문](https://www.kunews.ac.kr/news/articleView.html?idxno=43101) 〔미검증〕). 공식 자료로 확인되는 도입처는 서울대(New eTL), 한양대(HY-ON, 2021년 1학기 전면 도입), 성균관대(i-Campus), 중앙대, 부산외대, 고려대(2025년 3월~), 영남대, 서울여대, 공주대로 최소 9곳이다. 나무위키 목록까지 합치면 15곳이 넘는다 〔미검증〕. 앞선 보고서는 HY-ON의 기반을 커뮤니티 자료로만 확인했는데, 새 노트에서 Xinics와 협력해 구축했다는 학내 위키 기록이 나왔다 ([한양위키](https://hyu.wiki/HY-ON)).

#### Moodle

**소개.** GPL 라이선스의 오픈소스 LMS로, 반년마다 새 버전을 낸다. 5.1(2025년 10월)에서는 교사가 강좌, 활동 단위로 AI를 켜고 끌 수 있게 됐다. 5.2(2026년 4월 20일)에서는 여러 채점자가 같은 제출물을 채점하는 다중 채점자 워크플로, 로그인, 대시보드 단순화, Google Gemini, Amazon Bedrock AI 공급자, React 기반 UI 도입이 들어갔다 ([Catalyst CA](https://www.catalyst-ca.net/blog/moodle-5-2-has-arrived-discover-whats-new) 〔미검증: 스니펫〕). 장기 지원판인 5.3 LTS는 2026년 10월 5일을 목표로 새 REST API, OAuth 2 인증, 다크 모드를 예고했는데 실제 출시는 확인하지 못했다 ([Moodle Docs 5.3](https://docs.moodle.org/503/en/New_features)). AI 서브시스템은 외부 AI 서비스에 연결하는 **Provider 플러그인**과 사용자 화면을 제공하는 **Placement 플러그인**을 분리한 구조다 ([moodledev.io](https://moodledev.io/docs/5.1/apis/plugintypes/ai)).

**도입, 결제.** 소프트웨어는 무료다. 비용은 호스팅과 운영에서 나온다. 기관이 직접 설치하거나, MoodleCloud(연간 선불, 사용자 수, 저장공간 구간제)를 쓰거나, 파트너와 구축 계약을 맺는다. MoodleCloud는 Starter(50명, 1GB)가 연 약 170달러(호주달러 230), Medium(500명, 20GB)이 연 약 1,210달러로 소개된다 ([MoodleCloud Pricing](https://www.moodlecloud.com/pricing/); [FreshLearn](https://freshlearn.com/blog/moodle-pricing) 〔미검증: 출처 간 가격 불일치〕).

**교사, 학생 흐름.** 교사는 강좌를 만들고 섹션(5.0부터 하위 섹션)에 활동, 자원(과제, 퀴즈, 포럼, 워크숍, H5P, SCORM)을 넣는다. 완료 조건과 접근 제한(Restrict access)을 걸고, 성적부와 역량, 배지로 결과를 관리한다 〔사전지식〕. 학생은 대시보드의 'My Courses'에서 강좌로 들어가 활동 페이지의 완료 상태를 확인하며 학습한다. 5.2에서 이 화면이 정리됐다 ([eLeDia](https://eledia.de/en/neu-in-moodle-5-2/) 〔미검증〕). 모바일은 공식 Moodle App을 쓴다 〔사전지식〕.

**강점, 약점.** 강점은 오픈소스, 플러그인 생태계, 맥락(Context)별로 역할을 주고 권한을 상속, 재정의하는 세분화된 권한 모델, AI 공급자를 고를 수 있다는 점이다. 약점은 UX다. LSU 교수자 설문에서 절반이 Moodle을 떠나고 싶어 했고 ([LSU Reveille](https://lsureveille.com/240738/news/a-future-without-moodle-half-of-lsus-faculty-are-unhappy-with-the-platform-survey-shows)), Brock대 조사에서는 레이아웃이 무질서하다는 평가가 나왔다 ([Brock](https://www.brocku.ca/pedagogical-innovation/wp-content/uploads/sites/53/Mission-LMS-Sandbox-Feedback-Survey-Results.pdf)).

**점유율, 사용자 수.** moodle.org 통계 스냅샷 기준 등록 사이트는 약 16만 1천 곳, 사용자는 약 4.1억 명이다(날짜 미상) ([moodle.org/stats](https://moodle.org/stats/) 〔업체 집계〕). Moodle은 2025년 12월 등록 사이트 사용자가 **5억 명을 넘었다**고 발표했다 ([Moodle News](https://moodle.com/news/500-million-users-on-registered-moodle-sites/) 〔업체 발표〕). 미등록 사이트가 많아 실제 규모는 더 크다. 북미 고등교육 등록생 점유율은 약 9%, 북미 K-12 기관 점유율은 약 7%이고 〔미검증〕, 유럽에서는 오랫동안 지배적이었다는 평가다.

#### 코스모스, 코스모스 LXP (유비온)

**소개.** 유비온은 2000년에 설립되어 2022년 11월 코스닥으로 이전 상장했다 ([이투데이](https://www.etoday.co.kr/news/view/2186449)). 2010년 Moodle LMS 사업을 시작했고, 2016년 학습관리에 역량관리, 상담관리, 진로, 취업 지원을 묶은 **코스모스**를 출시했다 ([이코노미스트](https://economist.co.kr/article/view/ecn202209230009)). 대학 LMS 매뉴얼 주소에 `/local/ubion/` 경로가 보이는데, Moodle의 local 플러그인 구조로 한국형 기능을 얹었다는 정황이다 ([GIST 매뉴얼](https://lms.gist.ac.kr/local/ubion/manual/contents/manual_f_e/mobileAppKo.pdf)). 2026학년도에는 AI 맞춤 학습경로와 실시간 번역을 내세운 학습경험플랫폼(LXP) **코스모스 LXP**로 전환을 시작했다. 1학기에 서울시립대, 강원대, 전북대 등 5개 대학이 운영을 시작했고, 2026년 7월 기준 8곳이 전환했다 ([이데일리](https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=02755206645386272); [치킨스탁](https://www.chickstockfi.com/analysis/229) 〔미검증〕).

**도입, 결제.** 대학별 구축형과, 중소 대학을 겨냥해 고도화 비용 부담을 없앤 **구독형 클라우드**를 함께 판다 ([이코노미스트](https://economist.co.kr/article/view/ecn202209230009)). 네이버클라우드는 유비온 등과 함께 2020년 50여 개, 2021년 90여 개 대학에 클라우드 LMS를 공급했다. 이 수치는 유비온만의 것은 아니다 ([디지털데일리](https://www.ddaily.co.kr/page/view/2021011012370792799)). 가격은 공개되지 않았다.

**교사, 학생 흐름.** Moodle 흐름 위에 **온라인출석부**가 있다. 교수자가 출석 기간과 범위를 정하면 동영상 시청 상태에 따라 출석이 자동 기록된다. 사유가 있는 결석자는 교수자가 '출석인정'으로 바꾸고, 출석부는 엑셀로 내려받는다. 온라인출석부를 쓰지 않는 강좌에서는 영상 길이 대비 시청 비율이 '학습진도'로만 표시된다 ([서울대 평생교육원 매뉴얼](https://enttc.snu.ac.kr/local/ubion/manual/contents/manual_f/6.AttendanceManagement.pdf)). 팀프로젝트와 학생관리 기능도 따로 있다 ([GIST 팀프로젝트 매뉴얼](https://lms.gist.ac.kr/local/ubion/manual/contents/manual_f/6.TeamProjectActivity.pdf)). 학생은 여러 대학이 함께 쓰는 단일 '코스모스' 앱에서 소속 대학을 골라 들어가는 것으로 보인다 ([App Store](https://apps.apple.com/KR/app/id1142523906)).

**강점, 약점.** 강점은 한국 대학의 학사 관행(출석, 진도, 상담, 역량, 취업)을 한 제품에 통합했고 국내 지원이 가능하다는 점이다. 이용자 불만을 정리한 공개 자료는 이번 조사에서 거의 찾지 못했다.

**점유율, 사용자 수.** 2022년 3월 120개 대학이 썼고 ([이코노미스트](https://economist.co.kr/article/view/ecn202209230009) 〔업체 발표〕), 2026년 7월 IR에서는 "국내 대학 130여 곳에 구축, 대학 LMS 점유율 1위"라고 밝혔다 ([치킨스탁](https://www.chickstockfi.com/analysis/229) 〔업체 발표, 미검증〕). 보도자료의 "160여 곳"은 대학과 기업, 기관을 합친 표현으로 보인다. 앞선 보고서가 인용한 "2020년 약 40개 대학"은 새 조사에서 재확인되지 않아 쓰지 않는다.

#### Blackboard (구 Anthology)

**소개.** 한때 대학 LMS의 대명사였던 Blackboard는 모회사 Anthology가 2025년 9월 29일 Chapter 11을 신청하면서 구조조정을 거쳤다. 학사 운영 사업은 Ellucian에, 학생 모집, 성공 사업은 Encoura에 팔았다. 2026년 2월 27일 회생계획이 발효돼 약 16억 달러의 차입금이 사라졌고, 3월 2일 부채 없는 'Blackboard'로 재출범했다 ([Davis Polk](https://www.davispolk.com/experience/anthology-chapter-11-restructuring); [Yahoo Finance](https://finance.yahoo.com/news/blackboard-formerly-anthology-emerges-debt-140000617.html)). 2026년 11월에는 공동창업자 Matthew Pittinsky가 CEO로 돌아왔다. 남은 제품은 Blackboard LMS(Learn Ultra), Ally(접근성 검사), Illuminate, Evaluate(강의평가)다 ([Campus Technology](https://campustechnology.com/articles/2026/11/10/matthew-pittinsky-returns-to-the-helm-at-blackboard.aspx)).

**도입, 결제.** 기관 연간 구독이고 공개 정가는 없다. 소유주는 채권단으로 바뀌었다(출자전환) ([CreditSights](https://know.creditsights.com/us-bankruptcy-anthology-chapter-11-bookend/)).

**교사, 학생 흐름.** Learn Ultra에서 교사는 하나의 Course Content 페이지 안에 학습 모듈, Documents, Tests/Assignments를 만든다. **AI Design Assistant**가 모듈 구조, 이미지, 시험 문항, 문제은행을 생성해 주는데, 강좌 편집 권한이 있는 역할만 쓸 수 있다 ([NDSU KB](https://kb.ndsu.edu/147043)). 2026년 2월 릴리스에서는 Documents용 AI 보조와 Microsoft Teams 회의 통합이 추가됐다 ([Southampton](https://elearn.soton.ac.uk/knowledge-base/blackboard-ultra-updates-february-2026/)). 학생은 Progress Tracking으로 진도를 보고 Blackboard 앱을 쓴다 ([BU](https://www.bu.edu/excellence/programs/academictech/blackboard/original-vs-ultra/)). 구 화면(Original Course View)은 대학마다 2026년 안에 지원을 끝내고 Ultra로 강제 전환하는 중이다 ([Rochester](https://tech.rochester.edu/blackboard-ultra-features/) 〔미검증: 벤더 공식 일정 미확인〕).

**강점, 약점.** 강점은 대형 기관 운영 경험과 Ally 같은 주변 제품이다. 약점은 교수자 만족도가 갈린다는 점이다. 한 대학 조사에서는 약 절반이 불만족했고 ([WPUNJ](https://itwiki.wpunj.edu/images/a/a4/The_Perception_and_Satisfaction_of_Using_Blackboard_Ultra-Faculty_Perspectives.pdf)), Original에서 Ultra로 넘어가며 일부 기능이 없어졌다 ([BU](https://www.bu.edu/excellence/programs/academictech/blackboard/original-vs-ultra/)). 한국에서는 고려대 이탈 사례가 국내 학사 규칙 미지원의 비용을 보여 준다.

**점유율, 사용자 수.** 북미 고등교육 등록생 기준 약 12%, 미국 기관 수 기준 약 15.7%로 하락 추세다 ([Cubite](https://cubite.io/blogs/lms-market-share-2026); [Axiomflow](https://axiomflow.app/blog/lms-distribution-us-higher-education) 〔미검증: 2차 분석〕). 재출범 뒤 전 세계 고객 수는 공개되지 않았다.

#### D2L Brightspace

**소개.** D2L은 캐나다 토론토증권거래소 상장사다. FY2026(2026년 1월 31일 종료) 기준으로 **고객 1,500곳 이상, 사용자 2,100만 명 이상, 40개국 이상**에서 총매출 2억 1,750만 달러를 냈다 ([Barchart](https://www.barchart.com/story/news/1101224/d2l-inc-announces-fourth-quarter-and-fiscal-2026-financial-results)). AI 제품군 **Lumi**는 Chat, Feedback, 강좌 맥락을 아는 학습자 도우미 Tutor, Quiz, Ideas, Summary, Remix, 여러 단계의 관리, 교수 작업을 대화로 처리하는 Assistant(베타)로 이뤄진다 ([D2L Community](https://community.d2l.com/brightspace-pt-BR/discussion/8132/brightspace-release-notes-september-2025-lumi-expands); [D2L 뉴스룸](https://www.d2l.com/newsroom/new-d2l-lumi-assistant-beta-helps-simplify-complex-administrative-and-instructional-workflows/)).

**도입, 결제.** 기관 연간 구독이다. 매출의 약 91%(1억 9,840만 달러)가 구독, 지원 매출이다. Lumi는 별도 연간반복매출(ARR, 연말 350만 달러 이상)로 집계되는 애드온이다 ([Barchart](https://www.barchart.com/story/news/1101224/d2l-inc-announces-fourth-quarter-and-fiscal-2026-financial-results)).

**교사, 학생 흐름.** 교사는 Content(모듈, 토픽)를 짜고 Assignments, Quizzes, Rubrics를 붙인 뒤, **Release Conditions**(조건을 채우면 공개)와 **Intelligent Agents**(미접속 같은 조건이 생기면 자동 이메일 발송)로 개입을 자동화한다 ([D2L What's New](https://www.d2l.com/whats-new)). 학생은 웹과 Pulse 앱을 쓴다. 2026년 상반기부터 앱에서 한 강좌 방문도 즉시 백엔드에 기록되어 자동 알림 규칙에 반영된다 ([D2L What's New](https://www.d2l.com/whats-new)).

**강점, 약점.** 강점은 역량, 성과 기반 교육, 자동 개입 규칙, AI의 깊이다. 교수자 평가도 대체로 좋아서 Brock대는 직관적이라고 평가했고, George Mason대는 대다수가 기존 Blackboard보다 높게 평가했다 ([Brock](https://www.brocku.ca/pedagogical-innovation/wp-content/uploads/sites/53/Mission-LMS-Sandbox-Feedback-Survey-Results.pdf); [GMU](https://lms.gmu.edu/wp-content/uploads/2023/11/LMS-Sandbox-Testing-Survey.pdf)). 약점은 Cornell 평가에서 지적된 강좌 구축 부담과 특히 불편한 성적부다 ([Cornell](https://it.cornell.edu/sites/default/files/Academic%20LMS%20Evaluation/Cornell%27s%20Academic%20LMS%20Evaluation%20Report_0.pdf)). 사업 측면에서는 미국 K-12 이탈이 늘어 순매출유지율이 100.9%로 떨어졌다 ([Barchart](https://www.barchart.com/story/news/1101224/d2l-inc-announces-fourth-quarter-and-fiscal-2026-financial-results)).

**점유율, 사용자 수.** 북미 고등교육 등록생 기준 약 20%로 Blackboard를 앞질렀고, 북미 K-12 기관 기준으로는 약 2%다 〔미검증〕.

### 한국 공공형: 국가 LMS는 닫히고 교육청 허브가 남았다

#### e학습터 (KERIS) — 2026년 2월 28일 종료

**소개.** KERIS가 운영한 초중 중심의 공공 LMS로 에듀넷과 도메인을 공유했다. 2020년 원격수업의 한 축이었고, 2020년 12월 화상수업 기능을 붙였다 ([한국일보](https://www.hankookilbo.com/News/Read/A2020120610530004817)). **2026년 2월 28일 00시에 서비스를 종료했다.** 화상수업은 2025년 12월 31일 먼저 끝났다 ([나무위키](https://namu.wiki/w/e%ED%95%99%EC%8A%B5%ED%84%B0) 〔미검증〕). 종료 뒤 자료는 복구할 수 없다 ([대전상지초 안내](https://djsangjies.djsch.kr/boardCnts/view.do?m=0201&boardID=47650&boardSeq=9527950&lev=0&action=view)). 네이버 웨일팀이 콘텐츠 일부를 웨일 클래스에 싣기로 했다는 기록이 있다 ([위키백과](https://ko.wikipedia.org/wiki/E%ED%95%99%EC%8A%B5%ED%84%B0) 〔미검증〕).

**도입, 결제.** 학교, 교사, 학생에게 무료였고 국가 예산으로 운영됐다. 개발비 약 35억 원이라는 국회의원 발언이 보도됐다 〔미검증: 기사 URL 미특정〕.

**교사 흐름.** 교사는 사이버 학급을 열고, 엑셀 양식으로 학생 계정을 일괄 생성하거나 가입한 학생을 승인했다 ([경기 교사온](https://sites.google.com/ssem.re.kr/teacheron/%EC%98%A8%EB%9D%BC%EC%9D%B8-%ED%95%99%EA%B8%89-%EA%B4%80%EB%A6%AC/e%ED%95%99%EC%8A%B5%ED%84%B0)). 이어 국가 무료 교과 콘텐츠와 직접 올린 영상, 문서로 강좌, 차시를 짜고, 과제, 형성평가를 낸 뒤, '학습현황'에서 차시별 진도율, 학습시간을 확인했다. 마지막으로 공지를 보냈다(세부 메뉴는 〔사전지식〕).

**학생, 학부모 흐름.** 학생은 에듀넷 계정으로 로그인해 마이페이지에서 진도율과 과제 현황을 보고 제출했다 ([doonamu](https://doonamu.kr/sejong-e-learning-edu-net/) 〔미검증: 2차 블로그〕). 영상을 봐도 진도가 저장되지 않거나 창을 닫으면 초기화되는 버그가 보고됐다 〔미검증: 나무위키〕. 학부모 전용 기능은 없었다.

**강점, 약점.** 무료이고 국가 콘텐츠를 쓸 수 있으며 학적 기반 계정이라는 점이 강점이었다. 약점은 피크 장애였다. 2020년 3월 31일 서버가 "먹통"이었고 당시 수용량은 약 50만 명이었다 ([UPI뉴스](http://upinews.kr/newsView/upi202003310090)). 교사들은 "쓰라더니 먹통"이라고 반발했다 ([한국교육신문](https://www.hangyo.com/mobile/article.html?no=93185)). 종료 자체가 가장 큰 교훈이다. **정책이 바뀌면 플랫폼과 교사의 수업 자료가 함께 사라진다.**

**점유율, 사용자 수.** 2020년 4월 14일 일일 이용자 88만 8천 명, 4월 16일 오전 9시 동시접속 66만 4천 명을 기록했다 ([ZDNet Korea](https://zdnet.co.kr/view/?no=20200417174438); [전자신문](https://www.etnews.com/20200416000230)). 종료 직전 이용 규모는 찾지 못했다.

#### EBS 온라인클래스 (EBS) — 종료 추정, 후속은 AI이솦

**소개.** EBS가 운영한 초중고 대상 LMS다. 2020년 4월 300만 명이 동시접속할 수 있게 서버를 늘렸고 ([한국경제](https://www.hankyung.com/society/article/202004071727Y)), 2021년 2월 8일 'NEW 온라인클래스'로 개편했다 ([EBS 온라인클래스](https://oc.ebssw.kr/)). **현재 상태는 확정되지 않았다.** 나무위키 정보상자에는 "서비스 종료 2026년 1월 1일"로 적혀 있고, 학교 학급 사이트에는 "(구)EBS 온라인클래스 서비스 종료 및 콘텐츠 다운로드 안내" 공지가 있다 ([나무위키](https://namu.wiki/w/EBS%20%EC%98%A8%EB%9D%BC%EC%9D%B8%20%ED%81%B4%EB%9E%98%EC%8A%A4); [학급 사이트](https://hoc9.ebssw.kr/shinmyung1/hmpg/hmpgAlctcrListView.do?menuSn=374040) 〔미검증: 스니펫, EBS 공식 공지 미확인〕). 같은 시기 EBS 초등온도 2026년 4월 17일 종료됐다 ([EBS 초등온](https://on.ebs.co.kr/?menu_id=3023)). EBS의 새 중심은 2026년 11월 26일 개통한 **AI이솦**이다. 생성형 AI 5종(ChatGPT, Gemini, Claude, EXAONE, Solar) 실습, AI 역량 진단, 학습관리, RAG 챗봇, 클래스 개설, 참여 기능을 무료로 제공한다 ([ZDNet Korea](https://zdnet.co.kr/view/?no=20261126102309); [인공지능신문](https://www.aitimes.kr/news/articleView.html?idxno=42900)).

**도입, 결제.** 무료(공공)였다.

**교사, 학생 흐름.** 학교별 서브도메인(oc1~oc50.ebssw.kr 등)에 학급 홈페이지를 두고, 학급방, 강좌, 강의를 열어 'EBS 초등 만점왕 과학 5-1' 같은 EBS 강좌를 불러와 썼다 ([oc50 예시](https://oc50.ebssw.kr/a505/hmpg/hmpgAlctcrDetailView.do?menuSn=209440&alctcrSn=97462)). 초대코드로 학생 가입을 승인하고, 퀴즈, 과제를 붙이고, 완강 여부를 확인하는 흐름이었다 〔사전지식〕. 2021년 개편 직후에는 완강 표시 오류가 보고됐다 〔미검증: 나무위키〕.

**강점, 약점, 사용자 수.** 강점은 EBS 방송, 교재 콘텐츠를 바로 학급에 붙일 수 있다는 점이었다. 저작권 문제로 e학습터와의 콘텐츠 공유를 중단한 일도 있었다 ([에듀인뉴스](https://www.eduinnews.co.kr/news/articleView.html?idxno=29568)). 2020년 4월 16일 동시접속 67만 5천 명, 온라인 개학 첫날 실제 수업 참여 66만 9,976명을 기록했다 ([전자신문](https://www.etnews.com/20200416000230); [대학저널](http://www.dhnews.co.kr/news/articleView.html?idxno=121066)).

#### 시도교육청 플랫폼: 경기 하이러닝, 서울 SEN스쿨, 인천 AIEP, 부산 펜즈

**소개.** 시도교육청 플랫폼은 세 갈래다. **경기 하이러닝**(KT, 2023~)은 AI 진단, 맞춤학습과 AI 수업 설계 보조가 붙은 LMS형이다 ([경기도교육청 기본계획 PDF](https://www.goe.go.kr/resource/old/BBSMSTR_000000000126/BBS_202502140536074440.pdf)). **11개 시도 공동 'AI 맞춤형 교수학습 플랫폼'**은 서울이 주관하고 한국지능정보사회진흥원(NIA)이 개발했다. 서울에서는 SEN스쿨, 인천에서는 AIEP라는 이름으로 운영되며, 빅테크, 에듀테크 통합 로그인과 학습데이터 분석이 중심이다 ([메트로서울](https://www.metroseoul.co.kr/article/20231121500310); [교육언론 창](https://www.educhang.co.kr/news/articleView.html?idxno=9971)). **부산 펜즈(PENZ)**는 2026년 9월 1일 부산 학생, 교직원 33만 명을 대상으로 개통한 클라우드, AI 서비스 통합 로그인 플랫폼이다 ([LG헬로비전](http://news.lghellovision.net/news/articleView.html?idxno=553126)). 하이러닝은 2026년 6월 교육감이 바뀐 뒤 '358억 특혜 의혹'으로 감사를 받고 있다. 10월 14일 국정감사에서 교육감은 "위법이 드러나면 수사 의뢰"하겠다고 답했지만, 존폐는 아직 정해지지 않았다 ([이데일리](https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=02463286645483032); [교육플러스](https://www.edpl.co.kr/news/articleView.html?idxno=21769)).

**도입, 결제.** 학교, 교사, 학생에게는 모두 무료이고 교육청 예산으로 운영된다. 하이러닝은 KT 서비스를 구독하는 SaaS 방식이다. 2023년 개발비 46억 원에 운영비가 2024년 86억, 2025년 91억, 2026년 135억 원으로 늘어 **4년간 약 358억 원**이 들었다 ([이데일리](https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=02463286645483032)). 다만 "359억 원 이상", "385억 원" 같은 다른 집계도 있다 ([누리일보](https://www.nuriilbo.com/news/article.html?no=941247); [시사프리즘](https://www.giprism.com/news/articleView.html?idxno=12899) 〔미검증: 수치 충돌〕). 서울은 공동 구축으로 3년간 약 250억 원을 아낀다고 추산했다 ([서울시교육청](https://enews.sen.go.kr/news/view.do?bbsSn=185067&step1=3&step2=1)). 펜즈와 AIEP는 유료 AI, 에듀테크를 교육청이 일괄 구매해 학생, 교원에게 무상으로 준다 ([베타뉴스](https://www.betanews.net/article/view/beta202607280008); [교육언론 창](https://www.educhang.co.kr/news/articleView.html?idxno=9971)). 가입은 거의 모두 세 단계다. **교육디지털원패스 가입 → 교육청 포털 회원가입, 계정 연동 → 승인된 외부 서비스(구글, MS, 어도비, 캔바 등)에 SSO로 접속** ([더쎈뉴스](https://www.mhns.co.kr/news/articleView.html?idxno=758298)).

**교사 흐름.** 하이러닝 교사는 AI 보조교사로 수업을 설계한다. 2025년 4월부터 수업설계안 복제, 공유, AI 논술 문항 생성, 루브릭 구성을 쓸 수 있고, 2026년 5월 개편으로 통합 학습창 리허설(수업 전 미리보기)과 수업설계안 바로 쓰기가 생겼다. **모든 학습 과정은 xAPI 표준으로 LRS에 쌓여** 학습이력 기반 피드백에 쓰인다 ([경기일보](https://www.kyeonggi.com/article/20250408580181); [네이트뉴스](https://m.news.nate.com/view/20260514n27727)). SEN스쿨, AIEP, 펜즈는 수업 운영보다 외부 서비스 진입과 데이터 분석에 초점을 둔다. 자체 과제, 평가 기능이 있는지는 확인하지 못했다.

**학생, 학부모 흐름.** 하이러닝 학생은 2026년 5월 도입된 **QR 간편 로그인**으로 들어와 AI 진단과 맞춤 학습을 한다. AIEP 학생은 연계된 문항 서비스로 스스로 문제를 풀고, 펜즈 학생은 한 번 인증한 뒤 외부 도구를 쓴다 ([네이트뉴스](https://m.news.nate.com/view/20260514n27727); [교육언론 창](https://www.educhang.co.kr/news/articleView.html?idxno=9971)). 학부모 기능은 확인되지 않는다.

**강점, 약점.** 강점은 무료, 학적 기반 신원, 교육청 보안 심의를 통과했다는 점이다. 하이러닝 교육청 만족도 조사에서는 교사 1,425명 중 83%, 학생 3,317명 중 88%가 만족했다 ([서울신문](https://m.go.seoul.co.kr/news/publicnews/local_govern/kyungki_do/2025/11/19/20251119500017)). 그러나 경기교사노조가 교사 4,362명을 조사한 결과 **88%가 '거의 사용하지 않는다', 76%가 '가입에 강제성이 있었다'**고 답했다. 현장의 불만은 "자꾸 끊기고 콘텐츠도 부실"하다는 것이다 ([인천일보](https://www.incheonilbo.com/news/articleView.html?idxno=1294525); [다음](https://v.daum.net/v/20250630202845646?f=p) 〔미검증: 스니펫〕). 서울이 40억 원을 들인 원격수업 플랫폼 '뉴쌤'도 쓰이지 않았다 ([핀포인트뉴스](https://www.pinpointnews.co.kr/news/articleView.html?idxno=74050)).

**점유율, 사용자 수.** 하이러닝은 2025년 4월 기준 2,640개교에서 학생 86만여 명, 교사 6만 7천여 명이 활용했다고 교육청이 발표했다 〔업체(교육청) 발표〕. 일평균 접속은 약 8만 5천 명, 최대 동시접속은 약 10만 5천 명이다 ([이데일리](https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=02463286645483032)). SEN스쿨은 정식 운영 약 3개월 만에 가입자 40만 명을 넘었다 ([에듀프레스](https://www.edupress.kr/news/articleView.html?idxno=30300) 〔미검증: 스니펫〕). 펜즈는 개통 열흘 만에 가입자 1만 명, 누적 접속 20만 건을 기록했다. 대상 33만 명의 약 3%다 ([대한민국교육신문](https://www.kedupress.com/news/article.html?no=504123)).

### 한국 민간형: 소통 앱, 수업 도구, AI 코스웨어가 따로 논다

한국 민간 서비스 가운데 혼자서 LMS의 전 과정을 덮는 곳은 없다. 학부모 소통과 행정은 하이클래스, 아이엠스쿨, 클래스123, 수업 중 활동은 띵커벨, AI 진단, 맞춤학습은 클래스팅 AI, 교과 반복학습은 클래스카드가 맡는다. 교사는 이것들을 겹쳐 쓴다.

#### 클래스팅 / 클래스팅 AI (㈜씨티)

**소개.** 2012년 "교사 간의 즐겁고 안전한 소통 공간"으로 출발했다. 초기 핵심은 교사 전달사항을 학부모가 스마트폰으로 받는 알림장이었다 ([뉴스토마토](https://newstomato.com/ReadNews.aspx?no=658842)). 대표는 서비스를 "SNS 뉴스피드와 LMS를 결합한 형태"로 설명한다 ([아주경제](https://www.ajunews.com/view/20210406110319728)). 2022년 AI 구독 서비스를 내면서 학교 단위로 유료 구독하는 AI 코스웨어 기업으로 바뀌었다. 누적 투자는 371억 원, 임직원은 44명이다 ([포브스코리아](https://www.forbeskorea.co.kr/news/articleView.html?idxno=401704)). 2026년 라인업은 맞춤 학습 **러닝**, 생성형 AI 실습 **샌드박스**, 서, 논술형 평가 **라이팅**이다 ([클래스팅 블로그](https://blog.classting.com/2026-ai-jungjeomhaggyo-dijiteolseondohaggyoreul-wihan-keulraeseuting-ai-sinjepum-3jong/) 〔업체 발표〕).

**도입, 결제.** 기본 학급 운영 기능은 무료이고 AI 기능은 학교 단위 라이선스로 판다. 학교 예산으로 바로 살 수 있는 조달몰인 **학교장터(S2B)**에 등록돼 있고, 무료 체험을 신청하면 학교 맞춤 체험 계정을 받는다 ([클래스팅 AI 소개](https://intro.ai.classting.com/)). 디지털서비스 이용지원시스템에 등록된 단가는 학생 1인 월 기준 수학 10,000원, 과학, 사회 각 5,000원, 세 과목 패키지 18,000원이다(게시 시점 미확인) ([디지털서비스 이용지원시스템](https://m.digitalmarket.kr/m/service/detail.do?s=SAS-3-04-11245)). 2025년 5월 대량, 장기 도입 프로모션에서는 1인 3,300원까지 내려갔다 〔업체 발표〕.

**교사 흐름.** 교사는 클래스를 열고 알림장, 자료를 게시한 뒤 AI 진단평가를 배부한다. 진단평가는 트랜스포머 기반 지식추적(학생이 어떤 개념을 아는지 확률로 추정하는 모델)을 쓴다. 이어 맞춤 학습을 배정하고 결과 리포트를 본다 ([벤처스퀘어](https://www.venturesquare.net/954376/); [App Store](https://apps.apple.com/KR/app/id510033756)). 무료 기본 기능으로는 클래스 개설, AI 평가 배부, 과제 자동채점, 자료실, 채팅, 무료 통화가 소개된다 ([비즈니스리포트](http://www.businessreport.kr/news/articleView.html?idxno=46940)). 클래스 초대 절차(코드, QR, 학교 일괄 계정)는 확인하지 못했다.

**학생, 학부모 흐름.** 학생은 계정으로 로그인해 AI 러닝으로 개인 맞춤 학습을 한다. 학부모는 알림장을 받는다. AI 학습 리포트를 학부모가 볼 수 있는지는 확인되지 않았다.

**강점, 약점.** 강점은 학교장터 즉시 구매와 학교 단위 전원 이용이다. 약점은 가격이 불투명하다는 점이다. 정가가 공개되지 않아 "문의 기반"이고, 조달 단가, S2B 표시가, 프로모션가가 제각각이다 ([moket.kr](https://www.moket.kr/tools/classting)).

**점유율, 사용자 수.** 누적 가입자 890만 명을 내세운다 ([비즈니스리포트](http://www.businessreport.kr/news/articleView.html?idxno=46940) 〔업체 발표〕). AI 월 구독 학교는 2024년 말 무렵 2,500곳을 넘었다고 보도됐다 ([헬로티](https://www.hellot.net/news/article.html?no=96422)). 2026년 자사 블로그는 **"유료 4,600개교 이상, 학생 79만 명 이상"**을 주장한다. 하지만 자사 채널 안에서도 4,100곳, 3,000여 곳으로 엇갈리고 독립 검증도 없다 ([클래스팅 블로그](https://blog.classting.com/ai-focus-school/) 〔업체 발표〕). 학생 79만 명을 4,600개교로 나누면 학교당 약 170명이다. 학교 전체가 아니라 일부 학년, 과목 단위로 사는 경우가 많다는 뜻으로 읽힌다(조사자 추론).

#### 하이클래스 (아이스크림미디어)

**소개.** 초등교사 출신 창업자가 세운 아이스크림미디어가 2020년 2월 출시한 학급, 학교 소통 앱으로, "교육계 카카오톡"으로 불렸다 ([전자신문](https://m.etnews.com/20210423000055)). 2026년 2월 중등 시간표 프로그램(교과별 시수 관리)과 문자 서비스(학생별 정보 자동입력 '메일머지', 다국어 번역)를 내놓으며 초중고 학교 관리 시스템으로 넓히고 있다 ([아시아경제](https://www.asiae.co.kr/article/2026021007492188565)). 2026년 기준 AI 기능 출시 보도는 찾지 못했다.

**도입, 결제.** 교사 개인과 개별 학교는 무료다. 교육청 산하 시스템으로 도입할 때만 연간 라이선스를 산다 ([하이클래스](https://www.hiclass.net/)). 교사는 아이스크림 아이디로, 학부모는 SNS 간편가입으로 들어온다 ([App Store](https://apps.apple.com/KR/app/id1472488819)).

**교사, 학부모 흐름.** 교사의 흐름은 다음과 같다. 알림장을 보내고, **가정통신문**(학교의 공식 안내문)을 배부해 모바일로 확인받고 전자서명으로 회신을 받는다. 설문, 신청(상담, 방과후, 추첨)을 받아 통계를 내고 출력한다. 출결(결석, 지각, 조퇴, 외출)을 관리하고, 수행평가 과제를 받아 개별 피드백을 준다 ([App Store](https://apps.apple.com/KR/app/id1472488819)). 학부모는 같은 앱에서 알림장, 가정통신문을 받고, 서명, 설문, 상담 신청을 하고, 출결을 확인한다.

**강점, 약점, 사용자 수.** 강점은 교사, 학교 무료와 학교 행정 흐름(회신 수합, 전자서명)이다. **MAU 435만 명 이상, 전국 초등학교 도입률 약 95% 이상**을 발표했다(2026년 2월) ([한스경제](http://www.hansbiz.co.kr/news/articleView.html?idxno=816578) 〔업체 발표〕). 학습 기능(퀴즈, 성적부, AI)은 약하고, 이 부분은 같은 회사의 띵커벨 등이 맡는 번들 구조로 보인다(조사자 추론).

#### 아이엠스쿨 (NHN에듀)

학교 공지를 학부모에게 전하는 무료 알림 앱으로, 하이클래스와 '학부모 필수앱' 자리를 다툰다 ([ZDNet Korea](https://zdnet.co.kr/view/?no=20230614174303)). 앱은 학부모에게 무료이고, 수익은 문자, 단말 같은 부가서비스에서 나오는 것으로 보인다(조사자 추론). 2024년 5월 아이알리미 단말과 연동해 등, 하교 알림을 붙였다. 당시 누적 회원 650만 명, 연동 학교 약 12,400곳이었다 ([NHN 인사이드](https://inside.nhn.com/news/593) 〔업체 발표〕). 2026년 보도는 약 1만 2,000개교, 사용자 700만 명이다 ([포브스코리아](https://www.forbeskorea.co.kr/news/articleView.html?idxno=401704) 〔업체 발표〕). 교사 흐름은 공지 발송이 중심이고, 학습 기능은 확인되지 않는다.

#### 띵커벨 (아이스크림미디어)

아이스크림 생태계의 수업 활동 도구로 퀴즈, 토의토론, 보드, 워크시트, 게임 다섯 가지 서비스를 제공한다 ([쌤블로그](https://sblog.i-scream.co.kr/thinkerbell/16541)). 교사는 활동을 직접 만들거나 공유 자료를 가져와 방 번호(접속 코드)를 공개한다. **학생은 회원가입 없이 코드로 들어와 참여**하고, 교사는 결과를 확인한다. 교사 무료회원도 다섯 서비스를 모두 쓸 수 있지만 참여 인원은 50명까지로 제한된다. 2026년 7월에는 학교 단체 요금제를 없애고 **교사가 각자 사는 학기 이용권**으로 바꿨다. 이전에는 대표 교사만 결제할 수 있어 불편했기 때문이다. 이용권 금액은 확인하지 못했다 ([쌤블로그](https://sblog.i-scream.co.kr/thinkerbell/16541)). 교육부 '2023 에듀테크 수업 활용 가이드북'에 활용 사례가 실렸다 ([교육부 PDF](https://kr.object.ncloudstorage.com/moe/product-usecase/68f8614b34306899b6a12b35_2023%20%EC%97%90%EB%93%80%ED%85%8C%ED%81%AC%20%EC%88%98%EC%97%85%20%ED%99%9C%EC%9A%A9%20%EA%B0%80%EC%9D%B4%EB%93%9C%EB%B6%81_%EB%9D%B5%EC%BB%A4%EB%B2%A8.pdf)). 이용자 수는 공개되지 않았다. 강점은 무가입 참여와 게임형 활동이고, 약점은 무료 인원 제한이다.

#### 클래스카드 (㈜클래스카드)

중등 영어 단어 암기 중심의 교과 특화 도구로 "영어쌤 1/3이 선택한 스마트 단어장"을 표방한다 ([App Store](https://apps.apple.com/KR/app/id1176435331) 〔업체 발표〕). 교사가 단어 세트를 만들어 배포하면 학생은 그 세트로 암기하고, 자동 출제된 시험을 집에서도 본다. 교사는 학습 기록 리포트로 결과를 확인한다. 스피킹 자동평가, 주관식 자동채점, AI 학습자료 생성, 게임형 '배틀'도 있다 ([classcard.net](https://www.classcard.net/)). 무료 가입으로는 학생 5명까지 쓸 수 있다. Pro는 기본요금에 학생 1인당 월 1,400원이 붙는 좌석 과금으로, 학생 10명이면 월 28,000원이다. 다만 같은 회사의 다른 페이지에는 42,000원으로 적혀 있어 충돌한다 ([classcard.net 가격](https://www.classcard.net/Home/price); [battle.classcard.net](https://battle.classcard.net/)). 교사 개인 결제와 학교 구매대행(스쿨오더)이 모두 가능하다 ([스쿨오더](https://schoolorder.kr/store/classcard-pro)). 학교, 학생 수는 공개되지 않았다.

#### 클래스123 (현 NHN에듀 표기)

2014년 브레이브팝스컴퍼니가 만든 학생 행동관리(칭찬) 도구로, 지금은 앱스토어에 NHN Edu가 운영사로 표기된다 ([The Bridge](https://thebridge.jp/2014/12/class123-expands-to-japan); [App Store](https://apps.apple.com/us/app/id931723764)). 무료 학급경영 도구다. 교사는 학생에게 칭찬 점수로 즉시 피드백을 주고, 개인, 학급 목표를 정하고, 읽음 확인이 되는 알림장과 사진, 영상 학급 소식을 올린다. 학부모는 교사가 준 접속 코드로 무료 앱에 들어와 소식과 피드백을 보고, 집에서의 긍정 행동을 주 1회 교사에게 공유한다. 리뷰에는 새 메시지 실시간 알림이 없다는 불만과, 일부 기능이 데스크톱 전용이라는 지적이 있다 ([App Store Teacher](https://apps.apple.com/us/app/id935566783); [App Store Parent](https://apps.apple.com/us/app/id931723764)). 사용자 규모는 "전국 초등교사 5만여 명"과 "국내외 교사 10만 명 이상"이 함께 돌아다닌다 ([THE VC](https://thevc.kr/bravepopscompany) 〔업체 발표, 충돌〕).

### 해외 K-12 특화형: 학군 LMS, 초등 포트폴리오, 학급 문화, 카드형 사고

#### Schoology (PowerSchool)

**소개.** 미국 학군(district) 단위로 쓰는 정식 LMS로, SIS 시장의 강자 PowerSchool 산하에 있다. PowerSchool은 2024년 Bain Capital에 56억 달러에 인수됐다 ([TechCrunch](https://techcrunch.com/2025/01/08/edtech-giant-powerschool-says-hackers-accessed-personal-data-of-students-and-teachers/)). 2024년 12월 해커가 탈취한 자격증명 하나로 PowerSchool 고객지원 포털에 들어가 학교 데이터에 접근했다. 2026년 3월 캘리포니아 연방법원은 PowerSchool과 Bain의 소송 기각 신청을 대부분 받아들이지 않았다 ([Bloomberg Government](https://news.bgov.com/ip-law/bain-struggles-to-dismiss-powerschool-user-data-breach-claims)). 피해 규모는 수천만 명으로 보도되지만 출처마다 다르다 〔미검증〕. 2026년 Schoology 자체 유출 보도는 없다.

**도입, 결제.** 개인 교사용 Basic은 무료이고, 학군용 Enterprise(고급 분석, 보안, 학군 전체 배포)는 맞춤 견적이다 ([SaaSworthy](https://www.saasworthy.com/product/schoology/pricing)).

**교사, 학생, 학부모 흐름.** 학군 SIS에서 코스가 자동으로 만들어진다. 교사가 폴더, 과제, 토론, 평가를 올리고 루브릭, 숙달도(Mastery)로 채점하면, 성적부가 PowerSchool SIS로 동기화된다. 학생은 대개 학군 SSO(Google, Microsoft, Clever)로 들어오고, 보호자는 Parent access code로 자녀 계정을 연결해 과제와 성적을 본다 〔사전지식: 노트 미검증〕.

**강점, 약점, 점유율.** 강점은 학군 단위 관리와 SIS 성적 연동이다. Capterra 약 2,390건 리뷰 평균 4.6점이다 ([Capterra](https://www.capterra.com/p/128481/Schoology/)). 약점으로는 낡고 복잡한 UI, 고르지 않은 통합, 사용이 몰릴 때의 성능 저하가 꼽힌다 ([Toolradar](https://toolradar.com/tools/schoology)). 모회사 유출이 신뢰 문제를 키웠다. ListEdTech 2026년 5월 기준 미국 K-12 LMS 기관 점유율은 **19%로 3위**이고, 2017년 15%에서 올랐다 ([ListEdTech](https://listedtech.com/blog/k-12-lms-market-update-insights-may-2026/) 〔미검증: 스니펫〕).

#### Seesaw

**소개.** 스스로를 "Elementary Learning Experience Platform"이라고 소개하는 K-5(초등) 포트폴리오, 학습 플랫폼이다 ([Seesaw](https://seesaw.com/)). AI는 학생 화면이 아니라 교사용 **Teacher AI Hub**에 모았다. 자료나 주제를 넣으면 활동, 워크시트, 퀴즈를 만드는 AI Wizard와, 가정에 보낼 메시지를 다듬는 Messages Assistant가 있다 ([Seesaw Product Updates 2025](https://help.seesaw.me/hc/en-gb/articles/33374920934285-Seesaw-Product-Updates-2025)). 2026년 8월 5일에는 교사 루브릭으로 서술형 응답을 AI가 채점하는 "Show What You Know"를 내놓았다 ([KDH News 보도자료](https://kdhnews.com/online_features/press_releases/seesaw-launches-ai-powered-assessment-experience-to-help-schools-turn-student-thinking-into-actionable-insight/article_63c8e4d5-eb9b-5f47-9a2c-a2a46cdc7151.html) 〔업체 발표〕).

**도입, 결제.** 2026년 6월 30일부터 무료 Starter가 크게 줄었다. 활성 학급은 10개에서 **1개**로, 학급당 학생은 100명에서 **35명**으로, 교사는 2명에서 1명으로, 라이브러리 활동은 100개에서 35개로 줄었다. 기존 학생 작품은 지워지지 않는다. 유료 **Seesaw for Schools**는 재학생 수로 과금하며 **최저 2,500달러**부터다. 모든 교사, 관리자와 무제한 학급이 포함되고, 학급당 교사는 최대 30명이다 ([Seesaw](https://seesaw.com/pricing-packages/free-changes/); [Seesaw Help](https://help.seesaw.me/hc/en-us/articles/28238188511117)). 미국 버몬트, 뉴햄프셔 구매 컨소시엄의 2026~27년 단가는 학생당 7.75달러, 8.60달러이고, 2년 약정이면 7.50달러, 8.25달러다 ([ACTEM](https://actem.wildapricot.org/seesaw)).

**교사 흐름.** 교사가 라이브러리 활동을 가져오거나 직접 만들어 학급, 그룹, 개인에게 배정한다. 학생이 사진, 그리기, 녹음, 영상으로 응답하면 교사가 하나씩 또는 'Approve All'로 승인하고, 승인된 작품만 학생 저널과 가족 앱에 공개된다 ([교사 가이드 PDF](https://static1.squarespace.com/static/55a6e4bde4b0b0ebce635c9d/t/5e8b56a584928b236d7476e7/1586189994577/Remote+Learning+-+Teachers+Already+Using+Seesaw.pdf); 현행 UI는 〔사전지식〕).

**학생, 학부모 흐름.** 저학년 로그인 설계가 가장 정교하다. **학교에서는 학급 QR 코드, 집에서는 학생별 16자리 Home Learning Code(1년 유효)로 로그인**한다. 가족은 Family QR을 스캔하면 교사 승인 없이 바로 자녀 저널에 연결되고, 초대장은 여러 언어로 번역된다 ([Seesaw Help: Codes](https://help.seesaw.me/hc/en-us/articles/4424230271501-Seesaw-Codes); [Seesaw Help: Home Learning Codes](https://help.seesaw.me/hc/en-gb/articles/360045960531)). 가족 앱에서는 교사와 1:1 메시지를 주고받으며 번역 기능을 쓴다 ([App Store](https://apps.apple.com/us/app/seesaw-parent-and-family/id930565469)). 앞선 보고서에 따르면 Seesaw는 학생이 생성형 AI에 직접 접근하지 못하게 막는다 ([Seesaw](https://seesaw.com/features/ai-enhanced-instruction) 〔업체 자료〕).

**강점, 약점, 점유율.** 강점은 저학년이 쓸 수 있는 멀티모달 포트폴리오, 교사 승인을 거치는 가족 공개, 번역이다. 약점은 2026년 무료 축소로 개인 교사가 이탈할 위험과 AI 확대에 따른 개인정보 우려다 ([The Learning Standard](https://thelearningstandard.org/news/seesaw-showcases-ai-tools-at-iste-2026-amid-rising-privacy-demands)). 고학년에게는 유치하게 느껴지고 성적부가 약하다는 평도 있다 〔사전지식〕. "1,000만 명 이상의 학생"이 Seesaw로 학습했다고 밝혔는데 누적 수치로 보인다 ([KDH News](https://kdhnews.com/online_features/press_releases/seesaw-launches-ai-powered-assessment-experience-to-help-schools-turn-student-thinking-into-actionable-insight/article_63c8e4d5-eb9b-5f47-9a2c-a2a46cdc7151.html) 〔업체 발표〕). 전통적 LMS 점유율 집계에는 들어가지 않는다.

#### ClassDojo

**소개.** K-8 교사, 학생, 가족을 잇는 "#1 communication app"을 자처하는 학급 문화, 학부모 소통 앱이다 ([LinkedIn](https://linkedin.com/company/classdojo) 〔업체 발표〕). Anthropic Claude 기반의 교사용 AI 비서 **Sidekick**을 모든 교사에게 무료로 준다. Sidekick은 수업 계획, 활동 만들기, 메시지 초안 작성을 돕는다 ([ClassDojo Essential](https://essential.classdojo.com/every-teacher-deserves-their-own-ai-assistant-now-they-have-one-for-free/); [Anthropic](https://www.anthropic.com/customers/classdojo)). 가정용 'Dojo Tutor'는 튜터링 하이라이트와 가정학습 팁을 보내 준다 ([ClassDojo llms.txt](https://www.classdojo.com/llms.txt)).

**도입, 결제.** 교사, 학교, 가족은 무료로 쓴다. 수익은 **학부모가 선택해서 내는 월 구독 ClassDojo Plus**에서 나오고, 학교 라이선스와 굿즈 판매가 보조한다 ([Vator](https://vator.tv/2024-08-23-how-does-classdojo-make-money/)). Plus 가격은 월 4.99달러(연 59.99달러)라는 출처와 월 7.99달러(상위 Beyond 12.99달러)라는 출처가 충돌한다 ([Subger](https://subger.com/en/service/classdojo) 〔미검증〕). 학군용 ClassDojo for Districts도 키우고 있다 ([K-12 Dive](https://www.k12dive.com/press-release/20250722-classdojo-for-districts-unveils-new-features-for-202526-school-year-1/)).

**교사, 학생, 학부모 흐름.** 교사가 학급을 만들면 학생마다 몬스터 아바타가 생긴다. 수업 중에는 긍정, 개선 포인트를 주고, Class Story에 사진과 글을 올리고, Portfolio로 과제를 배포, 수거한다. 보호자와는 자동 번역되는 1:1 메시지를 주고받는다 〔사전지식〕. 학부모는 자녀가 받은 포인트를 볼 수 있다. 이 포인트가 학급을 넘어 이어지면서 "지속적인 행동 타임라인"이 된다는 비판이 있다 ([Code Acts in Education](https://codeactsineducation.wordpress.com/2018/05/01/comments-on-classdojo-controversy/)).

**강점, 약점, 점유율.** 강점은 학급 문화 도구, 무료 학부모 메시징, 압도적인 보급률이다. 약점은 아동 행동 데이터의 수집, 저장이 오남용에 취약하다는 2025년 학술 비판 ([Learning, Media and Technology](https://www.tandfonline.com/doi/full/10.1080/17439884.2025.2553184))과, 해지하기 어려운 결제에 대한 일화적 불만이다 ([Trustpilot](https://www.trustpilot.com/review/classdojo.com)). 회사는 **"미국 학교 90% 이상, 160여 개국"**을 주장하는데 ([ClassDojo llms.txt](https://www.classdojo.com/llms.txt) 〔업체 발표〕), Anthropic 사례에는 "미국 초등학교의 90%"로 범위가 더 좁게 적혀 있다.

#### ロイロノート・スクール (LoiLo)

**소개.** 2014년 출시된 일본의 카드형 수업지원 앱이다. 일본은 GIGA 스쿨 정책으로 초중학생에게 1인 1대 기기를 보급했고, 로이로노트는 그 교실에서 쓰인다. 학생이 생각을 카드로 만들고 선으로 이어 순서를 정리하며, '싱킹 툴(シンキングツール)' 템플릿으로 비교, 분류, 구조화한다 ([App Store](https://apps.apple.com/jp/app/%E3%83%AD%E3%82%A4%E3%83%AD%E3%83%8E%E3%83%BC%E3%83%88-%E3%82%B9%E3%82%AF%E3%83%BC%E3%83%AB/id840810729); [도쿄도 교육 자료](https://infoedu.metro.tokyo.lg.jp/file/53aac6951b9a7e2fe3a6216deaf7c576.pdf)). 2026년 3월 업데이트로 제출함(提出箱) 답안에 텍스트로 첨삭할 수 있게 됐다 ([リセマム](https://resemom.jp/release/prtimes/20260330/176529.html)). 2026년 9월에는 차기 학습지도요령에 맞춘 AI 기능을 추가 요금 없이 개발하겠다는 방침을 발표하고 실증교를 모집했다 ([DIME](https://dime.jp/company_news/detail/?pr=2714506) 〔업체 발표〕).

**도입, 결제.** 공식 요금은 **학생 수로 과금하고 교사만 쓰면 영구 무료**다. 도입 첫해에는 전교 대상 '모델교' 제도로 무료로 쓸 수 있고, 연간 요금은 문의해야 한다 ([LoiLo 공식 요금](https://n.loilo.tv/ja/purchase)). 1인 1대 플랜이 사용자당 연 6,600엔(세금 포함)이고 지자체 일괄 도입 때 할인된다는 3자 기사가 있다 ([fukumames](https://fukumames.com/archives/15586) 〔미검증〕).

**교사, 학생, 학부모 흐름.** 교사가 수업을 만들고 자료함(資料箱)에서 카드나 싱킹 툴 템플릿을 보낸다. 학생이 카드를 만들어 **제출함으로 내면 교사는 썸네일 목록으로 한눈에 보고, 답안 공유(回答共有)를 켜 학생끼리 서로의 답을 보게 하거나 화면에 나란히 띄워 비교, 발표**를 진행한다. 이어 첨삭해 돌려준다 ([App Store](https://apps.apple.com/jp/app/%E3%83%AD%E3%82%A4%E3%83%AD%E3%83%8E%E3%83%BC%E3%83%88-%E3%82%B9%E3%82%AF%E3%83%BC%E3%83%AB/id840810729); 回答共有 사양은 〔사전지식〕). 그룹별 공유 노트(共有ノート)를 동시에 편집하는 활동도 있다 ([도쿄도 교육 자료](https://infoedu.metro.tokyo.lg.jp/file/b0063ca156965a9f41fb03a5c5c711b6.pdf)). 학습 결과는 포트폴리오 '로이로그(ロイログ)'에 쌓인다 ([PR TIMES](https://prtimes.jp/main/html/rd/p/000000256.000024975.html)). 나고야시가 2026년 5월 학생, 보호자용 매뉴얼을 낸 것으로 보아 가정에서도 학생 계정으로 쓴다 ([나고야시 PDF](https://deragiga.city.nagoya.jp/wp-content/uploads/2026/05/student-parent_loilonote_manual_v1-1.pdf)).

**강점, 약점, 점유율.** 강점은 수업 시간 안의 사고 시각화와 실시간 제출, 비교다. 공개된 비판 자료는 거의 찾지 못했다. 성적, 과제 관리 기능이 약해 Google Classroom이나 Teams와 같이 쓴다는 평은 〔사전지식〕이다. 회사는 2026년 6월 **"국내외 14,000개교 이상, 약 300만 명"**을 발표했다 ([PR TIMES](https://prtimes.jp/main/html/rd/p/000000253.000024975.html) 〔업체 발표: 누적, 국내외 합산〕). 앞선 보고서는 300만 명을 '일일 이용자'로 옮겼는데, 사용자 수로 읽는 편이 맞다.

## 가격, 기능, 점유율을 표 세 장으로 비교한다

### 가격, 결제 모델: 무료 진입은 표준이고, 과금 주체가 전략을 가른다

| 서비스 | 무료 범위 | 확인된 유료 단가 | 결제 주체 | 계약 방식 |
|---|---|---|---|---|
| Google Classroom | Fundamentals 무료(도메인당 기본 2,500 라이선스) | Plus 연 $6/사용자, T&L Add-on 연 $60, Standard 연 약 $3〔미검증〕, AI Pro 월 $20(18세+) | 학교, 교육청 | 도메인 연간 구독 |
| Teams for Education | A1 무료(2028.1.1 은퇴), A0 무료(Teams 없음) | A3 교직원 연 $69.60, 학생 $51.60〔미검증: 리셀러, 출처 충돌〕 | 교육청 테넌트 | 연간 구독 |
| Canvas | Canvas Lite(개인 교사, 제한판) | 2020 조달 요율 연 $3.50~8.00/사용자, FTE당 약 $24 사례〔미검증〕 | 대학, 학군 | 견적제 연간, Core/Plus/Next |
| LearningX | 없음 | 비공개 | 대학 | 대학별 구축, 유지보수(추정) |
| Moodle | 소프트웨어 무료(GPL) | MoodleCloud 50명 연 약 $170, 500명 약 $1,210〔미검증〕 | 기관, 개인 강사 | 자체 설치/SaaS/파트너 |
| 코스모스 | 없음 | 비공개 | 대학 | 구축형 + 구독형 클라우드 |
| Blackboard | 없음 | 비공개 | 대학 | 연간 구독 |
| D2L Brightspace | 없음 | 비공개(매출 91%가 구독) | 대학, 학군 | 연간 구독 + Lumi 애드온 |
| e학습터, EBS 온라인클래스 | 전부 무료 | — | 국가 | 종료 |
| 교육청 플랫폼 | 학교, 교사, 학생 무료 | 하이러닝 4년 약 358억 원(교육청 부담) | 교육청 | SaaS 구독 또는 공동 구축 |
| 클래스팅 | 기본 학급 기능 | AI 학생 1인 월 수학 10,000원, 3과목 18,000원, 프로모션 3,300원 | 학교(S2B, 조달) | 학교 라이선스, 월 단위 |
| 하이클래스 | 교사, 학교 무료 | 교육청 연간 라이선스(금액 비공개) | 교육청 | 연간 |
| 아이엠스쿨 | 학부모, 학교 무료 | 부가서비스(추정) | — | — |
| 띵커벨 | 교사 무료회원(참여 50명) | 학기 이용권(금액 미확인) | 교사 개인 | 학기 |
| 클래스카드 | 학생 5명 | 기본요금 + 학생당 월 1,400원(10명 월 28,000원, 42,000원 표기 충돌) | 교사, 학교 | 월 단위 좌석 |
| 클래스123 | 전부 무료 | 확인 안 됨 | — | — |
| Schoology | Basic 무료 | 비공개 | 학군 | Enterprise 견적 |
| Seesaw | Starter(1학급, 35명) | Schools 최저 $2,500, 컨소시엄 학생당 $7.50~8.60 | 학교, 학군 | 재학생 수 연간 |
| ClassDojo | 교사, 학교, 가족 무료 | 학부모 Plus 월 $4.99 또는 $7.99〔미검증: 충돌〕 | 학부모 | 월 구독 |
| ロイロノート | 교사 영구 무료, 첫해 모델교 무료 | 연 6,600엔/사용자〔미검증〕 | 학교, 지자체 | 학생 수 연간 |

표에서 세 가지가 읽힌다. 첫째, **교사가 무료로 써 보고 기관이 학생 수 기준으로 돈을 내는 구조**(로이로, Seesaw, 클래스팅, Google)가 학교 시장의 정석이다. 학부모에게 돈을 받는 ClassDojo는 공교육 맥락에서 다크패턴 비판을 부른다. 둘째, 2025~26년에는 무료 범위가 일제히 줄었다. Google은 교직원 무료 혜택을 없앴고, Microsoft는 A1을 은퇴시키며, Seesaw는 Starter를 축소했고, Canvas는 FFT를 Canvas Lite로 바꿨다. 무료 사용자를 기관 계약으로 끌어올리려는 압력이 업계 전체에 걸려 있다. 셋째, 한국에서는 **학교장터(S2B), 디지털서비스 이용지원시스템 같은 조달 경로와 교육청 일괄 라이선스**가 결제 인프라다. 클래스팅은 앞의 경로로, 하이클래스와 펜즈는 뒤의 경로로 판다. 한국 학교의 디지털 예산 규모를 감안하면, 학생 1인 월 3,000~10,000원대가 학교 단위 구매가 일어나는 가격대로 보인다(조사자 추론).

### 기능 매트릭스: 수업, 평가는 수렴했고, 차이는 맥락 기능에서 난다

표시는 ●(노트에서 기능 확인), ◐(부분 지원, 유료 애드온, 계획, 사전지식), —(노트에서 확인되지 않음)이다. '—'가 기능이 없다는 뜻은 아니다. Schoology와 ClassDojo 행의 상당 부분은 노트가 〔사전지식〕으로 분류한 정보다.

**A. 수업, 평가 기능**

| 서비스 | 클래스, 명단 | 과제 제출 | 자동채점 퀴즈 | 루브릭, 채점 화면 | 성적부 | 성취기준, 숙달 | 조건부 경로 | 동영상 진도, 출석 | 수업 중 실시간 활동 | 포트폴리오 |
|---|---|---|---|---|---|---|---|---|---|---|
| Google Classroom | ● | ● | ● | ● | ● | ◐ | — | — | — | — |
| Teams for Education | ● | ● | ● | ● | ● | — | — | — | ● | ◐ |
| Canvas | ● | ● | ● | ● | ● | ● | ● | ◐ | ◐ | — |
| LearningX | ● | ● | ● | ● | ● | ◐ | ◐ | ● | — | — |
| Moodle | ● | ● | ● | ● | ● | ◐ | ● | ◐ | — | — |
| 코스모스 | ● | ● | ● | ◐ | ● | ◐ | ◐ | ● | — | — |
| Blackboard Ultra | ● | ● | ● | ● | ● | — | ● | — | ◐ | — |
| D2L Brightspace | ● | ● | ● | ● | ● | ● | ● | — | — | — |
| e학습터(종료) | ● | ● | ◐ | — | — | — | — | ● | ● | — |
| EBS 온라인클래스(종료 추정) | ● | ◐ | ◐ | — | — | — | — | ● | ◐ | — |
| 하이러닝 | ● | ◐ | ● | ● | — | ◐ | — | — | ● | ◐ |
| SEN스쿨, AIEP, 펜즈 | ◐ | — | ◐ | — | — | — | — | — | — | — |
| 클래스팅 | ● | ● | ● | ◐ | — | ◐ | ◐ | — | — | — |
| 하이클래스 | ● | ● | — | — | — | — | — | — | — | — |
| 띵커벨 | ◐ | — | ● | — | — | — | — | — | ● | — |
| 클래스카드 | ● | ◐ | ● | — | — | — | — | — | ◐ | — |
| 클래스123 | ● | — | — | — | — | — | — | — | — | ◐ |
| Schoology | ● | ● | ● | ● | ● | ◐ | — | — | — | — |
| Seesaw | ● | ● | ◐ | ● | — | ◐ | — | — | — | ● |
| ClassDojo | ● | ◐ | — | — | — | — | — | — | — | ◐ |
| ロイロノート | ● | ● | ◐ | ◐ | — | — | — | — | ● | ● |

**B. 소통, 연동, AI 기능**

| 서비스 | 학부모 소통 | 가정통신문 회신 | 보호자 성적 열람 | 학적, SIS 연동 | LTI, 외부 도구 | AI 교사 보조 | AI 학생 튜터 | 저학년 코드, QR 로그인 | 모바일 앱 |
|---|---|---|---|---|---|---|---|---|---|
| Google Classroom | ◐ | — | — | ◐ | ◐ | ● | ◐ | ◐ | ● |
| Teams for Education | — | — | — | ◐ | ● | ● | ● | ◐ | ● |
| Canvas | ● | — | ● | ● | ● | ◐ | ◐ | — | ● |
| LearningX | — | — | — | ◐ | ● | — | — | — | ● |
| Moodle | — | — | — | ◐ | ● | ● | ◐ | — | ● |
| 코스모스 | — | — | — | ◐ | ◐ | ◐ | ◐ | — | ● |
| Blackboard Ultra | — | — | — | ◐ | ● | ● | — | — | ● |
| D2L Brightspace | — | — | — | ◐ | ● | ● | ● | — | ● |
| e학습터(종료) | — | — | — | ◐ | — | — | — | ◐ | ◐ |
| EBS 온라인클래스(종료 추정) | — | — | — | — | — | — | — | — | ◐ |
| 하이러닝 | — | — | — | ◐ | — | ● | ● | ● | ◐ |
| SEN스쿨, AIEP, 펜즈 | — | — | — | ● | ◐ | ◐ | — | — | — |
| 클래스팅 | ● | ● | — | — | — | ◐ | ● | — | ● |
| 하이클래스 | ● | ● | — | — | — | — | — | — | ● |
| 아이엠스쿨 | ● | ◐ | — | — | — | — | — | — | ● |
| 띵커벨 | — | — | — | — | — | — | — | ● | ● |
| 클래스카드 | — | — | — | — | — | ● | ◐ | — | ● |
| 클래스123 | ● | — | — | — | — | — | — | ◐ | ● |
| Schoology | ◐ | — | ◐ | ● | ● | — | — | — | ● |
| Seesaw | ● | — | — | ◐ | — | ● | — | ● | ● |
| ClassDojo | ● | — | — | — | — | ● | ◐ | ◐ | ● |
| ロイロノート | — | — | — | — | — | ◐ | — | ◐ | ● |

두 표를 겹쳐 보면 구조가 선명하다. 과제, 퀴즈, 루브릭, 성적부 열은 고등교육 LMS와 Classroom, Teams, Schoology에서 거의 모두 ●다. 경쟁의 기본 조건일 뿐 차별화 요소가 아니라는 뜻이다. 반대로 성취기준 기반 숙달, 조건부 경로, 수업 중 실시간 활동, 포트폴리오, 가정통신문 회신, 저학년 QR 로그인 열은 **한두 서비스만 ●**다. 이 기능들은 특정 맥락(초등, 한국 학교 행정, 일본 교실 수업)에서 해당 서비스를 대체 불가능하게 만든 원천이다. 한국 시장에서 눈에 띄는 공백도 있다. **한 제품 안에서 '수업, 평가 열'과 '학부모, 가정통신문 열'을 동시에 ●로 채운 서비스가 없다.** 교사가 Classroom과 하이클래스를, 또는 하이러닝과 띵커벨을 함께 쓰는 이유다. 보호자 성적 열람 열은 Canvas Parent와 Schoology를 빼면 비어 있다. Google은 공식적으로 보호자 요약에서 성적을 뺐다.

### 점유율: 지표 정의가 다르고 대부분 미검증이지만 순위는 일관된다

| 시장, 지표 | 수치 | 출처, 신뢰도 |
|---|---|---|
| 북미 K-12, 기관 수(2026.5) | Classroom 31%, Canvas 24%, Schoology 19%, Moodle 7%, Agilix Buzz 6%, TeacherEase 4%, Brightspace 2% | [ListEdTech](https://listedtech.com/blog/k-12-lms-market-update-insights-may-2026/) 〔미검증: 스니펫〕 |
| 북미 K-12, 기관 수(2024) | Classroom 28%, Canvas 28%, Schoology 22% | [ListEdTech 2024](https://listedtech.com/blog/the-state-of-the-lms-market-in-2024-trends-in-k-12/) 〔미검증〕 |
| 북미 K-12, 등록 학생 수(2024) | Canvas 32%, Schoology 21%, Classroom 19% | 같은 출처 〔미검증〕 |
| 북미 K-12, 경쟁사 추정 | Schoology 30~35%, Canvas 25~30%, Classroom 15~20% | [Edsby](https://www.edsby.com/k12-lms-market-landscape-2026-consolidation-breaches-and-adoption-trends/commentary/) 〔미검증: 경쟁 벤더〕 |
| 북미 고등교육, 등록생(2024년 말) | Canvas 50%, D2L 20%, Blackboard 12%, Moodle 9% | [OnEdTech](https://onedtech.philhillaa.com/p/state-of-higher-ed-lms-market-for-us-and-canada-year-end-2024-edition) 〔미검증: 스니펫〕 |
| 북미 고등교육, 기관 수(2023) | Canvas 41%, Blackboard 17%, Moodle 16%, Brightspace 16% | [Raccoon Gang](https://raccoongang.com/blog/best-lms-for-higher-education/) 〔미검증: 2차〕 |
| 미국 고등교육 3,400개 기관 | Canvas 53.4%, Blackboard 15.7%, D2L 13.3%, Moodle 12.6% | [Axiomflow](https://axiomflow.app/blog/lms-distribution-us-higher-education) 〔미검증: 데이터 출처 불명〕 |
| 한국 초중고 학급(2025 국감) | Google Classroom 15.8%(초 3.9%, 중 25.4%, 고 28.7%), 충북 3.2% | [교육플러스](https://www.te.co.kr/news/article.html?no=27134) 〔미검증〕 |
| 한국 대학 | 코스모스 대학 약 130곳, LearningX 10곳 이상(확인 9곳) | 〔업체 발표〕, [고대신문](https://www.kunews.ac.kr/news/articleView.html?idxno=43101) 〔미검증〕 |

| 서비스 | 사용자, 고객 규모 | 신뢰도 |
|---|---|---|
| Google Classroom | 1.5억 명 이상(등록), 앱 MAU 추정 6,300만 | 〔업체 발표 인용〕, 〔미검증〕 |
| Teams for Education | 비공개(약 1억 학생은 3자 추정) | 〔미검증〕 |
| Canvas | 학습자 약 2억 명, 고객 8,809곳(유출 보도) | 〔업체 발표〕, 〔미검증〕 |
| Moodle | 등록 사이트 약 16만, 사용자 5억 명 이상 | 〔업체 발표〕 |
| D2L | 고객 1,500곳, 사용자 2,100만 명 | 상장사 실적 발표 |
| Seesaw | 누적 학생 1,000만 명 이상 | 〔업체 발표〕 |
| ClassDojo | 미국 학교 90% 이상, 160여 개국 | 〔업체 발표〕 |
| ロイロノート | 14,000개교 이상, 약 300만 명(누적, 국내외) | 〔업체 발표〕 |
| 하이클래스 | MAU 435만 명 이상, 초등 도입률 95% 이상 | 〔업체 발표〕 |
| 아이엠스쿨 | 회원 650만 명, 12,400개교(2024), 700만 명(2026) | 〔업체 발표〕 |
| 클래스팅 | 누적 가입 890만, AI 유료 4,600개교, 학생 79만(2026 주장) | 〔업체 발표〕 |
| 클래스123 | 교사 5만~10만 명(충돌) | 〔업체 발표〕 |
| 하이러닝 | 학생 86만, 교사 6.7만(2025.4), 일평균 접속 8.5만 | 〔교육청 발표〕 |
| SEN스쿨 / 펜즈 | 가입 40만 / 열흘 가입 1만(대상 33만) | 〔미검증〕 / 교육청 발표 |
| e학습터 / EBS(2020 피크) | 동시접속 66.4만 / 67.5만 | 언론 보도 |

점유율을 읽을 때 지켜야 할 규칙은 하나다. **'기관 수'와 '등록 학생 수'는 다른 질문에 대한 답이다.** Google Classroom은 작은 학교, 학군이 많이 써서 기관 수로는 1위다. Canvas와 Schoology는 대형 학군이 써서 학생 수로 앞선다. 업체가 발표하는 수치는 대부분 '누적 가입'이나 '한 번이라도 쓴 학교'라서 활성 사용과 거리가 멀다. 하이러닝의 '가입률 90% 이상'과 '교사 88% 거의 안 씀'이 동시에 성립하는 것이 그 증거다. 그래도 순위의 방향은 출처가 달라도 일관된다. 북미 K-12는 Classroom, Canvas, Schoology 3강이 75% 이상을 차지하고, 북미 대학은 Canvas가 1위이며 Brightspace가 올라가고 Blackboard, Moodle이 내려간다. 한국 대학은 Moodle 계열(코스모스)과 Canvas 계열(LearningX)이 나눠 갖고, 한국 초등 학부모 접점은 하이클래스와 아이엠스쿨이 포화시켰다.

## 우리 LMS가 만들 기능: 필수 18개, 차별화 16개, 후순위 11개

### 벤치마크에서 뽑은 일곱 가지 도출 원칙

기능 목록은 벤치마크 서비스가 이미 증명한 것과 실패한 것에서 거꾸로 뽑았다. 원칙은 일곱 가지다.

첫째, **교사의 기록 업무를 줄이는 순서로 고른다.** 경기 하이러닝은 가입률 90%를 넘겼지만 교사 88%가 거의 쓰지 않았다. 고교 교사들은 에듀테크를 활성화할 조건으로 학습 효과보다 '기기 관리 부담 경감'(94.3%)과 '구매 행정절차 간소화'(92.8%)를 먼저 꼽았다 ([뉴스1](https://www.news1.kr/society/education/5648601)). 일을 하나라도 덜어 주지 않으면 계정이 있어도 쓰이지 않는다.

둘째, **처음에는 단순하게 만들고 깊이는 단계적으로 연다.** K-12 교사들은 Canvas가 Classroom보다 "훨씬 덜 사용자 친화적"이라고 했다. Microsoft는 Teams의 복잡성에 대한 답으로 채널 없는 Microsoft Classroom을 따로 만들었다. Moodle, Brightspace, Blackboard Ultra에 대한 불만도 저작 UX와 성적부 사용성에 몰려 있다. Blackboard가 Original과 Ultra 두 UI를 오래 함께 운영하며 치른 비용은, 처음부터 단일 UI 경로를 지키라는 교훈이다.

셋째, **채점은 상태 모델로 설계한다.** Classroom, Teams, Canvas는 모두 '초안 → 반환(returned)' 상태를 두고, 반환하기 전 성적은 학생과 SIS에 보이지 않게 한다. 수행평가 점수를 확정하기 전에 교사가 검토할 시간을 주는 구조다.

넷째, **AI는 교사가 통제하는 기능으로 넣는다.** Google이 학생 AI 기본값을 석 달 만에 뒤집은 사례, Teams AI 피드백의 '교사 검토 필수' 원칙, Moodle 5.1의 강좌, 활동 단위 토글, Seesaw의 학생 직접 접근 차단은 모두 같은 방향이다. 앞선 보고서가 정리한 2026학년도 학생부 기재요령도 **AI 결과물을 그대로 입력하는 것을 금지하고, 교사가 관찰한 내용을 다듬는 보조만 허용한다** ([부산일보/다음뉴스](https://v.daum.net/v/qq7xpH6bGQ?f=p)).

다섯째, **신뢰와 연속성을 기능으로 취급한다.** 서로 다른 세 사건이 같은 요구를 가리킨다. Canvas는 무료 셀프가입 계정이 침입 경로가 됐고, PowerSchool은 고객지원 포털 자격증명 하나가 뚫렸으며, e학습터는 종료 후 자료를 복구할 수 없었다. 테넌트 격리, 관리자 접근 통제, 데이터 내보내기는 처음부터 있어야 한다.

여섯째, **학부모 접점은 이미 포화됐으니 '회신, 요약, 번역'에 집중한다.** 하이클래스(초등 도입률 95% 이상)와 아이엠스쿨(700만 명)이 알림 앱 자리를 차지했다. 우리가 이길 수 있는 지점은 알림을 새로 만드는 것이 아니라 **수업 데이터와 이어진 보호자 요약**, 그리고 회신 수합이다.

일곱째, **개방형 연동으로 교육청 허브에 들어간다.** SEN스쿨, AIEP, 펜즈는 민간 도구를 SSO로 묶어 유통하는 허브가 됐다. Canvas는 1,000곳이 넘는 LTI 파트너로, Microsoft는 LTI 1.3으로 자기 기능을 남의 LMS에 공급한다. Google과 Canvas는 2026년 MCP를 발표했다. 표준 연동은 유통 채널이다.

### 필수(MVP): 이것 없이는 아무도 쓰지 않는다

| 역할 | 기능 | 왜 필요한가 | 벤치마크 |
|---|---|---|---|
| 교사 | **과목, 분반 클래스와 초대**(학급 코드, QR, 링크, CSV 명단 업로드, 코드 즉시 가입/승인 가입 선택) | 모든 서비스의 첫 화면이다. 고교학점제로 수업 단위가 담임반이 아니라 분반이 됐다 | Classroom 수업 코드, Teams 팀 코드(즉시), 링크(승인), 띵커벨 방 번호, e학습터 학생 일괄 생성 |
| 교사 | **차시, 주제 단위 자료 구성**, 예약 게시, 이전 학기, 다른 분반 복사 | 4~5과목을 맡는 교사는 재사용이 생명이다. Classroom의 대표 불만이 "오래된 자료 찾기"다 | Canvas Modules, Course Copy, Classroom Topics, 하이러닝 수업설계안 복제 |
| 교사 | **과제 배포**(학급, 그룹, 개인 대상, 기한, 텍스트, 파일, 사진, 음성 제출) | 공통분모다. Google도 2026년에 과제 안 오디오, 비디오를 추가했다 | Classroom, Teams, Canvas Assign To, Seesaw 멀티모달 |
| 교사 | **자동채점 퀴즈**(객관식, 단답, 기초 문항은행) | 형성평가는 자주 한다. 국내 교사는 이를 위해 띵커벨, 클래스카드를 따로 쓴다 | Google Forms, Canvas New Quizzes, 띵커벨, 클래스카드 |
| 교사 | **채점 화면**: 루브릭, 코멘트 뱅크, 개별 피드백, 초안→반환 상태 | 수행평가는 루브릭으로 채점한다. 반환 전 비공개가 업계 표준 상태 모델이다 | Canvas SpeedGrader, Classroom 코멘트 뱅크, returned, Teams Speedgrader |
| 교사 | **성적부**(카테고리, 가중치, 미제출 표시)와 **CSV, 나이스 입력 양식 내보내기** | 공식 성적은 나이스에 다시 입력해야 한다. Classroom과 Brightspace의 대표 약점이 성적부다 | Classroom Grades, SIS 내보내기, Canvas Gradebook |
| 교사 | **공지, 알림장**(읽음 확인) | 소통의 최소 단위다 | 하이클래스, 클래스팅, 클래스123 |
| 학생 | **할 일 대시보드**(예정, 누락, 완료, 마감순) | Google이 2026년 새 홈의 학생 화면으로 택한 구조다 | Classroom 새 홈, Canvas To-do |
| 학생 | **웹, 모바일 제출과 피드백 확인**(사진 촬영 제출, 재제출, 끊김 대비 임시 저장) | 저사양, 공용 기기 환경이다. e학습터의 진도 초기화, LearningX의 모바일 진도 미반영이 실패 사례다 | LearningX Student, Classroom 앱, Canvas Student |
| 학생 | **저학년 로그인**: 교실은 학급 QR, 가정은 개인 코드, 기기 공유 시 빠른 전환 | 원패스 학생 가입률은 59.9%이고 펜즈는 개통 열흘 전환율이 약 3%였다. 초등생 본인 인증 가입이 최대 이탈 지점이다 | Seesaw Class QR, Home Learning Code, 하이러닝 QR 로그인, 띵커벨 무가입 참여 |
| 학부모 | **보호자 연결**(초대 코드, QR)과 **알림장, 가정통신문 수신, 회신, 동의, 전자서명 수합, 미확인자 재알림** | 한국 학부모 소통의 핵심 업무는 회신 수합이다 | 하이클래스 가정통신문, 전자서명, Seesaw Family QR, 클래스123 접속 코드 |
| 학부모 | **주간 보호자 요약**(과제 현황, 미제출, 교사 피드백) | 실시간 알림보다 요약이 교사 부담과 민원을 줄인다 | Classroom 보호자 요약 메일 |
| 관리자 | **교육청 SSO**(교육디지털원패스, 교육청 포털, Google, Microsoft 교육 계정)와 학교 단위 테넌트 | 2025~26년 교육청 플랫폼은 모두 원패스 → 포털 → SSO 구조다 | 펜즈, SEN스쿨, AIEP, Google 교육청 도메인, MS 교육청 테넌트 |
| 관리자 | **학년도 롤오버**: 명단 동기화(CSV, 교육청 연동), 진급, 전입, 전출, 학년 말 보관, 파기 | 펜즈는 "계정 하나로 12년"을 내세운다. 개인정보위는 '탈퇴 후 미파기'를 지적했다 | 펜즈 NEIS 연동, Google OU, CSV, Classroom SIS 동기화 |
| 관리자 | **수강 등록 기반 역할, 권한**과 관리자 접근 기록 | 한 교사가 담임, 교과, 공동교사 역할을 겸한다. 개인정보위는 '전 직원 관리자 권한'을 지적했다 | Canvas 등록 역할, Moodle 맥락, 권한 모델 |
| 관리자 | **학습지원 SW 필수기준 패키지**: 최소 수집, 14세 미만 법정대리인 동의, 처리방침, 수탁자 공개, 열람, 정정, 삭제 | 하나라도 미충족이면 학교에서 쓸 수 없다(학운위 심의) | 교육부 기준. 클래스팅 등 모든 국내 서비스가 대상 |
| 관리자 | **데이터 내보내기**(학급, 학교 단위, 해지, 서비스 종료 시 표준 형식) | e학습터는 종료 후 복구 불가였고, Canvas FFT 콘텐츠 내보내기 기간은 단 1주였다 | e학습터 종료, Canvas Lite 이전 |
| 관리자 | **무료 셀프가입 계정과 기관 테넌트 격리**, 메시지 데이터 보호 | Canvas 유출의 침입 경로가 무료 교사 계정이었다 | Canvas Lite(별도 도메인, 신원인증) |

### 차별화: 해외 1위 제품도 비워 둔 칸을 채운다

| 역할 | 기능 | 왜 차별화인가 | 벤치마크 |
|---|---|---|---|
| 교사 | **성취기준 코드 태깅과 숙달도 성적부**(문항, 과제, 루브릭 기준 ↔ 성취기준 다대다) | Classroom의 대표 약점이 성취기준 기반 채점의 부재다. Canvas는 Mastery Paths와 Outcomes가 연동되지 않는다. 한국은 국가 성취기준 코드가 있어 유리하게 시작한다 | Canvas Outcomes, Learning Mastery Gradebook, D2L Learning Outcomes, Google 학습 기준 태깅(2026) |
| 교사 | **관찰 메모 → 세특 초안 보조**(근거 산출물 링크, 나이스 바이트 수 계산, 교사 최종 승인) | 기재요령이 "교사 관찰을 다듬는 보조"만 허용한다. 벤치마크 어디에도 없는 공백이다 | 직접 대응 제품 없음. Teams AI 피드백의 '교사 검토 필수' 원칙 참고 |
| 교사 | **수업 중 실시간 제출, 일람, 답안 공유, 비교**, 즉석 퀴즈, 보드 | 일본에서는 수업 시간 도구가 일상 사용을 이끈다. 국내 교사는 이를 위해 띵커벨을 따로 연다 | ロイロノート 提出箱, 回答共有, 띵커벨, Teams 학습 활동 |
| 교사 | **조건부 공개, 분기 경로**와 **최소 성취수준 보장지도 배정** | 완전학습과 고교학점제 보장지도(미도달 학생 보충)를 같은 기능으로 처리한다 | Canvas Mastery Paths, D2L Release Conditions, Moodle Restrict access |
| 교사 | **자동 개입 규칙**(미제출, 미접속, 성취 미달이면 학생, 보호자 알림) | 교사가 매번 손으로 찾던 일을 자동화한다 | D2L Intelligent Agents, Canvas 미제출자 메시지 |
| 교사 | **교사 통제형 AI 저작 보조**(문항, 루브릭, 피드백 초안, 교사 최종 승인) | Gemini, Sidekick이 무료로 묶여 있어 유료 단독 상품으로는 못 이긴다. 기본 제공 기능으로 넣어야 한다 | Teams AI 루브릭, 피드백, Seesaw AI Wizard, D2L Lumi, Blackboard AI Design Assistant, ClassDojo Sidekick, 하이러닝 AI 논술 문항 |
| 교사 | **교사 간 수업 자료, 설계안 공유 라이브러리** | 재사용이 곧 업무 감축이다. 교과협의회 단위로 공유할 수 있다 | 하이러닝 수업설계안 공유, Canvas Commons, Seesaw 활동 라이브러리 |
| 교사, 관리자 | **진도율, 출석, 이수 규칙 엔진**(인정 비율, 출석/지각 기간, 수동 인정, 규칙 버전 저장) | 대학, 원격과정, 보장지도 온라인 학습 시장에 들어가는 순간 필수가 된다(아래 한국 맥락 참조) | LearningX 출결 판정, 코스모스 온라인출석부 |
| 학생 | **멀티모달 포트폴리오와 교사 승인 후 가족 공개** | 저학년 표현물을 모으는 동시에 세특 근거를 쌓는다 | Seesaw Journal, 승인, ロイログ, ClassDojo Portfolio |
| 학생 | **교사가 배정하는 AI 튜터**(강좌 자료 근거, 대화 로그 교사 열람, 학교, 학급, 과제 단위 토글, 저연령 기본 꺼짐) | Google 기본값 논란과 초등 AI 금지 정책을 함께 만족시키는 유일한 형태다 | Gemini 노트북 대화 열람, Teams Study and Learn(13세+), D2L Lumi Tutor, Moodle 강좌 단위 토글 |
| 학생 | **사고 정리 카드, 싱킹 툴** | 학생참여형 수업의 산출물을 구조화한다 | ロイロノート シンキングツール |
| 학부모 | **가정통신문, 메시지 다국어 번역** | 다문화 가정 대응이다. 하이클래스도 2026년 다국어 문자를 추가했다 | Seesaw 번역 초대, 메시지, ClassDojo 자동 번역, 하이클래스 |
| 학부모 | **교권 보호형 소통**(교사 번호 비노출, 응답 가능 시간, 공식 창구 기록 보존) | 2026년 3월부터 교사 개인 연락처, SNS로 민원 받는 것이 금지됐다 ([YTN](https://www.ytn.co.kr/_ln/0103_202601221652293658)) | ClassDojo 조용한 시간 〔사전지식〕, e알리미 회신 승인제 |
| 학부모 | **보호자 성적, 피드백 공개 옵션**(학교 정책으로 범위 선택) | Classroom은 보호자에게 성적을 보여 주지 않는다. 반대로 공개 범위를 학교가 정하게 하는 것이 한국 민원 환경에 맞다 | Canvas Parent, Schoology 학부모 계정 |
| 관리자 | **활성 사용 대시보드**(주간 활성 교사, 과제 배포 수, 학급별 참여) | 가입률 KPI의 함정을 피하고 교육청 재계약 근거를 만든다 | Google 새 홈 관리자 참여 지표, Teams Insights |
| 관리자 | **에듀테크 허브 연동**(LTI 1.3 실행, 성적 회수, 외부 서비스 SSO 런처)과 **학운위 심의 자료 자동 생성** | 교사는 소통, 수업도구, 코스웨어를 따로 쓴다. 심의 업무가 교사 부담이라는 반발에도 대응한다 | Canvas LTI 생태계, Microsoft 365 LTI, SEN스쿨, 펜즈, 학교종이 체크리스트 공개 |

### 후순위 또는 연동으로 대체

| 기능 | 판단 | 근거 | 참고 서비스 |
|---|---|---|---|
| 자체 화상회의 | 연동(Zoom, Teams, Meet 링크) | e학습터 화상수업은 2025년 말 먼저 종료됐다. 대학은 Zoom을 외부 연동하고, Blackboard도 Teams 회의를 통합했다 | Teams, Blackboard |
| 자체 표절검사 | 연동(카피킬러, Turnitin LTI) | Google도 원본성 보고서를 유료 업셀로 쓴다. 국내 대학은 두 도구를 함께 쓴다 | Classroom, Canvas |
| 행동 포인트, 칭찬 | 후순위, 넣더라도 학급 안에서만, 옵트인 | 학급 문화 도구로는 강하다. 하지만 아동 행동 데이터가 누적되는 데 대한 학술 비판이 있다 | ClassDojo, 클래스123 |
| 게임형 대결, 단어 암기 | 파트너 연동 | 교과 특화 영역이다 | 클래스카드 배틀, 띵커벨 게임 |
| 시간표, 학사 행정, 등하교 알림 | 만들지 않음 | 하이클래스, 아이엠스쿨이 포화시킨 영역이다 | 하이클래스 중등 시간표, 아이엠스쿨 아이알리미 |
| 자체 AI 코스웨어, 맞춤 문항 콘텐츠 | LTI로 연결 | 콘텐츠 사업이고, 하이러닝은 4년 358억 원짜리 영역이다 | 클래스팅 AI 러닝, 하이러닝 |
| 예측형 학습분석, 자연어 관리자 질의 | 후순위 | Canvas Agent조차 "점진적"이고 효과가 입증되지 않았다는 평가다 | Canvas Next, SEN스쿨 계획 |
| MCP 서버, AI 에이전트 API | 후순위, 단 처음부터 API 우선 설계 | 2026년의 흐름이지만 표준이 아직 초기다 | Classroom MCP(예정), Canvas 양방향 MCP |
| 대학 전용 기능(Blueprint, 중재, 다중 채점, 상담, 취업) | 대학 진입 시 | K-12 MVP의 범위 밖이다 | Canvas, Moodle 5.2, 코스모스 |
| SCORM, QTI, Common Cartridge 가져오기 | 후순위 | 연수, 민간 콘텐츠를 들여올 때 필요하다 | Canvas, Moodle |
| 수업 중 화면 모니터링, 전송 | 후순위 | 1인 1기기 교실에서 수요가 있지만 기기 관리 영역과 겹친다 | ロイロノート 〔사전지식〕 |

### 한국 맥락 요구사항: 원패스, 나이스, 필수기준, 진도율 출석

| 요구사항 | 핵심 근거 | 우리 설계 | 우선순위 |
|---|---|---|---|
| 교육디지털원패스, 교육청 SSO | 교육청 플랫폼 전부가 원패스 선가입을 요구한다. 학생 가입률은 59.9% | 원패스, 교육청 포털, Google, MS를 IdP로 받고, 저학년은 학급 QR 보조 경로를 둔다 | 필수 |
| 나이스 학적 연동 | 공개 명부 API는 확인되지 않았다. 펜즈는 NEIS 학적으로 계정을 자동화한다 | 교육청 포털 경유 명단 수신 + OneRoster CSV 한국 프로파일. 나이스로는 입력 양식 내보내기 | 필수(입수), 차별화(자동화) |
| 학습지원 SW 필수기준 | 초중등교육법 제29조의2, 2026학년도부터 학운위 심의 | 필수기준 증빙, 수탁자 목록, 파기 배치, 심의 자료 템플릿 | 필수 |
| 만 14세 미만 법정대리인 동의 | 개인정보보호법 제22조의2. 개인정보위가 '동의 미흡'을 지적했다 | 학년별 가입 흐름 분기, 보호자 동의 기록 | 필수 |
| 진도율 출석, 이수 규칙 | 대학 90~95% 인정, 고교학점제 선택과목은 출석률만으로 이수 | 버전이 붙은 규칙 객체, 재생 구간 합집합, 수동 인정과 이의 제기 | 차별화(K-12), 필수(대학) |
| 교권 보호 민원 창구 | 2026년 3월부터 교사 개인 연락처로 민원 받기 금지 | 번호 비노출, 응답 시간, 기록 보존 | 차별화 |
| 결제, 조달 | S2B, 디지털서비스 이용지원시스템, 교육청 연간 라이선스 | 교사 무료 → 학교 구독 → 교육청 일괄 계약의 3단 요금 | 필수(사업) |
| 부하, 보안 인증, 접근성 | 2020년 오전 9시 장애는 외부 로그인 지체 탓이었다. CSAP, KWCAG 2.2 | 인증 경로 격리, 국내 리전, 접근성 33개 항목 | 필수(운영) |

**교육디지털원패스와 교육청 SSO.** 원패스는 나이스 기반 통합 인증으로, 나이스, 에듀넷, EBS 등을 한 계정으로 쓰게 한다 ([교육디지털원패스 매뉴얼](https://www.gyo6.net/po/member/login/eduonepass_manual.pdf)). 펜즈, AIEP, SEN스쿨과 각 시도의 '클라우드서비스 통합로그인 지원시스템'은 모두 원패스 계정을 전제로 한다 ([심원중 안내 PDF](https://shimwon-m.goebc.kr/upload/shimwon-m/na/bbs_3041/2025/03/35B4F4DD-0220-5DD1-4C83-CDC460DFEE82.pdf)). 문제는 학생 쪽이다. 2025년 3월 말 학생 원패스 가입률은 **전국 평균 59.9%**였고, 대구는 95.1%였지만 충남은 42.5%, 서울은 46%에 그쳤다 ([교육플러스](https://www.edpl.co.kr/news/articleView.html?idxno=16600) 〔미검증: 스니펫〕). 원패스 연동은 '일반회원'과 '학교회원' 방식으로 나뉜다 ([원패스 연동 가이드](https://pengha.oc.nhncloud.com/penghi/api/v2/attachments/notice/dd5ada8e6dc448aa80963ae883f652d3.pdf)). 그러나 프로토콜(OIDC인지 SAML인지)과 민간 서비스의 연동 조건은 이번에도 확인하지 못했다. 그래서 설계 목표는 세 가지다. 첫째, 원패스, 교육청 포털, Google Workspace 교육청 도메인, Microsoft 365 교육청 테넌트를 모두 IdP(신원 제공자)로 받는 다중 인증 구조를 만든다. 둘째, 원패스가 없는 저학년을 위해 교사가 발급하는 학급 QR, 개인 코드를 보조 경로로 둔다. 셋째, IdP 장애가 LMS 전체를 멈추지 않게 인증 경로를 격리한다. 2020년 4월 온라인 개학일 오전 9시 장애의 원인은 서버가 아니라 소셜 로그인을 처리하는 외부 플랫폼의 통신 지체였다 ([뉴시스](https://www.newsis.com/view/NISX20200416_0000996086)). 교육청 Google 계정으로 만든 수업에는 다른 지역 계정이 들어올 수 없다는 제약도 있다 ([제주 G Suite 안내](https://sites.google.com/view/guidegsuitejeju/%ED%99%88)). 공동교육과정, 전학생처럼 여러 학교가 섞인 명단을 처리하려면 우리 쪽 테넌트 모델이 학교 간 수강 등록을 허용해야 한다.

**나이스 학적 연동.** 나이스(4세대, 2023년 6월 개통, 34개월간 2,824억 원 투입)는 학적, 성적, 출결, 학생부의 공식 원장이다 ([뉴시스](https://www.newsis.com/view/NISX20230707_0002368624)). 외부 LMS가 나이스와 공식으로 연동되는 경로나 OneRoster 같은 공개 명부 API는 확인되지 않았다 〔미검증〕. 현실적인 경로는 둘이다. 하나는 교육청 포털을 거치는 것이다. 펜즈가 나이스 학적과 연동해 계정 생성과 진급을 자동화했듯이 ([이투데이](https://www.etoday.co.kr/news/view/2619858)), 교육청 허브에 입점해 명단을 받는다. 다른 하나는 OneRoster 1.2 CSV 형식에 학년, 반, 번호를 더한 '한국 프로파일'로 학교 관리자가 업로드하는 것이다 ([OneRoster 1.2](https://www.imsglobal.org/spec/oneroster/v1p2)). 나가는 방향은 연동이 아니라 **입력 양식 내보내기**로 설계한다. 성적부는 수행평가 항목, 반영 비율 양식으로 내보낸다. 세특 초안은 과목별 500자, 한글 1자 3바이트라는 나이스 기준으로 길이를 센다 ([교풀](https://www.gyopool.com/blog/ai-setek-writing-guide) 〔미검증〕). 출결은 나이스가 공식 기록이므로, K-12 제품은 원격수업 참여 확인 수준에 머물러 이중 입력을 만들지 않는다.

**학습지원 소프트웨어 필수기준.** 초중등교육법 제29조의2(2025년 8월 신설)에 따라 교육부가 2025년 12월 29일 선정 기준을 발표했다. 적용 대상은 학생 개인정보를 처리하거나 교과 성취기준 관련 콘텐츠를 담은 SW다. 교사가 개인정보 없이 수업 준비나 행정에만 쓰는 SW는 빠진다 ([Asia Education Review](https://www.asiaeducationreview.com/technology/news/education-ministry-sets-standards-for-learning-support-software-nwid-5297.html)). 필수기준에는 개인정보 최소 수집, 수집, 이용 목적, 항목, 기간 명시, 아동 개인정보 보호 절차 안내, 개인정보 보호책임자 정보 등이 들어간다 ([아시아경제](https://www.asiae.co.kr/en/article/2025122913481600188)). 앞선 보고서가 정리한 다섯 범주(최소 처리, 안전성 확보, 열람, 정정, 삭제, 처리정지, 만 14세 미만 보호, 보호책임자, 제3자 제공, 위탁 관리) 가운데 **하나라도 충족하지 못하면 쓸 수 없다** ([에듀프레스](https://www.edupress.kr/news/articleView.html?idxno=21594)). 학교 절차는 교원 의견 수렴, 기준 충족 확인, 학운위 심의, 학교장 선정 순서다. 교육부는 에듀집(edzip.kr)에 준수 여부 게시판을 열 계획이었다 ([아시아경제](https://www.asiae.co.kr/en/article/2025122913481600188)). 성취기준을 태깅하는 우리 LMS는 확실히 대상이다. 개인정보위 점검에서 실제로 나온 지적은 그대로 설계 체크리스트가 된다. 만 14세 미만 법정대리인 동의 미흡, 수탁자 미공개, 탈퇴 후 운영 DB에 정보를 남겨 둔 것, 전 직원에게 관리자 권한을 준 것이 지적됐다 ([아이뉴스24](https://m.inews24.com/v/2025379); [보안뉴스](https://www.boannews.com/news/articleView.html?idxno=147212)). 교육부와 개인정보위는 2026년 5월 말부터 이용률이 높은 7개 서비스를 합동 점검했다 ([네이트뉴스](https://m.news.nate.com/view/20260518n23255)). 교총이 "교사에게 보안 책임을 떠넘긴다"며 반발했으므로 ([한국교육신문](https://hangyo.com/mobile/article.html?no=106227)), **심의 자료를 제품이 자동으로 만들어 주는 기능**은 규제 대응이면서 영업 도구다.

**진도율 출석과 이수 규칙.** 진도율 출석은 대학, 원격과정의 핵심이다. LearningX는 재생시간 대비 인정 비율(기본 95%, 학교별 90% 등), 출석, 지각 인정 기간, 마감 시 자동 결석, 교수자 수동 인정을 설정값으로 둔다. 코스모스는 온라인출석부 설정, 사유 결석 '출석인정', 엑셀 반출을 제공한다. 국내 대학 규정에는 "강의영상 90% 이상 수강, 주차별 인정 기간 2주 이내" 같은 문구가 있다 ([우송대 규정](https://www.wsu.ac.kr/site/main/download/rules/2021/4-1-57a.pdf)). 실패 지점도 분명하다. 모바일 진도 미반영(서울대 공식 안내), 재생시간이 영상보다 짧은데 출석이 인정된 브라우저 버그 ([채널PNU](https://channelpnu.pusan.ac.kr/news/articleView.html?idxno=10336)), 배속 확장 프로그램 부정행위 ([인사이트](https://www.insight.co.kr/news/309724)), 배속 금지에 대한 반발이다. K-12에서도 규칙은 바뀐다. 2026학년도부터 고교학점제 선택과목은 학업성취율을 빼고 **출석률만으로 이수를 판정**한다 ([정책브리핑](https://www.korea.kr/news/policyNewsView.do?newsId=148958816) 〔미검증: 스니펫〕). 출석이 모자라면 온라인 콘텐츠 학습으로 보충할 수 있다. 그래서 규칙은 코드가 아니라 기관이 설정하는 **버전 있는 정책 객체**로 만든다. 판정 결과에는 당시 적용된 규칙 버전을 함께 저장해 민원과 감사에 대응한다. 진도는 '영상 길이 대비 실제 재생 구간의 합집합'으로 계산한다. 재생 이벤트는 구간 단위로 묶어 주기적으로 저장(heartbeat)해 끊김과 탭 종료에 견디게 한다. 웹과 앱의 진도는 같은 이벤트 파이프라인으로 처리한다. D2L이 2026년 Pulse 앱 활동을 웹과 똑같이 자동 알림 규칙에 반영한 것과 같은 원리다.

**결제, 조달, 그리고 운영 요건.** 결제는 3단으로 설계한다. 교사가 무료로 쓰기 시작하고, 학교가 학교장터나 디지털서비스 이용지원시스템으로 학생 수 기준 구독을 사고, 교육청이 연간 일괄 라이선스로 확산시킨다. 학부모 과금은 피한다. 교육청이나 공공에 납품하려면 클라우드 보안인증 **CSAP** 취득을 검토해야 하는데, 6개월 이상 걸린다 ([디지털데일리](https://www.ddaily.co.kr/page/view/2024051922173511974)). 웹 접근성은 KWCAG 2.2의 33개 검사 항목을 기준으로 한다 ([요즘IT](https://yozm.wishket.com/magazine/detail/1942)). Google의 학생 데이터 주권 논쟁과 Canvas Lite의 미국 호스팅을 보면, **국내 리전 보관**은 한국 학교에 그 자체로 판매 포인트다.

**개발 착수 전에 확인할 것.** 이번 조사에서도 1차 출처를 확보하지 못한 변수가 넷 있다. 원패스의 프로토콜과 민간 연동 조건, 나이스 입력 양식의 정확한 명세, 학습지원 SW 필수기준 원문 항목, EBS 온라인클래스 종료 공식 공지다. 앞의 셋은 제품 범위를 직접 바꾸는 변수이므로 교육청, KERIS 담당 부서에 직접 문의해야 한다.

## 결론

이 비교에서 새로 드러난 것은, 우리 LMS의 진짜 경쟁 상대가 어느 한 제품이 아니라 **교사가 매일 손으로 엮는 조합**이라는 점이다. 한국 초등 교사는 하이클래스로 가정통신문을 받고, 띵커벨로 수업 중 퀴즈를 하고, 남은 기록은 엑셀을 거쳐 나이스에 옮긴다. 중고등 교사는 그 사이에 Google Classroom을 끼운다. 기능 매트릭스에서 수업, 평가 열과 학부모, 회신 열을 동시에 채운 국내 서비스는 없었다. 초등 수업용 LMS 자리는 e학습터 종료와 Classroom 초등 사용률 3.9%로 사실상 비어 있다. 그러니 출발점은 "더 많은 기능"이 아니라 **조합 비용을 없애는 하나의 데이터 모델**이다. 같은 분반, 같은 학생, 같은 성취기준 위에 과제, 수업 중 활동, 보호자 회신, 나이스 내보내기가 함께 올라가야 한다. 해외 1위 제품들이 성취기준과 분기 경로, 보호자와 성적을 서로 떼어 놓은 채 남겨 둔 연결이 우리가 이길 수 있는 곳이다.

2026년의 사건들은 구매 기준의 순서도 바꿨다. Canvas는 무료 계정 하나로 뚫렸고, Google은 AI 기본값을 석 달 만에 뒤집었으며, e학습터는 교사의 자료를 복구할 수 없게 남기고 닫혔다. 하이러닝은 358억 원을 쓰고 감사를 받는다. 학교와 교육청이 이제 묻는 것은 "무엇을 할 수 있나"보다 "믿고 맡겨도 되나, 우리가 통제할 수 있나, 사라지면 어떻게 되나"다. 그래서 테넌트 격리, AI 토글, 필수기준 증빙, 데이터 내보내기를 MVP에 넣었다. 이 기능들은 화면에 잘 보이지 않지만, 학운위 심의와 교육청 계약에서 가장 먼저 확인받는 항목이다. 늦게 붙일수록 비싸고, 처음부터 넣으면 경쟁자가 따라오기 어려운 진입 장벽이 된다.
