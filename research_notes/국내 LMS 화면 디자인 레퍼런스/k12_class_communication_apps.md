# 국내 K-12 학급, 학교 소통 플랫폼 화면 디자인 레퍼런스 (클래스팅, 하이클래스, 아이엠스쿨, 클래스123, 학교종이, e알리미)

> 조사 일자: 2026-11-30
>
> 조사 방법과 한계: 이 세션의 네트워크에서 apps.apple.com, support.classting.com, blog.classting.com, www.hiclass.net, ditoday.com, schoolbell-e.oopy.io 등을 직접 열 수 없었다(DNS 차단). 따라서 아래의 인용 내용은 모두 웹 검색 결과 요약에 근거한 것이며 원문을 직접 확인하지 못했다. 이 문서 전체의 Cited Findings는 별도 표기가 없어도 〔검색 요약〕이다. 스크린샷과 이미지는 한 장도 직접 보지 못했으므로, 색상, 레이아웃 같은 시각 묘사는 텍스트 출처에 있는 것만 적었고 그 밖의 것은 〔추정〕으로 표시했다. 디자이너는 마지막 섹션의 URL을 직접 열어 스크린샷을 수집해 검증해야 한다.

---

## 1. 정보 구조(IA): 주 메뉴 구성과 역할별 홈

### Takeaway
확인된 구조 정보는 단편적이다. 클래스팅은 모바일 하단 탭바에 'AI' 탭이 있고 교사 전용 메뉴(학습 관리, AI 평가)가 역할과 클래스 관리자 권한에 따라 노출된다. 학교종이는 다자녀 보호자를 위해 사이드 메뉴에 자녀 이름을 표시하며, 클래스팅과 하이클래스 모두 역할(교사, 학생, 보호자)별로 가입하고 권한 범위가 다르다.

### Cited Findings
- **클래스팅**: 앱 버전 기록에 하단 탭 메뉴의 'AI 러닝' 명칭을 'AI'로 변경했다는 내용이 있다. 해당 버전은 7.23.43으로 검색 요약에 나오지만, 날짜 표기가 2025년 1월과 2026년 1월로 일관되지 않아 시점 확인이 필요하다. — [클래스팅 앱 - App Store](https://apps.apple.com/kr/app/%ED%81%B4%EB%9E%98%EC%8A%A4%ED%8C%85/id510033756)
- **클래스팅**: 2022년 부산 학교 안내문은 이미 "하단의 [AI] 탭을 선택하세요"라고 안내해, 하단 탭바에 AI 계열 탭이 오래전부터 존재했음을 보여준다. — [부산 학교 클래스팅 AI 활용 안내 PDF](https://school.busanedu.net/upload/bbs/files/2022/school/hischool/ntt/5157681/07/70093287762b3520340c69beb824e7a5.pdf)
- **클래스팅**: AI 평가 메뉴는 초중고 선생님 역할이면서 클래스 관리자인 경우에만 보인다. 'AI 리포트'와 '배부이력'은 PC 웹에서만 확인할 수 있다. — [AI 평가로 더욱 손쉬운 과제 관리 (클래스팅 고객센터)](https://support.classting.com/hc/ko/articles/15142388377625-AI-%ED%8F%89%EA%B0%80%EB%A1%9C-%EB%8D%94%EC%9A%B1-%EC%86%90%EC%89%AC%EC%9A%B4-%EA%B3%BC%EC%A0%9C-%EA%B4%80%EB%A6%AC)
- **클래스팅**: 학생은 '알림' 탭 또는 'AI 러닝 → 나의 학습 현황'에서 배부된 AI 평가를 확인한다. 교사는 '학습 관리' 탭에서만 도전 과제를 만들 수 있다. — 같은 출처, [클래스팅 AI 2025 업데이트](https://blog.classting.com/classting-ai-2025-updates/)
- **클래스팅**: 알림장 메뉴명이 학교급에 따라 다르다. 초등학교와 유치원은 '알림장', 그 외 학교는 '안내사항'으로 표시된다. — [알림장/안내사항 및 공지글 작성하기 (클래스팅 고객센터)](https://support.classting.com/hc/ko/articles/15280887291801-%EC%95%8C%EB%A6%BC%EC%9E%A5-%EC%95%88%EB%82%B4%EC%82%AC%ED%95%AD-%EB%B0%8F-%EA%B3%B5%EC%A7%80%EA%B8%80-%EC%9E%91%EC%84%B1%ED%95%98%EA%B8%B0)
- **클래스팅**: 고객센터에 '클래스 첫 화면 개선 안내' 문서가 있다(내용은 열람 불가). — [클래스 첫 화면 개선 안내](https://support.classting.com/hc/ko/articles/10710800130329-%ED%81%B4%EB%9E%98%EC%8A%A4-%EC%B2%AB-%ED%99%94%EB%A9%B4-%EA%B0%9C%EC%84%A0-%EC%95%88%EB%82%B4)
- **클래스팅**: 앱스토어 설명에 보호자용 문구로 "학생, 자녀의 클래스 활동과 통계를 한 눈에 확인하세요"가 있다. 보호자용 탭 구성은 확인되지 않았다. — [클래스팅 앱 - App Store](https://apps.apple.com/kr/app/%ED%81%B4%EB%9E%98%EC%8A%A4%ED%8C%85/id510033756)
- **하이클래스**: 학교 안내문에 따르면 보호자와 학생의 이용 권한 범위가 달라 각자 해당 역할로 가입해야 한다. 결석사유서 제출은 학급별 설정이 있어야, 가정통신문 회신은 학교가 신청한 경우에만 쓸 수 있다. — [여천고 2025학년도 가정통신문 PDF](https://yeocheon.hs.jne.kr/data/attach_data/yeosu/yeocheon_hs/k2board/na/bbs_147412/ntt_1800570856/doc_d6b4v40c0=1fv3e=45v89=a9v98=c78cvef3fvaa25_v1811.pdf)
- **하이클래스**: 공식 사이트에는 알림장, 가정통신문, 급식, 설문 등의 메뉴 이름과 1:1 메시지 기능 '하이톡' 페이지가 있다. — [하이클래스 공식 사이트](https://www.hiclass.net/), [하이톡 소개](https://www.hiclass.net/hitalk)
- **학교종이**: 2025년 사용성 개선에서 다자녀 보호자를 위해 사이드 메뉴에 자녀 이름을 표시하도록 바꾸었고, 앱 바로 가기에 학생 이름을 추가했다. — [한 눈에 알아보는 학교종이 사용성 개선](https://schoolbell-e.oopy.io/2025v01)
- **아이엠스쿨**: 2025년 4월 '학원 알림장' 메뉴를 '클래스 알림장'으로 이름만 바꾸었고 위치와 아이콘은 그대로 두었다. 이유는 늘봄, 방과후, 어린이집 등 학교 밖 알림을 받는 보호자가 늘어서다. 학교 알림장과 클래스(학원 등) 알림장을 별도 메뉴로 분리한 구조다. — [아이엠스쿨 '학원'이 '클래스'로 변경 공지](https://iamservice.oc.nhncloud.com/iamclass/hc/mobile/notice/1079/?widget=)
- **아이엠스쿨**: 도움말 문서는 "아이엠스쿨 앱 > 우측 상단의 사람모양 아이콘"에서 계정 관련 기능에 들어가도록 안내한다(우측 상단 프로필 아이콘 패턴). — [아이엠스쿨 도움말 문서 875](https://iamservice.oc.toast.com/iamschoolkr/hc/mobile/article/875/?widget=)
- **클래스123**: 오래된 PC 안내서 기준으로 '수업 목록' 화면이 시작점이고, 그 화면에서 "부모님을 초대해주세요!"를 눌러 초대한다. '부모/학생 계정 관리' 메뉴가 따로 있다. 약 11년 전 자료라 현재 화면과 다를 수 있다. — [Class123 안내서 (PC 버전), SlideShare](https://www.slideshare.net/bravepops/class123-pc)

### Inferences
- 〔추정〕 국내 학급 소통 앱은 모바일에서 하단 탭바를, 웹에서 좌측 메뉴나 상단 메뉴를 쓰는 일반 패턴을 따를 가능성이 높지만, 이번 조사에서 텍스트로 확인된 것은 클래스팅 하단 탭('AI', '알림', '학습 관리')과 학교종이 사이드 메뉴뿐이다.
- 역할과 권한(교사이면서 클래스 관리자, 학교가 기능을 신청했는지 등)에 따라 메뉴가 보이거나 숨는 구조가 공통적이다. 우리 LMS도 "왜 이 메뉴가 안 보이는가"에 대한 빈 상태 안내(권한 없음, 학교 미신청 등)를 설계할 필요가 있다.
- 학교급에 따라 같은 기능의 이름을 바꾸는 클래스팅 사례(알림장 대 안내사항)는 초등과 중고등을 함께 지원하는 LMS가 참고할 만한 용어 현지화 패턴이다.
- 다자녀 보호자의 자녀 전환은 학교종이가 별도 개선 과제로 다룰 만큼 실제 불편 지점이었다. 보호자 홈에 자녀 전환 UI를 상단 고정하는 것이 좋다.

### Gaps
- 각 서비스의 하단 탭 이름과 순서 전체, 웹 사이드바 구성은 원문 또는 스크린샷을 보지 못해 확인하지 못했다.
- 역할별 홈 화면(교사 홈, 학생 홈, 보호자 홈)이 피드형인지 카드형인지 목록형인지에 대한 텍스트 근거를 찾지 못했다.
- 클래스123과 e알리미의 현재 메뉴 구성에 대한 2025-2026 자료를 찾지 못했다.

---

## 2. 주요 화면 레이아웃: 알림장, 가정통신문과 회신, 회신 현황판, 과제와 퀴즈, 메시지, 초대

### Takeaway
가정통신문 회신(동의, 설문, 전자서명) → 실시간 응답률 통계 → 미응답자 재알림 흐름은 클래스팅, 하이클래스, 학교종이가 공통으로 내세우는 핵심 패턴이다. 알림장은 첨부, 링크, 수신 확인(읽음 표시)과 미열람자 재알림이 기본이며, 학생 초대는 학생 코드와 보호자 코드를 따로 발급해 PDF 안내문으로 인쇄 배부하는 방식(클래스123)이 확인된다.

### Cited Findings
**알림장**
- **클래스123**: 알림장에 파일 첨부와 링크 삽입이 가능하고, 수신 확인으로 누가 읽었는지 볼 수 있다. 교사가 알림장을 보내면 보호자와 학생 앱에 도착 알림이 울린다. — [클래스123 완전정복 (티처빌)](https://www.teacherville.co.kr/class123/contents/1890.edu)
- **하이클래스**: 공식 사이트의 교사 추천글에 따르면 알림장에 굵은 글씨를 넣을 수 있고, 아직 읽지 않은 보호자에게 알림을 보낼 수 있다(공식 홍보 페이지의 선별 후기라 객관성은 낮다). — [하이클래스 공식 사이트](https://www.hiclass.net/)
- **학교종이**: 2025년 사용성 개선 항목에 '알림장 리뉴얼'이 포함되어 있다(구체 변경점은 확인 불가). — [학교종이 사용성 개선](https://schoolbell-e.oopy.io/2025v01)

**가정통신문 작성과 회신**
- **클래스팅 디지털 가정통신문**: 교사는 클릭 몇 번으로 설문과 전자서명 항목을 만든다. 사용 순서는 회원가입 → 학교 관리자 신청 → 주소록 등록 → 가정통신문 작성 → 배부 → 수신자 응답 제출 → 응답 결과 확인이다. — [클래스팅 디지털 가정통신문 소개](https://resources.classting.com/48622391-8b67-4f10-9589-c6c228eaf8b6), [팍스경제TV 기사](https://www.paxetv.com/news/articleView.html?idxno=87071)
- **하이클래스**: 가정통신문에 필요한 서명을 온라인으로 받을 수 있다. — [하이클래스 공식 사이트](https://www.hiclass.net/)
- **학교종이**: 읽기뿐 아니라 동의, 설문 등의 회신 응답이 가능하고, 웹사이트에서도 회신할 수 있어 스마트폰이 없는 보호자도 쓸 수 있다. 앱스토어 소개에서는 전자서명 제출을 내세운다. — [운산초 학교종이 안내](http://www.woonsan.es.kr/wah/main/bbs/board/view.htm?menuCode=13&domain.dataNo=16170), [학교종이 App Store](https://apps.apple.com/KR/app/id1046769258)
- **학교종이**: 개발 동기가 "기존 앱들은 가정통신문 내용을 통보만 할 수 있고 수합 기능이 없었다"는 점이었다. 학년, 학급, 학생 단위로 배부하고 응답을 회수해 통계와 엑셀로 확인한다. — [디트NEWS24 학교종이 개발 교사 인터뷰](http://www.dtnews24.com/news/articleView.html?idxno=392828)
- **학교종이**: 2025년 개선에서 '제출 게시판'과 '특수 게시판'의 혼동을 막는 수정을 했다. 투약 의뢰서 같은 서식 제출 기능이 있다(리뷰에 언급). — [학교종이 사용성 개선](https://schoolbell-e.oopy.io/2025v01), [mwm.ai 학교종이 리뷰 모음](https://mwm.ai/apps/haggyojongi/1046769258)

**회신 현황판**
- **클래스팅**: 실시간 응답률과 설문 결과를 다양한 그래프로 보여주는 자동 통계 리포트가 있고, 미응답 보호자에게 알림을 재전송할 수 있다. — [클래스팅 디지털 가정통신문 소개](https://resources.classting.com/48622391-8b67-4f10-9589-c6c228eaf8b6)
- **하이클래스**: 설문에 회신하지 않은 경우 자동으로 알림을 발송한다(교사 추천글). — [하이클래스 공식 사이트](https://www.hiclass.net/)
- **학교종이**: 응답 결과를 통계와 엑셀로 확인한다. — [디트NEWS24](http://www.dtnews24.com/news/articleView.html?idxno=392828)

**과제와 퀴즈(클래스팅 AI)**
- AI 평가는 수학, 사회, 과학과 AI 글쓰기 평가가 있고, 2025년에 평가 예약 기능이 추가되었다. 오답 재도전 기능이 출시되었고, 학생은 학습 페이지에서 '나의 문제 보관함'으로 바로 이동한다. 학습 페이지 전체 디자인이 통일되었다. — [업데이트: AI 글쓰기 평가 배부, 깔끔해진 AI 학습 페이지 (2025년 2월)](https://blog.classting.com/product-update-2502/), [클래스팅 AI 2025 업데이트](https://blog.classting.com/classting-ai-2025-updates/)
- 2025 업데이트에 "더욱 세련된 디자인으로 경험하는 AI 학습 지도" 항목과 게이미피케이션 업데이트가 있다. — [클래스팅 AI 2025 업데이트](https://blog.classting.com/classting-ai-2025-updates/)
- AI 리포트와 배부이력은 PC 웹 전용이다. — [AI 평가로 더욱 손쉬운 과제 관리](https://support.classting.com/hc/ko/articles/15142388377625-AI-%ED%8F%89%EA%B0%80%EB%A1%9C-%EB%8D%94%EC%9A%B1-%EC%86%90%EC%89%AC%EC%9A%B4-%EA%B3%BC%EC%A0%9C-%EA%B4%80%EB%A6%AC)

**교사와 보호자 메시지**
- **하이클래스 '하이톡'**: 1:1 메시지 기능이 별도 페이지로 소개된다. 앱스토어 보호자 리뷰에서는 알림장을 놓쳐도 교사에게 바로 물어볼 수 있어 편하고 안심된다는 반응이 많다. — [하이톡 소개](https://www.hiclass.net/hitalk), [하이클래스 App Store](https://apps.apple.com/kr/app/%ED%95%98%EC%9D%B4%ED%81%B4%EB%9E%98%EC%8A%A4/id1472488819)
- **학교종이 '종이 톡'**: 2025년 개선에서 보호자 연락처가 2개일 때 부모 구분이 어려웠던 문제를 '보호자 1, 보호자 2'로 나누어 표기하고, 채팅방 이름 규칙을 바꾸었다. — [학교종이 사용성 개선](https://schoolbell-e.oopy.io/2025v01)

**학생과 보호자 초대**
- **클래스123**: 학급을 만들면 학생용과 보호자용 개별 초대 코드가 담긴 안내문 PDF가 자동으로 내려받아지고, 이를 출력해 학생에게 나눠 준다. '부모/학생 계정 관리'에서 초대코드 파일을 다시 받거나 개별 코드를 보고, 필요하면 ID와 비밀번호를 교사가 만들어 줄 수 있다. 학생과 보호자가 머쓱(행동 기록) 이력과 메모를 볼 수 있는지 공개 범위를 설정할 수 있다. 자료가 오래되어 현재 화면과 다를 수 있다. — [Class123 안내서 (PC 버전)](https://www.slideshare.net/bravepops/class123-pc), [jaebu.com Class 123 소개](https://www.jaebu.com/p/class-123)
- **학교종이**: 2025 담임교사용 웹사이트 매뉴얼에 학생 명단 입력 방식이 안내되어 있다(교사가 명단을 등록하는 구조). — [학교종이 웹사이트 매뉴얼(담임교사용) ver 2025 PDF](https://cdn.schoolbell-e.com/docs/%ED%95%99%EA%B5%90%EC%A2%85%EC%9D%B4%20%EC%9B%B9%EC%82%AC%EC%9D%B4%ED%8A%B8%20%EB%A7%A4%EB%89%B4%EC%96%BC(%EB%8B%B4%EC%9E%84%EA%B5%90%EC%82%AC%EC%9A%A9).pdf)

### Inferences
- 차용할 패턴: (1) 가정통신문 작성기에 "동의/비동의, 설문 문항, 전자서명" 블록을 조합하는 구조, (2) 배부 후 실시간 응답률 그래프와 미응답자 목록, (3) 미응답자에게 한 번에 재알림 보내는 버튼, (4) 엑셀 내보내기. 세 서비스가 공통으로 홍보하는 기능이라 국내 교사의 기대 수준으로 봐야 한다.
- 차용할 패턴: 알림장 수신 확인(읽음/안읽음 명단)과 미열람자 재알림. 클래스123과 하이클래스 모두 내세운다.
- 차용할 패턴: 초대 코드를 학생용과 보호자용으로 분리하고 인쇄용 PDF 안내문을 자동 생성하는 클래스123 방식은 저학년 학급에서 실용적이다. 〔추정〕 QR 코드 초대 화면에 대한 텍스트 근거는 찾지 못했으므로, QR은 우리가 보완할 수 있는 지점이다.
- 피할 패턴: 서식 제출 게시판이 여러 종류로 나뉘면 혼동이 생긴다(학교종이가 2025년에 '제출 게시판'과 '특수 게시판' 혼동을 별도 수정). 제출형 게시물은 하나의 유형 안에서 옵션으로 구분하는 편이 낫다.
- 피할 패턴: 메시지 상대가 "누구의 보호자 몇 번"인지 불분명한 채팅방 이름(학교종이 수정 사례). 채팅방 제목에 학생 이름과 보호자 관계를 명시하자.
- 〔추정〕 보고서, 배부 이력처럼 표가 큰 화면은 PC 웹 전용으로 두는 것이 업계 관행(클래스팅 사례)이며, 모바일에는 요약 수치와 재알림 액션만 두는 구성이 현실적이다.

### Gaps
- 홈, 클래스 홈, 알림장 목록이 피드형인지 카드형인지, 회신 현황판이 도넛 차트인지 막대인지 등 실제 시각 레이아웃은 스크린샷을 보지 못해 확인하지 못했다.
- e알리미와 아이엠스쿨의 가정통신문 회신 화면 구조에 대한 자료를 찾지 못했다.
- QR 초대 화면을 제공하는 서비스가 있는지 확인하지 못했다.

---

## 3. 시각 스타일: 브랜드 색상, 서체, 일러스트, 밀도, 다크모드, 톤앤매너

### Takeaway
텍스트 출처로 확인된 시각 정보는 클래스팅 리브랜딩(2017년, 'C' 심볼 유지, 영문 로고 서체 Frankfurter Com Medium, 한글 로고타입은 본고딕 기반)뿐이다. 6개 서비스 모두 브랜드 HEX 값, 앱 UI 본문 서체, 다크모드 지원 여부는 공개 텍스트에서 찾지 못했다.

### Cited Findings
- **클래스팅 리브랜딩**: 2016년부터 두어 번 시도 끝에 2017년 상반기에 회사와 서비스 리브랜딩을 진행했다. 새 심볼은 '연결(Connection)'을 드러내면서 기존 'C' 형태를 유지했다. 영문 로고타입은 기존 'Frankfurter Com Medium'을 유지했고, 한글 로고타입은 본고딕을 기반으로 했다. — [스타트업에서 리브랜딩 하기 @Classting (Medium, 클래스팅 디자이너)](https://medium.com/@ohzooo/%EC%8A%A4%ED%83%80%ED%8A%B8%EC%97%85%EC%97%90%EC%84%9C-%EB%A6%AC%EB%B8%8C%EB%9E%9C%EB%94%A9-%ED%95%98%EA%B8%B0-classting-ae90f52a49ed), [디지털 인사이트 연재 ①](https://ditoday.com/%EC%8A%A4%ED%83%80%ED%8A%B8%EC%97%85%EC%97%90%EC%84%9C-%EB%A6%AC%EB%B8%8C%EB%9E%9C%EB%94%A9-%ED%95%98%EA%B8%B0-%E2%91%A0/)
- **클래스팅 하위 브랜드**: '러닝카드'가 '클래스팅 러닝'과 '클래스팅 러닝+'로 편입되며 메인 로고에 맞춘 한글형 로고를 만들었고, 별개 스타일이던 그래픽 요소도 색상과 무드를 맞췄다. — [디지털 인사이트 연재 ②](https://ditoday.com/%EC%8A%A4%ED%83%80%ED%8A%B8%EC%97%85%EC%97%90%EC%84%9C-%EB%A6%AC%EB%B8%8C%EB%9E%9C%EB%94%A9-%ED%95%98%EA%B8%B0-%E2%91%A1/)
- 위 리브랜딩 글들에는 클래스팅의 컬러 값이나 컬러 시스템 세부가 나오지 않는다(검색 요약 기준). — 같은 출처
- **클래스팅 회사명**: 2025년 사명을 CT로 변경했지만 서비스명 '클래스팅 AI'는 유지한다. — [클래스팅 - 나무위키](https://namu.wiki/w/%ED%81%B4%EB%9E%98%EC%8A%A4%ED%8C%85)
- **클래스팅 2025**: 학습 페이지 디자인 통일, AI 학습 지도의 "더욱 세련된 디자인", 게이미피케이션 요소 추가. — [클래스팅 AI 2025 업데이트](https://blog.classting.com/classting-ai-2025-updates/), [2025년 2월 업데이트](https://blog.classting.com/product-update-2502/)
- **톤앤매너 단서**: 학교종이 2025 매뉴얼 표지 문구는 "우리 교육공동체의 더 의미있는 시간을 꿈꾸다"이다(공공, 교육공동체 지향 톤). 하이클래스 앱스토어 부제는 "똑똑한 학급소통앱"이다. 아이엠스쿨 앱 부제는 "알림장/교육정보/커뮤니티"로 정보 포털 성격을 드러낸다. e알리미 앱 정식 이름은 "스마트 공지시스템 e알리미"로 공지 도구 성격이다. — [학교종이 매뉴얼 PDF](https://cdn.schoolbell-e.com/docs/%ED%95%99%EA%B5%90%EC%A2%85%EC%9D%B4%20%EC%9B%B9%EC%82%AC%EC%9D%B4%ED%8A%B8%20%EB%A7%A4%EB%89%B4%EC%96%BC(%EB%8B%B4%EC%9E%84%EA%B5%90%EC%82%AC%EC%9A%A9).pdf), [하이클래스 App Store](https://apps.apple.com/KR/app/id1472488819), [아이엠스쿨 App Store](https://apps.apple.com/KR/app/id540665717), [e알리미 App Store](https://apps.apple.com/kr/app/%EC%8A%A4%EB%A7%88%ED%8A%B8-%EA%B3%B5%EC%A7%80%EC%8B%9C%EC%8A%A4%ED%85%9C-e%EC%95%8C%EB%A6%AC%EB%AF%B8/id899929551)

### Inferences
- 〔추정〕 학습 기능(클래스팅 AI)은 게이미피케이션과 "세련된 디자인"을 강조해 학생 대상의 친근한 톤으로, 공지와 회신 기능(e알리미, 학교종이)은 교육공동체와 공지 시스템을 내세워 공공 행정 톤으로 갈리는 것으로 보인다. 우리 LMS도 학생 학습 영역과 교사/보호자 행정 영역의 톤을 분리해 설계할 수 있다.
- 〔추정〕 브랜드 색상은 디자이너가 앱스토어 스크린샷과 공식 사이트에서 직접 스포이트로 추출해야 한다. 이번 조사에서는 어떤 HEX 값도 확인하지 못했으므로 추측 값을 쓰지 않았다.

### Gaps
- 6개 서비스 모두 브랜드 HEX 값을 찾지 못했다(공식 브랜드 가이드나 디자인 시스템 공개 문서 없음).
- 앱 UI 본문 서체(Pretendard, Noto Sans KR, 시스템 서체 등)를 텍스트로 확인한 자료가 없다. 2017년 클래스팅 한글 로고가 본고딕(Noto Sans CJK와 같은 계열) 기반이라는 점만 확인했다.
- 다크모드 지원 여부, 일러스트 스타일, 여백 밀도에 대한 텍스트 근거를 찾지 못했다.
- 2025-2026 시점의 디자이너 케이스 스터디(브런치, velog, Behance)를 찾지 못했다. 확인된 케이스 스터디는 2017년 클래스팅 리브랜딩 글뿐이다.

---

## 4. 웹 대 모바일 차이, 태블릿 대응

### Takeaway
교사의 무거운 작업(리포트, 배부 이력, 가정통신문 회신 관리, 과제 제출)은 PC 웹에, 푸시 알림과 1:1 메시지는 모바일 앱에 두는 분업이 확인된다. 학교종이는 스마트폰이 없는 보호자를 위해 웹 회신을 지원한다. 태블릿 전용 레이아웃에 대한 자료는 없다.

### Cited Findings
- **클래스팅**: AI 리포트와 배부이력은 PC 웹에서만 볼 수 있다. — [AI 평가로 더욱 손쉬운 과제 관리](https://support.classting.com/hc/ko/articles/15142388377625-AI-%ED%8F%89%EA%B0%80%EB%A1%9C-%EB%8D%94%EC%9A%B1-%EC%86%90%EC%89%AC%EC%9A%B4-%EA%B3%BC%EC%A0%9C-%EA%B4%80%EB%A6%AC)
- **클래스팅**: 앱스토어에 iPad 플랫폼 페이지가 있다(iPad 지원). — [클래스팅 App Store (iPad)](https://apps.apple.com/us/app/%ED%81%B4%EB%9E%98%EC%8A%A4%ED%8C%85/id510033756?l=ko&platform=ipad)
- **하이클래스**: 한 중학교 안내 글은 모바일 앱에서는 푸시 알림과 1:1 하이톡을, PC 웹에서는 가정통신문 회신과 과제 제출을 주로 한다고 정리했다(일반 블로그 성격으로 신뢰도 낮음). — [중학교 알림장, 하이클래스 활용법 (tbsm.co.kr)](https://tbsm.co.kr/%EC%A4%91%ED%95%99%EA%B5%90-%EC%95%8C%EB%A6%BC%EC%9E%A5%C2%B7%ED%95%98%EC%9D%B4%ED%81%B4%EB%9E%98%EC%8A%A4-%ED%99%9C%EC%9A%A9%EB%B2%95-%EC%99%84%EB%B2%BD%EA%B0%80%EC%9D%B4%EB%93%9C-%EC%A0%84%EB%AC%B8/)
- **학교종이**: 웹사이트에서도 회신이 가능해 스마트폰을 쓰지 않는 보호자도 이용 가능하다. 2025년 사용성 개선은 모바일 앱과 웹 양쪽의 접근성과 사용성을 함께 손봤다. 교사용 매뉴얼은 '웹사이트 매뉴얼(담임교사용)'로 따로 있다. — [운산초 안내](http://www.woonsan.es.kr/wah/main/bbs/board/view.htm?menuCode=13&domain.dataNo=16170), [학교종이 사용성 개선](https://schoolbell-e.oopy.io/2025v01), [담임교사용 웹 매뉴얼 PDF](https://cdn.schoolbell-e.com/docs/%ED%95%99%EA%B5%90%EC%A2%85%EC%9D%B4%20%EC%9B%B9%EC%82%AC%EC%9D%B4%ED%8A%B8%20%EB%A7%A4%EB%89%B4%EC%96%BC(%EB%8B%B4%EC%9E%84%EA%B5%90%EC%82%AC%EC%9A%A9).pdf)
- **클래스123**: 교사용 안내서가 PC 버전 기준으로 작성되어 있다. — [Class123 안내서 (PC 버전)](https://www.slideshare.net/bravepops/class123-pc)
- **아이엠스쿨**: 종료 공지에서 앱과 PC 버전을 모두 언급한다(PC 버전 존재). — [아이엠스쿨 서비스 종료 안내](https://iamservice.oc.toast.com/iamschoolkr/hc/mobile/notice/1146/?widget=)

### Inferences
- 교사용은 "웹 우선, 모바일은 빠른 확인과 재알림", 보호자용은 "모바일 우선, 웹은 대체 경로"로 설계하는 것이 국내 관행과 맞는다.
- 〔추정〕 교실 전자칠판이나 태블릿에서 학생 화면을 띄우는 시나리오가 있으므로 태블릿 대응을 우리 LMS의 차별점으로 삼을 여지가 있다. 다만 경쟁 서비스의 태블릿 레이아웃은 확인하지 못했다.

### Gaps
- 각 서비스의 태블릿 전용 레이아웃(2단 분할 등) 여부를 확인하지 못했다.
- 웹 버전의 내비게이션 형태(좌측 사이드바인지 상단 메뉴인지)를 텍스트로 확인하지 못했다.

---

## 5. 사용자 리뷰에서 나온 UI/UX 칭찬과 불만

### Takeaway
가장 반복되는 불만은 (1) 아이엠스쿨의 학원, 사교육 광고와 그로 인한 알림 과다, (2) 학교마다 다른 앱을 깔아야 하는 중복, (3) e알리미의 낡은 UI(미리보기 없음, 뒤로가기 없음, 상시 알림)다. 칭찬은 교사에게 바로 물어볼 수 있는 1:1 메시지(하이클래스), 광고 없음과 회신 수합(학교종이, e알리미)에 모인다.

### Cited Findings
- **아이엠스쿨 광고**: 2021년 사교육걱정없는세상 실태보도는 학교가 설치를 권장하는 알림장 앱에 학원 광고가 실리고, 사교육과 영재교육을 부추기는 광고를 매일같이 보낸다고 지적했다. 보호자들은 "학교에서 사교육을 부추기는 것 같아 혼란스럽다"고 반응했고, 일부 교육청은 민간 업체 문제라 규제 권한이 없다고 답했다. — [오마이뉴스](https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0002759732), [사교육걱정없는세상 실태보도](https://noworry.kr/policyarchive/?q=YToxOntzOjEyOiJrZXl3b3JkX3R5cGUiO3M6MzoiYWxsIjt9&bmode=view&idx=7102752&t=board)
- **알림 앱 난립**: 보호자 인터뷰에서 학교 공지가 여러 앱으로 중복 전달되고, 앱 광고 알림까지 오는 것이 불편하다는 의견이 나왔다. — [맘스커리어 "넘쳐나는 알림장 앱, 하나로 통일할 순 없는 건가요?"](https://momscareer.co.kr/news/view/1065590454220601)
- **e알리미**: 앱스토어 리뷰(2020년 전후)에서 UI가 불편하다, 미리보기가 안 된다는 불만이 많고, 평점은 1.4점대로 낮다. "항상 알림이 떠있어서 거슬리네요", 뒤로가기 버튼이 없다는 불편도 있다. 반면 기사에서는 상업 광고가 없는 앱으로 소개된다. — [e알리미 App Store](https://apps.apple.com/kr/app/%EC%8A%A4%EB%A7%88%ED%8A%B8-%EA%B3%B5%EC%A7%80%EC%8B%9C%EC%8A%A4%ED%85%9C-e%EC%95%8C%EB%A6%AC%EB%AF%B8/id899929551), [오마이뉴스](https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0002759732)
- **하이클래스**: 앱스토어 리뷰 다수가 보호자와 학생이 쓴 것이며, 알림장을 놓쳐도 교사에게 바로 물어볼 수 있어 편하고 안심된다는 반응이 많다. — [하이클래스 App Store](https://apps.apple.com/kr/app/%ED%95%98%EC%9D%B4%ED%81%B4%EB%9E%98%EC%8A%A4/id1472488819)
- **학교종이**: 앱스토어 소개에서 광고가 없음을 내세운다. 제3자 리뷰 모음에는 대체로 긍정 평가가 있으나, v5.2.22에서 투약 의뢰서를 제출해도 전송되지 않고 설문도 제출되지 않는다는 불만이 있었다(제3자 사이트라 신뢰도 제한). — [학교종이 App Store](https://apps.apple.com/KR/app/id1046769258), [mwm.ai 리뷰 모음](https://mwm.ai/apps/haggyojongi/1046769258)
- **학교종이 2025 개선 항목 자체가 불만 목록**: 제출 게시판과 특수 게시판 혼동, 보호자 연락처 2개일 때 부모 구분 불가, 다자녀 보호자의 자녀 구분 어려움, 채팅방 이름 혼동. — [학교종이 사용성 개선](https://schoolbell-e.oopy.io/2025v01)

### Inferences
- 피할 것: 학교 공지 앱 안의 광고와 광고성 푸시. 국내에서는 사회 문제로까지 보도된 사안이라 "광고 없음"이 신뢰 지표로 작동한다(학교종이, e알리미가 이를 내세움).
- 피할 것: 상시 표시되는 알림, 뒤로가기 부재, 미리보기 없는 첨부. 첨부 파일(특히 가정통신문 PDF, HWP)은 앱 안 미리보기를 기본 제공해야 한다.
- 차용할 것: 교사에게 바로 묻는 1:1 메시지는 보호자 만족의 핵심이다. 〔추정〕 다만 교권 보호 이슈를 고려해 상담 가능 시간 설정, 자동 응답 같은 교사 보호 장치를 함께 설계하는 것이 좋다(이번 조사에서 관련 기능 자료는 찾지 못함).
- 알림 과다는 앱 수 자체의 문제(학교 앱, 학급 앱, 학원 앱 중복)이기도 하다. 우리 LMS가 공지, 알림장, 회신을 한 앱에서 처리하면 이 불만을 줄일 수 있다.

### Gaps
- 2025-2026년의 최신 앱스토어, 플레이스토어 리뷰 원문을 열람하지 못했다(apps.apple.com 차단). 위 리뷰 내용은 대부분 2020-2021년 자료다.
- 교사 블로그(네이버, 티스토리)의 UI 후기를 검색으로 찾지 못했다.
- 클래스팅, 클래스123에 대한 사용자 리뷰 내용을 확보하지 못했다.

---

## 6. 2025-2026 리디자인, 개편 소식

### Takeaway
가장 큰 변화는 아이엠스쿨(NHN에듀)의 2026년 2월 28일 전면 종료로, 학교들이 e알리미나 하이클래스로 옮겨갔다. 클래스팅은 2025년 AI 학습 홈과 학습 페이지 디자인을 통일, 개선했고, 학교종이는 2025년 알림장 리뉴얼을 포함한 사용성 개선을 했다.

### Cited Findings
- **아이엠스쿨 종료**: 운영사는 지속 가능성 확보가 어렵다는 이유로 2026년 2월 28일(토) 24:00에 앱과 PC 버전을 포함한 모든 서비스를 종료한다고 공지했다. 아이엠클래스, 아이엠학생도 같은 날 종료되며, 별도 백업 없이 종료 후 데이터는 삭제된다. 알림장은 화면 캡처나 첨부파일 다운로드로 보관하라고 안내했다. — [아이엠스쿨 서비스 종료 안내](https://iamservice.oc.toast.com/iamschoolkr/hc/mobile/notice/1146/?widget=), [아이엠클래스 종료 안내](https://iamservice.oc.nhncloud.com/iamclass/hc/mobile/notice/1147/?widget=), [아이엠학생 종료 안내](https://iamservice.oc.toast.com/iamschoolst/hc/mobile/notice/1153/?widget=), [school.iamservice.net 종료 안내](https://school.iamservice.net/)
- **NHN에듀**: 2025년 10월 더벨은 NHN에듀가 폐업을 검토하며 사업 재편을 서두른다고 보도했다. — [더벨](https://m.thebell.co.kr/m/newsview.asp?svccode=&newskey=202510310745474600108985)
- **전환 사례**: 하원초는 2026년부터 아이엠스쿨 대신 e알리미로, 덕천초는 2026년 3월 이후 하이클래스로 바꾼다고 공지했다. — [하원초 공지](https://www.goesn.kr/hw-e/na/ntt/selectNttInfo.do?mi=14188&nttSn=1897611&bbsId=12290), [덕천초 공지](https://dukchon-e.goeay.kr/dukchon-e/na/ntt/selectNttInfo.do?mi=4722&nttSn=1300339&bbsId=1913)
- **e알리미 규모**: 2024년 기사 기준 전국 3,753개 학교가 사용한다(최신 수치 아님). 2025학년도에 고교 예비 신입생 대상 e알리미 가입 안내가 배부되었다. — 검색 요약에 나온 수치이며 원 기사 URL은 확인하지 못함; [덕산고 e알리미 가입 안내 PDF](https://www.goebc.kr/upload/duksan-h/na/bbs_3955/2025/01/F76E0D6B-D91B-066D-31E5-3D9035029840.pdf)
- **클래스팅 AI 2025**: AI 학습 지도 디자인 개선, AI 국어 글쓰기와 글쓰기 평가, 게이미피케이션 업데이트, 평가 예약, 오답 재도전, 학습 페이지 디자인 통일, 하단 탭 'AI 러닝'에서 'AI'로 명칭 변경. — [클래스팅 AI 2025 업데이트](https://blog.classting.com/classting-ai-2025-updates/), [2025년 2월 업데이트](https://blog.classting.com/product-update-2502/), [클래스팅 App Store](https://apps.apple.com/kr/app/%ED%81%B4%EB%9E%98%EC%8A%A4%ED%8C%85/id510033756)
- **학교종이 2025 사용성 개선**: 한 달간 모바일 앱과 웹의 접근성, 사용성을 개선. 알림장 리뉴얼, 제출 게시판과 특수 게시판 혼동 방지, 앱 바로 가기에 학생 이름 추가, 종이 톡 보호자 구분과 채팅방 이름 변경, 보호자 1과 보호자 2 표기, 사이드 메뉴에 자녀 이름 표시. — [한 눈에 알아보는 학교종이 사용성 개선](https://schoolbell-e.oopy.io/2025v01)
- **아이엠스쿨 2025년 4월**: '학원 알림장'을 '클래스 알림장'으로 개명(위치와 아이콘 동일). — [아이엠스쿨 공지 1079](https://iamservice.oc.nhncloud.com/iamclass/hc/mobile/notice/1079/?widget=)
- **신규 경쟁자 참고**: 스쿨톡이 2025년 12월 학교 소통 앱 '클래스톡'을 출시했다. 학사일정, 가정통신문, 급식, 출결을 한 앱에서 보며 알림장 기능은 NEIS와 연동한다고 소개된다. — [매일신문](https://www.imaeil.com/page/view/2025120508462662125)

### Inferences
- 아이엠스쿨 종료로 2026학년도 보호자 앱 시장이 e알리미, 하이클래스, 학교종이 중심으로 재편되는 중이다. 보호자들이 2026년 새로 익히는 화면이 이 세 서비스이므로, 우리 LMS의 보호자 화면은 이들의 용어(알림장, 가정통신문, 회신, 설문, 서명)와 흐름을 따르는 편이 학습 비용이 낮다.
- 아이엠스쿨 종료 공지에서 "백업 없음, 캡처로 보관"을 안내한 것은 데이터 내보내기 기능 부재의 결과다. 〔추정〕 우리 LMS는 알림장과 가정통신문 내보내기(PDF)를 기본 제공하면 신뢰 요소가 된다.

### Gaps
- 하이클래스, e알리미, 클래스123의 2025-2026 화면 개편 공지를 찾지 못했다.
- 클래스팅 '클래스 첫 화면 개선 안내'의 작성 시점과 구체 변경 내용을 확인하지 못했다.

---

## 7. 직접 열어 볼 레퍼런스 URL 목록 (스크린샷 수집용)

### Takeaway
아래 URL은 검색 결과에서 실제로 확인된 주소다. 이번 세션에서는 대부분 열리지 않았으므로, 디자이너가 일반 브라우저에서 열어 스크린샷과 색상 값을 직접 수집해야 한다. 앱스토어 ID는 검색 결과 URL에서 확인한 값이며, 구글플레이 주소는 패키지명을 확인한 클래스팅 외에는 검색 URL로 남긴다.

### Cited Findings
**클래스팅(클래스팅 AI)**
- App Store (iPhone, 스크린샷과 버전 기록): https://apps.apple.com/kr/app/%ED%81%B4%EB%9E%98%EC%8A%A4%ED%8C%85/id510033756 — [App Store](https://apps.apple.com/kr/app/%ED%81%B4%EB%9E%98%EC%8A%A4%ED%8C%85/id510033756)
- App Store (iPad 스크린샷): https://apps.apple.com/us/app/%ED%81%B4%EB%9E%98%EC%8A%A4%ED%8C%85/id510033756?l=ko&platform=ipad — [App Store iPad](https://apps.apple.com/us/app/%ED%81%B4%EB%9E%98%EC%8A%A4%ED%8C%85/id510033756?l=ko&platform=ipad)
- Google Play: 패키지명 com.Classting(APK 미러 URL 기준) → https://play.google.com/store/apps/details?id=com.Classting — 패키지명 근거 [MEmu APK 페이지](https://m.memuplay.com/ko/download-com.Classting-apk.html)
- 클래스팅 AI 소개 사이트: https://intro.ai.classting.com/ — [클래스팅 AI](https://intro.ai.classting.com/)
- 2025 업데이트 블로그(화면 캡처 포함 추정): https://blog.classting.com/classting-ai-2025-updates/ , https://blog.classting.com/product-update-2502/ — [블로그](https://blog.classting.com/classting-ai-2025-updates/)
- 고객센터: 클래스 첫 화면 개선 안내, 알림장 작성, AI 평가, 학부모/학생 가이드 — [클래스 첫 화면 개선](https://support.classting.com/hc/ko/articles/10710800130329-%ED%81%B4%EB%9E%98%EC%8A%A4-%EC%B2%AB-%ED%99%94%EB%A9%B4-%EA%B0%9C%EC%84%A0-%EC%95%88%EB%82%B4), [알림장 작성](https://support.classting.com/hc/ko/articles/15280887291801-%EC%95%8C%EB%A6%BC%EC%9E%A5-%EC%95%88%EB%82%B4%EC%82%AC%ED%95%AD-%EB%B0%8F-%EA%B3%B5%EC%A7%80%EA%B8%80-%EC%9E%91%EC%84%B1%ED%95%98%EA%B8%B0), [AI 평가](https://support.classting.com/hc/ko/articles/15142388377625-AI-%ED%8F%89%EA%B0%80%EB%A1%9C-%EB%8D%94%EC%9A%B1-%EC%86%90%EC%89%AC%EC%9A%B4-%EA%B3%BC%EC%A0%9C-%EA%B4%80%EB%A6%AC), [학부모/학생 가이드](https://support.classting.com/hc/ko/categories/200352537-%ED%95%99%EB%B6%80%EB%AA%A8-%ED%95%99%EC%83%9D-%EA%B0%80%EC%9D%B4%EB%93%9C)
- 디지털 가정통신문(회신 현황 그래프 화면 확인용): https://resources.classting.com/48622391-8b67-4f10-9589-c6c228eaf8b6 — [클래스팅 디지털 가정통신문](https://resources.classting.com/48622391-8b67-4f10-9589-c6c228eaf8b6)
- 디자이너 케이스 스터디(2017 리브랜딩, 로고와 그래픽 이미지 포함 추정): [Medium @ohzooo](https://medium.com/@ohzooo/%EC%8A%A4%ED%83%80%ED%8A%B8%EC%97%85%EC%97%90%EC%84%9C-%EB%A6%AC%EB%B8%8C%EB%9E%9C%EB%94%A9-%ED%95%98%EA%B8%B0-classting-ae90f52a49ed), [디지털 인사이트 ①](https://ditoday.com/%EC%8A%A4%ED%83%80%ED%8A%B8%EC%97%85%EC%97%90%EC%84%9C-%EB%A6%AC%EB%B8%8C%EB%9E%9C%EB%94%A9-%ED%95%98%EA%B8%B0-%E2%91%A0/), [디지털 인사이트 ②](https://ditoday.com/%EC%8A%A4%ED%83%80%ED%8A%B8%EC%97%85%EC%97%90%EC%84%9C-%EB%A6%AC%EB%B8%8C%EB%9E%9C%EB%94%A9-%ED%95%98%EA%B8%B0-%E2%91%A1/)
- 학교 안내문(하단 AI 탭 안내, 캡처 포함 가능): [부산 학교 PDF](https://school.busanedu.net/upload/bbs/files/2022/school/hischool/ntt/5157681/07/70093287762b3520340c69beb824e7a5.pdf)

**하이클래스**
- App Store: https://apps.apple.com/kr/app/%ED%95%98%EC%9D%B4%ED%81%B4%EB%9E%98%EC%8A%A4/id1472488819 — [App Store](https://apps.apple.com/kr/app/%ED%95%98%EC%9D%B4%ED%81%B4%EB%9E%98%EC%8A%A4/id1472488819)
- Google Play 검색: https://play.google.com/store/search?q=%ED%95%98%EC%9D%B4%ED%81%B4%EB%9E%98%EC%8A%A4&c=apps 〔패키지명 미확인〕
- 공식 사이트와 하이톡 소개: [hiclass.net](https://www.hiclass.net/), [hiclass.net/hitalk](https://www.hiclass.net/hitalk)
- 학교 배포 안내문(기능 목록): [여천고 PDF](https://yeocheon.hs.jne.kr/data/attach_data/yeosu/yeocheon_hs/k2board/na/bbs_147412/ntt_1800570856/doc_d6b4v40c0=1fv3e=45v89=a9v98=c78cvef3fvaa25_v1811.pdf), [계촌중 공지](https://gyechon.gwe.ms.kr/boardCnts/view.do?s=gyechonms&m=0205&boardID=21030&boardSeq=9217677&lev=0&page=1)

**학교종이**
- App Store: https://apps.apple.com/KR/app/id1046769258 — [App Store](https://apps.apple.com/KR/app/id1046769258)
- Google Play 검색: https://play.google.com/store/search?q=%ED%95%99%EA%B5%90%EC%A2%85%EC%9D%B4&c=apps 〔패키지명 미확인〕
- 2025 사용성 개선 페이지(전후 비교 캡처가 있을 가능성 높음 〔추정〕): [schoolbell-e.oopy.io/2025v01](https://schoolbell-e.oopy.io/2025v01)
- 담임교사용 웹사이트 매뉴얼 ver 2025 PDF(웹 화면 캡처 다수 예상 〔추정〕): [매뉴얼 PDF](https://cdn.schoolbell-e.com/docs/%ED%95%99%EA%B5%90%EC%A2%85%EC%9D%B4%20%EC%9B%B9%EC%82%AC%EC%9D%B4%ED%8A%B8%20%EB%A7%A4%EB%89%B4%EC%96%BC(%EB%8B%B4%EC%9E%84%EA%B5%90%EC%82%AC%EC%9A%A9).pdf)
- 언론 보도 모음: [언론에 비친 학교종이](https://schoolbell-e.oopy.io/media)

**e알리미**
- App Store: https://apps.apple.com/kr/app/%EC%8A%A4%EB%A7%88%ED%8A%B8-%EA%B3%B5%EC%A7%80%EC%8B%9C%EC%8A%A4%ED%85%9C-e%EC%95%8C%EB%A6%AC%EB%AF%B8/id899929551 — [App Store](https://apps.apple.com/kr/app/%EC%8A%A4%EB%A7%88%ED%8A%B8-%EA%B3%B5%EC%A7%80%EC%8B%9C%EC%8A%A4%ED%85%9C-e%EC%95%8C%EB%A6%AC%EB%AF%B8/id899929551)
- Google Play 검색: https://play.google.com/store/search?q=e%EC%95%8C%EB%A6%AC%EB%AF%B8&c=apps 〔패키지명 미확인〕
- 학교 가입 안내 PDF(가입 화면 캡처 포함 가능): [덕산고 PDF](https://www.goebc.kr/upload/duksan-h/na/bbs_3955/2025/01/F76E0D6B-D91B-066D-31E5-3D9035029840.pdf)

**아이엠스쿨 (2026-02-28 종료, 아카이브 참고용)**
- App Store(종료 후 내려갔을 수 있음): [App Store id540665717](https://apps.apple.com/KR/app/id540665717)
- 종료 공지와 도움말: [종료 안내 1146](https://iamservice.oc.toast.com/iamschoolkr/hc/mobile/notice/1146/?widget=), [클래스 알림장 개명 1079](https://iamservice.oc.nhncloud.com/iamclass/hc/mobile/notice/1079/?widget=), [도움말 875](https://iamservice.oc.toast.com/iamschoolkr/hc/mobile/article/875/?widget=)
- 〔추정〕 종료 전 화면은 Wayback Machine(https://web.archive.org/)에서 앱스토어 페이지를 검색하면 스크린샷을 볼 수 있을 수 있다.

**클래스123**
- PC 안내서(SlideShare, 화면 캡처 슬라이드): [Class123 안내서 (PC 버전)](https://www.slideshare.net/bravepops/class123-pc)
- 티처빌 기능 소개: [클래스123 완전정복](https://www.teacherville.co.kr/class123/contents/1890.edu)
- App Store, Google Play 검색: https://apps.apple.com/kr/search?term=%ED%81%B4%EB%9E%98%EC%8A%A4123 , https://play.google.com/store/search?q=%ED%81%B4%EB%9E%98%EC%8A%A4123&c=apps 〔앱 ID 미확인〕

### Inferences
- 스크린샷 수집 우선순위 제안: (1) 학교종이 2025 사용성 개선 페이지와 담임교사용 매뉴얼 PDF(회신, 제출 화면), (2) 클래스팅 디지털 가정통신문 소개(회신 현황 그래프), (3) 각 앱스토어 스크린샷(홈, 탭바, 색상), (4) 클래스123 SlideShare(초대 코드 PDF 레이아웃).

### Gaps
- 하이클래스, 학교종이, e알리미, 클래스123의 구글플레이 패키지명과 클래스123 앱스토어 ID를 확인하지 못했다.
- Behance, 브런치, velog에서 이 6개 서비스의 2025-2026 디자인 케이스 스터디를 찾지 못했다.
