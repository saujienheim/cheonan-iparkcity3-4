/* 천안 아이파크 시티 3·4단지 — 분양 안내 어시스턴트(AI) · 모델하우스 방문예약 위젯
 * 외부 유료 API 없이 내장 규칙/키워드 기반으로 동작합니다.
 * 답변 데이터는 이 페이지(index.html)에 기록된 검증 정보(청약홈 입주자모집공고 2026.09.04 · 공식 홈페이지 · HDC홀딩스 보도자료 2026.09.11)만 사용합니다.
 * 확인되지 않은 내용(실시간 잔여 동·호수·세부 조건 등)은 1555-1903 또는 모델하우스 방문예약으로 안내합니다.
 */
(function () {
  "use strict";
  if (window.__hvWidget) return;
  window.__hvWidget = true;

  var TEL_HREF = "tel:15551903";
  var TEL_TEXT = "1555-1903";
  var FALLBACK_TEXT = "문의하신 내용은 현재 안내 자료에서 확인되지 않습니다. 실시간 잔여 동·호수와 세부 조건은 1555-1903 또는 모델하우스 방문예약으로 바로 확인해 드립니다.";

  var ICON_SPARK = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3l1.9 5.3L19 10.2l-5.1 1.9L12 17.4l-1.9-5.3L5 10.2l5.1-1.9L12 3z" fill="currentColor"/><path d="M18.6 15.2l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z" fill="currentColor" opacity=".65"/></svg>';
  var ICON_SPARKLE = '<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path d="M12 0c.72 6.62 4.66 10.56 12 12-7.34 1.44-11.28 5.38-12 12-.72-6.62-4.66-10.56-12-12C7.34 10.56 11.28 6.62 12 0z" fill="currentColor"/></svg>';
  var AVATAR_SRC = "assets/ai-bot-cutout.webp";
  var ICON_PHONE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  var ICON_MIC = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.8" width="6" height="10.6" rx="3"/><path d="M5.2 11a6.8 6.8 0 0 0 13.6 0"/><path d="M12 17.8v3.2"/></svg>';
  var ICON_SEND = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5.5"/><path d="M5.8 11.7L12 5.5l6.2 6.2"/></svg>';

  /* ───────── 상담 지식 데이터 (이 페이지 index.html 기록 기준) ───────── */
  var TOPICS = [
    { id: "price", label: "분양가가 궁금해요" },
    { id: "compare", label: "3·4단지 차이가 궁금해요" },
    { id: "contract", label: "계약금·납부 조건" },
    { id: "midloan", label: "중도금 납부 일정" },
    { id: "area", label: "타입·평면도" },
    { id: "option", label: "발코니 확장비" },
    { id: "location", label: "입지·입주 시기" },
    { id: "visit", label: "견본주택 방문·위치" }
  ];

  var KB = [
    {
      id: "greet",
      keys: ["안녕", "하이", "반가", "헬로", "hello"],
      text: "안녕하세요! 천안 아이파크 시티 3·4단지 분양 안내 어시스턴트입니다.\n아래 질문을 누르거나 궁금한 내용을 직접 입력해 주세요."
    },
    {
      id: "price", topic: "분양가",
      keys: ["분양가", "분양 금액", "분양금액", "가격", "얼마", "금액", "시세", "평당", "84a", "84b", "102a", "102b", "116"],
      text: "입주자모집공고(2026.09.04) 공급금액 기준, 2층 최저 ~ 20층 이상 최고 범위입니다.\n• 3단지: 5억 2,730만 ~ 8억 800만원 (84B 최저 ~ 116 최고)\n• 4단지: 5억 2,640만 ~ 8억 690만원 (84B 최저 ~ 116 최고)\n• 84A: 3단지 5억 4,090만~5억 9,040만원 · 4단지 5억 4,000만~5억 8,930만원\n• 84B: 3단지 5억 2,730만~5억 7,550만원 · 4단지 5억 2,640만~5억 7,460만원\n• 102A: 3단지 6억 4,520만~7억 420만원 · 4단지 6억 4,420만~7억 310만원\n• 102B: 3단지 6억 3,310만~6억 9,100만원 · 4단지 6억 3,230만~6억 9,010만원\n• 116: 3단지 7억 4,030만~8억 800만원 · 4단지 7억 3,930만~8억 690만원\n102㎡·116㎡는 부가가치세 포함, 84㎡는 비적용입니다. 공급금액에 취득세·등기비용·인지세·유상옵션은 포함되지 않습니다.\n실시간 잔여 동·호수와 세부 조건은 1555-1903 또는 모델하우스 방문예약으로 바로 확인해 드립니다."
    },
    {
      id: "compare", topic: "3·4단지 비교",
      keys: ["차이", "비교", "다른점", "다르", "3단지 4단지", "3단지4단지", "어디가", "유리", "장단점", "무이자"],
      text: "3단지와 4단지는 같은 아이파크 시티 브랜드타운 안에 나란히 조성되는 15개동 총 1,714세대(일반분양 1,628세대)입니다.\n• 3단지: 부대동 394-2 · 지하 3층~지상 20~35층 7개동(301~307동) · 896세대(일반분양 851세대) · 시행·시공 아이파크현대산업개발\n• 4단지: 부대동 384-20 · 지하 2층~지상 22~33층 8개동(401~408동) · 818세대(일반분양 777세대) · 시행 (주)하나자산신탁 · 시공 아이파크현대산업개발\n• 공고 기준 계약금: 3단지 10% · 4단지 5% (중도금 60% 공통, 잔금 3단지 30% · 4단지 35%)\n• 현재 조건(2026년 12월 현장 안내 기준): 3단지 계약금 10% 중 5% 시행사 무이자 대출(계약금 5%로 계약, 대출분은 잔금 시 상환) · 4단지 계약금 5%\n• 특화: 3단지 스카이라운지·스포츠존·도서관 / 4단지 스카이라운지에 파티형 게스트하우스\n두 단지의 주택형(84A·84B·102A·102B·116)과 입주 예정(2029년 6월)은 같고, 같은 타입 기준 4단지 분양가가 3단지보다 80만~110만원 낮게 책정되어 있습니다.\n※ 현재 조건은 변경될 수 있으니 1555-1903 또는 모델하우스 방문예약으로 확인해 주세요."
    },
    {
      id: "contract", topic: "계약금·조건",
      keys: ["계약금", "계약 조건", "계약조건", "납부", "규제", "전매", "재당첨", "상한제", "거주제한", "거주의무", "조건"],
      text: "입주자모집공고(2026.09.04) 기준 납부 조건입니다.\n• 3단지: 계약금 10%(계약 시 1,000만원 정액, 잔액은 계약 후 1개월 이내) · 중도금 60%(10%씩 6회, 이자후불제) · 잔금 30%\n• 4단지: 계약금 5%(계약 시 1,000만원 정액, 잔액은 계약 후 1개월 이내) · 중도금 60%(10%씩 6회, 이자후불제) · 잔금 35%\n• 현재(2026년 12월, 현장 안내 기준) 선착순 동·호 지정 계약 중: 3단지 계약금 10% 중 5%를 시행사 무이자 대출로 진행해 계약금 5%만 내고 계약(대출받은 5%는 잔금 시 상환 → 잔금 비중 35%) · 4단지 계약금 5%\n• 전매제한·거주의무·재당첨제한 없음 (비규제지역, 분양가상한제 미적용)\n현재 조건은 공고 조건과 차이가 있을 수 있어 1555-1903 또는 모델하우스 방문예약으로 확인해 주세요."
    },
    {
      id: "midloan", topic: "중도금·대출",
      keys: ["중도금", "대출", "분납", "잔금", "이자", "금리", "한도", "대출금"],
      text: "• 중도금 60%를 10%씩 6회 분납하며, 이자후불제(입주지정기간 개시일 전일까지 이자는 사업주체 대납 후 잔금 시 일괄 정산)입니다.\n• 납부 예정일(3·4단지 공통, 각 10%): 2027.02.10 / 2027.08.09 / 2028.01.10 / 2028.06.08 / 2028.11.08 / 2029.03.08\n• 중도금 대출은 총 분양대금의 60% 범위에서 사업주체·시공사가 알선한 금융기관을 통해 가능하며, 개인 신용·금융정책에 따라 한도가 달라질 수 있습니다.\n세부 조건은 1555-1903 또는 모델하우스 방문예약으로 바로 확인해 드립니다."
    },
    {
      id: "area", topic: "면적·평면",
      keys: ["면적", "평면", "평수", "평형", "전용", "공급면적", "구조", "4bay", "판상형", "평면도", "타입", "세대수"],
      text: "전용 84㎡~116㎡, 5개 타입입니다.\n• 84A: 전용 84.8786㎡ · 3단지 329 / 4단지 293세대\n• 84B: 전용 84.9323㎡ · 3단지 172 / 4단지 172세대\n• 102A: 전용 102.8880㎡ · 3단지 230 / 4단지 188세대\n• 102B: 전용 102.7602㎡ · 3단지 19 / 4단지 28세대\n• 116: 전용 116.8234㎡ · 3단지 101 / 4단지 96세대\n4Bay 판상형 남향 위주 배치에 드레스룸·팬트리가 적용되고, 116㎡는 카운터형 세면대와 전용 욕조를 갖춘 호텔식 부부욕실이 적용됩니다.\n타입별 평면도는 <a class=\"hv-inline\" href=\"#price\">분양가·평면도</a> 섹션에서 크게 보실 수 있습니다.\n※ 위 세대수는 일반분양(특별공급 포함) 기준입니다."
    },
    {
      id: "option", topic: "옵션·확장",
      keys: ["옵션", "발코니", "확장", "유상", "마감", "확장비", "취득세", "등기"],
      text: "• 발코니 확장비(VAT 포함, 별도): 84A 1,400만원 · 84B 1,400만원 · 102A 1,700만원 · 102B 1,700만원 · 116 2,000만원\n• 발코니 확장비는 별도 계약 품목이며 계약금 10%·잔금 90%(입주지정일)로 납부합니다.\n• 유상옵션은 발코니 확장 계약 세대만 선택할 수 있고, 취득세·등기비용·인지세는 별도입니다.\n공급금액에는 유상옵션이 포함되지 않습니다. 타입별 평면도는 <a class=\"hv-inline\" href=\"#price\">분양가·평면도</a> 섹션에서 크게 보실 수 있습니다."
    },
    {
      id: "location", topic: "입지·입주",
      keys: ["입지", "입주", "입주일", "입주시기", "입주예정", "언제", "교통", "지하철", "부성역", "천안역", "gtx", "초등학교", "학교", "학군", "학원", "이마트", "코스트코", "호수공원", "성성", "개발", "사업지", "부대동", "주소", "위치", "산업단지", "삼성"],
      text: "• 위치: 충청남도 천안시 서북구 부대동 394-2(3단지) · 384-20(4단지)\n• 입주 예정: 2029년 6월 예정 (정확한 입주일자는 추후 통보)\n• 교통: 1호선 부성역(2029년 개통 예정) 약 250m 도보 3분 · 천안IC, 경부고속도로, 1번 국도, 번영로·삼성대로 연결\n• 생활: 성성호수공원·노태근린공원, 3.5km 통합 산책로 / 하나로마트 성성점, 코스트코 천안점, 신세계백화점 천안아산점, 갤러리아백화점 센터시티, 이마트, 롯데마트, 메가박스\n• 교육: 단지 바로 옆 유치원·초등학교 신설 예정(초품아), 부성중·성성중·두정중·오성고, 성성지구 학원가\n• 산업: 삼성전자 천안사업장, 삼성SDI 천안사업장, 천안 제2·3·4 일반산업단지, 백석산업단지 직주근접\n부성역·학교 등 단지 외부 계획사항은 관계기관의 인·허가에 따라 변경·지연·취소될 수 있습니다."
    },
    {
      id: "visit", topic: "방문·위치",
      keys: ["방문예약", "방문 예약", "예약", "방문", "견본주택", "견본", "모델하우스", "홍보관", "운영시간", "오시는길", "찾아오는", "상담시간", "방문신청"],
      text: "• 통합 견본주택: 충청남도 아산시 배방읍 장재리 1714 (3·4단지 통합 · 방문 상담 장소)\n• 사업 현장: 3단지 부대동 394-2(301~307동) / 4단지 부대동 384-20(401~408동)\n아래 버튼이나 페이지의 방문예약 버튼을 누르면 날짜·시간을 선택한 뒤 예약 페이지에서 최종 접수하실 수 있습니다.\n방문 전 전화 1555-1903으로 운영 시간과 위치를 확인해 주세요."
    },
    {
      id: "schedule",
      keys: ["일정", "청약", "청약일", "접수", "당첨", "발표", "계약일", "모집공고", "공고", "특별공급", "순위", "정당계약"],
      text: "입주자모집공고 기준 분양 일정입니다.\n• 입주자모집공고 2026.09.04 (3단지 2026000422 · 4단지 2026000426)\n• 특별공급 접수 2026.09.14 · 일반공급 1순위 09.15 · 2순위 09.16\n• 당첨자 발표 3단지 09.22 · 4단지 09.23 · 당첨자 서류접수 09.30~10.05 · 정당계약 10.07~10.09\n• 2026년 12월 현재: 선착순 동·호 지정 계약 중\n• 입주 예정: 2029년 6월 (정확한 입주일자는 추후 통보)\n실시간 잔여 동·호수와 세부 조건은 1555-1903 또는 모델하우스 방문예약으로 바로 확인해 드립니다."
    },
    {
      id: "complex",
      keys: ["동호수", "동·호수", "호수", "동호", "몇동", "동개수", "층수", "몇층", "최고층", "고층", "저층", "총세대", "규모", "동 배치", "배치도", "단지배치", "주차", "주차대수"],
      text: "• 3단지: 7개동(301~307동) · 지하 3층~지상 20~35층 · 896세대 (일반분양 851세대)\n• 4단지: 8개동(401~408동) · 지하 2층~지상 22~33층 · 818세대 (일반분양 777세대)\n• 합계: 15개동 1,714세대 · 일반분양 1,628세대 (특별공급 포함)\n• 주차: 세대당 약 1.55~1.57대\n• 타입별 세대수(3단지/4단지): 84A 329/293 · 84B 172/172 · 102A 230/188 · 102B 19/28 · 116 101/96\n단지배치도는 <a class=\"hv-inline\" href=\"#complex\">단지배치·커뮤니티</a> 섹션에서 확대해 보실 수 있습니다.\n실시간 잔여 동·호수와 세부 조건은 1555-1903 또는 모델하우스 방문예약으로 바로 확인해 드립니다."
    },
    {
      id: "community",
      keys: ["커뮤니티", "라운지", "스카이라운지", "게스트하우스", "독서실", "작은도서관", "피트니스", "헬스", "골프", "gx", "필라테스", "사우나", "락커룸", "시설", "조경", "광장", "산책로", "어린이공원"],
      text: "• 3·4단지 모두 최상층부 스카이라운지 (4단지 스카이라운지에는 파티형 게스트하우스)\n• 도서관 존: 작은도서관·독서실(남·여) / 스포츠존: 피트니스·헬스존, 골프연습장 1·2, 스크린골프 1·2, GX룸·필라테스룸, 사우나(남·여)·락커룸\n• 프라이빗 라운지\n• 정영선 조경가·민현식 건축가 협업 어린이공원(초록소풍·소형 미술관), 이시산 작가 조명특화 광장, 3.5km 통합 산책로\n구성·운영 방식은 인허가 및 시공 상황에 따라 변경될 수 있으며, 집기류는 제공되지 않습니다."
    },
    {
      id: "system",
      keys: ["시스템", "스마트", "스마트홈", "안전", "cctv", "안면인식", "홈네트워크", "월패드", "도어록", "전기차", "태양광", "미세먼지", "공기질", "비상벨", "원격검침"],
      text: "• 보안: 안면인식 공동현관, CPTED 적용 단지 CCTV, 지하주차장 비상벨\n• 스마트홈: 푸시앤풀 지문 도어록, 월패드·통합스위치(조명 10단계), 스마트 스위치(EV 호출·날씨)\n• 편의: 빈 주차공간 안내 시스템, 세대당 1.55~1.57대 주차, 전기차 충전·원격검침\n• 환경: 확장형 거실 공기질 센서, 어린이 놀이터 미세먼지 신호등, 태양광 발전설비\n※ 스마트홈·보안 사양은 타입·동별 적용 사항이 다를 수 있습니다."
    },
    {
      id: "brand",
      keys: ["시행", "시공", "시공사", "시행사", "현대산업개발", "하나자산신탁", "아이파크", "브랜드", "건설사", "브랜드타운", "6010", "6,010"],
      text: "• 3단지: 시행·시공 아이파크현대산업개발\n• 4단지: 시행 (주)하나자산신탁 · 시공 아이파크현대산업개발\n• 브랜드: 아이파크. 이번 3·4단지 공급으로 총 6,010세대 아이파크 시티 브랜드타운이 완성됩니다.\n• 자료 출처: 청약홈 입주자모집공고(2026.09.04), 공식 홈페이지, HDC홀딩스 보도자료(2026.09.11)"
    },
    {
      id: "leftover",
      keys: ["잔여", "남은", "가능 세대", "가능세대", "분양중", "계약 가능", "계약가능", "현황", "남아", "남았", "선착순"],
      text: "현재(2026년 12월 기준)는 선착순 동·호 지정 계약이 진행 중입니다.\n실시간 잔여 동·호수와 세부 조건은 1555-1903 또는 모델하우스 방문예약으로 바로 확인해 드립니다."
    },
    {
      id: "contact",
      keys: ["전화", "번호", "문의", "연락", "상담", "1555"],
      text: "분양문의·방문예약 대표번호는 1555-1903입니다. 전화 상담 또는 모델하우스 방문예약으로 가능 세대와 분양 조건을 안내해 드립니다."
    },
    {
      id: "benefit",
      keys: ["혜택", "이벤트", "증정", "사례"],
      text: "현재 안내 자료에서 확인되는 방문 관련 추가 혜택은 없습니다. 자세한 내용은 1555-1903 또는 모델하우스 방문예약으로 확인해 주세요."
    }
  ];

  function kbById(id) {
    for (var i = 0; i < KB.length; i++) if (KB[i].id === id) return KB[i];
    return null;
  }
  function normalize(s) {
    return String(s || "").toLowerCase().replace(/\s+/g, "");
  }
  function answerFor(q) {
    var n = normalize(q);
    if (!n) return null;
    var best = null, bestScore = 0;
    for (var i = 0; i < KB.length; i++) {
      var e = KB[i], score = 0;
      for (var j = 0; j < e.keys.length; j++) {
        var k = normalize(e.keys[j]);
        if (k && n.indexOf(k) !== -1) score += k.length;
      }
      if (score > bestScore) { bestScore = score; best = e; }
    }
    return bestScore > 0 ? best : null;
  }

  /* ───────── DOM 구성 ───────── */
  var root = document.createElement("div");
  root.className = "hv-root";
  root.id = "hvRoot";
  root.innerHTML = [
    '<button type="button" class="hv-fab" id="hvFab" aria-haspopup="dialog" aria-controls="hvBotModal" aria-expanded="false" aria-label="24시간 대기중 · 분양 안내 AI 어시스턴트 열기">',
      '<span class="hv-fab-top"><img src="' + AVATAR_SRC + '" alt="" width="64" height="77"></span>',
      '<span class="hv-fab-sparkle hv-sp1" aria-hidden="true">' + ICON_SPARKLE + '</span>',
      '<span class="hv-fab-sparkle hv-sp2" aria-hidden="true">' + ICON_SPARKLE + '</span>',
      '<span class="hv-fab-sparkle hv-sp3" aria-hidden="true">' + ICON_SPARKLE + '</span>',
      '<span class="hv-fab-txt"><span class="hv-fab-sheen" aria-hidden="true"></span><small><i class="hv-fab-live" aria-hidden="true"></i>24시간 대기중!</small><strong>AI 상담</strong></span>',
    '</button>',

    '<div class="hv-bot-modal" id="hvBotModal" role="dialog" aria-modal="true" aria-labelledby="hvBotTitle" hidden>',
      '<div class="hv-bot-backdrop" data-hv-close-bot></div>',
      '<section class="hv-bot-panel" id="hvBotPanel" tabindex="-1">',
        '<header class="hv-bot-head">',
          '<div class="hv-bot-id">',
            '<span class="hv-bot-avatar"><img src="' + AVATAR_SRC + '" alt="" width="38" height="46"></span>',
            '<div class="hv-bot-brand"><span class="hv-bot-eyebrow">CHEONAN IPARK CITY 3 · 4</span><strong id="hvBotTitle">분양 안내 어시스턴트</strong></div>',
          '</div>',
          '<button type="button" class="hv-x" data-hv-close-bot aria-label="분양 안내 어시스턴트 닫기">×</button>',
        '</header>',
        '<div class="hv-util-bar">',
          '<button type="button" class="hv-util" id="hvVoiceToggle" role="switch" aria-checked="false"><span>음성 안내</span><span class="hv-switch" aria-hidden="true"></span><span class="hv-state" id="hvVoiceState">꺼짐</span></button>',
          '<span class="hv-util-sep" aria-hidden="true"></span>',
          '<button type="button" class="hv-util" id="hvNewChat">대화 초기화</button>',
          '<span class="hv-util-sep" aria-hidden="true"></span>',
          '<button type="button" class="hv-util" id="hvPrevQ">이전 질문</button>',
          '<button type="button" class="hv-util gold" data-hv-open-visit>방문예약</button>',
        '</div>',
        '<div class="hv-topics"><div class="hv-topics-label">자주 찾는 질문</div><div class="hv-topic-grid" id="hvTopicGrid"></div></div>',
        '<div class="hv-chat" id="hvChat" aria-live="polite"></div>',
        '<div class="hv-bot-foot">',
          '<div class="hv-composer">',
            '<input class="hv-input" id="hvInput" type="text" autocomplete="off" placeholder="궁금한 내용을 입력해 주세요" aria-label="질문 입력">',
            '<button type="button" class="hv-c-btn hv-mic" id="hvMic" aria-label="음성 입력">' + ICON_MIC + '</button>',
            '<button type="button" class="hv-c-btn send" id="hvSend" aria-label="전송">' + ICON_SEND + '</button>',
          '</div>',
          '<p class="hv-foot-note">개인정보를 입력하지 마세요. 음성 입력은 브라우저의 음성 인식을 이용합니다.</p>',
        '</div>',
      '</section>',
    '</div>',

    '<div class="hv-visit-modal" id="hvVisitModal" role="dialog" aria-modal="true" aria-labelledby="hvVisitTitle" hidden>',
      '<div class="hv-visit-backdrop" data-hv-close-visit></div>',
      '<section class="hv-visit-panel" id="hvVisitPanel" tabindex="-1">',
        '<div class="hv-vm-grip" aria-hidden="true"></div>',
        '<header class="hv-vm-head">',
          '<div class="hv-vm-heading">',
            '<span class="hv-vm-eyebrow">MODEL HOUSE VISIT RESERVATION</span>',
            '<h3 class="hv-vm-title" id="hvVisitTitle">모델하우스 사전 방문 예약</h3>',
            '<p class="hv-vm-sub">1:1 맞춤 상담 · 천안 아이파크 시티 3·4단지</p>',
          '</div>',
          '<button type="button" class="hv-x hv-vm-close" data-hv-close-visit aria-label="방문예약 닫기">×</button>',
        '</header>',
        '<ol class="hv-steps" aria-label="예약 진행 단계">',
          '<li class="hv-step is-active" data-step="1" aria-current="step"><span class="hv-step-no">1</span><span class="hv-step-txt">일시 선택</span></li>',
          '<li class="hv-step-line" aria-hidden="true"></li>',
          '<li class="hv-step" data-step="2"><span class="hv-step-no">2</span><span class="hv-step-txt">예약자 정보</span></li>',
        '</ol>',
        '<div class="hv-vm-body" id="hvVisitBody">',
          '<section class="hv-vm-step" id="hvStep1" aria-label="1단계 일시 선택">',
            '<div class="hv-cal">',
              '<div class="hv-cal-head">',
                '<button type="button" class="hv-cal-nav" id="hvCalPrev" aria-label="이전 달">‹</button>',
                '<strong class="hv-cal-month" id="hvCalLabel">2026년 12월</strong>',
                '<button type="button" class="hv-cal-nav" id="hvCalNext" aria-label="다음 달">›</button>',
              '</div>',
              '<div class="hv-cal-dow" aria-hidden="true"><span class="sun">일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span class="sat">토</span></div>',
              '<div class="hv-cal-grid" id="hvCalGrid" role="group" aria-label="방문 날짜 선택"></div>',
            '</div>',
            '<div class="hv-time-wrap" id="hvTimeWrap">',
              '<div class="hv-time-group">',
                '<div class="hv-time-label"><span class="hv-time-label-en">AM</span>오전</div>',
                '<div class="hv-time-grid" id="hvTimeAm" role="group" aria-label="오전 시간 선택"></div>',
              '</div>',
              '<div class="hv-time-group">',
                '<div class="hv-time-label"><span class="hv-time-label-en">PM</span>오후</div>',
                '<div class="hv-time-grid" id="hvTimePm" role="group" aria-label="오후 시간 선택"></div>',
              '</div>',
            '</div>',
            '<p class="hv-vm-err" id="hvStep1Err" role="alert"></p>',
            '<button type="button" class="hv-vm-primary" id="hvStep1Next" disabled>다음 · 예약자 정보 입력</button>',
          '</section>',
          '<section class="hv-vm-step" id="hvStep2" aria-label="2단계 예약자 정보" hidden>',
            '<div class="hv-pickbar">',
              '<div class="hv-pickbar-txt"><span class="hv-pickbar-label">선택한 일시</span><strong id="hvPickSummary">—</strong></div>',
              '<button type="button" class="hv-pickbar-change" id="hvPickChange">변경</button>',
            '</div>',
            '<form id="hvVisitForm" novalidate>',
              '<div class="hv-hp" aria-hidden="true"><label for="hvHoney">회사명</label><input id="hvHoney" name="_honey" type="text" tabindex="-1" autocomplete="off"></div>',
              '<div class="hv-ul-field" id="hvFName">',
                '<label for="hvName">예약자 성함</label>',
                '<input id="hvName" type="text" placeholder="성함을 입력해 주세요" autocomplete="name" maxlength="20">',
              '</div>',
              '<div class="hv-ul-field" id="hvFPhone">',
                '<label for="hvPhone">휴대폰 번호</label>',
                '<input id="hvPhone" type="tel" inputmode="numeric" placeholder="010-0000-0000" autocomplete="tel" maxlength="13">',
              '</div>',
              '<label class="hv-consent-v2" for="hvAgree">',
                '<input type="checkbox" id="hvAgree">',
                '<span class="hv-chk" aria-hidden="true"></span>',
                '<span class="hv-consent-txt">방문 상담 안내를 위한 개인정보 수집·이용에 동의합니다.</span>',
              '</label>',
              '<p class="hv-vm-err" id="hvErr" role="alert"></p>',
              '<div class="hv-vm-actions">',
                '<button type="button" class="hv-vm-back" id="hvStep2Back">이전</button>',
                '<button type="submit" class="hv-vm-primary hv-vm-submit" id="hvSubmitBtn">사전 방문예약 접수하기</button>',
              '</div>',
            '</form>',
          '</section>',
          '<section class="hv-vm-step hv-done" id="hvStep3" aria-label="예약 접수 확인" hidden>',
            '<div class="hv-done-ic" id="hvDoneIc"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg></div>',
            '<h4 class="hv-done-title" id="hvDoneTitle">방문예약이 접수되었습니다.</h4>',
            '<p class="hv-done-sub" id="hvDoneSub">확인 후 대표번호 1555-1903으로 안내 연락드리겠습니다.</p>',
            '<div class="hv-summary"><div><span>방문 희망일</span><b id="hvSumDate"></b></div><div><span>방문 희망시간</span><b id="hvSumTime"></b></div><div><span>예약자 성함</span><b id="hvSumName"></b></div><div><span>연락처</span><b id="hvSumPhone"></b></div></div>',
            '<a class="hv-done-go" id="hvGoReserve" href="' + TEL_HREF + '">' + ICON_PHONE + '전화 문의 · ' + TEL_TEXT + '</a>',
            '<button type="button" class="hv-done-copy" id="hvRetry" hidden>다시 시도</button>',
            '<p class="hv-done-note" id="hvDoneNote" hidden></p>',
            '<button type="button" class="hv-done-back" id="hvBackEdit" hidden>일정 수정하기</button>',
            '<button type="button" class="hv-done-close" id="hvDoneClose" data-hv-close-visit>닫기</button>',
          '</section>',
        '</div>',
      '</section>',
    '</div>'
  ].join("");
  document.body.appendChild(root);

  var fabBtn = root.querySelector("#hvFab");
  var botModal = root.querySelector("#hvBotModal");
  var panel = root.querySelector("#hvBotPanel");
  var chatEl = root.querySelector("#hvChat");
  var topicGrid = root.querySelector("#hvTopicGrid");
  var inputEl = root.querySelector("#hvInput");
  var sendBtn = root.querySelector("#hvSend");
  var micBtn = root.querySelector("#hvMic");
  var newChatBtn = root.querySelector("#hvNewChat");
  var prevBtn = root.querySelector("#hvPrevQ");
  var voiceToggle = root.querySelector("#hvVoiceToggle");
  var voiceState = root.querySelector("#hvVoiceState");

  var visitModal = root.querySelector("#hvVisitModal");
  var visitPanel = root.querySelector("#hvVisitPanel");
  var visitBody = root.querySelector("#hvVisitBody");
  var stepsEl = root.querySelector(".hv-steps");
  var step1El = root.querySelector("#hvStep1");
  var step2El = root.querySelector("#hvStep2");
  var step3El = root.querySelector("#hvStep3");
  var form = root.querySelector("#hvVisitForm");
  var nameField = root.querySelector("#hvFName");
  var phoneField = root.querySelector("#hvFPhone");
  var nameInput = root.querySelector("#hvName");
  var phoneInput = root.querySelector("#hvPhone");
  var agreeInput = root.querySelector("#hvAgree");
  var errEl = root.querySelector("#hvErr");
  var step1Err = root.querySelector("#hvStep1Err");
  var calPrev = root.querySelector("#hvCalPrev");
  var calNext = root.querySelector("#hvCalNext");
  var calLabel = root.querySelector("#hvCalLabel");
  var calGrid = root.querySelector("#hvCalGrid");
  var timeWrap = root.querySelector("#hvTimeWrap");
  var timeAm = root.querySelector("#hvTimeAm");
  var timePm = root.querySelector("#hvTimePm");
  var pickSummary = root.querySelector("#hvPickSummary");
  var pickChange = root.querySelector("#hvPickChange");
  var step1Next = root.querySelector("#hvStep1Next");
  var step2Back = root.querySelector("#hvStep2Back");
  var doneTitle = root.querySelector("#hvDoneTitle");
  var doneSub = root.querySelector("#hvDoneSub");
  var sumName = root.querySelector("#hvSumName");
  var sumPhone = root.querySelector("#hvSumPhone");
  var sumDate = root.querySelector("#hvSumDate");
  var sumTime = root.querySelector("#hvSumTime");
  var goReserve = root.querySelector("#hvGoReserve");
  var backEdit = root.querySelector("#hvBackEdit");
  var submitBtn = root.querySelector("#hvSubmitBtn");
  var honeyInput = root.querySelector("#hvHoney");
  var retryBtn = root.querySelector("#hvRetry");
  var doneNote = root.querySelector("#hvDoneNote");
  var doneIc = root.querySelector("#hvDoneIc");

  /* 주제 버튼 */
  TOPICS.forEach(function (t) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "hv-topic";
    b.setAttribute("data-topic", t.id);
    b.textContent = t.label;
    topicGrid.appendChild(b);
  });

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* ───────── 날짜 유틸 ───────── */
  var DOW = ["일", "월", "화", "수", "목", "금", "토"];
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  var TODAY = startOfDay(new Date());
  function ymd(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function parseISO(s) {
    var p = String(s || "").split("-");
    if (p.length !== 3) return null;
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(d.getTime()) ? null : d;
  }
  function fmtDate(iso) {
    var d = parseISO(iso);
    if (!d) return iso;
    return d.getFullYear() + "년 " + (d.getMonth() + 1) + "월 " + d.getDate() + "일 (" + DOW[d.getDay()] + ")";
  }
  function fmtShortDate(iso) {
    var d = parseISO(iso);
    if (!d) return iso || "";
    return d.getFullYear() + "." + pad2(d.getMonth() + 1) + "." + pad2(d.getDate()) + " (" + DOW[d.getDay()] + ")";
  }

  /* ───────── AI 상담사 ───────── */
  var askedStack = [];
  var voiceOn = false;

  function renderAnswer(text) {
    var lines = String(text).split("\n");
    var out = "";
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i];
      if (l.indexOf("• ") === 0) out += '<span class="hv-li">' + l.slice(2) + "</span>";
      else out += '<span class="hv-line">' + l + "</span>";
    }
    out += '<span class="hv-actions"><a class="hv-act" href="' + TEL_HREF + '">' + ICON_PHONE + "전화 상담 " + TEL_TEXT + '</a><button type="button" class="hv-act visit" data-hv-open-visit>모델하우스 방문예약</button></span>';
    return out;
  }
  function plainText(html) {
    var tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || "").replace(/\s+/g, " ").trim();
  }
  function speakIfOn(html) {
    if (!voiceOn) return;
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(plainText(html));
      u.lang = "ko-KR";
      u.rate = 1;
      window.speechSynthesis.speak(u);
    } catch (e) { /* noop */ }
  }
  function addMsg(role, content) {
    var d = document.createElement("div");
    d.className = "hv-msg " + role;
    if (role === "user") d.textContent = content;
    else d.innerHTML = content;
    chatEl.appendChild(d);
    chatEl.scrollTop = chatEl.scrollHeight;
    if (role === "bot") speakIfOn(content);
    return d;
  }
  function setActiveTopic(id) {
    var btns = topicGrid.querySelectorAll(".hv-topic");
    for (var i = 0; i < btns.length; i++) {
      if (id && btns[i].getAttribute("data-topic") === id) btns[i].classList.add("active");
      else btns[i].classList.remove("active");
    }
  }
  function askText(q, opts) {
    q = (q || "").trim();
    if (!q) return;
    opts = opts || {};
    addMsg("user", q);
    panel.classList.add("chatting");
    var entry = opts.topicId ? kbById(opts.topicId) : answerFor(q);
    addMsg("bot", renderAnswer(entry ? entry.text : FALLBACK_TEXT));
    if (!opts.noPush) askedStack.push({ q: q, topicId: opts.topicId || null });
    setActiveTopic(opts.topicId || null);
  }

  function greet() {
    addMsg("bot", "안녕하세요! 천안 아이파크 시티 3·4단지 <b>분양 안내 어시스턴트</b>입니다.<br>아래 질문을 누르거나 궁금한 내용을 직접 입력해 주세요. 24시간 언제든 안내해 드립니다.<br>실시간 잔여 동·호수와 세부 조건도 " + TEL_TEXT + " 또는 모델하우스 방문예약으로 바로 확인하실 수 있습니다.");
  }

  topicGrid.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".hv-topic") : null;
    if (!b) return;
    askText(b.textContent, { topicId: b.getAttribute("data-topic") });
  });

  function submitInput() {
    var q = inputEl.value.trim();
    if (!q) { try { inputEl.focus(); } catch (e) {} return; }
    inputEl.value = "";
    askText(q);
  }
  sendBtn.addEventListener("click", submitInput);
  inputEl.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); submitInput(); }
  });

  newChatBtn.addEventListener("click", function () {
    chatEl.innerHTML = "";
    askedStack = [];
    panel.classList.remove("chatting");
    setActiveTopic(null);
    if (voiceOn) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    greet();
  });

  prevBtn.addEventListener("click", function () {
    if (!askedStack.length) {
      addMsg("bot", "아직 이전 질문 내역이 없습니다. 위 주제 버튼을 누르거나 궁금한 내용을 입력해 보세요.");
      return;
    }
    var item = askedStack.length >= 2 ? askedStack[askedStack.length - 2] : askedStack[askedStack.length - 1];
    panel.classList.add("chatting");
    addMsg("user", "이전 질문 · " + item.q);
    var entry = item.topicId ? kbById(item.topicId) : answerFor(item.q);
    addMsg("bot", renderAnswer(entry ? entry.text : FALLBACK_TEXT));
    setActiveTopic(item.topicId || null);
  });

  /* 음성 안내 토글 (Web Speech Synthesis) */
  voiceToggle.addEventListener("click", function () {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      addMsg("bot", "이 브라우저에서는 음성 안내(답변 읽어주기)를 지원하지 않습니다.");
      return;
    }
    voiceOn = !voiceOn;
    voiceToggle.setAttribute("aria-checked", voiceOn ? "true" : "false");
    voiceState.textContent = voiceOn ? "켜짐" : "꺼짐";
    if (!voiceOn) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    else addMsg("bot", "음성 안내를 켰습니다. 이제 답변을 소리로 읽어 드립니다.");
  });

  /* 음성 입력 (Web Speech API SpeechRecognition) */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var recognizer = null;
  var listening = false;
  function setListening(on) {
    listening = on;
    micBtn.classList.toggle("listening", on);
    micBtn.setAttribute("aria-label", on ? "음성 입력 중지" : "음성 입력");
  }
  micBtn.addEventListener("click", function () {
    if (!SR) {
      addMsg("bot", "이 브라우저에서는 음성 입력을 지원하지 않습니다. 키보드로 궁금한 내용을 입력해 주세요.");
      return;
    }
    if (listening) { try { recognizer && recognizer.stop(); } catch (e) {} return; }
    try {
      recognizer = new SR();
      recognizer.lang = "ko-KR";
      recognizer.interimResults = false;
      recognizer.maxAlternatives = 1;
      recognizer.onstart = function () { setListening(true); };
      recognizer.onresult = function (ev) {
        var text = "";
        try { text = ev.results[0][0].transcript || ""; } catch (e) {}
        text = text.trim();
        if (text) { inputEl.value = text; askText(text); inputEl.value = ""; }
      };
      recognizer.onerror = function (ev) {
        setListening(false);
        if (ev && ev.error === "not-allowed") addMsg("bot", "마이크 권한이 필요합니다. 브라우저의 마이크 권한을 허용한 뒤 다시 눌러 주세요.");
        else addMsg("bot", "음성 입력을 사용할 수 없습니다. 키보드로 궁금한 내용을 입력해 주세요.");
      };
      recognizer.onend = function () { setListening(false); };
      recognizer.start();
    } catch (e) {
      setListening(false);
      addMsg("bot", "음성 입력을 시작하지 못했습니다. 키보드로 궁금한 내용을 입력해 주세요.");
    }
  });

  /* ───────── 모달 열기/닫기 ───────── */
  function syncLock() {
    var locked = !botModal.hidden || !visitModal.hidden;
    if (locked) document.body.classList.add("hv-lock");
    else document.body.classList.remove("hv-lock");
  }
  function openBot() {
    visitModal.hidden = true;
    botModal.hidden = false;
    fabBtn.setAttribute("aria-expanded", "true");
    syncLock();
    chatEl.scrollTop = chatEl.scrollHeight;
    try { panel.focus({ preventScroll: true }); } catch (e) { try { panel.focus(); } catch (e2) {} }
  }
  function closeBot() {
    if (botModal.hidden) return;
    botModal.hidden = true;
    fabBtn.setAttribute("aria-expanded", "false");
    if (voiceOn) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    if (listening && recognizer) { try { recognizer.stop(); } catch (e) {} }
    syncLock();
  }
  function openVisit() {
    closeBot();
    if (completed) resetVisitForm();
    visitModal.hidden = false;
    syncLock();
    try { visitPanel.focus({ preventScroll: true }); } catch (e) { try { visitPanel.focus(); } catch (e2) {} }
  }
  function closeVisit() {
    if (visitModal.hidden) return;
    visitModal.hidden = true;
    syncLock();
  }

  fabBtn.addEventListener("click", function () {
    if (botModal.hidden) openBot(); else closeBot();
  });
  root.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    /* 상담 답변 안의 페이지 내 섹션 링크 → 상담창을 닫고 해당 섹션으로 이동 */
    var inPage = t.closest("a.hv-inline[href^='#']");
    if (inPage) {
      e.preventDefault();
      var target = document.querySelector(inPage.getAttribute("href"));
      closeBot();
      if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (t.closest("[data-hv-open-visit]")) { e.preventDefault(); openVisit(); return; }
    if (t.closest("[data-hv-close-bot]")) { e.preventDefault(); closeBot(); return; }
    if (t.closest("[data-hv-close-visit]")) { e.preventDefault(); closeVisit(); return; }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!visitModal.hidden) closeVisit();
    else if (!botModal.hidden) closeBot();
  });

  /* 페이지 본문·하단 고정 바의 [data-hv-open-visit] 버튼 → AI 상담창 없이 방문예약 모달 직결 */
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var trigger = t.closest("[data-hv-open-visit]");
    if (!trigger || root.contains(trigger)) return;
    e.preventDefault();
    openVisit();
  });

  /* 페이지의 방문예약 링크(https://naver.me/GsB1LW3T)는 방문예약 모달로 연결 (위젯 내부 링크는 예외) */
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    if (root.contains(a)) return;
    var href = a.getAttribute("href") || "";
    if (href.indexOf("naver.me/GsB1LW3T") !== -1) {
      e.preventDefault();
      openVisit();
    }
  });

  /* ───────── 방문예약 폼 v3 (2단계 위저드 + FormSubmit AJAX 직결 접수) ───────── */
  var selDate = "";
  var selTime = "";
  var completed = false;
  var currentStep = 1;
  var lastCopyStr = "";
  var submitting = false;
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/sh1986@naver.com";
  var FORM_SUBJECT = "[천안 아이파크 시티 3·4단지] 새 방문예약 접수";
  var COMPLEX_NAME = "천안 아이파크 시티 3·4단지";
  var ICON_CHECK = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg>';
  var ICON_PHONE_LG = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  var viewYear = TODAY.getFullYear();
  var viewMonth = TODAY.getMonth();
  var MAX_MONTHS = 6;
  var AM_SLOTS = ["10:00", "11:00", "12:00"];
  var PM_SLOTS = ["13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

  function fmtPhone(d) {
    if (d.indexOf("02") === 0) {
      if (d.length > 6) return d.slice(0, 2) + "-" + d.slice(2, 6) + "-" + d.slice(6, 10);
      if (d.length > 2) return d.slice(0, 2) + "-" + d.slice(2);
      return d;
    }
    if (d.length > 7) return d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7, 11);
    if (d.length > 3) return d.slice(0, 3) + "-" + d.slice(3);
    return d;
  }
  phoneInput.addEventListener("input", function () {
    var d = phoneInput.value.replace(/\D/g, "").slice(0, 11);
    phoneInput.value = fmtPhone(d);
    clearVisitErr();
  });
  /* 입력을 고치면 직전 검증 오류 표시를 바로 지운다 */
  function clearVisitErr() {
    if (!errEl.textContent && !nameField.classList.contains("err") && !phoneField.classList.contains("err")) return;
    errEl.textContent = "";
    [nameField, phoneField].forEach(function (f) { f.classList.remove("err"); });
  }
  nameInput.addEventListener("input", clearVisitErr);
  agreeInput.addEventListener("change", clearVisitErr);

  function fmtPick(iso, time) {
    return fmtShortDate(iso) + " · " + time;
  }
  function monthIdx(y, m) { return y * 12 + m; }

  function buildTimeButtons() {
    timeAm.innerHTML = "";
    timePm.innerHTML = "";
    [[timeAm, AM_SLOTS], [timePm, PM_SLOTS]].forEach(function (pair) {
      var box = pair[0], slots = pair[1];
      slots.forEach(function (t) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "hv-time-btn";
        b.setAttribute("data-time", t);
        b.setAttribute("aria-pressed", t === selTime ? "true" : "false");
        b.textContent = t;
        box.appendChild(b);
      });
    });
  }

  function renderCal() {
    calLabel.textContent = viewYear + "년 " + (viewMonth + 1) + "월";
    var curIdx = monthIdx(TODAY.getFullYear(), TODAY.getMonth());
    var idx = monthIdx(viewYear, viewMonth);
    calPrev.disabled = idx <= curIdx;
    calNext.disabled = idx >= curIdx + (MAX_MONTHS - 1);
    calGrid.innerHTML = "";
    var firstDow = new Date(viewYear, viewMonth, 1).getDay();
    var daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    for (var p = 0; p < firstDow; p++) {
      var padCell = document.createElement("span");
      padCell.className = "hv-cal-pad";
      padCell.setAttribute("aria-hidden", "true");
      calGrid.appendChild(padCell);
    }
    for (var dd = 1; dd <= daysInMonth; dd++) {
      var date = new Date(viewYear, viewMonth, dd);
      var iso = ymd(date);
      var dow = date.getDay();
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hv-cal-day";
      if (dow === 0) btn.classList.add("is-sun");
      if (dow === 6) btn.classList.add("is-sat");
      if (iso === ymd(TODAY)) btn.classList.add("is-today");
      if (date < TODAY) { btn.disabled = true; btn.classList.add("is-off"); }
      if (iso === selDate) { btn.classList.add("is-selected"); btn.setAttribute("aria-pressed", "true"); }
      else btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("data-date", iso);
      btn.setAttribute("aria-label", date.getFullYear() + "년 " + (date.getMonth() + 1) + "월 " + dd + "일 " + DOW[dow] + "요일");
      btn.innerHTML = '<span class="d">' + dd + '</span>';
      calGrid.appendChild(btn);
    }
  }

  function updateStep1State() {
    step1Next.disabled = !(selDate && selTime);
    if (selDate && selTime) pickSummary.textContent = fmtPick(selDate, selTime);
    else if (selDate) pickSummary.textContent = fmtShortDate(selDate) + " · 시간 선택";
    else pickSummary.textContent = "—";
  }

  function selectDate(iso) {
    if (!iso) return;
    selDate = iso;
    step1Err.textContent = "";
    renderCal();
    updateStep1State();
  }

  function selectTime(t) {
    if (!t) return;
    selTime = t;
    step1Err.textContent = "";
    var btns = timeWrap.querySelectorAll(".hv-time-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-time") === t ? "true" : "false");
    }
    updateStep1State();
  }

  function goStep(n) {
    currentStep = n;
    step1El.hidden = n !== 1;
    step2El.hidden = n !== 2;
    step3El.hidden = n !== 3;
    var items = stepsEl.querySelectorAll(".hv-step");
    for (var i = 0; i < items.length; i++) {
      var s = +items[i].getAttribute("data-step");
      items[i].classList.toggle("is-active", s === n);
      items[i].classList.toggle("is-done", s < n);
      if (s === n) items[i].setAttribute("aria-current", "step");
      else items[i].removeAttribute("aria-current");
    }
    visitBody.scrollTop = 0;
  }

  calGrid.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".hv-cal-day") : null;
    if (!b || b.disabled) return;
    selectDate(b.getAttribute("data-date"));
  });
  calPrev.addEventListener("click", function () {
    if (calPrev.disabled) return;
    viewMonth -= 1;
    if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
    renderCal();
  });
  calNext.addEventListener("click", function () {
    if (calNext.disabled) return;
    viewMonth += 1;
    if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
    renderCal();
  });
  timeWrap.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".hv-time-btn") : null;
    if (!b) return;
    selectTime(b.getAttribute("data-time"));
  });
  step1Next.addEventListener("click", function () {
    if (step1Next.disabled) return;
    goStep(2);
    try { nameInput.focus({ preventScroll: true }); } catch (e) {}
  });
  pickChange.addEventListener("click", function () { goStep(1); });
  step2Back.addEventListener("click", function () { goStep(1); });

  function resetVisitForm() {
    form.reset();
    selDate = "";
    selTime = "";
    completed = false;
    lastCopyStr = "";
    errEl.textContent = "";
    step1Err.textContent = "";
    [nameField, phoneField].forEach(function (f) { f.classList.remove("err"); });
    step3El.classList.remove("is-success", "is-fallback");
    retryBtn.hidden = true;
    doneNote.hidden = true;
    doneNote.textContent = "";
    backEdit.hidden = true;
    if (honeyInput) honeyInput.value = "";
    setSubmitting(false);
    viewYear = TODAY.getFullYear();
    viewMonth = TODAY.getMonth();
    buildTimeButtons();
    renderCal();
    updateStep1State();
    goStep(1);
  }

  function setSubmitting(on) {
    submitting = on;
    submitBtn.disabled = on;
    submitBtn.classList.toggle("is-loading", on);
    submitBtn.setAttribute("aria-busy", on ? "true" : "false");
    submitBtn.textContent = on ? "접수 중..." : "사전 방문예약 접수하기";
    retryBtn.disabled = on;
    retryBtn.textContent = on ? "접수 중..." : "다시 시도";
    pickChange.disabled = on;
    step2Back.disabled = on;
  }

  function fillSummary(data) {
    sumName.textContent = data.name;
    sumPhone.textContent = data.phone;
    sumDate.textContent = fmtShortDate(data.date);
    sumTime.textContent = data.time;
  }

  function showSuccess(data) {
    completed = true;
    step3El.classList.remove("is-fallback");
    step3El.classList.add("is-success");
    doneIc.innerHTML = ICON_CHECK;
    doneTitle.textContent = "방문예약이 접수되었습니다.";
    doneSub.textContent = "확인 후 대표번호 " + TEL_TEXT + "으로 안내 연락드리겠습니다.";
    fillSummary(data);
    goReserve.innerHTML = ICON_PHONE + "전화 문의 · " + TEL_TEXT;
    goReserve.setAttribute("href", TEL_HREF);
    goReserve.removeAttribute("target");
    goReserve.removeAttribute("rel");
    retryBtn.hidden = true;
    doneNote.hidden = true;
    doneNote.textContent = "";
    backEdit.hidden = true;
    goStep(3);
    try { goReserve.focus({ preventScroll: true }); } catch (e) {}
  }

  function showFallback(data, copied) {
    step3El.classList.remove("is-success");
    step3El.classList.add("is-fallback");
    doneIc.innerHTML = ICON_PHONE_LG;
    doneTitle.textContent = "방문예약 접수 연결이 원활하지 않습니다.";
    doneSub.textContent = copied
      ? "선택하신 방문 일정이 클립보드에 자동으로 복사되었습니다. 아래 버튼으로 전화 연결 후 말씀해 주시면 방문예약을 도와드립니다."
      : "아래 버튼으로 전화 연결 후, 선택하신 일정과 성함·연락처를 말씀해 주시면 방문예약을 도와드립니다.";
    fillSummary(data);
    goReserve.innerHTML = ICON_PHONE + "전화로 방문예약 · " + TEL_TEXT;
    goReserve.setAttribute("href", TEL_HREF);
    goReserve.removeAttribute("target");
    goReserve.removeAttribute("rel");
    retryBtn.hidden = false;
    doneNote.hidden = false;
    doneNote.textContent = "잠시 후 다시 시도하시거나, 전화로 바로 예약해 주세요.";
    backEdit.hidden = false;
    goStep(3);
    try { goReserve.focus({ preventScroll: true }); } catch (e) {}
  }

  function fail(msg, fieldEl, focusEl) {
    errEl.textContent = msg;
    if (fieldEl) fieldEl.classList.add("err");
    if (focusEl && focusEl.focus) { try { focusEl.focus(); } catch (e) {} }
  }

  function copyText(text) {
    return new Promise(function (resolve) {
      var fallback = function () {
        var ok = false;
        try {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
          document.body.appendChild(ta);
          ta.select();
          ta.setSelectionRange(0, text.length);
          ok = document.execCommand("copy");
          document.body.removeChild(ta);
        } catch (e) { ok = false; }
        resolve(ok);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { resolve(true); }, fallback);
      } else fallback();
    });
  }

  function buildPayload(data) {
    return {
      "단지명": COMPLEX_NAME,
      "방문 희망일": fmtShortDate(data.date),
      "방문 희망시간": data.time,
      "예약자 성함": data.name,
      "연락처": data.phone,
      "_subject": FORM_SUBJECT,
      "_template": "table",
      "_captcha": "false",
      "_honey": honeyInput ? honeyInput.value : ""
    };
  }

  function submitVisit() {
    if (submitting) return;
    errEl.textContent = "";
    [nameField, phoneField].forEach(function (f) { f.classList.remove("err"); });
    var name = nameInput.value.trim();
    var digits = phoneInput.value.replace(/\D/g, "");
    if (name.length < 1) { fail("예약자 성함을 입력해 주세요.", nameField, nameInput); return; }
    if (digits.length < 9 || digits.length > 11 || digits.charAt(0) !== "0") { fail("휴대폰 번호를 정확히 입력해 주세요. (예: 010-1234-5678)", phoneField, phoneInput); return; }
    if (!agreeInput.checked) { fail("방문 상담 안내를 위한 개인정보 수집·이용에 동의해 주세요.", null, agreeInput); return; }
    if (!selDate || !selTime) { goStep(1); return; }

    var data = { name: name, phone: phoneInput.value, date: selDate, time: selTime };
    var copyStr = [
      "[천안 아이파크 시티 3·4단지 모델하우스 사전 방문 예약]",
      "방문 희망일: " + fmtShortDate(data.date),
      "방문 희망시간: " + data.time,
      "예약자 성함: " + data.name,
      "연락처: " + data.phone
    ].join("\n");
    lastCopyStr = copyStr;
    var payload = buildPayload(data);
    /* 클립보드 복사는 사용자 제스처(제출 클릭) 안에서 바로 시작해 두고, 전송 실패 시 폴백 안내에 사용 */
    var copiedPromise = copyText(copyStr);
    setSubmitting(true);

    var finished = false;
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 15000) : null;
    function finish(ok) {
      if (finished) return;
      finished = true;
      if (timer) clearTimeout(timer);
      setSubmitting(false);
      if (ok) {
        showSuccess(data);
      } else {
        copiedPromise.then(function (copied) { showFallback(data, copied); });
      }
    }

    try {
      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (res) {
        return res.json().catch(function () { return null; }).then(function (json) {
          var good = !!(res.ok && json && (json.success === true || json.success === "true"));
          finish(good);
        });
      }).catch(function () {
        finish(false);
      });
    } catch (e) {
      finish(false);
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    submitVisit();
  });

  retryBtn.addEventListener("click", function () {
    submitVisit();
  });

  backEdit.addEventListener("click", function () {
    goStep(1);
  });

  buildTimeButtons();
  renderCal();
  updateStep1State();
  goStep(1);

  greet();
})();
