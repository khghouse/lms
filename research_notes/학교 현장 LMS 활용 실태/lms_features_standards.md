# 학교용 LMS의 기능 구성요소·상호운용성 표준·한국 규제/기술 요건 (개발자 참고용)

> 작성 기준일: 2026-11-30. 조사 방법: 웹 검색 12회 + 원문 fetch 시도 2회(korea.kr, mt.co.kr는 세션 네트워크 정책으로 차단되어 원문 확인 실패).
> 표기 규칙: [검증] = 이번 세션 검색 결과로 확인. [사전지식] = 조사자의 기존 지식(공식 문서 URL은 명시했으나 이번 세션에서 재확인하지 못함). 보고서 작성자는 [사전지식] 항목을 "일반적으로 알려진 내용" 수준으로만 쓰고, 수치는 원문 확인 후 인용할 것을 권장.

## 1. 핵심 도메인 개념과 모듈 (Moodle · Canvas · Google Classroom 공통 구조)

### Takeaway
세 플랫폼 모두 **계층형 조직(기관/계정 → 강좌 → 분반/섹션) + 등록(Enrollment)으로 부여되는 역할 + 강좌 안의 학습활동(모듈/과제/퀴즈/토론) + 활동 결과가 모이는 성적부**라는 같은 골격을 공유한다. 한국 학교용으로는 여기에 "학교-학년-반-번호" 조직 모델, 보호자(관찰자) 역할, 출결, 진도율이 반드시 1급 개념으로 들어가야 한다.

### Cited Findings
**Canvas (Instructure)**
- [검증] Canvas REST API는 courses, assignments, quizzes, grades, users, enrollments, accounts, discussions, files, modules, rubrics, submissions, SIS imports, account administration을 리소스로 제공하고, OAuth 2.0 토큰·JSON·ISO 8601 타임스탬프·페이지네이션·요청 쓰로틀링·masquerading(대리 접속)을 지원한다 — [Canvas LMS REST API (apis.io 카탈로그)](https://apis.io/apis/canvas/canvas-lms-rest-api/); 전체 목록은 [Canvas API All Resources](https://canvas.instructure.com/doc/api/all_resources.html)
- [검증] 강좌 목록 핵심 엔드포인트는 `GET /api/v1/courses` — [Instructure Developer Docs: Courses](https://developerdocs.instructure.com/services/canvas/resources/courses)
- [검증] Enrollments API는 student, teacher, TA, observer, designer 역할의 강좌/섹션 등록을 다룬다. 즉 Canvas에서 역할은 사용자 속성이 아니라 **등록(enrollment)의 속성**이며, 보호자는 `observer`로 표현된다 — [Canvas LMS Enrollments API (apis.io)](https://apis.io/apis/canvas-lms/canvas-lms-enrollments-api/)
- [검증] Assignments API(마감일·제출유형·채점), Submissions API(제출물·점수·제출 코멘트), Outcomes API(학습성과/성취기준 및 결과)가 분리되어 있다 — [Canvas LMS REST API (apis.io)](https://apis.io/apis/canvas/canvas-lms-rest-api/)
- [사전지식] Canvas 계층: Account(기관) → Sub-account(단과/학교) → Course → Section; Course 안에 Modules(순서·선수조건·완료요건), Pages, Assignments(Assignment Groups로 가중치), Quizzes(New Quizzes는 별도 LTI 기반 서비스), Discussions, Announcements, Calendar Events, Rubrics, Outcomes, Gradebook. SIS Import(CSV)로 대량 등록 — [Canvas API docs](https://canvas.instructure.com/doc/api/all_resources.html), [canvas-lms GitHub](https://github.com/instructure/canvas-lms)

**Moodle** [사전지식]
- 계층: Site → Course Category(중첩 가능) → Course → Section(주제/주차) → Activity/Resource(=Course Module). 그룹/그룹화(Groups/Groupings)로 분반 표현. 역할은 **Context(시스템/카테고리/강좌/모듈/블록/사용자) 계층에 역할을 배정하고 Capability를 상속·재정의**하는 RBAC 구조. 기본 역할: manager, coursecreator, editingteacher, teacher(non-editing), student, guest; 보호자는 사용자 컨텍스트에 'Parent' 역할을 만들어 배정하는 방식 — [Moodle Developer Docs: Roles/Access API](https://moodledev.io/docs/apis/subsystems/access)
- 플러그인 유형(mod: assign, quiz, forum, lesson, scorm, h5pactivity, lti 등 / qtype: 문항 유형 / gradereport / auth / enrol / local 등)으로 기능을 확장. 문항은행(Question bank)은 Moodle 4.3+에서 공유 문항은행 구조로 개편 진행. Gradebook은 grade_items/grade_categories/grade_grades 테이블로 구성되며 활동 플러그인이 Gradebook API로 점수를 밀어넣음. Completion API(활동/강좌 이수), Calendar API, Message/Notification API, Events API(로그스토어 → 학습분석) 제공 — [Moodle Developer Docs](https://moodledev.io/docs/apis)

**Google Classroom** [사전지식]
- 리소스: courses, courses.students / courses.teachers, courses.courseWork(과제/질문), courseWork.studentSubmissions, courseWorkMaterials, announcements, topics, userProfiles.guardians / guardianInvitations(보호자 요약 메일), invitations, registrations(푸시 알림). 섹션/학교 계층이 약하고 '강좌=반' 단위의 평면 구조이며, 성적 카테고리·루브릭은 후발 추가 — [Google Classroom API reference](https://developers.google.com/classroom/reference/rest)

### Inferences
- 최소 도메인 모델(제안): `Organization(교육청/학교)` → `AcademicTerm(학년도/학기)` → `Grade(학년)` → `Homeroom(반)` / `Course(과목 개설)` → `Section(분반)`; `User` + `Enrollment(user, section, role, 기간)`; `Guardian–Student 관계`(별도 엔티티); `Module/Lesson(단원·차시)` → `Activity(콘텐츠, 과제, 퀴즈, 토론, 외부 LTI 링크)`; `Submission`, `Attempt`, `Question`/`QuestionBank`, `Rubric`/`RubricCriterion`, `Outcome(교육과정 성취기준 코드)`, `GradeItem`/`GradeCategory`/`Grade`, `AttendanceSession`/`AttendanceRecord`, `Discussion/Post`, `Notification`, `CalendarEvent`, `LearningEvent(xAPI/Caliper 스트림)`.
- Canvas처럼 **역할을 Enrollment에 붙이는 설계**가 한국 학교 현실(한 교사가 담임반+여러 교과 분반을 동시에 맡음, 학기 중 전입/전출)에 잘 맞는다. Moodle식 Context-Capability 권한 모델은 교육청-학교-교사 단위 위임 관리에 유리하지만 복잡도가 높다.
- 한국 특화: 성취기준 코드(2022 개정 교육과정, 예: [9국01-01] 형식)를 Outcome에 매핑, 출결은 NEIS(나이스)와 이중 입력이 되지 않도록 "원격수업 출석/참여 확인" 수준으로 한정하는 편이 현실적.

### Gaps
- Moodle·Google Classroom 공식 문서는 이번 세션에서 재확인하지 못함(위 내용은 사전지식). Canvas rubrics/sections 엔드포인트 세부도 공식 페이지 직접 확인 필요.
- 한국 상용 LMS(e학습터, EBS 온라인클래스, 하이러닝 등)의 내부 데이터모델 공개 자료는 찾지 못함.

## 2. 상호운용성 표준과 한국에서의 활용

### Takeaway
실무 우선순위는 **(1) LTI 1.3 + LTI Advantage(Deep Linking·NRPS·AGS) → (2) OneRoster 1.2(명부·성적 동기화) → (3) xAPI(+LRS) 학습데이터 → (4) QTI/Common Cartridge(콘텐츠 이식) → (5) SCORM/cmi5(레거시·기업형 콘텐츠)** 순이다. 한국 공교육에서는 KERIS가 AI 디지털교과서(AIDT) 학습데이터 체계를 xAPI 계열로 설계·구축했고, 인증은 '교육디지털원패스'가 사실상의 공공 SSO다.

### Cited Findings
**LTI 1.3 / LTI Advantage**
- [검증] LTI Advantage는 Assignment and Grade Services v2.0(AGS), Names and Role Provisioning Services v2.0(NRPS), Deep Linking v2.0 세 서비스로 구성된다 — [1EdTech LTI Advantage Implementation Guide 1.3](https://www.imsglobal.org/node/177591)
- [검증] LTI Advantage 인증(conformance) 요건은 LTI Core 1.3, Deep Linking 2.0, NRPS 2.0 구현이며, AGS는 해당 인증 요건 목록에 명시되지 않았다 — [1EdTech LTI Advantage Conformance Certification Guide](https://www.imsglobal.org/node/177586)
- [검증] Deep Linking은 LTI 1.1의 Content-Item Message를 개명한 것으로, 교사가 도구 내 특정 콘텐츠를 골라 강좌에 삽입하게 해준다 — [1EdTech LTI Advantage FAQ](https://www.imsglobal.org/lti-advantage-faq)
- [검증] NRPS는 LMS에서 사용자와 역할을 실시간으로 조회하게 해주며, AGS는 LTI 1.3 도구가 자기와 연결된 성적부 컬럼을 관리하게 해준다 — [1EdTech: OneRoster and LTI Advantage](https://www.imsglobal.org/about/k12/oneroster-and-lti-advantage); [Instructure Community 용어집](https://community.instructure.com/en/kb/articles/637146-unknown)
- [검증] 1EdTech는 LTI 1.3 채택 이유로 학생 데이터의 신뢰할 수 있는 교환(보안 모델 개선)을 든다 — [1EdTech: Why adopt LTI 1.3](https://www.1edtech.org/standards/lti/why-adopt-lti-1p3)
- [사전지식] LTI 1.3 보안은 OIDC 3rd-party-initiated login + JWT(RS256) id_token + 플랫폼/도구 JWKS + 서비스 호출용 OAuth2 client_credentials(JWT bearer). LTI 1.1(OAuth1 HMAC)은 1EdTech가 deprecated 처리.

**OneRoster 1.2**
- [검증] OneRoster 1.2는 Rostering, Resources, Gradebook 3개 서비스를 REST와 CSV 두 바인딩으로 정의하며 각각 독립 구현 가능 — [1EdTech OneRoster 1.2](https://www.imsglobal.org/spec/oneroster/v1p2); [OneRoster 1.2 standard](https://standards.1edtech.org/oneroster/specifications/standards/v1p2)
- [검증] 1.2 기준 CSV 파일 22개, REST 엔드포인트 81개이며 OpenAPI/JSON Schema가 제공된다. Gradebook 서비스는 1.1부터 pull+push REST 지원 — [OneRoster 1.2 Implementation Guide](https://standards.1edtech.org/oneroster/guides/standards/v1p2/impl); [Rostering REST binding](https://standards.1edtech.org/oneroster/specifications/standards/v1p2/services/rostering/rest)
- [검증] CSV 바인딩에 `userProfiles.csv`가 1.2에서 추가되었고, manifest의 `oneroster.version`=1.2 필요. CSV 파일 전송 방식은 스펙이 정의하지 않음 — [OneRoster CSV Binding](https://standards.1edtech.org/oneroster/specifications/standards/v1p2/csv)
- [검증] 인증은 바인딩별(REST/CSV) 별도 진행 — [OneRoster Conformance and Certification Guide](https://standards.1edtech.org/oneroster/specifications/standards/v1p2/cert)
- [검증] 일본은 OneRoster 1.2 CSV의 "Japan K-12/Schools Profile"을 1EdTech 공식 프로파일로 보유(국가 프로파일 선례) — [1EdTech OneRoster 1.2 CSV Binding: Japan K-12 Profile](https://www.imsglobal.org/node/224043)
- [검증] OneRoster Gradebook 프로파일은 학습플랫폼 성적부 데이터를 SIS 성적부로 수작업 없이 동기화하는 용도 — [1EdTech: OneRoster and LTI Advantage](https://www.imsglobal.org/about/k12/oneroster-and-lti-advantage)

**xAPI / cmi5 / Caliper — 한국 AIDT 맥락**
- [검증] 국내 연구는 학습데이터 수집 표준으로 xAPI, Caliper Analytics, cmi5를 비교하며, cmi5는 xAPI의 인스턴스화(프로파일)로 볼 수 있고 데이터는 LRS(Learning Record Store)에 저장되어 AI 분석에 쓰인다고 설명 — [KoreaScience: 학습자 중심 맞춤형 교육을 위한 학습경험 데이터 수집·분석 체계 연구](https://koreascience.kr/article/JAKO202414257268981.page)
- [검증] KERIS의 「AI 디지털교과서 개발 가이드라인」(2023.8)에는 학습데이터 수집·관리·전송 항목과 목적 외 사용 금지 등 준수사항이 포함됨(xAPI 명시 여부는 검색 요약만으로 확인 못함) — [AI 디지털교과서 개발 가이드라인 PDF (edunet)](https://webst.edunet.net/AIDT/AI%20디지털교과서%20개발%20가이드라인.pdf)
- [검증] 민간 AIDT의 학생 학습데이터는 정부·공공기관의 '통합학습기록저장소'에 저장하고 데이터셋을 개발사에 공유하는 구조로 계획되었다 — [뉴시스 2023.6.8](https://mobile.newsis.com/view/NISX20230608_0002332167)
- [검증] KERIS 'AI 디지털교과서 학습데이터 활용체계 구축' 사업(약 800억원 규모) 우선협상대상자로 LG CNS 선정(2024.3) — [디지털데일리](https://www.ddaily.co.kr/page/view/2024030518001255110)
- [검증] 국내 기업(셀바스AI)이 ADL xAPI 2.0 LRS 인증 시험을 통과했다고 발표(2023.12) — 위 검색 결과 요약 기준, [벤처스퀘어](https://www.venturesquare.net/905124)
- [사전지식] xAPI 2.0은 IEEE 9274.1.1-2023으로 표준화. cmi5는 xAPI 기반 LMS-콘텐츠 실행 규약으로 SCORM의 후계. Caliper 1.2는 1EdTech의 이벤트 스트림 표준(Canvas가 Caliper/Live Events로 송출) — [ADL xAPI](https://adlnet.gov/projects/xapi/), [1EdTech Caliper](https://www.1edtech.org/standards/caliper)

**SSO — 교육디지털원패스**
- [검증] 교육디지털원패스는 KERIS가 운영하며 교직원·학생이 하나의 아이디로 여러 교육시스템을 이용하게 하는 통합인증으로, 생체(지문·안면), 모바일 PIN/패턴 등 간편인증 수단 제공 — [App Store: 교육디지털원패스](https://apps.apple.com/kr/app/id6446389514)
- [검증] 원패스 연동 가이드는 '일반회원'과 '학교회원' 연동 방법을 구분하며 AI 펭톡, LCMS 등 연동 사례가 있다 — [연동 가이드 PDF (NHN Cloud 호스팅)](https://pengha.oc.nhncloud.com/penghi/api/v2/attachments/notice/dd5ada8e6dc448aa80963ae883f652d3.pdf)

**QTI / Common Cartridge / SCORM** [사전지식]
- QTI 3.0(문항·평가 교환, APIP 접근성 통합), Common Cartridge 1.3(강좌 패키지: 웹콘텐츠+QTI+LTI 링크+토론), SCORM 1.2/2004(iframe+JS API 기반 레거시, 진도·점수만 추적)는 Moodle/Canvas 모두 import 지원 — [1EdTech QTI](https://www.1edtech.org/standards/qti), [Common Cartridge](https://www.1edtech.org/standards/cc), [ADL SCORM](https://adlnet.gov/projects/scorm/)

### Inferences
- 신규 LMS는 **LTI 1.3 Platform 역할(외부 도구 실행) + NRPS/AGS/Deep Linking**을 먼저 구현해야 에듀테크 생태계(퀴즈·코딩·AI튜터 도구)를 흡수할 수 있다. 1EdTech 인증 요건 기준으로는 Core+DL+NRPS가 필수이므로 AGS는 그 다음이지만, 학교 실무에서는 성적 회수(AGS)가 체감가치가 가장 크다.
- 한국에서는 SIS 역할을 NEIS가 하지만 NEIS는 OneRoster 같은 공개 명부 API를 제공하지 않는 것으로 알려져(검증 못함) 있어, 실제 명부 연동은 **교육디지털원패스 '학교회원' 인증 속성 + CSV 업로드(OneRoster CSV 형식 차용)** 조합이 현실적. 일본 K-12 프로파일처럼 '한국 프로파일'(학년/반/번호 필드)을 자체 확장으로 설계할 수 있다.
- 학습분석은 처음부터 **이벤트 스키마를 xAPI Statement(actor/verb/object/result/context)로 설계**하고 LRS를 분리하면, AIDT 계열 공공 데이터 체계와의 정합성 및 향후 KERIS 연계 가능성을 확보할 수 있다.
- SCORM은 신규 개발 우선순위가 낮지만 교사연수·민간 콘텐츠 수입을 위해 플레이어 수준 지원은 고려 가능.

### Gaps
- "KERIS 교육 데이터 표준"의 현행 버전·필수 xAPI 프로파일(verb 목록 등) 원문을 찾지 못함. AIDT가 2025.8 '교육자료'로 지위 변경된 이후 통합학습기록저장소·학습데이터 표준이 어떻게 유지·변경되었는지 확인 못함.
- 교육디지털원패스의 프로토콜(OIDC/SAML/자체 API 여부)과 민간 LMS 연동 허용 조건은 확인 못함.
- 한국 학교 현장에서 LTI/OneRoster의 실제 채택률 통계는 찾지 못함.

## 3. 한국 컴플라이언스 요건

### Takeaway
2026학년도부터 학교가 학생 개인정보를 처리하는 학습지원 소프트웨어(LMS 포함)를 쓰려면 **교육부 「학습지원 소프트웨어 선정 기준」의 필수기준 충족 + 학교운영위원회 심의**가 법적 요건(초·중등교육법 제29조의2, 2025.8 개정)이다. 그 아래에 개인정보보호법(만 14세 미만 법정대리인 동의 등), 공공 납품 시 CSAP, KWCAG 2.2 접근성, 저작권법 제25조 수업목적 이용 규정이 겹친다.

### Cited Findings
**학습지원 소프트웨어 선정 기준 (초·중등교육법 제29조의2)**
- [검증] 2025.8.4 국회 본회의 통과 개정 초·중등교육법으로 AI 디지털교과서는 '교과서'가 아닌 '교육자료'가 되었고, 학교장이 교육자료(학습지원 SW)를 선정할 때 개인정보보호위원회와 협의해 교육부가 정한 기준을 따르고 학교운영위원회 심의를 거치도록 했다. 공포 즉시 시행 — [더팩트](https://news.tf.co.kr/read/life/2230700.htm); [경향신문 2025.8.4](https://www.khan.co.kr/article/202508041631001)
- [검증] 그 이전 경과: 2024.12 국회 통과 후 재의요구 논란 → 2025.4 부결로 교과서 지위 유지 → 2025.8 재개정으로 교육자료화. 발행사들은 헌법소원 청구 — [뉴시스 2024.12.26](https://www.newsis.com/view/NISX20241226_0003011085); [더팩트](https://news.tf.co.kr/read/life/2263798.htm)
- [검증] 교육부는 2025.12.29 개인정보위와 협의한 선정 기준을 발표. 적용 대상은 학생 개인정보를 처리하는 SW와 교과 성취기준 관련 학습콘텐츠 등. 학교는 필수기준은 반드시 충족하고, 여건에 맞는 선택기준을 골라 학교별 선정 기준을 구성해 충족 여부를 판단 — [머니투데이 2025.12.29](https://www.mt.co.kr/policy/2025/12/29/2025122913033220556) (원문 fetch 차단, 검색 요약 기준); [Asia Economy (영문)](https://www.asiae.co.kr/en/article/2025122913481600188)
- [검증] 2026년 3월부터 학운위 승인 없이 '하이러닝' 같은 도구를 쓸 수 없게 되며, 개인정보 수집 '최소화' 범위가 현장 쟁점 — [MTN 2026.1.9](https://news.mtn.co.kr/news-detail/2026010916422045256); [전자신문 2026.1.7](https://www.etnews.com/20260107000174)
- [검증] 한국교총 등은 IT 비전문가 교원에게 보안 책임·업무를 전가한다고 반발 — [한국교육신문](https://hangyo.com/news/article.html?no=106227)
- [검증·2차출처] 서울시교육청 가이드라인이 제시한 학습지원 SW 필수기준 5가지: ①최소처리원칙 준수 ②개인정보 안전조치 의무 ③열람·정정·삭제 절차 ④만 14세 미만 아동 보호 ⑤보호책임자·제3자 제공 안내 (개인정보보호법상 법적 최저선) — 뉴스레터 요약 [maily.so askedtech](https://maily.so/askedtech/posts/e9o08714z8w) (교육청 원문 미확인)

**개인정보보호법**
- [검증] 개인정보보호법 제22조의2: 만 14세 미만 아동 개인정보 처리에 동의가 필요할 때 법정대리인 동의를 받고 동의 여부를 확인해야 함(2023.3.14 개정 신설 조항) — 위 검색 요약 출처 [maily.so askedtech](https://maily.so/askedtech/posts/e9o08714z8w) (법령 원문은 [국가법령정보센터](https://www.law.go.kr)에서 확인 필요)
- [검증] 14세 미만 아동 개인정보 열람 등 요구는 법정대리인이 직접 해야 한다(교육부 개인정보 처리방침) — [교육부 개인정보 처리방침](https://www.moe.go.kr/popup/PoPprivacy241029.jsp)
- [검증] 개인정보위는 2026.11.11 전체회의에서 에듀테크 5개사(비상교육, 천재교육, 미리디, 소프트앤, 리로소프트) 사전 실태점검 결과를 의결: 만 14세 미만 법정대리인 동의 절차 미흡, 위탁 후 수탁자 미공개, 탈퇴회원 정보를 운영 DB에 계속 보관, 관리자 권한·접속기록 관리 미흡 등에 시정권고 — [아이뉴스24](https://inews24.com/view/2025379); [MTN 2026.11.12](https://news.mtn.co.kr/article/2026111210033746110); [청출 블로그 요약](https://cheongchul.com/blog/에듀테크-개인정보-사전-실태점검-시정권고)

**CSAP (클라우드서비스 보안인증, KISA)**
- [검증] CSAP는 KISA가 공공기관에 공급하는 민간 클라우드의 보안성·신뢰성을 검증하는 제도 — [KISA](https://www.kisa.or.kr/1050603); [한경 매거진(구름 사례)](https://magazine.hankyung.com/job-joy/article/202510147056d)
- [검증] SaaS 표준등급은 13개 분야 79개 통제항목, SaaS 간편등급은 11개 분야 31개(자료에 따라 30개) 통제항목 — [벤처스퀘어(구름 표준등급 취득)](https://www.venturesquare.net/1008528); 수치 불일치는 자료 간 차이
- [검증] 에듀테크 기업 구름이 2025.10 SaaS 표준등급 취득 — [한경 매거진](https://magazine.hankyung.com/job-joy/article/202510147056d)
- [검증] 인증에 6개월 이상 소요·비용 부담; KISA는 동일 IaaS 위 SaaS는 서면점검으로 기존 인증에 추가하는 개선안 발표(2024.5 보도 기준) — [디지털데일리 2024.5](https://www.ddaily.co.kr/page/view/2024051922173511974)

**웹 접근성 (KWCAG)**
- [검증] KWCAG 2.2는 4원칙(인식·운용·이해·견고성), 14개 지침, 33개 검사항목(2022 개편 시 24→33)으로 구성, 포커스 표시·드래그 동작·일관된 도움말 등이 강화 — [요즘IT(위시켓)](https://yozm.wishket.com/magazine/detail/1942); [W3C WAI: Republic of Korea policy](https://www.w3.org/WAI/policies/republic-of-korea)
- [검증] 장애인차별금지법·지능정보화기본법(구 국가정보화기본법) 등이 웹 접근성 준수를 의무화 — [스페셜타임즈](https://www.specialtimes.co.kr/news/articleView.html?idxno=480448)
- [검증] 웹 접근성 품질마크 심사기준 표기는 KWCAG 2.1로 남아 있는 자료도 있음(2.2 적용 여부 혼재) — [문체부 웹 접근성 품질마크](https://www.mcst.go.kr/kor/s_etc/webAccess/accessibility.jsp)

**저작권 (저작권법 제25조)**
- [검증] 제25조는 유·초·중등·고등교육법상 학교가 수업 목적으로 공표된 저작물의 '일부분'을 허락 없이 복제·배포·공연·전송 등 이용할 수 있게 하되, 문체부 고시 기준에 따라 보상금을 지정단체(한국복제전송저작권협회)에 지급하도록 함. 보상금 유형: 교과용도서, 수업목적, 수업지원목적, 도서관 보상금 — [문체부: 수업목적 저작물 이용과 보상금 제도](https://www.mcst.go.kr/kor/s_policy/copyright/class/classPopup.jsp); [전자신문 2021.1.7 이슈분석](https://www.etnews.com/20210107000041)
- [검증] 초중고 수업목적 보상금 협의는 교육당국과 권리자 간 평행선이었다는 보도(2021) — [전자신문](https://www.etnews.com/20210107000041)
- [사전지식] 제25조 전송 시 복제방지·접근제한(수강생 한정) 등 기술적 보호조치 의무(시행령)가 있어, LMS는 수업자료를 수강 등록자로 접근 제한하고 다운로드 방지·저작권 경고 표시를 지원해야 함 — 법령 원문 확인 필요

### Inferences
- LMS 개발 체크리스트(필수기준 대응): 수집항목 최소화(학번/이름/반 외 불필요 정보 미수집), 만 14세 미만 가입 시 법정대리인 동의 플로우(학교가 일괄 처리하는 경우 '학교가 개인정보처리자, 업체는 수탁자' 구조 명확화), 수탁자/재수탁자 공개, 탈퇴·학년말 파기 배치(운영 DB에서 실제 삭제/분리보관), 관리자 권한 최소화·접속기록 보관(개인정보 안전성 확보조치 기준), 열람·정정·삭제 요청 UI, 광고·외부 추적 SDK 배제.
- 공공(교육청/KERIS) 납품형 SaaS라면 CSAP(최소 간편등급) 취득을 로드맵에 넣어야 하며, 6개월+ 소요를 감안. 개별 학교 선택형(학운위 심의) 시장은 CSAP가 법적 필수인지 불명확하나 선택기준/신뢰 신호로 작용할 가능성.
- 접근성은 KWCAG 2.2 33개 항목을 디자인 시스템 수준(대비, 키보드, 포커스, 자막/대체텍스트)에서 처리. 동영상 콘텐츠는 자막·대본 업로드 기능 필수.

### Gaps
- 교육부 「학습지원 소프트웨어 선정 기준」 필수/선택기준 **원문 항목 목록과 고시 번호**를 확보하지 못함(korea.kr, mt.co.kr 접근 차단). 보고서에서는 교육부 보도자료(2025.12.29) 원문 확인 필요.
- 학습지원 SW에 CSAP가 필수인지, 교육청별 '에듀테크 인증/선정 목록' 제도가 어떻게 운영되는지 확인 못함.
- 초중고 수업목적 보상금의 현행 기준(학생 1인당 금액, 교육청 일괄 납부 여부)과 2026년 현황 확인 못함.

## 4. 기술·UX 현실 (동시접속, 기기, 동영상, SSO, 다국어)

### Takeaway
학교 LMS의 부하 패턴은 **"오전 9시 정각, 전국 동시 로그인"**이라는 극단적 스파이크다. 2020년 온라인 개학 때 서버를 300만 동시접속 수준으로 증설하고도 로그인(특히 외부 소셜로그인 연동)·동영상 끊김·자료 유실이 발생했다. 인증 경로와 동영상 전송이 가장 취약한 병목이다.

### Cited Findings
- [검증] 교육부는 2020.4 e학습터(초등 1~6학년 약 300만 명)·EBS 온라인클래스(중·고 약 270만 명)를 각 300만 명 동시접속 가능 수준으로 증설했다고 밝힘 — [뉴시스 2020.4.9](https://www.newsis.com/view/NISX20200409_0000989073)
- [검증] 2020.4.6 e학습터 서버 증설 과정에서 온라인 학급방 자료 유실(작업 실수) — [YTN](https://www.ytn.co.kr/_ln/0103_202004061840384211)
- [검증] 2020.4.14 2차 개학 당일 EBS 온라인클래스 '오전 내내 먹통' 등 접속 오류 — [서울신문 2020.4.14](https://m.seoul.co.kr/news/2020/04/14/20200414500065)
- [검증] 2020.4.16 오전 9시 접속 집중으로 로그인 장애; 교육부는 소셜로그인 이용 외부 플랫폼의 통신 지체를 원인으로 설명 — [뉴시스 2020.4.16](https://www.newsis.com/view/NISX20200416_0000996086); [서울신문 "500만명 뛰어놀 수 있다더니"](https://m.seoul.co.kr/news/2020/04/16/20200416800077); [전자신문](https://www.etnews.com/20200416000230)
- [검증] 보도된 당시 최대 동시접속: e학습터 120,832명, EBS 온라인클래스 267,280명(즉 설계용량 300만 대비 훨씬 낮은 실접속에서도 장애 발생) — 검색 결과 요약 기준(개별 기사 미특정; [뉴스토마토](https://newstomato.com/ReadNews.aspx?no=966636) 등 2차 개학 보도군). 수치 원 출처 재확인 권장
- [검증] 2020.4.20 3차 개학 시 오전 9~10시 e학습터 접속 지연, EBS 일부 동영상 끊김 — [뉴시스 2020.4.19~20 보도](https://www.newsis.com/view/NISX20200419_0000998756)
- [검증] 교육디지털원패스는 생체·PIN 등 간편인증 제공(저학년·공용기기 로그인 마찰 완화 수단) — [App Store](https://apps.apple.com/kr/app/id6446389514)

### Inferences
- 설계 원칙: (a) 인증 경로를 외부 IdP 장애로부터 격리(토큰 캐시, 세션 장기화, IdP 타임아웃 시 대기열/재시도 UI), (b) 9시 정각 스파이크 대비 오토스케일 사전 워밍·대기열(Virtual waiting room), (c) 동영상은 HLS/DASH + CDN 오프로드, 진도율은 클라이언트에서 구간 단위로 묶어 배치 전송(초당 heartbeat 금지), (d) 대규모 증설 작업은 데이터 마이그레이션 검증 절차 분리(e학습터 자료 유실 교훈).
- 진도율: "영상 길이 대비 실제 재생 구간 합집합" 방식 + 배속/건너뛰기 정책을 교사가 설정, xAPI `video` 프로파일(played/paused/seeked/completed)로 기록하면 분석 연계 용이.
- 저사양 기기/모바일: 크롬북·저가 안드로이드 태블릿·스마트폰 비중이 높으므로 PWA, 경량 번들, 저화질 자동전환, 오프라인 콘텐츠 캐시(과제 초안 로컬 저장 후 동기화) 고려.
- SSO: 교육디지털원패스(공공) + Google Workspace for Education + Microsoft 365 Education(교육청 일괄 계정 보급 지역) 3종을 IdP로 지원하고, 학생은 '학교 코드+반+번호' 기반 간편 로그인(QR 카드) 옵션 고려.
- 다국어: 다문화 학생·보호자를 위해 UI i18n뿐 아니라 **보호자 알림(가정통신문) 번역**이 핵심 가치. Moodle은 언어팩·다국어 필터를 기본 제공([사전지식]).

### Gaps
- 2020년 이후(2021~2026) e학습터/EBS/하이러닝 등 공공 플랫폼의 피크 트래픽 수치나 장애 사후보고서(포스트모템) 원문을 찾지 못함.
- 국내 학생 기기 보급(디벗 등) 사양·OS 분포, 다문화 학생 언어 분포 통계는 이번 조사 범위에서 확인 못함.

## 5. 참고할 오픈소스 LMS와 아키텍처

### Takeaway
학습용 레퍼런스로는 **Moodle(PHP 모놀리스+플러그인 생태계, 표준 지원 가장 넓음)**, **Canvas LMS(Ruby on Rails + React, API-first, AGPL)**, **Open edX(Django 마이크로서비스화, MOOC 지향)**, **Chamilo(PHP, 경량)**가 대표적이다. K-12 학교용 신규 개발이라면 Canvas의 API/역할 모델과 Moodle의 플러그인·권한 모델을 함께 참고하는 것이 유용하다.

### Cited Findings
- [검증] Open edX는 LTI Advantage(AGS, NRPS, Deep Linking)를 지원 — [Open edX Docs: LTI Advantage Services](https://docs.openedx.org/en/latest/educators/references/course_development/exercise_tools/use_lti_advantage_features.html); [Open edX 블로그: LTI 1.3 and LTI Advantage](https://openedx.org/blog/lti-1-3-and-lti-advantage/)
- [검증] Canvas는 REST API 중심(OAuth2, 페이지네이션, 쓰로틀링, masquerade) 구조 — [Canvas LMS REST API (apis.io)](https://apis.io/apis/canvas/canvas-lms-rest-api/)
- [사전지식] Moodle: PHP + MySQL/PostgreSQL, 단일 코드베이스에 40여 종 플러그인 타입, Moodle 4.x 이후 Moodle LMS 5.x 진행, GPLv3; 모바일 앱(Ionic/Angular)은 Web Services API 사용; 캐시(MUC: Redis/Memcached), 크론/adhoc task 큐 — [moodledev.io](https://moodledev.io/), [GitHub moodle/moodle](https://github.com/moodle/moodle)
- [사전지식] Canvas LMS: Ruby on Rails 모놀리스 + React 프론트, PostgreSQL, Redis, 백그라운드 잡(inst-jobs), 파일은 S3; New Quizzes·Studio 등은 별도 서비스(LTI로 연결); AGPLv3 오픈소스(호스팅 SaaS 일부 기능은 비공개) — [GitHub instructure/canvas-lms](https://github.com/instructure/canvas-lms)
- [사전지식] Open edX: Python/Django(edx-platform: LMS+Studio), MFE(React 마이크로 프론트엔드), XBlock 컴포넌트 모델, MongoDB(강좌 구조)+MySQL, Tutor(도커 기반 배포 도구); 대규모 MOOC 지향이라 K-12 학급 운영 기능은 약함 — [Open edX Docs](https://docs.openedx.org/)
- [사전지식] Chamilo: PHP(Symfony 기반 2.x 개발), GPL, 경량·단순 UI, SCORM 지원 강점 — [chamilo.org](https://chamilo.org/)

### Inferences
- 라이선스 주의: Canvas(AGPL) 코드를 수정해 SaaS로 제공하면 소스 공개 의무 발생 가능. Moodle(GPL)은 SaaS 제공 시 소스 공개 의무는 없으나 배포 시 GPL. 코드 '차용'보다 **데이터 모델·API 설계 참고** 용도가 안전.
- 아키텍처 학습 포인트: Moodle의 Context/Capability 권한, Events API→Logstore→Analytics 파이프라인; Canvas의 Enrollment-기반 역할, Assignment Groups 가중치 성적부, SIS import, Live Events(Caliper); Open edX의 XBlock(콘텐츠 컴포넌트 플러그인)과 Tutor 배포.
- 한국 K-12 신규 LMS는 "모놀리스 + 플러그인/LTI 확장 + 분리된 이벤트/LRS + CDN 동영상" 구성이 운영 복잡도 대비 효율적일 것으로 판단(조사자 추론).

### Gaps
- 각 오픈소스의 최신 버전(2026년 기준 Moodle 5.x 릴리스 번호, Canvas 릴리스 주기, Open edX 최신 릴리스명)은 이번 세션에서 확인하지 못함.
- 국내 학교 대상 오픈소스 LMS(Moodle 기반 국내 구축 사례 등) 현황 자료는 조사하지 못함.
