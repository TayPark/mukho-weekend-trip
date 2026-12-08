// 2026.12.12(토) - 12.13(일) 묵호·강릉 1박 2일 Replaceable 여행 데이터
// 이모지 비주얼 · 20분 버퍼 동선 · 테마 중복 방지 · 오션뷰 숙소 · 업장별 가격 & 2인 실시간 예산

window.TRIP_DATA = {
  meta: {
    title: "묵호와 강릉, 겨울 바다와 책의 주말",
    subtitle: "2026. 12. 12 (토) — 12. 13 (일) · 1박 2일 Replaceable 가이드",
    sunset: "17:06",
    sunrise: "07:29",
    hub: "강릉역 KTX-이음 + 렌터카"
  },

  fixedCosts: [
    { label: "KTX-이음 왕복 (2인 · 일반실)", rangeText: "약 110,400원", min: 110400, max: 110400, note: "서울↔강릉 편도 27,600원 × 4편" },
    { label: "강릉역 렌터카 1박 2일 + 보험·유류", rangeText: "100,000 - 150,000원", min: 100000, max: 150000, note: "소형·중형 대여 5-13만 + 자차·기름" },
    { label: "저녁 음주 시 택시비 (왕복)", rangeText: "15,000 - 30,000원", min: 15000, max: 30000, note: "어달↔묵호 5-8분 / 어달↔천곡 15-20분" }
  ],

  themeLabels: {
    sea: "🌊 바다·드라이브",
    food: "🍽️ 식사·맛집",
    seafood: "🐟 회·해산물",
    bookstore: "📚 독립서점·책방",
    cafe: "☕ 카페",
    shop: "🛍️ 소품샵",
    bar: "🍷 와인·칵테일바",
    photo: "📸 포토스팟"
  },

  // 모든 숙소를 오션뷰(바다 전망)로 구성
  lodgings: {
    eodalDamda: {
      id: "eodalDamda",
      emoji: "🌊🪟",
      name: "어달을담다 (감성 통창 오션뷰)",
      area: "동해 어달해변 바로 앞",
      badge: "커플 인기 1위",
      tagStyle: "blue",
      priceText: "주말 1박 약 130,000 - 200,000원",
      priceMin: 130000,
      priceMax: 200000,
      summary: "침대에 누워 정면 통창으로 동해 바다와 일출(07:29)을 감상할 수 있는 감성 오션뷰 숙소. 도보 1-2분 거리에 편의점이 있어 편리함.",
      eveningRule: "16:50 체크인·주차 후 운전 종료 — 묵호등대·발한동 택시 5-8분 / 천곡동 칵테일바 택시 15-20분 (귀가 택시 사전 콜 권장)",
      places: [{ label: "어달을담다", query: "동해 어달을담다" }]
    },
    eodalOcean: {
      id: "eodalOcean",
      emoji: "🏖️✨",
      name: "어달오션펜션 (가성비 오션뷰)",
      area: "어달해변 도보 1분",
      badge: "가성비 추천",
      tagStyle: "green",
      priceText: "주말 1박 약 80,000 - 150,000원",
      priceMin: 80000,
      priceMax: 150000,
      summary: "어달해변 도보 1분 통창 오션뷰에 1층 편의점까지 갖춘 실속형 바다 전망 숙소. 숙박비를 아껴 식사·와인에 투자하기 좋음.",
      eveningRule: "16:50 체크인·주차 후 운전 종료 — 묵호항·발한동 택시 5-8분 / 어달항·일출로 식당 도보 5-10분",
      places: [{ label: "어달오션펜션", query: "동해 어달오션펜션" }]
    },
    eodalSpa: {
      id: "eodalSpa",
      emoji: "🛁🌅",
      name: "늘바다랑 / 828오션뷰스파펜션",
      area: "어달 · 대진해변 풀오션뷰 라인",
      badge: "스파 호캉스",
      tagStyle: "yellow",
      priceText: "주말 1박 약 150,000 - 250,000원",
      priceMin: 150000,
      priceMax: 250000,
      summary: "겨울 동해 바다를 바라보며 실내 스파를 즐길 수 있는 풀오션뷰 숙소. 밤에 외출 대신 숙소에서 와인과 독서로 쉬기에도 최적.",
      eveningRule: "16:50 체크인·주차 후 운전 종료 — 저녁 포장·숙소 스파 힐링 또는 택시 이동 권장",
      places: [
        { label: "늘바다랑펜션", query: "동해 늘바다랑" },
        { label: "828오션뷰스파펜션", query: "동해 828오션뷰스파펜션" }
      ]
    }
  },

  days: [
    {
      id: "day1",
      label: "DAY 01",
      date: "12월 12일 토요일",
      theme: "헌화로 바다 드라이브 · 묵호 책방과 소품샵 · 등대 노을과 밤의 한 잔",
      driveSummary: "총 운전 약 1시간 20분 · 전 구간 버퍼 20분 확보",
      slots: [
        {
          id: "s1_1",
          time: "10:00 — 11:50",
          title: "강릉역 렌터카 수령 → 바다 드라이브",
          bufferAfter: "🚗 묵호항 이동 25분 + ⏳ 주차·대기 버퍼 20분",
          defaultOption: "A",
          options: [
            {
              key: "A",
              emoji: "🌊🚗",
              emojiBg: "blue",
              emojiSub: "COASTAL DRIVE",
              name: "헌화로 해안도로 드라이브 (심곡항 - 금진항)",
              category: "바다 · 포토스팟",
              themes: ["sea", "photo"],
              tagStyle: "blue",
              location: "강릉역 → 심곡항 → 금진항 (약 21km)",
              driveTime: "수령 30분 + 이동 35분 + 정차·사진 25분 (버퍼 20분 포함)",
              hours: "상시 개방 (강풍·풍랑 시 일부 통제 가능)",
              status: "확인",
              priceText: "무료 (유류비 포함)",
              priceMin: 0,
              priceMax: 0,
              rating: "4.6 / 5.0 (주요 지도 종합)",
              reviewSummary: "국내에서 바다와 가장 가까운 해안도로로 창문만 열어도 파도 소리가 들린다는 호평. 단, 갓길 주차가 좁고 겨울 풍랑 시 통제 가능.",
              description: "강릉역 도보 5분 내 렌터카 수령 후, 바다와 맞닿은 2.4km 절경 도로인 헌화로를 천천히 달리며 첫 동해 사진을 남깁니다.",
              tip: "금요일 저녁 기상특보 확인 필수. 헌화로 통제 시 Option B(정동진)로 즉시 전환하세요.",
              places: [
                { label: "헌화로 (심곡항)", query: "강릉 헌화로 심곡항" },
                { label: "금진항", query: "강릉 금진항" }
              ]
            },
            {
              key: "B",
              emoji: "🏖️🚂",
              emojiBg: "blue",
              emojiSub: "JEONGDONGJIN",
              name: "정동진해변 경유 여유 드라이브",
              category: "바다 · 힐링",
              themes: ["sea"],
              tagStyle: "blue",
              location: "강릉역 → 정동진해변 → 묵호항",
              driveTime: "수령 30분 + 이동 55분 (버퍼 25분 여유)",
              hours: "상시 개방",
              status: "확인",
              priceText: "무료 (공영주차 소액)",
              priceMin: 0,
              priceMax: 3000,
              rating: "4.4 / 5.0 (주요 지도 종합)",
              reviewSummary: "겨울 수평선과 바닷가 철길 산책이 운치 있고 주차가 수월해 가볍게 들르기 좋다는 평.",
              description: "헌화로가 통제되었거나 운전을 가장 편하게 하고 싶을 때 선택하는 해안 루트입니다.",
              tip: "묵호 점심(12:35)에 가장 여유롭게 도착할 수 있는 페이스입니다.",
              places: [
                { label: "정동진해변", query: "강릉 정동진해변" }
              ]
            },
            {
              key: "C",
              emoji: "📚🌿",
              emojiBg: "yellow",
              emojiSub: "INDIE BOOKSTORE",
              name: "강릉 독립서점 깨북 들렀다 고속도로 직행",
              category: "독립서점 · 책",
              themes: ["bookstore"],
              tagStyle: "yellow",
              location: "강릉 교동(임영로 211) → 동해고속도로 → 묵호",
              driveTime: "수령 30분 + 서점 40분 + 고속도로 35분",
              hours: "보통 11:00 이후 오픈 (일·수·목 휴무)",
              status: "확인 필요",
              priceText: "입장 무료 (책 구매 시 15,000 - 30,000원)",
              priceMin: 0,
              priceMax: 30000,
              rating: "평점 지도 확인 (매니아층 호평)",
              reviewSummary: "책방지기 취향이 담긴 독립출판물과 추억의 문구류 큐레이션이 매력적이라는 평. 일요일 휴무라 토요일에만 가능.",
              description: "일요일 휴무인 '깨북'에 꼭 가고 싶을 때 선택하세요. 단, 이 옵션을 고르면 책방이 3곳 이상 겹치지 않게 다른 슬롯의 서점을 빼는 것을 권장합니다.",
              tip: "토요일 오픈 시각을 전날 인스타그램에서 꼭 확인하세요.",
              places: [
                { label: "참깨책방 깨북", query: "강릉 깨북" }
              ]
            }
          ]
        },
        {
          id: "s1_2",
          time: "12:35 — 13:35",
          title: "묵호 점심 식사",
          bufferAfter: "🚗 발한동 이동 5분 + ⏳ 주차·소화 버퍼 20분",
          defaultOption: "A",
          options: [
            {
              key: "A",
              emoji: "🐙🥢",
              emojiBg: "red",
              emojiSub: "SIGNATURE LUNCH",
              name: "거동탕수육 (문어 탕수육 · 문어짬뽕)",
              category: "맛집 · 중식",
              themes: ["food"],
              tagStyle: "red",
              location: "동해시 일출로 83 (묵호항 공영주차장 무료)",
              driveTime: "묵호항 도착 지점",
              hours: "수-일 10:30 - 19:30 (브레이크 15:00 - 17:00, 화 휴무)",
              status: "부분확인",
              priceText: "2인 약 38,000 - 46,000원 (탕수육 M 22,000-23,000 / 문어짬뽕 17,000-18,000)",
              priceMin: 38000,
              priceMax: 46000,
              rating: "4.3-4.5 / 5.0 (리뷰 수천 건)",
              reviewSummary: "겉바속촉 탕수육 위 쫄깃한 문어 토핑과 얼큰한 문어짬뽕 비주얼 호평. 주말 대기 1시간+ 및 자체 주차 협소가 단점.",
              description: "묵호 대표 이색 중식당. 길 건너 묵호항 공영주차장(무료)을 이용하세요.",
              tip: "필수: 10:30 오픈 직후 동승자가 이동 중 원격 줄서기를 걸고, 대기 과다 시 Option B로 즉시 전환하세요.",
              places: [
                { label: "거동탕수육", query: "동해 거동탕수육" },
                { label: "묵호항 공영주차장", query: "묵호항 수변공원 공영주차장" }
              ]
            },
            {
              key: "B",
              emoji: "🍲🔥",
              emojiBg: "red",
              emojiSub: "LOCAL NOODLE",
              name: "초당쫄면순두부 · 중앙시장 장칼국수",
              category: "맛집 · 로컬",
              themes: ["food"],
              tagStyle: "red",
              location: "동쪽바다중앙시장 및 묵호역 인근",
              driveTime: "묵호항에서 3-5분",
              hours: "11:00 전후 오픈 (점포별 상이)",
              status: "부분확인",
              priceText: "2인 약 20,000 - 26,000원 (1인 10,000 - 13,000원)",
              priceMin: 20000,
              priceMax: 26000,
              rating: "평점 지도 확인 (로컬 호평)",
              reviewSummary: "부드러운 순두부와 쫄깃한 쫄면 조합이 든든하고 웨이팅 부담이 적어 겨울 점심으로 만족도가 높음.",
              description: "대기 스트레스 없이 따뜻하고 얼큰한 강원도 로컬 면·순두부로 속을 채웁니다.",
              tip: "식사 후 발한동 책방·카페·청년몰까지 차를 세워두고 그대로 도보 이동하기 좋습니다.",
              places: [
                { label: "초당쫄면순두부", query: "동해 초당쫄면순두부" },
                { label: "동쪽바다중앙시장", query: "동해 동쪽바다중앙시장" }
              ]
            },
            {
              key: "C",
              emoji: "🐟🥣",
              emojiBg: "blue",
              emojiSub: "OCEANVIEW MULHOE",
              name: "동북횟집 (오션뷰 물회 · 회덮밥)",
              category: "맛집 · 해산물",
              themes: ["seafood"],
              tagStyle: "blue",
              location: "묵호항 수변공원 앞",
              driveTime: "묵호항 공영주차장 도보 2분",
              hours: "점심 - 20시 전후 마감",
              status: "부분확인",
              priceText: "2인 약 30,000원 (물회 15,000 / 회덮밥 15,000 / 복지리 14,000)",
              priceMin: 28000,
              priceMax: 35000,
              rating: "4.2-4.4 / 5.0",
              reviewSummary: "자극적이지 않고 깔끔한 물회 양념과 2층 바다 창가 뷰가 인기. 점심 피크 웨이팅 주의.",
              description: "저녁에 회 대신 대게나 다른 메뉴를 먹을 예정이라면 점심에 오션뷰 물회를 추천합니다.",
              tip: "점심에 동북횟집을 선택했다면 저녁(Slot 1-6)은 다른 테마/매장으로 고르세요.",
              places: [
                { label: "동북횟집", query: "동해 동북횟집" }
              ]
            }
          ]
        },
        {
          id: "s1_3",
          time: "14:00 — 15:10",
          title: "발한동 도보 산책 · 묵호 독립서점 & 소품샵",
          bufferAfter: "🚗 도째비골 이동 5분 + ⏳ 주차·매표 버퍼 20분",
          defaultOption: "A",
          options: [
            {
              key: "A",
              emoji: "📚🛍️",
              emojiBg: "yellow",
              emojiSub: "BOOK & SHOP WALK",
              name: "여행책방 잔잔하게 + 청년몰 소품샵 (끼룩상점·111호)",
              category: "독립서점 · 소품샵",
              themes: ["bookstore", "shop"],
              tagStyle: "yellow",
              location: "발한로 215-2 & 동쪽바다중앙시장 청년몰 (전 구간 도보)",
              driveTime: "발한동 주차 후 도보 3-6분 연결",
              hours: "잔잔하게 주말 11:00-19:00 / 끼룩상점 14:00-19:00",
              status: "확인 · 일부 확인필요",
              priceText: "입장 무료 (책·엽서·소품 2인 약 20,000 - 40,000원)",
              priceMin: 15000,
              priceMax: 40000,
              rating: "잔잔하게 4.5+ 호평",
              reviewSummary: "여행 에세이 큐레이션과 묵호 풍경 엽서·마그넷, LP 청음 소품샵이 한 도보권에 모여 있어 감성 산책으로 만족도가 매우 높음.",
              description: "14:00 끼룩상점 오픈 시간에 딱 맞춰 발한동 골목을 걷습니다. 여행작가의 독립서점 '잔잔하게'에서 책 한 권을 고르고 청년몰 소품샵을 구경합니다.",
              tip: "끼룩상점·111호 프로젝트는 1인 매장이라 방문 전날 인스타그램 공지 확인 권장.",
              places: [
                { label: "여행책방 잔잔하게", query: "동해 여행책방 잔잔하게" },
                { label: "끼룩상점", query: "동해 끼룩상점" },
                { label: "동쪽바다중앙시장 청년몰", query: "동해 동쪽바다중앙시장" }
              ]
            },
            {
              key: "B",
              emoji: "☕🍮",
              emojiBg: "green",
              emojiSub: "RETRO CAFE",
              name: "카라멜스테이션 또는 라운드어바웃 (카페 + 골목 소품)",
              category: "카페 · 소품샵",
              themes: ["cafe", "shop"],
              tagStyle: "green",
              location: "발한로 219-11 ~ 220 (도보 2분 인접)",
              driveTime: "발한동 도보권",
              hours: "카라멜 10:00-18:00 / 라운드어바웃 10:00-18:00 (화 휴무)",
              status: "부분확인",
              priceText: "2인 약 15,000 - 22,000원 (아메리카노 4,800 / 시그니처 커피 6,300)",
              priceMin: 15000,
              priceMax: 22000,
              rating: "라운드어바웃 4.7 · 카라멜 4.5+",
              reviewSummary: "카라멜스테이션은 옛 여관 개조 공간과 카라멜크림·콘수수커피, 라운드어바웃은 진한 흑임자커피와 퀸아망으로 호평.",
              description: "커피와 디저트로 오후 당을 채우고 싶을 때 선택하세요. 인근 고양이 소품샵 '묘한 동해'도 도보로 묶기 좋습니다.",
              tip: "밤에 카라멜스테이션 와인바를 갈 예정이라면 낮에는 라운드어바웃을 고르면 공간이 안 겹칩니다.",
              places: [
                { label: "카라멜스테이션", query: "동해 카라멜스테이션" },
                { label: "라운드어바웃", query: "동해 라운드어바웃" },
                { label: "묘한 동해", query: "동해 묘한 동해" }
              ]
            },
            {
              key: "C",
              emoji: "📖🌊",
              emojiBg: "yellow",
              emojiSub: "READING VILLAGE",
              name: "바닷가 책방마을 + 연필뮤지엄 (조용한 독서·필사)",
              category: "책 읽기 · 힐링",
              themes: ["bookstore"],
              tagStyle: "yellow",
              location: "동해시 지리2길 20 (동호지구)",
              driveTime: "묵호항에서 차량 7분",
              hours: "12:00 - 17:00 (월요일 휴무)",
              status: "확인",
              priceText: "책방마을 무료 (연필뮤지엄 별도 소액)",
              priceMin: 0,
              priceMax: 10000,
              rating: "평점 지도 확인 (조용한 힐링 호평)",
              reviewSummary: "감정별 도서 큐레이션과 쾌적한 필사 공간, 창밖 바다·마을 조망이 조용하고 편안하다는 평.",
              description: "복잡한 상점가보다 고지대 조용한 공간에서 바다를 보며 책 읽고 필사하고 싶을 때 최고의 선택입니다.",
              tip: "도보 3분 거리 연필뮤지엄과 함께 가볍게 둘러보세요.",
              places: [
                { label: "바닷가 책방마을", query: "동해 바닷가 책방마을" },
                { label: "연필뮤지엄", query: "동해 연필뮤지엄" }
              ]
            }
          ]
        },
        {
          id: "s1_4",
          time: "15:35 — 16:25",
          title: "묵호 대표 바다 전망 (동절기 마감 전)",
          bufferAfter: "🚗 오션뷰 숙소 이동 5분 + ⏳ 체크인·주차 버퍼 20분",
          defaultOption: "A",
          options: [
            {
              key: "A",
              emoji: "🌉🌊",
              emojiBg: "blue",
              emojiSub: "SKYVALLEY VIEW",
              name: "도째비골 스카이밸리 & 해랑전망대",
              category: "포토스팟 · 바다",
              themes: ["photo", "sea"],
              tagStyle: "blue",
              location: "묵호진동 (상·하부 공영주차장 무료)",
              driveTime: "발한동에서 차량 5분",
              hours: "동절기 10:00 - 17:00 (매표 마감 16:30, 월 휴무)",
              status: "확인",
              priceText: "2인 4,000원 (성인 입장료 2,000원 / 체험시설 별도)",
              priceMin: 4000,
              priceMax: 10000,
              rating: "4.3-4.5 / 5.0 (한국관광 100선)",
              reviewSummary: "바다 위 통유리 해랑전망대와 스카이워크 인증샷이 압도적이라는 호평. 강풍 시 야외 체험 중단 주의.",
              description: "매표 마감(16:30) 전 여유롭게 입장해 바다 위를 걷는 스카이워크와 통유리 전망대에서 시원한 겨울 동해를 담습니다.",
              tip: "16:25 종료 후 5분 거리 어달해변 숙소로 이동해 체크인·주차를 마치면 운전 일정이 끝납니다.",
              places: [
                { label: "도째비골 스카이밸리", query: "도째비골 스카이밸리" },
                { label: "해랑전망대", query: "도째비골 해랑전망대" }
              ]
            },
            {
              key: "B",
              emoji: "📸☕",
              emojiBg: "blue",
              emojiSub: "EODAL PHOTO",
              name: "어달해변 방파제 산책 & 카페 동해 4층 포토존",
              category: "포토스팟 · 카페",
              themes: ["photo", "cafe"],
              tagStyle: "blue",
              location: "어달해변 / 월소택지길",
              driveTime: "발한동에서 차량 5-8분",
              hours: "해변 상시 / 카페 동해 낮-저녁",
              status: "부분확인",
              priceText: "2인 약 14,000 - 18,000원 (음료 2잔 기준)",
              priceMin: 14000,
              priceMax: 18000,
              rating: "평점 지도 확인 (포토존 호평)",
              reviewSummary: "알록달록한 방파제와 카페 동해 4층 대형 원형 구조물·그네 포토존 인증샷 만족도가 높음.",
              description: "오르막 계단 없이 편하게 어달 바다와 신상 대형 카페 포토존을 즐기고 바로 숙소에 체크인하는 여유 코스입니다.",
              tip: "어달 숙소 체크인(16:30)과 동선이 가장 매끄럽게 이어집니다.",
              places: [
                { label: "어달해변", query: "동해 어달해변" },
                { label: "카페 동해", query: "동해 카페 동해 월소택지길" }
              ]
            }
          ]
        },
        {
          id: "s1_5",
          time: "16:50 — 18:20",
          title: "숙소 체크인 주차 → 등대 노을(17:06) & 와인",
          bufferAfter: "🚕 저녁 식당 이동 8분 + ⏳ 버퍼 20분",
          defaultOption: "A",
          options: [
            {
              key: "A",
              emoji: "🌅🍷",
              emojiBg: "red",
              emojiSub: "SUNSET WINE",
              name: "묵호등대·논골담길 노을 → 바람의언덕 동해타파스",
              category: "노을 · 와인 · 타파스",
              themes: ["photo", "bar"],
              tagStyle: "red",
              location: "논골1길 22-7 (묵호등대·무코야 인근)",
              driveTime: "숙소 주차 완료 후 택시 5-8분 이동 (운전 없음)",
              hours: "바람의언덕 토 12:00 - 20:00 (라스트오더 19:00, 화 휴무)",
              status: "확인",
              priceText: "2인 약 45,000 - 65,000원 (문어크램차우더 17,900 / 퀘사디아 22,900 / 와인·맥주 별도)",
              priceMin: 45000,
              priceMax: 65000,
              rating: "약 4.5 / 5.0",
              reviewSummary: "'뷰가 모든 것을 압도한다', '바다를 보며 와인 한 잔하기에 최고로 로맨틱하다'는 극찬. 토 19:00 라스트오더와 언덕 경사 유의.",
              description: "어달해변은 동향이라 바다로 해가 지지 않습니다. 묵호등대 고지대에서 서쪽 노을(17:06)과 동쪽 바다의 분홍빛 잔광을 본 뒤, 바로 옆 오션뷰 와인 펍에서 타파스와 와인을 즐깁니다.",
              tip: "올라가는 길에 논골담길 소품샵 '무코야 선물가게'도 가볍게 들러보세요.",
              places: [
                { label: "바람의언덕 동해타파스", query: "바람의언덕 동해타파스" },
                { label: "묵호등대", query: "동해 묵호등대" },
                { label: "무코야 선물가게", query: "동해 무코야" }
              ]
            },
            {
              key: "B",
              emoji: "🌇🛋️",
              emojiBg: "blue",
              emojiSub: "MAGIC HOUR REST",
              name: "묵호등대 매직아워 감상 후 오션뷰 숙소 휴식",
              category: "포토스팟 · 힐링",
              themes: ["photo"],
              tagStyle: "blue",
              location: "묵호등대 → 어달 오션뷰 숙소",
              driveTime: "등대 상부 무료주차 → 17:30 숙소 체크인",
              hours: "상시 개방",
              status: "확인",
              priceText: "무료",
              priceMin: 0,
              priceMax: 0,
              rating: "4.4-4.5 / 5.0",
              reviewSummary: "항구 불빛이 켜지는 매직아워(17:06 - 17:35) 풍경이 영화 같고, 이후 숙소에서 쉬면 체력 회복에 좋음.",
              description: "술자리를 저녁 식사 이후로 몰고 싶다면 등대 노을만 감상한 뒤 오션뷰 숙소에서 바다 잔광을 보며 30분 정도 쉬어갑니다.",
              tip: "어달 숙소 통창에서 붉게 물드는 동쪽 하늘 잔광을 보며 쉬기 좋습니다.",
              places: [
                { label: "묵호등대", query: "동해 묵호등대" },
                { label: "논골담길", query: "동해 논골담길" }
              ]
            }
          ]
        },
        {
          id: "s1_6",
          time: "18:50 — 20:00",
          title: "묵호 저녁 식사 (조기 마감 전 착석)",
          bufferAfter: "🚕 밤 바 이동 10-15분 + ⏳ 버퍼 20분",
          defaultOption: "A",
          options: [
            {
              key: "A",
              emoji: "🐟🍶",
              emojiBg: "blue",
              emojiSub: "FRESH SASHIMI",
              name: "부담없는횟집 또는 동북횟집 (모둠회 · 매운탕)",
              category: "맛집 · 해산물",
              themes: ["seafood", "food"],
              tagStyle: "blue",
              location: "일출로(부담없는횟집) / 묵호항 수변공원(동북횟집)",
              driveTime: "어달 숙소에서 도보 10분 또는 택시 5분",
              hours: "보통 20:00 - 21:00 마감 (19시 이전 입장 필수)",
              status: "부분확인",
              priceText: "2인 약 65,000 - 90,000원 (모둠회 소·중 6-8만 + 주류)",
              priceMin: 65000,
              priceMax: 90000,
              rating: "동북횟집 4.2-4.4 / 5.0",
              reviewSummary: "부담없는횟집은 스끼다시 거품 없이 두툼한 회 위주 상차림, 동북횟집은 깔끔한 물회·활어회로 호평.",
              description: "겨울 동해의 싱싱한 활어회와 얼큰한 매운탕으로 든든한 저녁을 즐깁니다.",
              tip: "묵호 식당은 마감이 빠르므로 18:50 착석 시간을 지켜주세요.",
              places: [
                { label: "부담없는횟집", query: "동해 부담없는횟집" },
                { label: "동북횟집", query: "동해 동북횟집" }
              ]
            },
            {
              key: "B",
              emoji: "🥡🌊",
              emojiBg: "green",
              emojiSub: "PRIVATE DINING",
              name: "묵호항 활어판매센터 회 포장 + 오션뷰 숙소 다이닝",
              category: "힐링 · 포장",
              themes: ["seafood"],
              tagStyle: "green",
              location: "묵호항 활어판매센터 → 어달 숙소",
              driveTime: "체크인 전 어판장 포장 추천 (18:00 전 구매 안전)",
              hours: "어판장 초저녁 마감",
              status: "확인",
              priceText: "2인 약 45,000 - 65,000원 (제철 회 포장 + 썰기비 + 주류)",
              priceMin: 45000,
              priceMax: 65000,
              rating: "4.3 / 5.0 (가성비·신선도 호평)",
              reviewSummary: "직접 횟감을 골라 포장하면 식당 대비 가성비와 신선도가 월등하다는 후기가 많음.",
              description: "추운 겨울 밤 붐비는 식당 대신 제철 방어·우럭 회를 포장해 오션뷰 숙소에서 프라이빗하게 즐깁니다.",
              tip: "거동탕수육을 점심에 못 먹었다면 18:30 전 포장 주문해 함께 곁들여도 좋습니다.",
              places: [
                { label: "묵호항 활어판매센터", query: "묵호항 활어판매센터" }
              ]
            },
            {
              key: "C",
              emoji: "🦀🍽️",
              emojiBg: "red",
              emojiSub: "SNOW CRAB SET",
              name: "서림횟집 / 참바다횟집 (겨울 대게찜 · 회 세트)",
              category: "맛집 · 특식",
              themes: ["seafood", "food"],
              tagStyle: "red",
              location: "묵호항 수변공원 · 까막바위 인근",
              driveTime: "어달 숙소에서 도보 10분 또는 택시 3-5분",
              hours: "저녁 영업 (방문 전 시세·마감 전화 확인 권장)",
              status: "부분확인",
              priceText: "2인 약 120,000 - 160,000원 (대게·회 세트 시세 변동)",
              priceMin: 120000,
              priceMax: 160000,
              rating: "평점 지도 확인 (매장 쾌적 호평)",
              reviewSummary: "수조 관리가 깔끔하고 테이블 간격이 넓어 여유롭게 겨울 대게찜을 즐기기 좋다는 평.",
              description: "기념일이나 특별한 겨울 미식을 원할 때 선택하는 동해 대게·모둠회 풀코스입니다.",
              tip: "대게 시세와 라스트오더는 방문 직전 전화 확인이 가장 정확합니다.",
              places: [
                { label: "서림횟집", query: "동해 서림횟집" },
                { label: "참바다횟집", query: "동해 참바다횟집" }
              ]
            }
          ]
        },
        {
          id: "s1_7",
          time: "20:30 — 22:30",
          title: "밤의 칵테일 · 와인 · 위스키 (운전 절대 금지)",
          bufferAfter: "",
          defaultOption: "A",
          options: [
            {
              key: "A",
              emoji: "🍸🌙",
              emojiBg: "red",
              emojiSub: "COCKTAIL & WHISKY",
              name: "천곡동 심야 칵테일·와인바 (플렉스온 / 125스트릿 / 스토리바)",
              category: "칵테일 · 위스키",
              themes: ["bar"],
              tagStyle: "red",
              location: "동해시 천곡동 시내 및 한섬해변 인근",
              driveTime: "어달 숙소에서 택시 15-20분 (시내라 귀가 택시 수월)",
              hours: "플렉스온 19:00 - 04:00 (L.O. 03:00, 화·수 휴무)",
              status: "확인",
              priceText: "2인 약 40,000 - 65,000원 (칵테일·위스키 2-4잔 + 가벼운 안주)",
              priceMin: 40000,
              priceMax: 65000,
              rating: "평점 지도 확인 (심야 영업·무드 호평)",
              reviewSummary: "묵호 상권이 일찍 닫는 아쉬움을 채워주는 심야 칵테일·위스키·와인 바. 125스트릿은 차분한 조명 데이트 코스로 호평.",
              description: "새벽까지 여는 칵테일·보드카 바 '플렉스온', 위스키 펍 '스토리바', 와인바 '125스트릿' 중 취향에 맞춰 하루를 마무리합니다.",
              tip: "천곡동은 시내라 밤늦게도 어달 숙소로 돌아오는 택시가 잘 잡힙니다.",
              places: [
                { label: "플렉스온", query: "동해 천곡동 플렉스온" },
                { label: "125스트릿 와인바", query: "동해 125스트릿" },
                { label: "스토리바", query: "동해 천곡동 스토리바" }
              ]
            },
            {
              key: "B",
              emoji: "🍷🕯️",
              emojiBg: "red",
              emojiSub: "RETRO WINE BAR",
              name: "카라멜스테이션 밤 와인바 (발한동)",
              category: "와인바 · 2차",
              themes: ["bar"],
              tagStyle: "red",
              location: "동해시 발한로 219-11 (호텔카라멜 1층)",
              driveTime: "어달 숙소에서 택시 5-8분 (귀가 콜택시 미리 확인)",
              hours: "밤 와인바 운영 시간 출발 전 인스타 확인 필요",
              status: "부분확인",
              priceText: "2인 약 35,000 - 55,000원 (글라스·보틀 와인 + 안주)",
              priceMin: 35000,
              priceMax: 55000,
              rating: "4.5+ / 5.0",
              reviewSummary: "옛 여관을 개조한 레트로 조명과 차분한 분위기 덕분에 조용히 대화하며 와인 마시기 좋다는 평.",
              description: "멀리 나가지 않고 묵호 감성 그대로 빈티지한 조명 아래에서 와인 한 잔을 기울입니다.",
              tip: "밤 운영 여부와 마감 시간은 출발 전 호텔카라멜 인스타그램에서 확인하세요.",
              places: [
                { label: "카라멜스테이션", query: "동해 카라멜스테이션" }
              ]
            },
            {
              key: "C",
              emoji: "🌊📖",
              emojiBg: "green",
              emojiSub: "OCEANVIEW NIGHT",
              name: "어달 밤바다 산책 + 오션뷰 숙소 와인·독서",
              category: "힐링 · 독서",
              themes: ["sea"],
              tagStyle: "green",
              location: "어달해변 및 숙소 객실",
              driveTime: "숙소 앞 도보 1분 (택시비 0원)",
              hours: "상시",
              status: "확인",
              priceText: "2인 약 25,000 - 40,000원 (와인·치즈·안주 구매 기준)",
              priceMin: 25000,
              priceMax: 40000,
              rating: "커플 힐링 최상 만족도",
              reviewSummary: "택시 이동 부담 없이 낮에 고른 책과 와인으로 파도 소리를 들으며 쉬는 가장 여유로운 밤.",
              description: "오션뷰 숙소와 스파를 100% 누리는 선택. 낮에 독립서점에서 고른 책을 함께 읽으며 조용히 와인을 즐깁니다.",
              tip: "낮에 바람의언덕 와인을 이미 다녀왔다면 이 옵션이 페이스 조절에 가장 좋습니다.",
              places: [
                { label: "어달해변", query: "동해 어달해변" }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "day2",
      label: "DAY 02",
      date: "12월 13일 일요일",
      theme: "아침 바다와 커피 · 하평 기찻길 · 강릉 독립서점과 교동 소품샵",
      driveSummary: "총 운전 약 1시간 · 전 구간 버퍼 20분 확보",
      slots: [
        {
          id: "s2_1",
          time: "09:30 — 10:40",
          title: "체크아웃 & 아침 오션뷰 카페 (또는 백년가게 해장)",
          bufferAfter: "🚗 하평해변 이동 8분 + ⏳ 여유 버퍼 20분",
          defaultOption: "A",
          options: [
            {
              key: "A",
              emoji: "🌅☕",
              emojiBg: "blue",
              emojiSub: "MORNING OCEAN CAFE",
              name: "투썸플레이스 동해어달해변점 (통창 오션뷰 모닝 독서)",
              category: "카페 · 오션뷰",
              themes: ["cafe", "sea"],
              tagStyle: "blue",
              location: "동해시 일출로 297 (어달해변 앞)",
              driveTime: "어달 숙소 도보 2-5분",
              hours: "매일 09:00 - 22:00",
              status: "확인",
              priceText: "2인 약 15,000 - 20,000원 (아메리카노·라떼 2잔 + 케이크 1개)",
              priceMin: 15000,
              priceMax: 20000,
              rating: "구글 4.4 / 5.0 (리뷰 800+건)",
              reviewSummary: "전국 투썸 중 손꼽히는 통창 오션뷰와 루프탑 '천국의 계단' 포토존. 좌석이 넓어 아침 독서·커피에 쾌적.",
              description: "숙소에서 일출(07:29)을 보고 여유롭게 체크아웃한 뒤, 바다 정면 통창 자리에서 어제 산 책을 펼치고 모닝 커피를 즐깁니다.",
              tip: "09:00 오픈이라 일요일 아침 가장 확실하게 열려 있는 오션뷰 카페입니다.",
              places: [
                { label: "투썸플레이스 동해어달해변점", query: "투썸플레이스 동해어달해변점" }
              ]
            },
            {
              key: "B",
              emoji: "🥣🐟",
              emojiBg: "red",
              emojiSub: "MORNING HANGOVER",
              name: "황해횟집 (백년가게 곰치국·전복죽 아침 해장)",
              category: "맛집 · 해장",
              themes: ["food", "seafood"],
              tagStyle: "red",
              location: "동해 어달항 · 일출로",
              driveTime: "어달 숙소 도보 5분 / 차량 2분",
              hours: "오전 오픈 - 16:00 전후 마감 (수요일 휴무)",
              status: "확인",
              priceText: "2인 약 40,000 - 44,000원 (곰치국 20,000 / 곰치물회 22,000)",
              priceMin: 40000,
              priceMax: 44000,
              rating: "4.2-4.3 / 5.0 (백년가게 인증)",
              reviewSummary: "비리지 않고 깊고 시원한 곰치국과 정갈한 전복죽이 바다 보며 아침 해장하기 최고라는 평. 오후 4시 전후 마감 주의.",
              description: "어젯밤 와인·칵테일 후 뜨끈한 국물이 생각난다면 어달항 백년가게 노포에서 바다를 보며 속을 풀어줍니다.",
              tip: "저녁엔 닫으므로 2일차 아침에 들르는 것이 정답입니다.",
              places: [
                { label: "황해횟집", query: "동해 황해횟집" }
              ]
            },
            {
              key: "C",
              emoji: "🍡☕",
              emojiBg: "yellow",
              emojiSub: "NONGOL CAFE",
              name: "등대카페 또는 내게 와 묵호 (미니 화로 당고)",
              category: "카페 · 감성",
              themes: ["cafe"],
              tagStyle: "yellow",
              location: "논골담길 · 묵호등대 앞",
              driveTime: "어달 숙소에서 차량 5분",
              hours: "10:00 - 11:00 전후 오픈 (방문 전 확인 권장)",
              status: "부분확인",
              priceText: "2인 약 16,000 - 22,000원 (음료 2잔 + 화로 당고 세트)",
              priceMin: 16000,
              priceMax: 22000,
              rating: "평점 지도 확인 (이색 체험 호평)",
              reviewSummary: "미니 화로에 직접 당고를 구워 먹는 재미와 아늑한 바다 창뷰가 귀엽다는 커플 후기가 많음.",
              description: "아기자기한 묵호 골목 감성을 마지막으로 한 번 더 느끼고 싶을 때 추천합니다.",
              tip: "10시 오픈 여부를 확인하고 출발하세요.",
              places: [
                { label: "내게 와 묵호", query: "동해 내게 와 묵호" },
                { label: "묵호 등대카페", query: "동해 묵호 등대카페" }
              ]
            }
          ]
        },
        {
          id: "s2_2",
          time: "11:10 — 11:30",
          title: "북상 길목 감성 포토스팟",
          bufferAfter: "🚗 강릉 이동 40분 + ⏳ 주차·대기 버퍼 20분",
          defaultOption: "A",
          options: [
            {
              key: "A",
              emoji: "🚂🌊",
              emojiBg: "blue",
              emojiSub: "RAIL & SEA",
              name: "하평해변 기찻길 (바다 옆 철길 포토존)",
              category: "포토스팟 · 바다",
              themes: ["photo", "sea"],
              tagStyle: "blue",
              location: "동해시 하평해변 (어달 북쪽 길목)",
              driveTime: "어달에서 차량 5-8분",
              hours: "상시 개방",
              status: "확인",
              priceText: "무료",
              priceMin: 0,
              priceMax: 0,
              rating: "4.4 / 5.0 (숨은 포토존)",
              reviewSummary: "사람이 적어 한적하고 철길 건널목 너머로 파란 바다가 보이는 구도가 영화 같다는 평.",
              description: "강릉으로 올라가는 길목 그대로여서 우회 없이 20분만 투자해 감성 커플 사진을 남길 수 있습니다.",
              tip: "실제 열차가 다니는 선로이므로 안전선 밖에서만 촬영하세요.",
              places: [
                { label: "하평해변", query: "동해 하평해변" }
              ]
            },
            {
              key: "B",
              emoji: "🛣️⏱️",
              emojiBg: "green",
              emojiSub: "FAST TRACK",
              name: "생략하고 강릉 조기 이동 (초당 점심 오픈런)",
              category: "동선 최적화",
              themes: ["sea"],
              tagStyle: "green",
              location: "동해고속도로 → 강릉 초당동 직행",
              driveTime: "약 35-40분 (11:50 강릉 도착)",
              hours: "상시",
              status: "확인",
              priceText: "무료 (통행료 소액)",
              priceMin: 0,
              priceMax: 3000,
              rating: "웨이팅 회피 최적화",
              reviewSummary: "일요일 12시대 초당순두부 대기가 30-60분 이상이므로 12시 전 도착이 가장 쾌적함.",
              description: "점심 웨이팅을 피하고 싶다면 바로 강릉으로 올라가 여유롭게 식사합니다.",
              tip: "강릉 오후 일정을 더 넉넉하게 쓰고 싶을 때 추천합니다.",
              places: [
                { label: "초당순두부마을", query: "강릉 초당순두부마을" }
              ]
            }
          ]
        },
        {
          id: "s2_3",
          time: "12:30 — 13:30",
          title: "강릉 점심 식사 (하평 → 강릉 40분 + 버퍼 20분)",
          bufferAfter: "🚗 시내 이동 10분 + ⏳ 주차 버퍼 20분",
          defaultOption: "A",
          options: [
            {
              key: "A",
              emoji: "🍲🌽",
              emojiBg: "red",
              emojiSub: "CHODANG TOFU",
              name: "초당순두부마을 (순두부백반 · 짬뽕순두부)",
              category: "맛집 · 강릉 시그니처",
              themes: ["food"],
              tagStyle: "red",
              location: "강릉시 초당동",
              driveTime: "하평해변에서 38km, 약 35-40분",
              hours: "대부분 매일 운영 (일요일 점심 피크 주의)",
              status: "확인",
              priceText: "2인 약 24,000 - 30,000원 (순두부백반 10-12천 / 짬뽕순두부 12-15천)",
              priceMin: 24000,
              priceMax: 30000,
              rating: "4.3-4.6 / 5.0",
              reviewSummary: "고소한 전통 순두부와 얼큰한 짬뽕순두부 만족도가 높음. 일요일 12시대 대표 노포는 대기 30-60분 주의.",
              description: "강릉 여행의 정석인 부드러운 초당순두부로 속을 든든하게 채웁니다.",
              tip: "유명 1곳 대기가 40분 이상이면 바로 옆 대기 적은 순두부 전문점으로 유연하게 들어가세요.",
              places: [
                { label: "초당순두부마을", query: "강릉 초당순두부마을" },
                { label: "갤러리밥스(옥수수커피)", query: "강릉 갤러리밥스" }
              ]
            },
            {
              key: "B",
              emoji: "🍝🥟",
              emojiBg: "green",
              emojiSub: "GYODONG LOCAL",
              name: "강릉 교동·포남동 로컬 맛집 (장칼국수 · 파스타 · 옹심이)",
              category: "맛집 · 로컬",
              themes: ["food"],
              tagStyle: "green",
              location: "강릉시 교동 · 포남동",
              driveTime: "하평해변에서 약 38분",
              hours: "점포별 상이 (일요일 영업 확인)",
              status: "부분확인",
              priceText: "2인 약 24,000 - 36,000원 (장칼국수·옹심이 10-12천 / 파스타 15-18천)",
              priceMin: 24000,
              priceMax: 36000,
              rating: "평점 지도 확인 (현지인 호평)",
              reviewSummary: "초당동 관광지 붐빔을 피해 오후 서점·소품샵 구역인 교동에서 식사하면 주차와 이동이 훨씬 편함.",
              description: "관광객 밀집 구역을 피해 강릉 현지인들이 찾는 교동·포남동 식당에서 여유롭게 식사합니다.",
              tip: "식사 후 바로 고래책방·교동 소품샵으로 연결되어 동선이 가장 짧습니다.",
              places: [
                { label: "강릉 교동 맛집", query: "강릉 교동 맛집" }
              ]
            }
          ]
        },
        {
          id: "s2_4",
          time: "14:00 — 15:10",
          title: "강릉 힐링 타임 1 (독립서점 북카페 또는 바다 산책)",
          bufferAfter: "🚗 교동 이동 8분 + ⏳ 주차 버퍼 20분",
          defaultOption: "A",
          options: [
            {
              key: "A",
              emoji: "🐋📚",
              emojiBg: "yellow",
              emojiSub: "WHALE BOOKSTORE",
              name: "고래책방 (4층 대형 독립서점 · 베이커리 북카페)",
              category: "독립서점 · 북카페",
              themes: ["bookstore", "cafe"],
              tagStyle: "yellow",
              location: "강릉시 율곡로 2848 (전용 주차장 보유)",
              driveTime: "초당동에서 차량 10분",
              hours: "일요일 정상 영업 (08:30 - 19:30, 방문 전 인스타 확인 권장)",
              status: "부분확인",
              priceText: "입장 무료 (커피·빵+책 2인 약 25,000 - 45,000원 / 커피 4-6천)",
              priceMin: 15000,
              priceMax: 45000,
              rating: "약 4.6 / 5.0",
              reviewSummary: "지하-4층 규모 책방과 1층 고래빵집·블라인드북 큐레이션 호평. 주말 전용 주차장이 다소 좁을 수 있음.",
              description: "강릉 최대 규모 독립서점 겸 북카페. 1층 베이커리에서 커피와 빵을 사서 층별 독서 공간에서 여유롭게 책을 고릅니다.",
              tip: "Day 1에서 '잔잔하게' 1곳만 갔다면 여기서 딱 2번째 책방으로 밸런스가 완벽합니다.",
              places: [
                { label: "강릉 고래책방", query: "강릉 고래책방" }
              ]
            },
            {
              key: "B",
              emoji: "🌊☕",
              emojiBg: "blue",
              emojiSub: "ANMOK SEA CAFE",
              name: "안목해변 커피거리 · 강문해변 마지막 바다 산책",
              category: "바다 · 카페",
              themes: ["sea", "cafe"],
              tagStyle: "blue",
              location: "강릉시 창해로 (안목·강문해변)",
              driveTime: "초당동에서 차량 5-8분",
              hours: "대부분 09:00 - 21:00",
              status: "확인",
              priceText: "2인 약 13,000 - 18,000원 (커피 2잔 + 디저트)",
              priceMin: 13000,
              priceMax: 18000,
              rating: "4.4-4.5 / 5.0",
              reviewSummary: "통창 너머 겨울 동해를 마지막까지 보며 여행 사진을 정리하기 좋음. 주말 주차는 외곽 공영주차장 권장.",
              description: "Day 1에 책방을 이미 충분히 들렀다면, 강릉에서는 서점 대신 안목해변 바다를 보며 디저트와 커피를 즐기세요.",
              tip: "테마 중복 없이 바다 감성으로 마무리하기 좋은 대안입니다.",
              places: [
                { label: "안목해변 커피거리", query: "강릉 안목해변 커피거리" },
                { label: "강문해변", query: "강릉 강문해변" }
              ]
            }
          ]
        },
        {
          id: "s2_5",
          time: "15:40 — 16:35",
          title: "강릉 교동 감성 소품샵 (일요일 정상 영업 2곳 압축)",
          bufferAfter: "🚗 강릉역 이동 10분 + ⛽ 주유·반납 버퍼 25분",
          defaultOption: "A",
          options: [
            {
              key: "A",
              emoji: "🎁🏺",
              emojiBg: "green",
              emojiSub: "GYODONG SHOPS",
              name: "오어즈(OARS) + 사유의공간 또는 라이크어거스트 (택2)",
              category: "소품샵 · 기념품",
              themes: ["shop"],
              tagStyle: "green",
              location: "강릉시 교동 · 임영로 일대 (강릉역 차량 7분)",
              driveTime: "고래책방에서 차량 5-8분",
              hours: "오어즈·사유의공간 일 12:00-18:00 / 라이크어거스트 일 10:00-20:00",
              status: "부분확인",
              priceText: "입장 무료 (엽서·그릇·소품 2인 약 20,000 - 40,000원)",
              priceMin: 15000,
              priceMax: 40000,
              rating: "오어즈 4.5+ · 사유의공간·라이크어거스트 호평",
              reviewSummary: "오어즈는 갤러리형 포스터·편집숍, 사유의공간은 빈티지 그릇·오브제, 라이크어거스트는 귀여운 강릉 캐릭터 문구류로 인기.",
              description: "교동 골목 주차 여건을 고려해 취향에 맞는 소품샵 2곳만 여유롭게 둘러보고 기념품을 고릅니다. ('깨북'은 일요일 휴무)",
              tip: "오어즈는 주소 이전 이력이 있어 아래 지도 버튼으로 현 위치를 꼭 확인하고 이동하세요.",
              places: [
                { label: "오어즈 (OARS)", query: "강릉 오어즈" },
                { label: "사유의공간", query: "강릉 사유의공간" },
                { label: "라이크어거스트", query: "강릉 라이크어거스트" }
              ]
            },
            {
              key: "B",
              emoji: "🍡🛍️",
              emojiBg: "yellow",
              emojiSub: "MARKET SNACKS",
              name: "강릉 중앙시장 · 월화거리 간식 쇼핑",
              category: "시장 · 먹거리",
              themes: ["food", "shop"],
              tagStyle: "yellow",
              location: "강릉 중앙시장 & 월화거리 (강릉역 차량 6분)",
              driveTime: "고래책방에서 도보·차량 5분",
              hours: "매일 오전 - 저녁",
              status: "확인",
              priceText: "2인 약 15,000 - 25,000원 (닭강정·어묵고로케·커피콩빵 등)",
              priceMin: 15000,
              priceMax: 25000,
              rating: "4.4 / 5.0",
              reviewSummary: "기차 안에서 먹을 간식과 가족·지인 선물을 한 번에 사기 가장 편하다는 평.",
              description: "소품 쇼핑 대신 KTX 안에서 나눠 먹을 강릉 먹거리와 선물을 챙기는 실속 코스입니다.",
              tip: "중앙시장 공영주차장 이용 시 주차가 빠릅니다.",
              places: [
                { label: "강릉 중앙시장", query: "강릉 중앙시장" },
                { label: "강릉 월화거리", query: "강릉 월화거리" }
              ]
            }
          ]
        },
        {
          id: "s2_6",
          time: "17:10 — 18:30",
          title: "렌터카 반납 완료(17:10) → 18:00 이후 KTX 귀환",
          bufferAfter: "",
          defaultOption: "A",
          options: [
            {
              key: "A",
              emoji: "🚄🏡",
              emojiBg: "green",
              emojiSub: "SAFE RETURN",
              name: "강릉역 인근 주유·반납 → 18:00 이후 KTX-이음 탑승",
              category: "귀환 · 안전 마진",
              themes: [],
              tagStyle: "green",
              location: "강릉역 인근 주유소 → 렌터카 반납 → 강릉역",
              driveTime: "교동→강릉역 10분 + 주유·반납 25분 + 열차 대기 45분",
              hours: "18:00 이후 열차 권장 (서울역 약 20:00 도착)",
              status: "확인",
              priceText: "고정 교통비에 포함",
              priceMin: 0,
              priceMax: 0,
              rating: "지연 스트레스 제로 마진",
              reviewSummary: "일요일 오후 시내 정체와 반납 점검 시간을 고려해 출발 50분 전 반납 완료가 가장 안전.",
              description: "급하게 뛰지 않고 여유롭게 차를 반납한 뒤, 강릉역에서 따뜻한 음료를 사 들고 서울로 돌아갑니다.",
              tip: "12월 일요일 저녁 강릉→서울 KTX는 매진이 빠르니 오늘 바로 예매하세요.",
              places: [
                { label: "강릉역", query: "강릉역" }
              ]
            }
          ]
        }
      ]
    }
  ],

  routeTable: [
    { leg: "강릉역 → 심곡항 (헌화로 북단)", distance: "약 21km", duration: "30-35분 (+버퍼 20분)", note: "정동진 방면 국도·지방도" },
    { leg: "심곡항 → 금진항 (헌화로 핵심)", distance: "약 2.4km", duration: "주행 5분 (정차 포함 25분)", note: "겨울 풍랑·낙석 통제 여부 확인" },
    { leg: "헌화로 → 묵호항", distance: "약 20km", duration: "25-30분 (+버퍼 20분)", note: "옥계 방면 해안·국도" },
    { leg: "발한동 ↔ 도째비골 ↔ 어달 오션뷰 숙소", distance: "각 1.5-2km", duration: "차량 5분 / 택시 5-8분", note: "묵호 권역 내 초근접" },
    { leg: "어달 숙소 ↔ 천곡동 (심야 칵테일바)", distance: "약 7-8km", duration: "택시 15-20분", note: "음주 시 차량 숙소 고정" },
    { leg: "어달해변 → 하평해변", distance: "약 3km", duration: "5-8분 (+버퍼 20분)", note: "강릉 북상 길목" },
    { leg: "하평해변 → 강릉 초당·교동", distance: "약 38km", duration: "35-40분 (+버퍼 20분)", note: "동해고속도로 또는 7번 국도" },
    { leg: "강릉 초당 → 교동 → 강릉역", distance: "약 8km", duration: "총 20분 (+반납 버퍼 25분)", note: "17:10 반납 완료 목표" }
  ],

  claudeInsights: [
    {
      severity: "CRITICAL",
      title: "바람의언덕 동해타파스 토 19:00 라스트오더",
      detail: "토요일 20:00 마감(L.O. 19:00)이므로 밤 8시 이후 배치 불가. 16:50 등대 노을 직후 '노을 와인' 슬롯으로 재배치 완료."
    },
    {
      severity: "HIGH",
      title: "어달해변은 동향 — 노을은 묵호등대 고지대에서",
      detail: "동해 바다는 동쪽이라 바다로 해가 지지 않음. 17:06 일몰은 묵호등대에서 서쪽 노을·동쪽 바다 분홍 잔광으로 감상."
    },
    {
      severity: "HIGH",
      title: "전 구간 20분 버퍼 & 황해횟집 아침 전용 배치",
      detail: "슬롯 간 최소 20분 여유 버퍼를 넣어 과밀 해소. 오후 4시 마감하는 백년가게 황해횟집은 2일차 아침 해장 슬롯으로 이동."
    },
    {
      severity: "MEDIUM",
      title: "테마 중복 방지 (책방·소품샵·횟집 최대 2곳)",
      detail: "기본안은 책방 2곳(잔잔하게·고래책방), 소품샵 2곳, 횟집 1곳으로 균형 배분. 3곳 이상 겹치면 상단에서 자동 알림."
    }
  ],

  checklist: [
    { id: "c1", timing: "오늘 바로", text: "토요일 오전 강릉행 + 일요일 18:00 이후 서울행 KTX-이음 왕복 예매 및 강릉역 렌터카 예약" },
    { id: "c2", timing: "오늘 바로", text: "어달해변 오션뷰 숙소(어달을담다 / 어달오션펜션 / 스파펜션 중 택1) 고층 오션뷰 객실 예약" },
    { id: "c3", timing: "목-금요일", text: "소규모 매장 인스타그램 임시휴무·영업시간 확인 (끼룩상점, 111호, 카라멜스테이션 밤 와인바, 오어즈 현 주소, 고래책방)" },
    { id: "c4", timing: "금요일 저녁", text: "강원 동해안 기상특보(강풍·풍랑) 확인 — 헌화로 통제 및 도째비골 운영 여부 체크" },
    { id: "c5", timing: "토요일 10:30", text: "강릉역 출발 직후 동승자가 거동탕수육 원격 줄서기 등록 (대기 과다 시 B안 즉시 전환)" }
  ]
};
