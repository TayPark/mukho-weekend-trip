// 2026.12.12(토) - 12.13(일) 묵호·강릉 1박 2일 Replaceable 일정 데이터
// Gemini 초안 + Claude 교차검증 결과 반영

window.TRIP_DATA = {
  meta: {
    title: "묵호와 강릉, 겨울 바다와 책의 주말",
    subtitle: "2026. 12. 12 (토) — 12. 13 (일) · 1박 2일 Replaceable 가이드",
    sunset: "17:06",
    sunrise: "07:29",
    hub: "강릉역 KTX-이음 + 렌터카",
    note: "각 시간대의 옵션을 눌러 우리만의 코스를 조합해 보세요. 선택 상태는 URL에 자동 저장되어 링크로 공유할 수 있습니다."
  },

  lodgings: {
    balhan: {
      id: "balhan",
      name: "발한동 감성 스테이",
      example: "호텔카라멜 등 묵호역·발한로 권역",
      badge: "도보 술집 최적화",
      tagStyle: "green",
      summary: "16:30 체크인·주차 후 운전 완전 종료. 논골담길 노을 와인, 저녁 식사, 밤 와인바까지 도보로 여유롭게 이동할 수 있습니다.",
      eveningRule: "16:30 이후 운전 없음 — 발한동·묵호항·논골담길 도보 이동 (천곡동 칵테일바만 택시 10-15분)"
    },
    eodal: {
      id: "eodal",
      name: "어달해변 오션뷰 스테이",
      example: "어달해변 전면 오션뷰 펜션·호텔",
      badge: "아침 바다·일출 최적화",
      tagStyle: "blue",
      summary: "눈뜨자마자 동해 바다와 일출(07:29)을 감상할 수 있습니다. 단, 저녁 음주 시 발한동·천곡동 이동에 택시가 필요합니다.",
      eveningRule: "17:30 이후 운전 없음 — 묵호·발한동 택시 5-10분 / 천곡동 택시 15-20분 (귀가 택시 사전 콜 권장)"
    }
  },

  days: [
    {
      id: "day1",
      label: "DAY 01",
      date: "12월 12일 토요일",
      theme: "헌화로 바다 드라이브 · 묵호 책방과 소품샵 · 등대 노을과 밤의 한 잔",
      driveSummary: "총 운전 약 1시간 20분 (강릉역 → 헌화로 → 묵호항 → 숙소)",
      slots: [
        {
          id: "s1_1",
          time: "10:00 — 11:45",
          title: "강릉역 도착 · 렌터카 수령 · 남하 드라이브",
          defaultOption: "A",
          options: [
            {
              key: "A",
              name: "헌화로 해안도로 드라이브",
              category: "바다 · 포토스팟",
              tagStyle: "blue",
              image: "assets/coastal-drive.jpg",
              imageCaption: "겨울 동해 해안도로 드라이브 무드",
              location: "강릉역 → 심곡항 → 금진항 → 묵호항",
              driveTime: "총 약 65분 (정차 30분 포함 약 1시간 35분)",
              hours: "상시 개방 (강풍·높은 파도 시 일부 통제 가능)",
              status: "확인",
              description: "강릉역 도보 5분 내 렌터카 수령(약 25분 소요) 후, 바다와 가장 가까운 해안도로인 심곡항-금진항(2.4km) 구간을 달리며 첫 바다 사진을 남깁니다.",
              tip: "겨울철 풍랑특보 시 헌화로가 통제될 수 있으므로 금요일 저녁 기상 확인 필수. 통제 시 정동진 경유(Option C)로 전환하세요.",
              mapQuery: "강릉 헌화로 심곡항"
            },
            {
              key: "B",
              name: "강릉 독립서점 먼저 들르기 (깨북 / 예비 서점)",
              category: "독립서점 · 책",
              tagStyle: "yellow",
              image: "assets/bookstore.jpg",
              imageCaption: "독립서점 큐레이션 및 독서 공간",
              location: "강릉 교동(임영로) → 동해고속도로 → 묵호항",
              driveTime: "강릉역→서점 10분 / 서점→묵호 35분",
              hours: "보통 11:00 이후 오픈 (깨북은 일요일 휴무)",
              status: "확인 필요",
              description: "일요일 휴무인 강릉 소규모 독립서점 '깨북'을 토요일에 들르고 싶다면 이 코스를 선택합니다. 오픈 전이면 예비 후보(당신의 강릉, 윤슬서림)를 확인하세요.",
              tip: "깨북 오픈 시각이 11:00 이후일 수 있어 방문 전날 인스타그램(@)으로 토요일 오픈 시각 확인이 필요합니다.",
              mapQuery: "강릉 깨북"
            },
            {
              key: "C",
              name: "정동진 바다 경유 여유 드라이브",
              category: "바다 · 힐링",
              tagStyle: "blue",
              image: "assets/gangneung-beach.jpg",
              imageCaption: "강릉 동해안 해변 풍경",
              location: "강릉역 → 정동진해변 → 묵호항",
              driveTime: "총 약 55분",
              hours: "상시 개방",
              status: "확인",
              description: "헌화로가 통제되었거나 운전을 더 편하게 하고 싶을 때 선택하는 안정적인 해안 루트입니다. 정동진 모래시계 공원 앞 바다를 잠시 거닐고 묵호로 내려갑니다.",
              tip: "묵호 점심(거동탕수육 등)에 여유롭게 12시 전 도착하기 가장 좋은 페이스입니다.",
              mapQuery: "정동진 해변"
            }
          ]
        },
        {
          id: "s1_2",
          time: "12:00 — 13:10",
          title: "묵호 점심 식사",
          defaultOption: "A",
          options: [
            {
              key: "A",
              name: "거동탕수육 (문어 탕수육)",
              category: "맛집 · 시그니처",
              tagStyle: "red",
              image: "assets/mukho-port.jpg",
              imageCaption: "묵호항 수변공원 인근",
              location: "묵호항 수변공원 앞 (공영주차장 무료)",
              driveTime: "묵호항 권역 도착 지점",
              hours: "수-일 10:30 - 19:30 (브레이크 15:00 - 17:00, 화 휴무)",
              status: "부분확인",
              description: "묵호 여행 대표 메뉴인 바삭한 탕수육 위 쫄깃한 문어 토핑. 자체 주차가 협소하므로 길 건너 묵호항 공영주차장을 무료로 이용합니다.",
              tip: "중요: 주말 점심 대기가 1시간 이상 걸릴 수 있습니다. 10:30 오픈 직후 동승자가 이동 중 원격 줄서기를 걸고, 대기 과다 시 Option B로 즉시 전환하세요.",
              mapQuery: "동해 거동탕수육"
            },
            {
              key: "B",
              name: "초당쫄면순두부 · 중앙시장 장칼국수",
              category: "맛집 · 로컬",
              tagStyle: "red",
              image: "assets/cafe-mood.jpg",
              imageCaption: "따뜻한 겨울 점심 한 끼",
              location: "동쪽바다중앙시장 및 묵호역 인근",
              driveTime: "묵호항에서 3-5분",
              hours: "점심 영업 11:00 전후 시작 (점포별 상이)",
              status: "부분확인",
              description: "웨이팅 스트레스를 줄이고 싶을 때 최고의 선택. 얼큰한 쫄면순두부나 강원도 특유의 진한 장칼국수로 겨울 바다 추위를 녹입니다.",
              tip: "식사 후 발한동 카페·독립서점·청년몰 소품샵까지 차를 세워두고 그대로 도보 이동하기 좋습니다.",
              mapQuery: "동해 초당쫄면순두부"
            },
            {
              key: "C",
              name: "동북횟집 (오션뷰 물회·회덮밥)",
              category: "맛집 · 오션뷰",
              tagStyle: "blue",
              image: "assets/mukho-port.jpg",
              imageCaption: "묵호항 수변공원 바다 전망",
              location: "묵호항 수변공원 앞",
              driveTime: "묵호항 공영주차장 도보 2분",
              hours: "점심 - 저녁 영업 (저녁 20시 전후 마감 주의)",
              status: "부분확인",
              description: "2층 창가에서 묵호 바다를 보며 깔끔한 물회와 회덮밥을 즐길 수 있습니다. 저녁에 회 대신 다른 메뉴를 먹을 예정이라면 점심에 추천합니다.",
              tip: "점심에 동북횟집을 선택했다면, 저녁(Slot 1-6)은 다른 옵션을 고르세요.",
              mapQuery: "동해 동북횟집"
            }
          ]
        },
        {
          id: "s1_3",
          time: "13:20 — 15:00",
          title: "발한동 도보 산책 · 독립서점 · 카페 · 소품샵",
          defaultOption: "A",
          options: [
            {
              key: "A",
              name: "여행책방 잔잔하게 + 카라멜스테이션 + 청년몰 소품샵",
              category: "독립서점 · 카페 · 소품샵",
              tagStyle: "yellow",
              image: "assets/bookstore.jpg",
              imageCaption: "발한동 독립서점과 레트로 카페 거리",
              location: "발한로 215-2 ~ 219-11 & 중앙시장 청년몰 (전 구간 도보)",
              driveTime: "발한동 주차 후 도보 3-7분 연결",
              hours: "잔잔하게 주말 11:00-19:00(화 휴무) / 카라멜 10:00-18:00 / 끼룩상점 14:00-19:00",
              status: "확인 · 일부 확인필요",
              description: "차를 한 곳에 세워두고 발한동 핵심 감성 스팟을 천천히 걷습니다. 여행작가가 큐레이션한 '여행책방 잔잔하게'에서 책을 고르고, 40년 된 여관을 개조한 '카라멜스테이션'에서 커피·전시를 즐긴 뒤 14시 이후 중앙시장 청년몰(끼룩상점·111호 프로젝트)을 구경합니다.",
              tip: "끼룩상점과 111호 프로젝트는 1인 운영 특성상 당일 임시 휴무 여부를 인스타그램에서 확인하세요.",
              mapQuery: "동해 여행책방 잔잔하게"
            },
            {
              key: "B",
              name: "라운드어바웃(흑임자커피) + 고양이·감성 소품샵 투어",
              category: "카페 · 소품샵",
              tagStyle: "green",
              image: "assets/gift-shop.jpg",
              imageCaption: "아기자기한 로컬 소품과 도자기·문구",
              location: "발한로 220 & 묵호 골목 소품샵",
              driveTime: "발한동 도보권",
              hours: "라운드어바웃 10:00-18:00 (화 휴무)",
              status: "부분확인",
              description: "진하고 고소한 흑임자커피와 퀸아망으로 유명한 '라운드어바웃'에서 당을 채우고, 고양이 굿즈 천국 '묘한 동해'와 식기·인형 소품샵 '차,참', 무인샵 '바다바란'을 둘러봅니다.",
              tip: "소품샵 위주로 가볍게 쇼핑하고 싶을 때 가장 알찬 조합입니다.",
              mapQuery: "동해 라운드어바웃"
            },
            {
              key: "C",
              name: "바닷가 책방마을 (조용한 오션뷰 독서·필사)",
              category: "책 읽기 · 힐링",
              tagStyle: "yellow",
              image: "assets/bookstore.jpg",
              imageCaption: "고지대 바다를 바라보며 책 읽는 시간",
              location: "동해시 지리2길 20 (동호지구, 연필뮤지엄 도보 3분)",
              driveTime: "묵호항에서 차량 7분",
              hours: "12:00 - 17:00 (월요일 휴무)",
              status: "확인",
              description: "과거 출판사·인쇄소가 모였던 마을을 재생한 책방마을입니다. 고지대 창밖으로 마을과 바다를 내려다보며 조용히 책을 읽고 필사하기 좋습니다. 바로 옆 '연필뮤지엄'도 함께 구경할 수 있습니다.",
              tip: "북적이는 카페보다 오롯이 조용한 독서 힐링을 원할 때 추천합니다.",
              mapQuery: "동해 바닷가 책방마을"
            }
          ]
        },
        {
          id: "s1_4",
          time: "15:10 — 16:25",
          title: "묵호 시그니처 바다 전망 (동절기 마감 전)",
          defaultOption: "A",
          options: [
            {
              key: "A",
              name: "도째비골 스카이밸리 & 해랑전망대",
              category: "포토스팟 · 바다",
              tagStyle: "blue",
              image: "assets/lighthouse.jpg",
              imageCaption: "동해 바다 위 스카이워크와 해안 절경",
              location: "묵호진동 (상·하부 공영주차장 무료)",
              driveTime: "발한동에서 차량 5분",
              hours: "동절기 10:00 - 17:00 (매표 마감 16:30, 월 휴무)",
              status: "확인",
              description: "바다 위를 가로지르는 통유리 해랑전망대와 아찔한 스카이워크. 15:30 이전 입장하면 햇빛이 비스듬히 들어오는 동해 바다를 가장 선명하게 담을 수 있습니다.",
              tip: "강풍·기상 악화 시 체험시설(스카이사이클 등)이 중단될 수 있습니다. 16:25 종료 후 숙소 체크인으로 바로 이동하세요.",
              mapQuery: "도째비골 스카이밸리"
            },
            {
              key: "B",
              name: "어달해변 방파제 드라이브 & 카페 동해 포토존",
              category: "포토스팟 · 카페",
              tagStyle: "blue",
              image: "assets/gangneung-beach.jpg",
              imageCaption: "탁 트인 동해 바다와 방파제 산책",
              location: "어달해변 / 월소택지길",
              driveTime: "발한동에서 차량 5-8분",
              hours: "해변 상시 / 카페 동해 낮-저녁 운영",
              status: "부분확인",
              description: "계단 오르내림 없이 편하게 바다를 즐기고 싶을 때 추천합니다. 채도 높은 알록달록한 어달 방파제를 거닐고, '카페 동해' 4층 대형 원형 틀 포토존에서 커플 사진을 남깁니다.",
              tip: "어달해변 숙소 선택 시 체크인과 동선이 완벽하게 이어집니다.",
              mapQuery: "동해 어달해변"
            }
          ]
        },
        {
          id: "s1_5",
          time: "16:30 — 18:30",
          title: "숙소 체크인 → 등대 노을(17:06) & 골목 와인",
          defaultOption: "A",
          lodgingSensitive: true,
          options: [
            {
              key: "A",
              name: "체크인 주차 → 논골담길·묵호등대 노을 → 바람의언덕 동해타파스",
              category: "노을 · 와인 · 소품샵",
              tagStyle: "red",
              image: "assets/lighthouse.jpg",
              imageCaption: "해 질 녘 묵호등대와 논골담길 바다 뷰",
              location: "논골1길 22-7 (묵호등대·무코야·등대그집 인근)",
              driveTimeByLodging: {
                balhan: "숙소 주차 후 도보 10-15분 (오르막 산책, 운전 없음)",
                eodal: "숙소 체크인·주차 후 택시 5-8분 이동 (운전 없음)"
              },
              hours: "바람의언덕 토 12:00 - 20:00 (라스트오더 19:00, 화 휴무)",
              status: "확인",
              description: "동해안 해변은 동향이라 바다로 해가 지지 않습니다. 16:40경 묵호등대 고지대에 올라 서쪽 마을·산 너머로 지는 노을과 동쪽 바다의 분홍빛 잔광을 함께 감상한 뒤, 바로 옆 오션뷰 와인 펍 '바람의언덕 동해타파스'에서 타파스와 와인으로 로맨틱한 초저녁을 엽니다.",
              tip: "Claude 검증 핵심: 바람의언덕은 토요일 19:00 라스트오더(20:00 마감)이므로 밤이 아닌 이 시간대에 배치해야 합니다. 올라가는 길에 무코야·등대그집 소품샵도 들러보세요.",
              mapQuery: "바람의언덕 동해타파스"
            },
            {
              key: "B",
              name: "묵호등대·논골담길 매직아워 산책 + 숙소 휴식",
              category: "포토스팟 · 힐링",
              tagStyle: "blue",
              image: "assets/mukho-port.jpg",
              imageCaption: "푸른 매직아워의 묵호항 풍경",
              location: "묵호등대 & 논골담길",
              driveTimeByLodging: {
                balhan: "숙소에서 도보 10분",
                eodal: "등대 상부 주차(무료) 후 17:20 숙소 체크인"
              },
              hours: "상시 개방 (소품샵은 초저녁 마감)",
              status: "확인",
              description: "술자리를 저녁 식사 이후로 미루고 싶다면, 등대에서 노을과 항구 불빛이 켜지는 매직아워(17:06 - 17:35)만 오롯이 즐긴 뒤 숙소에서 짐을 풀고 잠시 쉬어갑니다.",
              tip: "어달해변 숙소라면 17:20경 숙소로 돌아와 발코니에서 바다 잔광을 보며 쉬기에 좋습니다.",
              mapQuery: "묵호등대 논골담길"
            }
          ]
        },
        {
          id: "s1_6",
          time: "18:40 — 20:10",
          title: "저녁 식사 (묵호 조기 마감 주의)",
          defaultOption: "A",
          lodgingSensitive: true,
          options: [
            {
              key: "A",
              name: "묵호항·어달해변 횟집 (동북횟집 / 황해횟집)",
              category: "맛집 · 해산물",
              tagStyle: "blue",
              image: "assets/mukho-port.jpg",
              imageCaption: "신선한 동해 활어회와 해산물 저녁",
              location: "묵호항 수변공원(동북횟집) / 어달항(황해횟집)",
              driveTimeByLodging: {
                balhan: "동북횟집 도보 10분 또는 택시 3분",
                eodal: "황해횟집 도보 5분 (노포 활어회·곰치국)"
              },
              hours: "보통 20:00 - 21:00 마감 (18:30 전후 입장 권장)",
              status: "부분확인",
              description: "발한동 숙박 시 묵호항 수변공원 앞 '동북횟집', 어달해변 숙박 시 바닷가 바로 옆 노포 '황해횟집'이 도보 동선상 가장 편합니다.",
              tip: "묵호 지역 식당은 마감 시간이 이른 편이므로 19시 이전 착석을 권장합니다.",
              mapQuery: "동해 황해횟집"
            },
            {
              key: "B",
              name: "묵호항 활어판매센터 회 포장 + 숙소 프라이빗 다이닝",
              category: "힐링 · 숙소",
              tagStyle: "green",
              image: "assets/cafe-mood.jpg",
              imageCaption: "숙소에서 여유롭게 즐기는 프라이빗 저녁",
              location: "묵호항 활어판매센터 → 숙소",
              driveTimeByLodging: {
                balhan: "어판장 포장 후 도보·택시 5분",
                eodal: "체크인 전 어판장 들러 포장 후 숙소 이동 추천"
              },
              hours: "어판장 초저녁 마감 (18:00 이전 구매 안전)",
              status: "확인",
              description: "바람 차가운 겨울 저녁, 붐비는 식당 대신 어판장에서 싱싱한 제철 회(방어·우럭 등)를 포장해 숙소에서 음악 틀어두고 와인이나 소주와 함께 여유롭게 즐깁니다.",
              tip: "거동탕수육을 점심에 못 먹었다면 18:30 전 포장 주문해 함께 곁들여도 좋습니다.",
              mapQuery: "묵호항 활어판매센터"
            },
            {
              key: "C",
              name: "부담없는횟집 / 서림횟집 (회·대게 세트)",
              category: "맛집 · 특식",
              tagStyle: "red",
              image: "assets/mukho-port.jpg",
              imageCaption: "푸짐한 동해 겨울 회와 대게 한 상",
              location: "일출로 라인 / 까막바위 인근",
              driveTimeByLodging: {
                balhan: "택시 5분",
                eodal: "도보 10분 또는 택시 3분"
              },
              hours: "저녁 영업 (방문 전 전화 확인 권장)",
              status: "부분확인",
              description: "두툼한 회 위주의 실속 상차림(부담없는횟집)이나, 겨울 동해의 별미 대게찜과 모둠회를 한 번에 즐기는 코스(서림횟집)입니다.",
              tip: "대게 시세와 당일 라스트오더는 방문 직전 전화 확인이 가장 정확합니다.",
              mapQuery: "동해 서림횟집"
            }
          ]
        },
        {
          id: "s1_7",
          time: "20:20 — 22:30",
          title: "밤의 칵테일 · 와인 · 위스키 (운전 절대 금지)",
          defaultOption: "A",
          lodgingSensitive: true,
          options: [
            {
              key: "A",
              name: "카라멜스테이션 밤 와인바 (발한동 감성 무드)",
              category: "와인바 · 2차",
              tagStyle: "red",
              image: "assets/cocktail-bar.jpg",
              imageCaption: "따뜻한 조명의 밤 와인·칵테일 무드",
              location: "동해시 발한로 219-11 (호텔카라멜 1층)",
              driveTimeByLodging: {
                balhan: "발한동 숙소에서 도보 1-5분 (최적)",
                eodal: "어달해변에서 택시 5-10분 (귀가 콜택시 미리 확인)"
              },
              hours: "밤 와인바 운영 시간 사전 확인 필요",
              status: "부분확인",
              description: "낮에는 카페로 운영되는 카라멜스테이션이 밤에는 레트로한 조명의 와인바로 변신합니다. 빈티지한 공간에서 조용히 대화하며 여행 첫날 밤을 마무리하기 좋습니다.",
              tip: "밤 운영 시간 및 휴무 여부는 출발 전 호텔카라멜 인스타그램에서 확인하세요.",
              mapQuery: "동해 카라멜스테이션"
            },
            {
              key: "B",
              name: "천곡동 칵테일·위스키 바 (플렉스온 / 스토리바)",
              category: "칵테일 · 위스키",
              tagStyle: "red",
              image: "assets/cocktail-bar.jpg",
              imageCaption: "늦은 밤까지 즐기는 칵테일과 위스키",
              location: "동해시 천곡동 시내 권역",
              driveTimeByLodging: {
                balhan: "발한동에서 택시 약 10-15분",
                eodal: "어달해변에서 택시 약 15-20분 (시내라 귀가 택시 수월)"
              },
              hours: "플렉스온 19:00 - 04:00 (L.O. 03:00, 화·수 휴무)",
              status: "확인",
              description: "묵호 상권이 일찍 닫는 대신, 동해 시내 천곡동에는 새벽까지 운영하는 정통 칵테일·보드카 바 '플렉스온'과 위스키 펍 '스토리바', 한섬해변 인근 '125스트릿 와인바'가 있습니다.",
              tip: "어달 숙박 시 천곡동은 시내라 귀가 택시 잡기가 오히려 묵호보다 수월합니다.",
              mapQuery: "동해 천곡동 플렉스온"
            },
            {
              key: "C",
              name: "어달해변 밤바다 산책 + 숙소 책·와인 타임",
              category: "힐링 · 독서",
              tagStyle: "green",
              image: "assets/gangneung-beach.jpg",
              imageCaption: "파도 소리 들리는 고요한 밤바다",
              location: "숙소 및 어달해변 일대",
              driveTimeByLodging: {
                balhan: "묵호항 야경 산책 후 숙소 복귀",
                eodal: "숙소 앞 어달해변 도보 1분 (최적)"
              },
              hours: "상시",
              status: "확인",
              description: "낮에 '여행책방 잔잔하게'에서 고른 책을 펼치고, 좋아하는 와인이나 하이볼 한 잔을 직접 만들어 마시며 파도 소리를 듣는 가장 조용한 커플 힐링 코스입니다.",
              tip: "강릉역이나 묵호 이동 중 와인·치즈·안주를 미리 챙겨두면 완벽합니다.",
              mapQuery: "동해 어달해변"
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
      driveSummary: "총 운전 약 1시간 (어달 → 하평 → 강릉 초당·교동 → 강릉역)",
      slots: [
        {
          id: "s2_1",
          time: "09:30 — 11:00",
          title: "체크아웃 & 오션뷰 모닝 커피·독서",
          defaultOption: "A",
          options: [
            {
              key: "A",
              name: "투썸플레이스 동해어달해변점 (통창 오션뷰 독서)",
              category: "오션뷰 · 책 읽기",
              tagStyle: "blue",
              image: "assets/cafe-mood.jpg",
              imageCaption: "통창 너머 겨울 바다를 보며 즐기는 모닝 커피",
              location: "동해시 일출로 297 (어달해변 앞)",
              driveTime: "어달 도보 3분 / 발한동 차량 5분",
              hours: "매일 09:00 - 22:00",
              status: "확인",
              description: "아침 일찍(09:00) 문을 열고 좌석이 넓어, 어제 산 책을 읽으며 따뜻한 커피와 함께 어달 바다를 멍하니 바라보기 가장 쾌적한 공간입니다. 옥상 루프탑 포토존도 있습니다.",
              tip: "일출(07:29)을 보고 조금 더 자다가 여유롭게 체크아웃 후 방문하기 좋습니다.",
              mapQuery: "투썸플레이스 동해어달해변점"
            },
            {
              key: "B",
              name: "카페 동해 (4층 원형 틀·그네 포토존)",
              category: "카페 · 포토스팟",
              tagStyle: "blue",
              image: "assets/lighthouse.jpg",
              imageCaption: "탁 트인 오션뷰 대형 카페 포토존",
              location: "동해시 월소택지길 끝자락",
              driveTime: "묵호·어달에서 차량 5-8분",
              hours: "오전 10:00 전후 오픈 (방문 전 확인 권장)",
              status: "부분확인",
              description: "올해 묵호 신상 대형 오션뷰 핫플. 4층 루프탑 대형 원형 구조물과 그네에서 푸른 동해 바다를 배경으로 인생샷을 남길 수 있습니다.",
              tip: "오전 시간대에 방문해야 포토존 대기 없이 깔끔하게 촬영 가능합니다.",
              mapQuery: "동해 카페 동해 월소택지길"
            },
            {
              key: "C",
              name: "등대카페 또는 내게 와 묵호 (미니 화로 당고)",
              category: "카페 · 감성",
              tagStyle: "yellow",
              image: "assets/cafe-mood.jpg",
              imageCaption: "골목과 바다가 어우러진 아늑한 묵호 카페",
              location: "논골담길 · 묵호등대 앞",
              driveTime: "발한동·어달에서 차량 5분",
              hours: "보통 10:00 - 11:00 오픈 (사전 확인 권장)",
              status: "부분확인",
              description: "어제 등대 쪽 카페를 못 들렀다면 아침에 방문해 미니 화로에 직접 당고를 구워 먹거나(내게 와 묵호), 등대 앞 바다를 내려다보며 모닝 커피를 마십니다.",
              tip: "10시 오픈 여부를 확인하고 이동하면 헛걸음을 막을 수 있습니다.",
              mapQuery: "동해 내게 와 묵호"
            }
          ]
        },
        {
          id: "s2_2",
          time: "11:00 — 11:25",
          title: "북상 길목 감성 포토스팟",
          defaultOption: "A",
          options: [
            {
              key: "A",
              name: "하평해변 기찻길 (바다 옆 철길 포토존)",
              category: "포토스팟 · 바다",
              tagStyle: "blue",
              image: "assets/gangneung-beach.jpg",
              imageCaption: "바다와 기찻길이 나란히 이어지는 감성 스팟",
              location: "동해시 하평해변 (어달에서 북쪽 길목)",
              driveTime: "어달해변에서 차량 5-8분",
              hours: "상시 개방",
              status: "확인",
              description: "강릉으로 올라가는 동선 그대로 길목에 있어 우회 없이 들를 수 있는 묵호 대표 감성 포토스팟입니다. 철길 건널목 너머로 보이는 파란 동해 바다가 일본 영화 같은 분위기를 줍니다.",
              tip: "실제 열차가 다니는 선로이므로 안전선 밖에서만 촬영하세요. 20-25분 가볍게 찍고 출발하면 강릉 초당 점심 웨이팅을 피할 수 있습니다.",
              mapQuery: "동해 하평해변"
            },
            {
              key: "B",
              name: "생략하고 강릉 조기 이동 (초당 점심 오픈런)",
              category: "동선 최적화",
              tagStyle: "green",
              image: "assets/coastal-drive.jpg",
              imageCaption: "여유로운 강릉 북상 드라이브",
              location: "동해고속도로 → 강릉 초당동 직행",
              driveTime: "약 35-40분",
              hours: "상시",
              status: "확인",
              description: "일요일 12시대 강릉 초당순두부마을은 대기가 30-60분까지 길어집니다. 11시 직후 바로 출발해 11:40경 도착하면 훨씬 여유롭게 점심을 즐길 수 있습니다.",
              tip: "웨이팅을 싫어하는 커플에게 가장 실속 있는 선택지입니다.",
              mapQuery: "강릉 초당순두부마을"
            }
          ]
        },
        {
          id: "s2_3",
          time: "12:00 — 13:30",
          title: "강릉 점심 & 디저트 (하평 → 강릉 약 35-40분)",
          defaultOption: "A",
          options: [
            {
              key: "A",
              name: "초당순두부마을 + 초당옥수수 한옥 카페",
              category: "맛집 · 디저트",
              tagStyle: "red",
              image: "assets/cafe-mood.jpg",
              imageCaption: "강릉 초당동 순두부와 로컬 디저트",
              location: "강릉시 초당동",
              driveTime: "하평해변에서 38km, 약 35-40분",
              hours: "대부분 매일 운영 (일요일 점심 피크 주의)",
              status: "확인",
              description: "얼큰한 짬뽕순두부나 담백한 전통 순두부로 속을 채운 뒤, 인근 한옥 카페에서 강릉 시그니처 초당옥수수 커피·아이스크림으로 디저트를 즐깁니다.",
              tip: "대표 노포 대기가 40분 이상이면 인근 대기 적은 순두부 전문점으로 유연하게 전환하세요.",
              mapQuery: "강릉 초당순두부마을"
            },
            {
              key: "B",
              name: "강릉 교동·포남동 로컬 맛집 (장칼국수·파스타·옹심이)",
              category: "맛집 · 로컬",
              tagStyle: "green",
              image: "assets/cafe-mood.jpg",
              imageCaption: "관광객 붐빔을 피한 강릉 로컬 식사",
              location: "강릉시 교동·포남동",
              driveTime: "하평해변에서 약 38분",
              hours: "점포별 상이 (일요일 영업 확인)",
              status: "부분확인",
              description: "초당동 주말 혼잡을 피해 오후 소품샵·서점 구역인 교동 쪽에서 바로 식사하는 효율적인 동선입니다. 이동과 주차를 한 번 줄일 수 있습니다.",
              tip: "식사 후 도보로 교동 소품샵과 고래책방까지 매끄럽게 이어집니다.",
              mapQuery: "강릉 교동 맛집"
            }
          ]
        },
        {
          id: "s2_4",
          time: "13:40 — 16:30",
          title: "강릉 독립서점 · 교동 소품샵 · 마지막 바다",
          defaultOption: "A",
          options: [
            {
              key: "A",
              name: "고래책방(4층 독립서점·북카페) + 교동 소품샵 2곳",
              category: "독립서점 · 소품샵",
              tagStyle: "yellow",
              image: "assets/bookstore.jpg",
              imageCaption: "강릉 최대 독립서점 고래책방과 교동 소품샵",
              location: "고래책방(율곡로 2848, 전용주차장) + 오어즈 / 사유의공간 / 라이크어거스트 중 택2",
              driveTime: "초당 → 교동 10분 / 교동 → 강릉역 7분",
              hours: "고래책방 일 정상영업(08:30-19:30 추정) / 오어즈·사유의공간 일 12:00-18:00 / 라이크어거스트 일 10:00-20:00",
              status: "부분확인",
              description: "전용 주차장이 있는 4층 규모 지역서점·베이커리 북카페 '고래책방'에서 책을 고르고 커피를 마신 뒤, 일요일 정상 영업하는 교동 감성 소품샵(오어즈·사유의공간·라이크어거스트 중 취향 2곳)을 들러 여행 기념품을 챙깁니다.",
              tip: "Claude 검증 팁: 교동 골목은 주차가 좁아 소품샵은 2곳으로 압축해야 여유롭습니다. 오어즈는 주소 이전 이력이 있어 방문 전 네이버 지도·인스타로 현 위치를 확인하세요. ('깨북'은 일요일 휴무)",
              mapQuery: "강릉 고래책방"
            },
            {
              key: "B",
              name: "강문·안목해변 바다 산책 + 오션뷰 독서",
              category: "바다 · 책 읽기",
              tagStyle: "blue",
              image: "assets/gangneung-beach.jpg",
              imageCaption: "겨울 강릉 바다를 바라보며 보내는 오후",
              location: "강문해변 또는 안목해변 커피거리",
              driveTime: "초당동에서 차량 5-10분 / 안목→강릉역 12분",
              hours: "카페 대부분 09:00 - 21:00",
              status: "확인",
              description: "쇼핑보다 마지막까지 동해 바다를 눈에 담고 싶다면 안목해변 통창 카페에 앉아 1박 2일 동안 고른 책을 읽고 여행 사진들을 정리하며 힐링합니다.",
              tip: "주말 오후 안목해변 주차장은 혼잡하므로 공영주차장 외곽 이용이 빠릅니다.",
              mapQuery: "강릉 안목해변 커피거리"
            },
            {
              key: "C",
              name: "강릉 예비 독립서점 탐방 + 중앙시장·월화거리 간식",
              category: "독립서점 · 시장",
              tagStyle: "yellow",
              image: "assets/gift-shop.jpg",
              imageCaption: "강릉 로컬 독립서점과 월화거리 산책",
              location: "강릉 시내(당신의 강릉 / 윤슬서림 / 한낮의 바다) & 월화거리",
              driveTime: "강릉역 차량 5-8분 권역",
              hours: "서점별 일요일 영업시간 인스타 사전 확인 필요",
              status: "확인 필요",
              description: "대형 서점보다 아담한 로컬 독립서점(당신의 강릉, 윤슬서림, 한낮의 바다 등)을 탐방하고, KTX 탑승 전 월화거리·중앙시장에서 기차 안에서 먹을 간식을 포장합니다.",
              tip: "소규모 독립서점은 일요일 운영 시간이 유동적이므로 출발 전 인스타 확인 필수입니다.",
              mapQuery: "강릉 월화거리"
            }
          ]
        },
        {
          id: "s2_5",
          time: "16:40 — 18:30",
          title: "렌터카 반납 & KTX-이음 귀환",
          defaultOption: "A",
          options: [
            {
              key: "A",
              name: "17:00 반납 완료 → 18:00 이후 강릉역 KTX 탑승",
              category: "안전 마진 · 귀환",
              tagStyle: "green",
              image: "assets/mukho-port.jpg",
              imageCaption: "여유롭게 마무리하는 주말 여행",
              location: "강릉역 인근 주유소 → 렌터카 반납 → 강릉역",
              driveTime: "교동·시내에서 강릉역 차량 7-10분",
              hours: "18:00 이후 열차 권장 (서울역 약 20:00 도착)",
              status: "확인",
              description: "일요일 오후 강릉 시내 정체와 주유·차량 점검 시간을 고려해 17:00 반납 완료, 18:00 이후 KTX 탑승을 권장합니다. 남는 시간에 강릉역 근처에서 가볍게 커피나 간식을 챙겨 타세요.",
              tip: "12월 일요일 저녁 강릉→서울 KTX는 조기 매진 구간이므로 오늘 바로 왕복 예매하는 것이 안전합니다.",
              mapQuery: "강릉역"
            }
          ]
        }
      ]
    }
  ],

  routeTable: [
    { leg: "강릉역 → 심곡항 (헌화로 북단)", distance: "약 21km", duration: "30-35분", note: "정동진 방면 국도·지방도" },
    { leg: "심곡항 → 금진항 (헌화로 핵심)", distance: "약 2.4km", duration: "주행 5분 (정차 포함 30분)", note: "겨울 풍랑·낙석 통제 여부 확인" },
    { leg: "헌화로 → 묵호항", distance: "약 20km", duration: "25-30분", note: "옥계 방면 해안·국도" },
    { leg: "발한동 ↔ 도째비골 ↔ 어달해변", distance: "각 1.5-2km", duration: "차량 5분 / 택시 5-8분", note: "묵호 권역 내 초근접" },
    { leg: "어달·묵호 ↔ 천곡동 (밤 바 권역)", distance: "약 6-8km", duration: "택시 10-20분", note: "음주 시 차량 숙소 고정" },
    { leg: "어달해변 → 하평해변", distance: "약 3km", duration: "5-8분", note: "강릉 북상 길목" },
    { leg: "하평해변 → 강릉 초당동", distance: "약 38km", duration: "35-40분", note: "동해고속도로 또는 7번 국도" },
    { leg: "강릉 초당 → 교동 → 강릉역", distance: "약 8km", duration: "총 20분 내외", note: "주말 오후 시내 정체 +10분 여유" }
  ],

  claudeInsights: [
    {
      severity: "CRITICAL",
      title: "바람의언덕 동해타파스 19:00 라스트오더",
      detail: "토요일 20:00 마감(L.O. 19:00)이므로 밤 8시 이후 배치 불가. 16:40 등대 노을 직후 '노을 와인' 슬롯으로 이동 반영 완료."
    },
    {
      severity: "HIGH",
      title: "어달해변은 동향 — 노을은 묵호등대 고지대에서",
      detail: "동해 바다는 동쪽이라 바다로 해가 지지 않음. 17:06 일몰은 묵호등대·바람의언덕에서 서쪽 마을 노을 + 동쪽 바다 분홍 잔광으로 감상."
    },
    {
      severity: "HIGH",
      title: "숙소 위치가 밤 이동 수단을 결정",
      detail: "발한동 숙박 시 와인바·저녁 도보 가능, 어달 숙박 시 택시 필수. 상단 숙소 토글로 저녁 이동 가이드를 자동 연동함."
    },
    {
      severity: "MEDIUM",
      title: "거동탕수육 10:30 원격 대기 & 밤 바 대체 검증",
      detail: "토요일 오픈은 10:30(10:00 정정). 미확인 에이든바·주소 중복 소로로를 제외하고 검증된 카라멜스테이션 밤 와인바·천곡동 플렉스온(토 19:00-04:00)으로 교체."
    }
  ],

  checklist: [
    { id: "c1", timing: "오늘 바로", text: "토요일 오전 강릉행 + 일요일 18:00 이후 서울행 KTX-이음 왕복 예매 및 강릉역 렌터카 예약" },
    { id: "c2", timing: "숙소 확정", text: "발한동(도보 술집) vs 어달해변(오션뷰·일출) 숙소 확정 후 상단 토글로 최종 코스 저장" },
    { id: "c3", timing: "목-금요일", text: "소규모 공간 인스타그램 영업시간·임시휴무 확인 (끼룩상점, 111호, 카라멜스테이션 밤 와인바, 오어즈 현 주소, 고래책방)" },
    { id: "c4", timing: "금요일 저녁", text: "강원 동해안 기상특보(강풍·풍랑) 확인 — 헌화로 통제 및 도째비골 운영 여부 체크" },
    { id: "c5", timing: "토요일 10:30", text: "강릉역 출발 직후 동승자가 거동탕수육 원격 줄서기 등록 (대기 과다 시 B안 즉시 전환)" }
  ]
};
