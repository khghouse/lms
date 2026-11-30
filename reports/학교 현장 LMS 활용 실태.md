# 한국 학교 LMS는 수업 증거를 기록으로 잇는다

> **정정 (후속 조사 「대표 LMS 서비스 비교와 기능 도출」 반영).** e학습터는 2026년 2월 28일 서비스를 종료했고(화상수업 기능은 2025년 12월 31일 먼저 종료), EBS 온라인클래스도 종료된 것으로 보인다(공식 공지 미확인). 이 보고서에서 두 서비스를 현재 쓰이는 플랫폼처럼 언급한 부분은 2020~2021년 원격수업기 사실로 읽어야 한다.

2026년 현재 한국 학교에는 "모두가 쓰는 하나의 LMS"가 없다. 초중고 교사는 시도교육청 플랫폼(경기 하이러닝 등), Google Classroom, 클래스팅, 하이클래스 같은 민간 학급 플랫폼, 패들렛, 띵커벨 같은 수업 도구를 수업 단계마다 나눠 쓴다. 성적, 출결, 학생부 같은 공식 기록은 이 도구들과 연동되지 않는 교육행정정보시스템 4세대 나이스(NEIS)에 손으로 다시 입력한다. 대학은 사정이 다르다. 자이닉스 LearningX(Canvas 오픈소스 기반)와 유비온 코스모스(Moodle 기반)가 사실상 시장을 나눠 갖고 있고, 동영상 진도율로 출석을 판정하는 기능이 LMS의 중심이다. 해외에서는 북미 고등교육에서 Canvas가, 북미 K-12에서 Google Classroom, Canvas, Schoology가 앞서 있다. 2025~2026년에는 Blackboard 모회사의 파산과 Canvas 대규모 유출 사고가 시장을 흔들었다. 정책 쪽에서는 2022 개정 교육과정과 2025년 전면 시행된 고교학점제가 세 가지를 요구한다. 과목, 분반 단위로 수업을 운영할 것, 과목별 출석률을 관리할 것, 수업 중 관찰을 학생부 기록으로 남길 것이다. 반면 국가가 주도한 AI 디지털교과서는 법적 지위를 잃었고, 이를 쓰는 학교는 34.2%에서 5.2%로 줄었다. 비용을 누가 대느냐가 채택을 결정한다는 사실이 이 과정에서 드러났다. 2026학년도부터는 학생 개인정보를 처리하는 학습지원 소프트웨어가 교육부 필수기준을 충족하고 학교운영위원회 심의를 통과해야 학교에서 쓸 수 있다. 그래서 LMS를 직접 만들려는 개발자에게 중요한 것은 화려한 기능보다 다섯 가지 설계다. 첫째, 역할을 사용자가 아니라 수강 등록(enrollment)에 붙이는 조직, 명부 모델이다. 둘째, 성취기준, 루브릭, 과제, 증거를 하나로 잇는 평가 모델이다. 셋째, 학칙과 지침마다 달라지는 출석, 이수 규칙을 설정값으로 다루는 규칙 엔진이다. 넷째, LTI 1.3, OneRoster, xAPI 같은 표준과 교육청 통합 로그인(SSO) 연동이다. 다섯째, 개인정보 필수기준과 교권 보호 장치다. 현장 데이터가 거듭 보여 주듯, 교사 업무를 하나도 줄이지 못하는 플랫폼은 가입률이 90%를 넘어도 실제로는 쓰이지 않는다.

> **읽는 법.** 근거 노트는 2026년 11월 웹 검색으로 모았다. 네트워크 제한 때문에 교육부 보도자료, 정책브리핑, 일부 언론 기사 같은 원문의 상당수를 직접 열지 못했고, 검색 결과 요약에 기댄 부분이 많다. 검색 스니펫, 블로그, 2차 인용, 업체 자체 발표로만 확인한 수치에는 **〔미검증〕**을 붙였다. 조사자가 원래 알고 있던 내용이라 이번 조사에서 다시 확인하지 못한 기술 사항에는 **〔사전지식〕**을 붙였다. 표시가 없는 수치도 원문과 대조하지는 못했으므로, 의사결정에 쓰기 전에 원문을 확인하기 바란다.

## 2026년 교실의 규칙: 새 교육과정, 고교학점제, 그리고 AI 교과서의 퇴장

### 2022 개정 교육과정은 "수업 중 증거"를 기록하라고 요구한다

**교육과정**은 국가가 정하는 교과별 목표, 내용, 수업 시간의 틀이다. **2022 개정 교육과정**은 2024년 초1, 2부터 학년별로 차례로 적용되어 **2027년에 전 학년 적용이 끝난다.** 2026학년도에는 초등 전 학년과 중고등 1~2학년이 새 교육과정을, 나머지 학년이 2015 개정 교육과정을 따른다 ([한국교육신문](https://www.hangyo.com/mobile/article.html?no=97862); [뉴시스](https://mobile.newsis.com/view/NISX20221222_0002132631)). 그래서 지금 한 학교 안에서는 두 교육과정이 학년별로 함께 돌아간다. LMS가 과목 체계와 **성취기준**(학생이 도달해야 할 능력을 문장으로 정하고 코드를 붙인 국가 기준)을 교육과정 버전별로 따로 관리해야 하는 이유다. 고등학교 교육과정은 '시수 중심'이 아니라 '학점 기반 선택 교육과정'으로 짜였다 ([뉴시스](https://mobile.newsis.com/view/NISX20221222_0002132631)). 초중학교 정보 수업 시수는 두 배로 늘었다 ([전자신문](https://m.etnews.com/20211124000183)).

개발자가 가장 먼저 이해해야 할 개념은 평가와 기록의 연결이다. **수행평가**는 지필시험 대신 과제, 발표, 실험, 토론 같은 수업 중 활동을 교사가 관찰하고 채점하는 평가다. **과정중심평가**는 결과보다 학습 과정을 평가하고 피드백하자는 원칙이다. 이 둘은 결국 **세특**으로 모인다. 세특은 학교생활기록부(학생부)의 '교과 세부능력 및 특기사항'으로, 교사가 과목별로 학생 한 명 한 명을 서술하는 문장이며 대입 전형 자료로 쓰인다. 교육부 학생부 지원포털은 세특에 **"학생참여형 수업 및 수업과 연계된 수행평가 등에서 관찰한 내용을 입력"**하라고 규정한다 ([교육부 학교생활기록부 종합지원포털](https://star.moe.go.kr/web/contents/m30103.do?id=102846&schM=view)). 프로젝트 수업이든 토론 수업이든, 수업 방식은 결국 세특을 쓸 근거를 모으는 활동과 묶여 있다. 2026학년도 기재요령에는 생성형 AI 활용 기준이 처음 들어갔다. **AI 결과물을 그대로 입력하거나 학생에게 쓰게 하는 것은 금지되고, 교사가 직접 관찰한 내용을 다듬는 보조 용도만 허용된다** ([부산일보/다음뉴스](https://v.daum.net/v/qq7xpH6bGQ?f=p)). 과목별 세특은 중고등 기준 500자이고, NEIS는 글자 수를 바이트로 센다(한글 1자=3바이트) ([교풀 블로그](https://www.gyopool.com/blog/ai-setek-writing-guide) 〔미검증〕).

### 고교학점제는 '담임반'과 '수업반'을 분리했다

**고교학점제**는 대학처럼 고등학생이 과목을 골라 듣고 기준을 채우면 학점을 받는 제도로, 2025년 고1부터 전면 시행됐다. 일반적으로는 3년간 192학점을 이수해야 하고, 과목 이수 기준은 **출석률 3분의 2 이상과 학업성취율 40% 이상**으로 알려져 있다. 다만 이 기본 수치의 1차 출처 문구는 이번 조사에서 직접 확인하지 못했다(인천교육청 안내 자료가 이 내용을 다룬다 ([인천교육청](https://www.ice.go.kr/upload/hakjeom/na/bbs_1574/2026/04/4be46e426348331f9050d9c83bf46f52.pdf))). 기준에 못 미칠 것 같은 학생에게는 **최소 성취수준 보장지도**를 한다. 이는 보충 수업이나 온라인 학습을 추가로 시켜 이수를 돕는 법정 절차다. 공통과목 성취율 40% 미만 학생이 보장지도를 마치면 이수로 처리하되 성취도는 'E'로 적는다 ([부산교육청 2026 학업성적관리 시행지침](https://www.pen.go.kr/upload/dep07/na/bbs_2629/ntt_1164293/doc_dc66vf893=7fvf3=45vbd=92v0e=15bbvdd97vf056_v9335.pdf)). 출석률이 모자라면 "100% 온라인 콘텐츠 추가 학습만으로" 학점을 받을 수 있고, EBS가 이를 위한 온라인 콘텐츠 안내서를 낸다 ([정책브리핑](https://www.korea.kr/news/policyNewsView.do?newsId=148958816) 〔미검증〕; [EBSi 가이드](https://wdown.ebsi.co.kr/LMS/lmsx/EBS_Min_Achievement_Online_Guide_Common.pdf)).

제도는 시행 첫해부터 크게 흔들렸다. 2025년 4월 토론회 관련 조사에서 교사의 56%가 운영을 부정적으로 평가했다 ([더팩트](https://news.tf.co.kr/read/life/2195940.htm)). 고교생 10명 중 6명은 "미이수는 낙인"이라고 답했다 ([한국교육신문](https://hangyo.com/mobile/article.html?no=105860)). 한 교사가 5과목을 맡거나 방학 중 보장지도를 운영해야 하는 사례도 보도됐다 ([다음/뉴스](https://v.daum.net/v/20250805192803787)). 결국 **2026학년도부터 선택과목은 학업성취율을 빼고 출석률만으로 이수를 판정**하도록 바뀌었다 ([정책브리핑](https://www.korea.kr/news/policyNewsView.do?newsId=148958816) 〔미검증: 검색 스니펫〕). 보장지도 최소 시수도 학점당 5시간에서 3시간으로 줄어든 것으로 보도됐다 ([머니투데이](https://www.mt.co.kr/policy/2025/09/26/2025092518462297564) 〔미검증〕). 소규모, 읍면 학교는 과목을 다 개설하기 어렵다. 그래서 여러 학교 학생이 함께 듣는 **공동교육과정**과 교육청 **온라인학교**로 이를 보완한다. 2025 입학생의 중복을 뺀 선택 과목 수는 대도시 70.23개, 읍면 60.25개였다 ([뉴시스](https://www.newsis.com/view/NISX20251023_0003374667)). 온라인학교 수강생 만족도는 5점 만점에 4.21점이었고 ([한국교육신문](https://www.hangyo.com/mobile/article.html?no=105813)), 서울온라인학교는 2026년 7월 문을 열었다 ([아시아경제](https://view.asiae.co.kr/article/2026070918455287186)).

개발자에게 이 제도가 뜻하는 바는 분명하다. 고등학교의 '클래스'는 이제 담임반(1학년 3반)이 아니라 **과목 개설 단위의 분반**이다. 같은 학생이 하루에 여러 수업반을 옮겨 다닌다. 선택과목 이수가 출석률만으로 결정되므로 과목별 출석 집계는 정확해야 한다. 성취율이 떨어지는 학생을 학기 중에 미리 찾아내고, 보충 학습을 배정하고, 온라인 학습 이력을 남겨 이수를 판정하는 보장지도 흐름도 필요하다. 공동교육과정과 온라인학교에서는 다른 학교 학생이 섞인 명단을 다루고, 성적과 출결을 학생이 원래 소속된 학교로 돌려보내야 한다.

### AI 디지털교과서의 퇴장은 '누가 돈을 내는가'를 가르쳐 줬다

**AI 디지털교과서(AIDT)**는 2025년 3월 초3, 4, 중1, 고1의 영어, 수학, 정보 과목에 '교과서' 지위로 들어왔다. 학생 수준 진단, 맞춤형 문항, 교사 대시보드를 내세웠다. 그러나 **2025년 8월 4일 초중등교육법 개정으로 '교육자료'로 격하**되었고, 교육부는 2026학년도 검정 절차를 멈췄다 ([경향신문](https://www.khan.co.kr/article/202508041631001)). 교과서는 모든 학교가 의무로 채택하고 무상으로 지원받지만, 교육자료는 예산 지원 근거가 없다 ([더팩트](https://news.tf.co.kr/read/life/2230700.htm)). 결과는 급격했다. 교육부가 국회에 낸 자료에 따르면 AIDT 활용 학교는 **2025년 1학기 4,095곳(34.2%), 2학기 1,481곳(12.5%), 2026년 1학기 622곳(5.2%)**으로 줄었다. 시도교육청 구독료 집행액도 405억 원에서 134억 원으로 떨어졌다 ([경향신문](https://www.khan.co.kr/article/202609211632001/)). 2025년 2학기 수치는 다른 보도에서 1,686곳으로 나와 집계 기준이 다를 수 있다 ([한국대학신문](https://news.unn.net/news/articleView.html?idxno=585404)). 2026년 1학기에 대구는 68.8%를 유지했지만, 나머지 16개 시도의 활용률은 2.7%였다. 구독료 예산을 따로 편성한 교육청은 대구, 경북, 울산, 제주 4곳뿐이었다 ([EBS뉴스](https://home.ebs.co.kr/ebsnews/menu1/newsAllView/60771740/H?eduNewsYn=N&newsFldDetlCd=)). 감사원 자료를 인용한 보도에 따르면 AIDT를 10일 이상 쓴 학생은 8.1%에 그쳤다 ([경향신문](https://www.khan.co.kr/article/202609212059025/) 〔미검증: 검색 요약〕). 학부모 쪽에서는 디지털 중독과 문해력 저하를 걱정한 '도입 유보' 국민동의청원이 5만 명을 넘었다 ([뉴시스](https://www.newsis.com/view/NISX20240701_0002794447)).

정책의 무게중심은 'AI 중점학교'로 옮겨 갔다. AI 중점학교는 2026년 1,141곳이고, 2027년 1,500곳, 2028년 2,000곳으로 늘릴 계획이다 ([머니투데이](https://www.mt.co.kr/policy/2026/03/09/2026030909594473742); [파이낸셜뉴스](https://www.fnnews.com/news/202611271346034015)). 초중고 AI 교과 교육자료는 2028년 정식 활용을 목표로 개발 중이다 ([뉴스후플러스](https://www.newswhoplus.com/news/articleView.html?idxno=68105)). AIDT가 약속한 기능, 즉 진단, 맞춤 문항, 교사 대시보드에 대한 수요는 남아 있다. 하지만 **국가가 주도하는 단일 플랫폼 모델은 실패했고, 교육청이 비용을 댄 곳에서만 살아남았다.** 신규 LMS는 무료 또는 저가로 진입하고, 교육청 일괄 구독이나 학교 운영비 결제 구조를 갖춰야 한다.

### 1인 1기기는 보급됐지만, 관리는 교사 몫으로 남았다

전국 17개 교육청은 디지털 기기 보급에 1조 6,257억 원을 썼다. 2023년 기준 보급률은 62.3%이고, 보관, 충전, AS를 맡을 국가 차원 가이드라인은 없다 ([세계일보](https://www.segye.com/newsView/20231106518711)). 2025년 KERIS 조사에서 학생 1인당 기기 수는 0.85대였다 ([전자신문/에듀플러스](https://www.etnews.com/20260327000181)). 서울의 1인 1기기 사업 '디벗'에 대해서는 유해사이트 차단을 "초등생도 1분 만에 뚫었다"는 보도가 나왔다 ([서울신문](https://www.seoul.co.kr/news/plan/bye-smartphone/2024/07/23/20240723001006)). 기기는 늘었지만 AI 교육 활용은 아직 "걸음마"라는 평가다 ([전자신문](https://www.etnews.com/20260327000181)). LMS는 1인 1기기를 전제로 설계하면 안 된다. 저사양 기기, 웹 기반 접속, 여러 학생이 같은 기기에서 로그인을 바꿔 쓰는 상황까지 지원해야 한다.

## 블렌디드, 플립, PBL은 결국 수행평가 증거 수집으로 수렴한다

### 실제 수업은 여섯 단계로 흐르고, 앞쪽은 쪼개지고 뒤쪽은 수작업이다

먼저 용어부터 정리한다. **블렌디드 러닝**은 온라인 학습과 대면 수업을 섞는 방식이다. **플립러닝(거꾸로 수업)**은 개념 설명을 수업 전에 영상으로 미리 보게 하고, 교실 시간은 토론과 문제 풀이에 쓴다. **PBL(프로젝트 기반 학습)**은 실제 문제를 팀으로 해결하며 배우는 방식이다. 코로나 원격수업기에 교사들은 여러 도구를 섞어 쓰는 데 익숙해졌다. 2021년 교총 조사에서 실시간 쌍방향 수업을 한 교사는 80.9%였고, 사용한 플랫폼은 줌 73%, e학습터 10.2%, 구글 클래스룸 7.4% 순이었다 ([한국교육신문](https://hangyo.com/mobile/article.html?no=93816)). 다만 원격수업기 자료라 지금과는 차이가 있을 수 있다. 더 최근 자료로, 한국교육과정평가원이 고교 교사 639명을 조사한 결과 **최근 5년 안에 에듀테크를 써 본 교사는 63.4%**였다. 주 1회 이상 쓰는 도구는 '온라인 콘텐츠, 수업자료' 46.9%, '상호작용, 협업 도구' 39.8%, '교과 특화 SW' 33.3%였다. 교사들은 맞춤형 학습 효과는 90.6%가 긍정했지만, 문제해결력, 창의성 효과에는 72.6%만 동의했다 ([뉴스1](https://www.news1.kr/society/education/5648601)).

노트들을 종합하면 수업은 대체로 여섯 단계로 흐른다. ① 수업 전에 영상과 자료를 배포한다(플립, 블렌디드). ② 수업 중에는 모둠 토의, 패들렛 같은 협업 보드, 퀴즈를 한다. ③ 학생이 산출물을 제출한다. ④ 교사가 루브릭으로 채점하고 피드백한다(수행평가). ⑤ 교사가 관찰 메모를 쌓는다. ⑥ 학기 말에 세특을 써서 NEIS에 입력한다. 교사 대부분은 ②~④를 서로 다른 도구로 나눠 쓰고, ⑤~⑥은 엑셀과 복사, 붙여넣기로 처리한다. 이 흐름은 근거 노트의 추론이고, 실제 시행 비율을 보여 주는 통계는 없다. 그래도 LMS가 차별화할 지점은 분명하다. **②~④를 한곳에 묶고, 그 결과를 ⑤~⑥의 기록으로 끊김 없이 넘겨 주는 것**이다. 교사가 도구를 받아들이는 핵심 기준이 "나이스보다 쉽다"라는 현장 평가도 같은 방향을 가리킨다 ([한국교육신문](https://www.hangyo.com/mobile/article.html?no=91410)).

### 해외 제품은 교수법을 기능 단위로 이미 쪼개 놓았다

해외 LMS는 교수법마다 대응하는 기능을 갖추고 있다. 아래 표는 각 제품의 기능 문서를 바탕으로 정리한 대응 관계다. 기능 사용과 학습 성과의 인과관계를 보인 독립 연구는 이번 조사에서 찾지 못했다.

| 교수법 | 핵심 LMS 기능 | 대표 제품 사례 |
|---|---|---|
| 플립러닝 | 모듈 안의 사전 영상, 페이지, 사전 퀴즈, 완료해야 다음 단계가 열리는 조건부 공개 | Canvas Modules, Classroom 과제와 Forms |
| 완전학습(일정 수준을 넘어야 다음으로 진행) | 진단평가 점수 구간별 분기, 숙달도 성적부, 재응시 | Canvas Mastery Paths, Learning Mastery Gradebook |
| PBL | 그룹 과제, 토론, 동료평가, 포트폴리오, 루브릭 | Canvas Groups, Peer Review, Seesaw |
| 차별화 수업(수준별 학습) | 개별, 그룹별 과제 배정, 분기 경로, 수준을 조정하는 AI 튜터 | Mastery Paths, Classroom Gems, Teams Study and Learn |
| 역량, 성취기준 기반 평가 | 성취기준 라이브러리, 루브릭과 성취기준 정렬, 숙달 리포트 | Canvas Outcomes, Brightspace |
| 수업 중 협동, 탐구 | 실시간 카드 제출, 전체 비교, 발표 | 일본 로이로노트 |

Canvas Mastery Paths는 시작 평가 결과에 따라 학생마다 다른 경로를 보여 준다. 그런데 **성취기준(Outcomes) 기능과는 통합되어 있지 않다** ([Penn State ITLD](https://itld.psu.edu/2023/08/08/itlds-top-5-tips-for-creating-individualized-learning-paths-for-students-with-canvas-mastery-paths)). Learning Mastery Gradebook은 점수 대신 성취기준별 숙달 수준을 보여 주지만, 기관에 따라 관리자가 기능을 켜 줘야 쓸 수 있다 ([K-State](https://www.k-state.edu/assessment/training/canvas/canvas/improvelearning.html)). 성취기준, 루브릭, 과제, 분기 조건을 하나의 데이터 모델로 잇는 설계는 해외 1위 제품도 아직 완성하지 못한 영역이다. 한국처럼 성취기준 코드가 국가 단위로 정해진 환경에서는 오히려 유리하게 시작할 수 있다.

일본 사례는 다른 각도의 교훈을 준다. GIGA 스쿨 정책으로 초중학생 1인 1대를 거의 갖춘 일본에서는 과제 관리형 LMS보다 **수업 시간에 쓰는 도구**가 교사의 일상 사용을 끌고 간다. 수업 중 생각을 카드로 정리해 제출하고 반 전체가 비교하는 로이로노트는 약 14,000개 학교에 도입됐고, 2026년 9월 일일 이용자 300만 명을 넘었다 ([こどもとIT](https://edu.watch.impress.co.jp/docs/news/2143925.html) 〔미검증: 업체 발표〕). 대학 현장에서도 비슷한 한계가 보인다. 경남대 플립러닝 연구는 기존 LMS가 "조별 활동의 원활한 지원 불가(혹은 학생들이 사용하기 불편)"라고 지적했다 ([경남대 지역산업연구](https://www.kyungnam.ac.kr/CrossEditor/binary/files/000002/13.%EC%8B%AC%EC%88%98%EC%A7%84.pdf)). 국내 LMS는 사전 영상과 진도 관리에는 강하지만, 팀 공간, 동료평가, 협업 기록 같은 PBL 지원은 약하다.

## 교사, 학생, 학부모, 관리자는 같은 학생을 서로 다른 앱으로 본다

| 역할 | 핵심 업무 | 주로 쓰는 도구 | 가장 큰 마찰 |
|---|---|---|---|
| 교사(초중고) | 클래스 개설, 자료, 과제, 퀴즈 배포, 채점, 피드백, 공지, 수행평가, 세특 기록 | 교육청 플랫폼, Google Classroom, 클래스팅, 하이클래스, 패들렛, NEIS | 도구 파편화, NEIS 이중 입력, 기기 관리 업무 |
| 학생 | 과제 수령, 제출, 영상 시청, 퀴즈 | 위 플랫폼들, AIDT, 대학은 LearningX, 코스모스 | 계정 여러 개, 진급 때 계정 재발급, 접속 끊김 |
| 학부모 | 알림장, 가정통신문 확인, 동의서 회신, 상담 | e알리미, 하이클래스, 클래스팅, 오픈채팅 | 소통 창구 혼재, 교권 경계 |
| 관리자, 학교 IT | 계정 발급, SW 선정, 심의, SSO, 기기 관리 | 교육청 SSO 포털, Google 관리 콘솔, 학운위 | 전담 인력 없음, 개인정보 책임 |
| 대학 교수, 학생 | 주차별 콘텐츠, 진도율 출석, 과제, 표절검사, 시험 | LearningX, 코스모스, Zoom, 카피킬러, Turnitin | 출석 규칙, 배속 제한, 플랫폼 왕복 |

### 교사: 수업 도구에서 일하고, NEIS에 다시 적는다

교사의 하루는 민간, 교육청 플랫폼에서 시작해 NEIS에서 끝난다. 클래스팅의 무료 기본 기능은 클래스 개설, AI 평가 배부, 과제 자동채점, 자료실, 채팅(클래스톡), 무료 통화다 ([비즈니스리포트](http://www.businessreport.kr/news/articleView.html?idxno=46940)). 하이클래스에는 알림장, 설문, 상담, 방과후 신청과 전자서명을 받는 가정통신문, 출결 관리가 있다 ([하이클래스 공식](https://www.hiclass.net/)). 그러나 수행평가 점수, 세특, 공식 출결은 2023년 6월 개통한 4세대 나이스(34개월 동안 2,824억 원 투입)에만 기록된다 ([뉴시스](https://www.newsis.com/view/NISX20230707_0002368624)). 외부 LMS가 NEIS와 공식으로 연동되는 경로는 이번 조사에서 확인되지 않았다. 그래서 교사는 LMS에서 엑셀로, 엑셀에서 NEIS로 손으로 옮겨 입력하는 것으로 추정된다. 고교학점제 이후 한 교사가 4~5과목을 맡는 경우가 늘어, 과목별 자료와 평가를 재사용하는 기능과 업무 자동화가 가장 크게 체감되는 가치가 됐다. 세특은 민원과 대입에 직결된다. 부정적인 평가를 쓰면 "자퇴시키겠다"는 학부모 민원이 들어오는 사례도 있다 ([다음/뉴스](https://v.daum.net/v/20260722043127700)). 언제 어떤 산출물을 보고 판단했는지 근거를 보관하는 기능은 교사를 보호하는 장치이기도 하다.

### 학생: 계정은 많고, 학년이 바뀌면 다시 만든다

학생은 교육청 플랫폼, Google Classroom, 클래스팅, AIDT의 계정을 오가며 과제를 받는다. Google 교육청 계정 구조에서는 학생 비밀번호를 학교 관리자만 바꿀 수 있다. 교육청 계정으로 만든 수업에는 다른 지역 계정의 학생이 들어올 수 없다 ([제주 G Suite 안내](https://sites.google.com/view/guidegsuitejeju/%ED%99%88)). 전학생이나 공동교육과정 수강생이 막히는 지점이다. 부산 '펜즈(PENZ)'는 이 문제를 정면으로 다뤘다. NEIS 학적 정보와 연동해 학생 계정 생성과 진급 처리를 자동화하고, "계정 하나로 12년"을 내세운다 ([이투데이](https://www.etoday.co.kr/news/view/2619858)). 교육청 만족도 조사에서는 하이러닝을 쓰는 학생의 90%가 긍정적으로 답했다 ([머니투데이](https://www.mt.co.kr/policy/2025/11/11/2025111114323746571)). 다만 이 조사는 실제로 쓰는 사람만 대상으로 했다. 대학생의 일상은 주차별 영상 시청과 진도율 채우기, 과제, 퀴즈 제출이다. 영상 배속 제한을 두고 학교와 학생이 계속 부딪친다(페인포인트 절 참조).

### 학부모: 가정통신문은 '회신 수합'이 핵심이고, 소통은 교권 문제가 됐다

**알림장**은 담임이 매일 보내는 준비물, 일정 공지이고, **가정통신문**은 학교가 보내는 공식 안내문으로 동의서, 설문 회신을 받는다. 2013년 출시된 e알리미는 전국 4,000여 개 학교, 유치원에서 쓰인다. 이 서비스는 학부모 댓글과 회신을 관리자가 승인해야만 열어 줘서 교사 부담을 조절한다 ([코리아데일리](https://www.koreadaily.com/article/20260313140107868)). 교사는 사생활을 지키려고 개인 번호 대신 오픈채팅을 쓰고, 학부모는 안전 문제로 이를 반대하는 갈등도 있다 ([코리아데일리](https://www.koreadaily.com/article/20260313140107868)). 교육부는 2026년 1월 22일 학교 민원 대응 방안을 발표했다. **3월부터 교사 개인 연락처와 SNS로 민원을 받는 것을 금지하고, 학교 대표번호와 온라인 소통 시스템(이어드림) 같은 공식 창구로 민원을 모은다**는 내용이다 ([YTN](https://www.ytn.co.kr/_ln/0103_202601221652293658)). 현장에서는 민원이 줄었는지 의문이라는 반응이 나온다 ([영남일보](https://www.yeongnam.com/web/view.php?key=20260316026551834)). 해외에서도 Google Classroom의 주간 보호자 이메일 요약 ([Google for Education](https://edu.google.com/products/classroom/?hl=en)), 100개 이상 언어로 가족 메시지를 자동 번역하는 Seesaw처럼 ([Seesaw](https://seesaw.com/features/ai-enhanced-instruction) 〔업체 자료〕) 실시간 알림보다 요약과 번역 쪽으로 가고 있다. 미국 교육자의 61%는 "학부모가 학교 기술 사용이 과다하다고 본다"고 답했다 ([EdWeek](https://www.edweek.org/technology/how-teachers-are-tackling-the-techlash/2026/07)).

### 관리자, 학교 IT: 전담자는 없고, 법적 책임은 생겼다

학교의 IT 관리는 대개 전담 인력이 아니라 정보부장 교사가 맡는다. 충남 교원단체 공동 설문에서 응답 교사의 60.4%가 정보화 기기 관리 업무를 해 본 적이 있었고, 98%는 이것이 교사 업무가 아니라고 답했다 ([교육희망](https://news.eduhope.net/27642)). 시도교육청들은 서비스마다 계정을 따로 관리하는 부담을 줄이려고 잇따라 통합 로그인 포털을 열었다. 부산 펜즈는 2026년 9월 개통 열흘 만에 누적 접속 20만 건, 가입자 1만 명을 기록했고(교육청 발표) ([교육플러스](https://www.edpl.co.kr/news/articleView.html?idxno=21405)), 인천 AIEP와 서울 SEN스쿨도 같은 방향이다 ([경인매일](https://www.kmaeil.com/news/articleView.html?idxno=651438); [서울교육연구정보원](https://webzine.serii.re.kr/%EC%97%B0%EC%86%8D-%EA%B8%B0%ED%9A%8D-%EC%97%90%EB%93%80%ED%85%8C%ED%81%AC-%EC%A0%95%EB%B3%B4%E2%91%A3%EC%84%9C%EC%9A%B8%EA%B5%90%EC%9C%A1%ED%95%99%EC%8A%B5%ED%94%8C%EB%9E%AB%ED%8F%BCsen%EC%8A%A4/)). 2026학년도부터는 학교장이 학습지원 SW를 고를 때 교원 의견을 듣고, 기준 충족 여부를 확인하고, **학교운영위원회(학운위, 교원, 학부모, 지역위원이 학교 운영을 심의하는 법정 기구)** 심의를 거쳐야 한다 ([교육부 보도자료](https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=105007&lev=0&m=020)). 한국교총 등은 IT 비전문가인 교원에게 보안 책임을 떠넘긴다고 반발했다 ([한국교육신문](https://hangyo.com/news/article.html?no=106227)). AIDT 사례에서 보듯 실제 구매와 정책 결정의 주체는 시도교육청이다.

대학에서는 학사 시스템과 연동해 강의실이 자동으로 개설된다. KAIST KLMS가 그런 예다 ([KAIST CELT](https://celt.kaist.ac.kr/encelt/html/sub04/0401.html)). 원격수업의 출석, 폐강, 분반 같은 세부 사항은 「대학등의 원격수업 운영에 관한 훈령」(2022)에 따라 각 대학 학칙으로 정한다 ([법제처](https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000198212&lsId=76256&chrClsCd=010202)). 조교와 행정직원의 권한, 업무 흐름을 다룬 자료는 찾지 못했다.

## 국내 대학은 두 벤더, 초중고는 네 갈래, 해외는 Canvas와 Classroom

### 한국 초중고: 공공, 교육청, 글로벌, 민간이 겹쳐 있다

2020년 원격수업기에는 e학습터(초등)와 EBS 온라인클래스(중고등)라는 공공 LMS가 중심이었다. 2021년 개학 4일째 두 플랫폼의 접속자를 합치면 약 77만 명이었다 ([뉴시스](https://newsis.com/view/?id=NISX20210305_0001360727&cid=10205)). 2025~2026년 현재 이용 현황은 확인하지 못했다. 지금은 네 갈래가 겹쳐 있다. 첫째는 교육청 플랫폼이다. 경기 하이러닝은 2025년 4월 2,640교, 학생 86만 9,351명, 교사 6만 7,415명이 활용했고, 6월에는 학생 110만여 명, 가입률 "90% 이상"이라고 교육청이 밝혔다 ([경기도교육청](https://www.goe.go.kr/goe/na/ntt/selectNttInfo.do?nttSn=1058346&mi=10102&searchAt1=&searchValue1=); [프레시안](https://www.pressian.com/pages/articles/2025111118055370540)). 둘째는 Google, Microsoft 같은 글로벌 워크스페이스로, 국내 학교 도입 수의 신뢰할 만한 통계는 없다. 셋째는 민간 학급 플랫폼이다. 클래스팅은 누적 가입자 890만 명을 내세우고 ([비즈니스리포트](http://www.businessreport.kr/news/articleView.html?idxno=46940) 〔업체 수치〕), 2024년 12월 월 구독 학교 2,500곳과 학생 구독자 21만 명을 넘었다 ([전자신문](https://www.etnews.com/20241217000170)). 넷째는 띵커벨, 패들렛, 캔바 같은 수업 도구다. 클래스팅은 **기본 기능은 무료로 두고 AI 학습 서비스는 학생 수 기준 월 구독으로 파는** 모델이다. 교사 개인이 먼저 쓰기 시작하고, 학교가 구독으로 전환하는 경로를 보여 준다.

### 한국 대학: LearningX(Canvas 계열) 대 코스모스(Moodle 계열)

국내 대학 LMS는 사실상 두 국내 벤더가 과점한 구조로 보인다. 공식 점유율 통계는 없다. 자이닉스의 **LearningX**는 Canvas 오픈소스를 현지화한 제품이다. 중앙대가 2018년 2학기에 처음 도입했다 ([뉴스와이어](https://www.newswire.co.kr/newsRead.php?no=878421) 〔업체 보도자료〕). 서울대는 Moodle 기반 구 eTL에서 2022년 Canvas 기반 New eTL로 옮겼고 ([대학신문](http://www.snunews.com/news/articleView.html?idxno=30908)), 고려대는 2025학년도부터 Blackboard를 LearningX로 바꿨다 ([고려대 공과대학 공지](https://eng.korea.ac.kr/square/notice_college_view.html?no=1328&page=1&key=)). 성균관대 i-Campus도 LearningX 기반이다 ([고대신문](https://www.kunews.ac.kr/news/articleView.html?idxno=43101)). 한양대 HY-ON이 LearningX라는 정보는 커뮤니티 자료에만 있다 ([나무위키](https://namu.wiki/w/%ED%95%99%EC%8A%B5%20%EA%B4%80%EB%A6%AC%20%EC%8B%9C%EC%8A%A4%ED%85%9C) 〔미검증〕). 유비온 **코스모스**는 Moodle 기반이다. 2020년 약 40개 대학에 적용됐고 ([ZDNet Korea](https://zdnet.co.kr/view/?no=20201012153316)), 2026년 5월 기준 대학, 기관, 기업 160여 곳에 깔려 있다. 후속 제품인 AI 학습경험플랫폼(**LXP**, 학습 추천과 AI 기능을 강조한 차세대 LMS를 가리키는 업계 용어) 코스모스 LXP는 전북대, 강원대, 서울시립대 등에서 2026년 1학기부터 운영 중이다 ([이데일리](https://www.edaily.co.kr/News/Read?newsId=02755206645386272&mediaCodeNo=257)). KAIST KLMS는 Moodle 기반이고, 연세대 LearnUs의 기반은 자료마다 엇갈린다.

대학들이 Blackboard를 떠난 이유는 기능 수보다 **한국형 운영 규칙** 때문이었다. 고려대는 "불안정한 모바일 환경, 출석 기능 부재, 해외 본사 응대 지연, 영어 UI"를 이유로 들었다 ([고대신문](https://www.kunews.ac.kr/news/articleView.html?idxno=43101)). 한양대 관련 보도는 출석 오류 개선과 동영상 부정 배속 방지 기능에 대한 기대를 전했다 ([hynews](https://hynews.ac.kr/news/articleView.html?idxno=10628)). 국내 대학 규정에는 "강의영상의 90% 이상을 수강하여야 출석 인정", "주차별 출석 인정 기간은 강의 개시 후 2주 이내" 같은 규칙이 있다 ([우송대 규정](https://www.wsu.ac.kr/site/main/download/rules/2021/4-1-57a.pdf)). 원격수업을 전공 편성과목의 30% 이내로 제한하는 대학 자체 상한도 있다 ([청강문화산업대](https://ck.ac.kr/wp-content/uploads/2024/09/sctl2.pdf)). 표절검사는 국문은 카피킬러, 영문은 Turnitin을 함께 쓴다 ([한국교원대](https://www.knue.ac.kr/aiedu/selectBbsNttView.do?key=1880&bbsNo=278&nttNo=62088)). 실시간 수업은 Zoom을 외부에서 연동하는데, "LMS 등록 이메일과 Zoom 등록 이메일이 동일"해야 동작하는 식의 결합도 흔하다 ([차의과학대 LMS](https://lms.cha.ac.kr/mod/ubboard/article.php?id=1&bwid=5338)). 학점을 주는 국가 공개강좌 플랫폼 **K-MOOC**의 학점 인정 범위도 대학마다 다르다. 연세대는 특별학점(P/NP) 학기 최대 1학점, 한성대는 졸업까지 최대 12학점이다 ([연세대](https://www.yonsei.ac.kr/bbs/wj/104/942453/artclView.do); [한성대](https://www.hansung.ac.kr/bbs/hansung/2127/224491/artclView.do)). 같은 '출석'과 '이수'라도 기관마다 규칙이 다르다는 점이 국내 시장의 진입 장벽이다.

### 해외: Big 4의 재편과 두 개의 대형 사건

| 시장 | 점유율 | 근거와 신뢰도 |
|---|---|---|
| 북미 고등교육(기관 수, 2024년 가을) | Canvas 39%, Blackboard 19%, Moodle 16%, Brightspace 16% | Phil Hill 보고서 2차 인용 ([research.com](https://research.com/education/lms-statistics)) 〔미검증〕 |
| 북미 고등교육(등록생 가중) | Canvas 약 50% | ([Cubite](https://cubite.io/blogs/lms-market-share-2026)) 〔미검증: 2차 출처〕 |
| 북미 K-12 | Google Classroom, Canvas, Schoology 합계 75% 이상 | ListEdTech 검색 스니펫 ([ListEdTech](https://compass.listedtech.com/a74xk-k12-mql0-inst-vb8n3-rwpxd/)) 〔미검증〕 |
| 북미 K-12(2026년 5월) | Classroom 31%, Canvas 24%, Schoology 19%, Moodle 7% | 2차 인용 ([Cubite](https://cubite.io/blogs/lms-market-share-2026)) 〔미검증〕, 2024년 수치와 충돌 |
| 일본 GIGA 2기 단말 OS | ChromeOS 60%, iPadOS 31%, Windows 10% | MM総研 조사 ([こどもとIT](https://edu.watch.impress.co.jp/docs/news/2035933.html)) |

북미 고등교육에서는 Canvas, Blackboard, Moodle, D2L Brightspace가 15년째 상위 4개 자리를 지키고 있다. 흐름은 Moodle, Blackboard에서 Canvas, Brightspace로 옮겨 가는 쪽이다 ([Phil Hill](https://onedtech.philhillaa.com/p/state-of-higher-ed-lms-market-for-us-and-canada-year-end-2024-edition) 〔미검증: 스니펫〕). K-12에서는 무료이고 Google Workspace에 묶여 있는 Classroom이 중소 학군에서, Canvas가 대형 학군에서 강하다. 2025년 9월 말 Blackboard의 모회사 **Anthology가 파산보호(Chapter 11)를 신청**했다. 2026년 3월에는 핵심인 교수, 학습 사업만 남긴 채 회사 이름을 다시 "Blackboard"로 바꿨다 ([EdWeek Market Brief](https://marketbrief.edweek.org/financing-investment/blackboards-parent-company-anthology-files-for-bankruptcy/2025/10); [Campus Technology](https://campustechnology.com/articles/2026/03/03/anthology-rebrands-as-blackboard-following-financial-restructuring.aspx)). 2026년 4~5월에는 **Canvas가 해킹 그룹 ShinyHunters가 연루된 유출 사고를 겪어 약 8,800개 기관, 약 2.75억 건의 기록이 노출**됐다. 이름, 이메일, 학번, 사용자 간 메시지가 포함됐다 ([UC Berkeley Law BCLT](https://www.law.berkeley.edu/research/bclt/bclt-legal-analysis/instructure-canvas-breach/); [Wikipedia](https://en.wikipedia.org/wiki/2026_Canvas_data_breach)). 침입 경로가 무료 교사 계정 프로그램 "Free for Teacher"였다는 분석도 있지만, 단일 분석에 근거한 것이다 〔미검증〕. 사고 뒤 기관들은 외부 연동(LTI)을 모두 다시 승인해야 했다 ([EdWeek](https://www.edweek.org/technology/a-cyberattack-on-canvas-could-cause-lasting-aftershocks-for-schools/2026/05)).

### 기능은 하나로 수렴했고, 그 위에 생성형 AI 층이 얹혔다

글로벌 LMS의 표준 기능은 비슷해졌다. 모듈 단위 강좌 구조, 루브릭이 붙은 과제와 화면 안에서 바로 채점하는 기능(Canvas SpeedGrader류), 점수형과 성취기준형 성적부, 조건부 경로, 토론, 보호자 요약, 학생정보시스템(SIS) 연동, 외부 도구 연동이다. 여기서 **SIS**는 학적, 성적을 관리하는 학교 행정 시스템으로, 한국의 NEIS에 해당한다. 예를 들어 Google Classroom은 PowerSchool, Infinite Campus 같은 미국 SIS와 OneRoster 표준으로 명단을 가져오고 성적을 내보낸다 ([Google for Education](https://edu.google.com/products/classroom/?hl=en)).

2025~2026년에는 주요 LMS가 모두 생성형 AI를 **교사가 설정하고 배정하는 가드레일 있는 튜터** 형태로 넣었다. Instructure는 OpenAI와 손잡고 교사가 맞춤형 AI 과제를 만드는 "LLM-Enabled Assignment"를 발표했다. 학습자 정보는 OpenAI와 공유되지 않고, 교사가 학생과 AI의 대화를 볼 수 있다 ([Nasdaq/PR Newswire](https://www.nasdaq.com/press-release/instructure-and-openai-announce-global-partnership-embed-ai-learning-experiences)). Google은 Workspace for Education 사용자 모두에게 Gemini in Classroom을 무료로 열었다 ([Google Blog](https://blog.google/products-and-platforms/products/education/classroom-ai-features/)). D2L Lumi Pro는 AWS Bedrock을 통해 Anthropic Claude를 쓴다 ([D2L Lumi FAQs](https://community.d2l.com/brightspace/kb/articles/34731-d2l-lumi-faqs)). Moodle은 4.5부터 AI 기능을 쓰는 위치(placement)와 LLM 공급자(provider)를 분리한 공급자 중립 AI 서브시스템을 갖췄다 ([Moodle Docs](https://docs.moodle.org/en/AI_subsystem)). Microsoft는 Copilot Chat을 13세 이상 학생에게만 제공한다 ([Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-365/education/guide/1-reference/manage-microsoft-365-education-ai-features)). Seesaw는 학생이 생성형 AI에 직접 접근하지 못하게 막는다 ([Seesaw](https://seesaw.com/features/ai-enhanced-instruction)). 저연령 학생에게는 교사를 거쳐서만 AI를 쓰게 하는 것이 업계 표준이다. 국내에서는 KAIST가 강의자료를 근거로 답하는 RAG 방식 AI 조교를 수강생 477명 수업에 적용해, 조교가 직접 답한 질문을 약 40% 줄였다 ([한국일보](https://www.hankookilbo.com/News/Read/A2025060511500002280)). 경일대는 2026년 1월부터 LMS 안에서 생성형 AI를 무료로 제공한다 ([경북일보](https://www.kyongbuk.co.kr/news/articleView.html?idxno=4060944)). 미국 공립교사의 60%는 업무에 AI를 썼고, 주 1회 이상 쓰는 교사는 주당 평균 5.9시간을 아꼈다고 스스로 보고했다. 그러나 68%는 AI 사용 교육을 받지 못했다 ([Gallup](https://news.gallup.com/poll/691967/teachers-using-ai-tools-save-hours-week.aspx)). Google, Microsoft, Canvas(Khanmigo)가 AI를 무료로 묶어 주기 때문에, 독립 LMS가 AI를 유료 추가 기능으로만 파는 전략은 K-12에서 불리하다.

## 가입률 90%와 '거의 안 쓴다' 88%가 공존하는 이유

### 위에서 내려온 플랫폼의 전형적 실패

가장 극적인 데이터는 경기 하이러닝이다. 교육청은 가입률이 90%를 넘고, 실제로 쓰는 교사의 83%가 "교수-학습에 도움"이 된다고 발표했다 ([프레시안](https://www.pressian.com/pages/articles/2025111118055370540)). 반면 경기교사노조가 교사 4,362명을 조사한 결과는 정반대였다. **88%가 "거의 사용하지 않는다"고 답했고, 주 3~4회 이상 쓰는 교사는 2%, 가입 과정에 강제성이 있었다는 응답은 76%**였다 ([인천일보](https://www.incheonilbo.com/news/articleView.html?idxno=1294525) 〔미검증: 검색 요약〕). 두 조사는 대상 집단이 달라 직접 비교할 수 없다. 그래도 계정 보유와 실제 사용이 크게 벌어져 있다는 점은 분명하다. LMS의 성과 지표는 가입자 수가 아니라 주간 활성 교사 수와 과제 배포 건수로 잡아야 한다. AIDT 역시 예산이 끊기자 85%가 사라졌다. 정책이나 강제 가입으로 만든 사용량은 지속되지 않는다.

### 파편화, 이중 입력, 업무 전가가 한꺼번에 온다

현장의 페인포인트는 서로 맞물려 있다. 서비스마다 계정을 따로 만들어야 해서 에듀테크가 늘수록 관리 부담도 커졌다 ([교육플러스](https://www.edpl.co.kr/news/articleView.html?idxno=21405)). 4세대 나이스는 개통 직후 다른 학교의 기말고사 답안지가 인쇄되고 수행평가 오류가 나는 등 혼란을 겪었다. 교사 96.8%가 접속 오류를 경험했다고 답했다 ([서울신문](https://m.seoul.co.kr/news/2023/07/14/20230714500128); [YTN](https://www.ytn.co.kr/_ln/0103_202306261738286923)). 공식 기록 시스템에 대한 신뢰가 낮은데 그 시스템과 연동도 안 되니, 이중 입력 부담은 더 커진다. 고교 교사들은 에듀테크 활성화 조건으로 '기기 관리 부담 경감'(94.3%)과 '구매 행정절차 간소화'(92.8%)를 가장 많이 꼽았다 ([뉴스1](https://www.news1.kr/society/education/5648601)). 학습 효과보다 행정 부담이 더 큰 장벽이라는 뜻이다. 해외도 다르지 않다. 미국 교사 약 3분의 1이 여러 학교 앱 사용 만족도를 10점 만점에 2점으로 평가했고, 주된 불만은 플랫폼 사이에서 데이터를 관리하는 시간이었다 ([eSchool News](https://www.eschoolnews.com/digital-learning/2025/04/28/too-many-apps-for-that-in-schools/) 〔미검증: 경쟁 벤더 Edsby 후원 조사〕). LMS를 쓰는 교사가 오히려 더 지치고 번아웃에 취약해졌다는 연구도 소개됐다. 예를 들어 학교가 LMS에 수업계획을 올리라고 하면서 종이 계획서도 따로 내라고 요구하는 식이다 ([Edutopia](https://www.edutopia.org/article/technology-integration/)).

### 대학의 진도율 출석은 '꼼수와 단속'의 순환을 만든다

국내 대학 LMS의 고질적 문제는 출석을 동영상 시청 시간이라는 대리 지표로 재는 데서 나온다. 부산대는 재생 시간이 영상 길이보다 짧은데도 출석이 인정된 사례를 다수 적발했다. 원인은 "동영상 속도 제어 플러그인 또는 브라우저 버그"였다 ([채널PNU](https://channelpnu.pusan.ac.kr/news/articleView.html?idxno=10336)). 한 대학에서는 '15배속' 확장 프로그램을 쓴 학생 40여 명이 F학점을 받았다 ([인사이트](https://www.insight.co.kr/news/309724)). 대학이 배속을 막자 이번에는 복습이 어렵다는 반발이 나왔다 ([동아대](http://dongan.dau.ac.kr/news/articleView.html?idxno=12244)). LearningX 도입 한 달 뒤 설문에서는 응답자 113명 중 53.1%가 이전 LMS가 더 편하다고 답했다 ([hynews](http://www.hynews.ac.kr/news/articleView.html?idxno=10820) 〔미검증: 대상 대학 불명확〕). 비대면 시험의 신뢰성도 무너졌다. 고려대에서는 약 1,400명이 듣는 교양 강의의 온라인 중간고사가 오픈채팅방 화면 공유로 무효 처리됐다 ([서울경제](https://m.sedaily.com/amparticle/14141422)). 서울대에서는 군 원격강좌 시험에서 수강생 36명 중 절반 가까이가 부정행위를 했지만, 로그로는 화면 내용을 확인할 수 없어 전원 무효 처리됐다 ([머니투데이](https://www.mt.co.kr/society/2025/12/21/2025122116460934510)). 교육부의 첫 전수조사에서 대학 정기시험 'AI 커닝'은 19건이었다 ([YTN](https://www.ytn.co.kr/_cs/_ln_0101_202611171144023411_005.html)). LMS 퀴즈 기능만으로는 대규모 비대면 시험의 신뢰성을 지킬 수 없다. 학습을 돕는 AI와 평가의 공정성 사이의 긴장은 앞으로 더 커질 것이다.

### 오전 9시 정각의 전국 동시 로그인

학교 LMS의 부하는 특이하다. 2020년 교육부는 e학습터와 EBS 온라인클래스를 각각 300만 명이 동시에 접속할 수 있는 수준으로 늘렸다 ([뉴시스](https://www.newsis.com/view/NISX20200409_0000989073)). 그런데도 2차 온라인 개학일 오전 9시에 로그인 장애가 났다. 교육부는 소셜 로그인을 처리하는 외부 플랫폼의 통신 지체를 원인으로 설명했다 ([뉴시스](https://www.newsis.com/view/NISX20200416_0000996086)). 당시 보도된 최대 동시접속자는 e학습터 12만여 명, EBS 26만여 명으로 설계 용량에 한참 못 미쳤다 〔미검증: 개별 기사 미특정〕. 서버 증설 작업 중에는 온라인 학급방 자료가 사라지는 사고도 있었다 ([YTN](https://www.ytn.co.kr/_ln/0103_202004061840384211)). 병목은 서버 용량보다 **인증 경로와 동영상 전송**이었다.

## 개발자를 위한 설계 지도: 등록, 성취기준, 규칙, 표준, 규제

### 핵심 도메인 모델은 '누가 어느 분반에 어떤 역할로 있는가'에서 시작한다

Canvas, Moodle, Google Classroom은 같은 뼈대를 공유한다. 기관에서 강좌, 분반으로 이어지는 계층 조직이 있고, 수강 등록으로 역할을 준다. 강좌 안에는 학습 활동이 있고, 그 결과가 성적부에 모인다. Canvas에서는 역할이 사용자 속성이 아니라 **등록(enrollment)의 속성**이다. student, teacher, TA, observer(보호자), designer 같은 역할이 강좌나 분반 등록마다 붙는다 ([Canvas Enrollments API](https://apis.io/apis/canvas-lms/canvas-lms-enrollments-api/)). Canvas는 과제, 제출물, 성취기준(Outcomes)도 각각 별도 API로 나눈다 ([Canvas LMS REST API](https://apis.io/apis/canvas/canvas-lms-rest-api/)). Moodle은 시스템, 카테고리, 강좌, 모듈 같은 맥락(Context)에 역할을 배정하고 권한(Capability)을 상속하거나 재정의하는 구조다 ([Moodle Developer Docs](https://moodledev.io/docs/apis/subsystems/access) 〔사전지식〕). 한국 학교에서는 한 교사가 담임반 하나와 여러 교과 분반을 동시에 맡고, 학기 중에 전입, 전출이 잦다. 그래서 Canvas식 등록 기반 역할이 잘 맞는다. 여기에 학년, 반, 번호, 보호자, 출결, 진도율, 성취기준 코드를 처음부터 핵심 개념으로 넣어야 한다.

| 엔티티 | 한국 학교에서의 의미 | 설계 포인트 |
|---|---|---|
| Organization | 교육청 → 학교(대학은 단과대, 학과) | 교육청 단위 테넌트, 학교 간 공동교육과정 지원 |
| AcademicTerm / CurriculumVersion | 학년도, 학기, 2015/2022 개정 교육과정 | 학년별로 교육과정 버전을 매핑 |
| Homeroom vs Course, Section | 담임반(학적 단위) vs 과목 개설 분반(수업 단위) | 고교학점제 이후 둘을 반드시 분리 |
| User + Enrollment(user, section, role, 기간) | 교사, 학생, 조교 역할은 분반마다 다름 | 전입, 전출, 진급을 등록 기간으로 표현 |
| GuardianRelation | 학부모–학생 관계 | 별도 엔티티로, 14세 미만 동의 주체와 연결 |
| Outcome(성취기준) | 국가 성취기준 코드 | 루브릭 기준, 문항, 과제와 다대다 정렬 |
| Activity / Submission / Rubric | 과제, 퀴즈, 토론, 외부 도구, 제출물, 수행평가 채점 기준 | 루브릭 점수가 성취기준 증거로 흐르게 설계 |
| ObservationNote / Evidence | 교사 관찰 메모, 산출물 링크 | 세특 초안의 근거로 쓰고, 출처와 날짜 보존 |
| GradeItem / GradeCategory | 수행평가 항목, 반영 비율 | NEIS 입력 양식으로 내보내기 |
| AttendanceRecord / CompletionRule | 과목 출석, 진도율, 이수 판정 | 규칙을 코드가 아닌 설정으로 관리 |
| Notice / Response / Consent | 알림장, 가정통신문 회신, 법정대리인 동의 | 회신 수합, 미확인자 재알림, 전자서명 |
| LearningEvent | 학습 이벤트 로그 | xAPI Statement 형식, 별도 저장소(LRS) |

특히 중요한 것은 **규칙을 코드에 박지 않는 것**이다. 대학의 "영상 90% 시청, 2주 인정 기간, 배속 불인정"과 고교학점제의 "공통과목은 출석률+성취율, 선택과목은 출석률만"은 기관마다 다르고 해마다 바뀐다. 2026년에 실제로 바뀌었다. 출석, 이수 판정은 기관이 설정하는 정책 객체로 만들고, 판정 결과에는 당시 적용된 규칙 버전을 함께 저장해야 감사와 민원에 대응할 수 있다. 진도율은 "영상 길이 대비 실제 재생 구간의 합집합"으로 계산하는 편이 낫다. 재생 이벤트는 매초 서버로 보내지 말고 구간 단위로 묶어서 보내야 한다(조사자 추론). 출결은 NEIS가 공식 기록이므로, LMS는 원격수업 출석이나 참여 확인 수준으로 범위를 좁혀 이중 입력을 만들지 않는 것이 현실적이다.

### 필수 기능은 '기록을 줄여 주는 순서'로 고른다

현장 데이터를 거꾸로 따라가면 우선순위가 나온다. 1단계(없으면 아무도 쓰지 않는 기능)는 다음과 같다. CSV 업로드나 교육청 SSO로 명단을 자동으로 만들고 진급을 처리하는 기능, 과목, 분반 단위 클래스, 과제, 퀴즈, 루브릭 채점과 피드백, 점수형과 성취기준형을 함께 보여 주는 성적부, 공지와 가정통신문 회신 수합이다. 여기에 관찰 메모를 쌓아 세특 초안을 만드는 보조 기능과 NEIS 양식 내보내기가 들어간다. 세특 보조는 2026 기재요령에 따라 교사가 쓴 기록을 다듬는 데까지만 허용된다. 그래서 근거를 표시하고, 교사가 주지 않은 사실은 비워 두고, NEIS 바이트 기준 글자 수를 세는 UX가 필수다. 실제로 "교사가 주지 않은 사실은 쓰지 않고 '교사 확인 필요'로 비우는" 방식의 개인 프로젝트가 이미 나와 있다 ([GitHub saenggibu-skill-high](https://github.com/teaju00/saenggibu-skill-high)). 2단계는 동영상 진도율과 설정 가능한 출석 규칙, 조건부 공개와 분기 경로, 그룹 과제와 동료평가 같은 PBL 지원, 로이로노트식 수업 중 실시간 제출, 비교, 보장지도 흐름, 학교 간 공동교육과정 명단이다. 3단계는 교사가 배정하고 대화 로그를 볼 수 있는 AI 튜터, 교사용 문항, 루브릭 생성, 학습분석 대시보드다. 학부모 소통 기능을 넣는다면 교사 번호 비노출, 응답 가능 시간 설정, 공식 창구로의 라우팅, 기록 보존이 2026년 민원 대응 방안 이후 사실상 기본 요건이다.

### 표준: LTI 1.3을 먼저, OneRoster와 xAPI를 그다음에

**LTI(Learning Tools Interoperability)**는 LMS 안에서 외부 학습 도구를 실행하고 사용자 정보와 성적을 주고받는 국제 표준이다. LTI Advantage는 세 서비스로 구성된다. 성적부 컬럼을 관리하는 AGS, 명단과 역할을 조회하는 NRPS, 교사가 도구 안의 콘텐츠를 골라 강좌에 넣는 Deep Linking이다 ([1EdTech LTI Advantage](https://www.imsglobal.org/node/177591)). 인증 요건은 Core 1.3, Deep Linking 2.0, NRPS 2.0이다 ([1EdTech Conformance Guide](https://www.imsglobal.org/node/177586)). 다만 학교 실무에서 체감 가치가 가장 큰 것은 성적을 받아오는 AGS다. LTI 1.3의 보안 모델은 OIDC 로그인과 JWT 서명에 기반한다 〔사전지식〕. **OneRoster 1.2**는 명부(Rostering), 학습자원(Resources), 성적부(Gradebook) 세 서비스를 REST와 CSV 두 방식으로 정의한다. CSV 파일 22개와 REST 엔드포인트 81개로 이뤄진다 ([OneRoster 1.2](https://www.imsglobal.org/spec/oneroster/v1p2); [Implementation Guide](https://standards.1edtech.org/oneroster/guides/standards/v1p2/impl)). 일본은 공식 "Japan K-12 Profile"을 갖고 있다 ([1EdTech](https://www.imsglobal.org/node/224043)). NEIS는 OneRoster 같은 공개 명부 API를 제공하지 않는 것으로 알려져 있다 〔미검증〕. 그래서 OneRoster CSV 형식을 빌려 학년, 반, 번호를 확장한 '한국 프로파일'을 자체적으로 설계하는 것이 현실적인 출발점이다.

학습 데이터는 처음부터 **xAPI**로 설계하는 것이 좋다. xAPI는 학습 활동을 "누가(actor) 무엇을 했고(verb) 무엇에 대해(object) 결과가 어땠는지(result)"라는 문장 형식으로 기록하는 표준이고, 이 기록은 LRS(Learning Record Store)라는 별도 저장소에 쌓는다. 국내 연구도 xAPI, Caliper, cmi5를 학습 데이터 수집 표준으로 비교한다 ([KoreaScience](https://koreascience.kr/article/JAKO202414257268981.page)). AIDT 학습 데이터는 공공의 '통합학습기록저장소'에 쌓는 구조로 계획됐고 ([뉴시스](https://mobile.newsis.com/view/NISX20230608_0002332167)), KERIS의 약 800억 원 규모 학습데이터 활용체계 사업은 LG CNS가 맡았다 ([디지털데일리](https://www.ddaily.co.kr/page/view/2024030518001255110)). AIDT가 교육자료로 바뀐 뒤 이 체계가 어떻게 되었는지는 확인하지 못했다. 문항 교환용 QTI, 강좌 패키지용 Common Cartridge, 기존 콘텐츠용 SCORM, cmi5는 우선순위가 낮지만, 교사 연수 콘텐츠나 민간 콘텐츠를 들여오려면 재생기 수준의 지원은 고려할 만하다 ([1EdTech QTI](https://www.1edtech.org/standards/qti) 〔사전지식〕). 인증은 KERIS가 운영하는 공공 통합인증 **교육디지털원패스**가 사실상의 표준이다. 연동 방식이 '일반회원'과 '학교회원'으로 나뉜다 ([원패스 연동 가이드](https://pengha.oc.nhncloud.com/penghi/api/v2/attachments/notice/dd5ada8e6dc448aa80963ae883f652d3.pdf)). 프로토콜이 OIDC인지 SAML인지, 민간 LMS의 연동 조건이 무엇인지는 확인하지 못했다. 원패스, Google Workspace for Education, Microsoft 365 Education 세 가지를 인증 제공자로 지원하는 것을 목표로 잡는 편이 안전하다.

### 규제: 2026년부터 컴플라이언스가 입장권이 됐다

가장 중요한 규제는 **초중등교육법 제29조의2**(2025년 8월 신설)다. 학교장은 학생 개인정보를 수집, 이용, 제공하거나 교과 성취기준 관련 콘텐츠를 담은 학습지원 SW를 고를 때, 교육부가 개인정보보호위원회와 협의해 정한 기준을 지키고 학운위 심의를 거쳐야 한다. 기준은 2025년 12월 29일 발표됐고 2026학년도 1학기부터 적용됐다 ([교육부 보도자료](https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=105007&lev=0&m=020); [에듀프레스](https://www.edupress.kr/news/articleView.html?idxno=21594)). 필수기준은 다섯 가지로 정리된다. 개인정보 최소 처리, 안전성 확보 조치, 열람, 정정, 삭제, 처리정지 절차, 만 14세 미만 아동 보호, 보호책임자 지정과 제3자 제공, 위탁 관리다. **하나라도 충족하지 못하면 사용할 수 없다** ([에듀프레스](https://www.edupress.kr/news/articleView.html?idxno=21594); 서울시교육청 가이드 요약 [maily.so](https://maily.so/askedtech/posts/e9o08714z8w) 〔미검증: 뉴스레터〕). 선택기준(교육목표 적합성, 콘텐츠 품질, 접근성 등)은 학교가 자율로 고른다 ([교육플러스](https://www.edpl.co.kr/news/articleView.html?idxno=19128)). 성취기준 코드를 콘텐츠에 붙이는 LMS는 거의 확실히 심의 대상이다. 따라서 필수기준 충족 증빙과 학운위 심의 자료 템플릿도 제품의 일부로 준비해야 한다. 미리캔버스와 학교종이가 체크리스트를 공개한 것도 같은 이유다 ([학교종이](https://schoolbell-e.oopy.io/learning-software-guideline)).

개인정보보호법 제22조의2는 만 14세 미만 아동의 개인정보를 처리할 때 법정대리인 동의를 받고 이를 확인하도록 한다 ([maily.so](https://maily.so/askedtech/posts/e9o08714z8w) 〔미검증: 법령 원문은 국가법령정보센터에서 확인 필요〕). 초등 전체와 중1 일부가 여기에 해당하므로 가입 흐름이 학년마다 달라진다. 개인정보위가 2026년 11월 11일 에듀테크 5개사를 점검한 결과는 실제로 어디서 문제가 나는지 알려 준다. 지적 사항은 법정대리인 동의 절차 미흡, 위탁 후 수탁자 미공개, 탈퇴 회원 정보의 운영 DB 보관, 관리자 권한, 접속기록 관리 미흡이었다 ([아이뉴스24](https://inews24.com/view/2025379); [MTN](https://news.mtn.co.kr/article/2026111210033746110)). 그대로 설계 체크리스트로 쓸 수 있다. 학교가 개인정보처리자이고 업체가 수탁자인 구조를 명확히 하고, 재수탁자까지 공개하고, 학년 말과 탈퇴 시 운영 DB에서 실제로 파기하는 배치를 두고, 관리자 접근 기록을 보관해야 한다. 교육청이나 공공 납품을 노린다면 KISA의 클라우드 보안인증 **CSAP**를 고려해야 한다. SaaS 표준등급은 79개, 간편등급은 31개 통제 항목이고 ([벤처스퀘어](https://www.venturesquare.net/1008528) 〔미검증: 자료마다 30개로도 표기〕), 취득에 6개월 이상 걸린다 ([디지털데일리](https://www.ddaily.co.kr/page/view/2024051922173511974)). 학교가 개별 선택하는 시장에서 CSAP가 법적 필수인지는 확인하지 못했다. 웹 접근성은 장애인차별금지법 등에 따라 의무이며, 기준은 KWCAG 2.2의 33개 검사 항목이다 ([요즘IT](https://yozm.wishket.com/magazine/detail/1942)). 동영상에는 자막과 대본을 올리는 기능이 필요하다. 저작권법 제25조는 학교가 수업 목적으로 공표된 저작물의 일부를 허락 없이 쓸 수 있게 하되 보상금을 내게 한다 ([문체부](https://www.mcst.go.kr/kor/s_policy/copyright/class/classPopup.jsp)). 수강생으로 접근을 제한하고 복제를 방지하는 기술적 조치 의무도 있는 것으로 알려져 있다 〔사전지식: 시행령 원문 확인 필요〕. 대학 시장에서는 원격수업 훈령과 학칙이, 원격대학에서는 수강 로그(접속 IP, 시각)를 5년간 확인할 수 있게 하는 운영 기준이 추가로 걸린다 ([휴넷 학사안내](https://wf.hunet.co.kr/attach/common/guide_haksa/response.do) 〔미검증: 적용 범위 불명〕). 해외 진출을 염두에 둔 미국, EU 개인정보 규제는 이번 노트의 조사 범위 밖이다.

### 아키텍처와 운영: 스파이크, 동영상, 테넌트 격리, 라이선스

2020년의 교훈은 구체적이다. 외부 인증 제공자(IdP) 장애가 LMS 전체를 멈추지 않도록 인증 경로를 격리해야 한다. 토큰 캐시, 세션 연장, 대기열과 재시도 UI가 그 수단이다. 오전 9시 스파이크에 대비해 미리 서버를 늘려 두고, 동영상은 HLS/DASH 스트리밍과 CDN으로 덜어 내야 한다. 대규모 증설이나 데이터 이전 작업은 검증 절차를 따로 둬야 한다. Canvas 유출 사고는 무료 교사 계정의 남용 방지, 테넌트 간 격리, 메시지 데이터 보호가 처음부터 설계 요구사항이어야 함을 보여 준다. 오픈소스를 참고할 때는 라이선스에 주의해야 한다. Canvas LMS는 AGPL이라 수정해서 SaaS로 제공하면 소스를 공개해야 할 수 있다. Moodle은 GPL이다 ([GitHub instructure/canvas-lms](https://github.com/instructure/canvas-lms); [moodledev.io](https://moodledev.io/) 〔사전지식〕). 코드를 가져다 쓰기보다 Canvas의 등록 기반 역할, API 설계와 Moodle의 권한, 이벤트 파이프라인을 **설계 참고용**으로 보는 편이 안전하다. 기기는 크롬북, 저가 태블릿, 스마트폰이 섞여 있으므로 PWA, 경량 번들, 오프라인 초안 저장을 고려할 만하다. 다문화 가정을 위해서는 UI 번역보다 **가정통신문 번역**이 더 큰 가치를 준다(조사자 추론).

## 결론

이번 조사로 분명해진 것은 한국 학교에 부족한 것이 콘텐츠를 나눠 주는 플랫폼이 아니라는 점이다. 2020년식 "공공 LMS로 진도 나가기"는 끝났다. 교육청이 만든 플랫폼은 가입률과 실사용 사이의 간극에 빠졌고, 국가가 만든 AI 교과서는 예산 근거와 함께 사라졌다. 남은 수요는 교사의 **기록 업무를 줄여 주는 도구**다. 수업 중 산출물과 관찰을 성취기준에 묶어 두었다가 수행평가 점수와 세특 초안으로 내보내고, 바뀌는 출석, 이수 규칙을 설정 하나로 따라가는 도구다. 이 영역에는 해외 1위 제품도 아직 공백이 있다. Canvas조차 분기 경로와 성취기준을 하나로 잇지 못했다. 국가 성취기준 코드와 NEIS라는 단일 기록 체계가 있는 한국은 오히려 이 연결을 설계하기 좋은 환경이다. 동시에 구매 결정권이 교사 개인, 학운위, 교육청으로 나뉘어 있다는 점도 중요하다. 교사가 무료로 써 보고, 학운위가 필수기준 증빙으로 승인하고, 교육청이 SSO와 예산으로 확산시키는 세 겹의 경로를 모두 고려해 제품을 설계해야 한다.

2026년을 기점으로 컴플라이언스는 비용이 아니라 진입 장벽이자 해자가 됐다. 필수기준, 14세 미만 동의, 수탁자 공개, 파기 배치, 접근성은 늦게 붙일수록 비싸다. 반대로 처음부터 넣으면 학운위 심의를 쉽게 만드는 판매 도구가 된다. 생성형 AI는 무료 번들 경쟁과 기재요령 규제 사이에 끼어 있다. 그래서 AI는 별도 상품이 아니라 "교사 관찰을 근거로만 쓰고, 근거를 보여 주고, 교사가 최종 승인하는" 기록 보조 기능으로 넣는 것이 가장 방어적이고 가치도 높다. 남은 불확실성은 개발 전에 직접 확인해야 한다. NEIS 외부 연동 양식, 교육디지털원패스의 프로토콜과 민간 연동 조건, 학습지원 SW 선정 기준의 원문 항목, 2025~2026년 교사 플랫폼 사용률의 전국 설문이 그것이다. 이 넷은 이번 조사에서 1차 출처를 확보하지 못했지만, 하나하나가 제품 범위를 바꿀 수 있는 변수다.
