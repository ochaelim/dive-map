const DIVE_SITES = [
  {
    "id": 1,
    "rank": 1,
    "name": "Barracuda Point",
    "location": "Sipadan Island, Malaysia",
    "country": "Malaysia",
    "region": "Southeast Asia",
    "lat": 4.1148,
    "lng": 118.6283,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "강한 조류 경험",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "wall",
      "drift",
      "reef"
    ],
    "notable_species": [
      "화이트팁상어",
      "바라쿠다",
      "범프헤드패럿피시",
      "거북이"
    ],
    "description": "산호 절벽과 바라쿠다 토네이도로 유명. 강한 조류로 빅피시 보장."
  },
  {
    "id": 2,
    "rank": 2,
    "name": "Blue Corner Wall",
    "location": "Palau, Micronesia",
    "country": "Micronesia",
    "region": "Pacific",
    "lat": 7.1474,
    "lng": 134.2437,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "리프훅 사용 경험, 하강조류",
    "avg_water_temp_c": 29,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      10,
      11,
      12
    ],
    "dive_type": [
      "wall",
      "drift"
    ],
    "notable_species": [
      "상어",
      "독수리가오리",
      "나폴레옹래스",
      "바라쿠다"
    ],
    "description": "리프훅 필수. 조류에 몸을 맡기며 대형 회유어를 관찰."
  },
  {
    "id": 3,
    "rank": 3,
    "name": "The Yongala",
    "location": "Queensland, Australia",
    "country": "Australia",
    "region": "Pacific",
    "lat": -19.3018,
    "lng": 147.6264,
    "difficulty": 4,
    "min_logs": 15,
    "special_experience": "조류 및 난파선 경험",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      2,
      3,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "wreck"
    ],
    "notable_species": [
      "만타레이",
      "불샤크",
      "타이거샤크",
      "바다뱀"
    ],
    "description": "1911년 침몰 증기선. 해양생물 밀도 세계 최상급."
  },
  {
    "id": 4,
    "rank": 4,
    "name": "SS Thistlegorm",
    "location": "Egyptian Red Sea, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 27.8167,
    "lng": 33.9167,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "난파선 다이빙 경험",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "wreck"
    ],
    "notable_species": [
      "잭",
      "바라쿠다",
      "문어"
    ],
    "description": "2차 대전 군수품 수송선. 오토바이·트럭 등 카고 탐험 가능."
  },
  {
    "id": 5,
    "rank": 5,
    "name": "Shark & Yolanda Reef",
    "location": "Sharm el Sheikh, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 27.7229,
    "lng": 34.1612,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "드리프트 다이빙 경험",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      3,
      4,
      5,
      6,
      9,
      10,
      11
    ],
    "dive_type": [
      "reef",
      "wreck",
      "drift"
    ],
    "notable_species": [
      "화이트팁상어",
      "나폴레옹래스",
      "리프상어"
    ],
    "description": "아네모네시티-샤크리프-욜란다 렉을 드리프트로 이어지는 3in1 다이브."
  },
  {
    "id": 6,
    "rank": 6,
    "name": "Manta Ray Night Dive",
    "location": "Kailua-Kona, Hawaii, USA",
    "country": "USA",
    "region": "Pacific",
    "lat": 19.64,
    "lng": -156.026,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "야간 다이빙 경험",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "night",
      "reef"
    ],
    "notable_species": [
      "만타레이"
    ],
    "description": "수중 조명으로 플랑크톤 유인 → 만타레이가 수면 근처에서 먹이활동. 연중 가능."
  },
  {
    "id": 7,
    "rank": 7,
    "name": "Great Blue Hole",
    "location": "Lighthouse Reef, Belize",
    "country": "Belize",
    "region": "Caribbean",
    "lat": 17.3161,
    "lng": -87.5347,
    "difficulty": 3,
    "min_logs": 25,
    "special_experience": "딥 다이빙 경험",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "blue hole",
      "cave"
    ],
    "notable_species": [
      "불상어",
      "너스상어",
      "리프상어"
    ],
    "description": "직경 300m의 수직 블루홀. 고생대 석회암 종유석이 40m 이하에 존재."
  },
  {
    "id": 8,
    "rank": 8,
    "name": "USAT Liberty Wreck",
    "location": "Tulamben, Bali, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -8.275,
    "lng": 115.597,
    "difficulty": 1,
    "min_logs": 0,
    "special_experience": "없음",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "wreck",
      "shore"
    ],
    "notable_species": [
      "호크스빌거북",
      "스콜피온리프피시",
      "고스트파이프피시"
    ],
    "description": "해안에서 바로 진입하는 세계 최고 접근성 렉. 산호와 생물 밀도 최상."
  },
  {
    "id": 9,
    "rank": 9,
    "name": "Navy Pier",
    "location": "Exmouth, Western Australia, Australia",
    "country": "Australia",
    "region": "Pacific",
    "lat": -21.935,
    "lng": 114.138,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "야간 다이빙 권장",
    "avg_water_temp_c": 25,
    "wetsuit_mm": 5,
    "best_months": [
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "pier",
      "night"
    ],
    "notable_species": [
      "워뱃곤상어",
      "누디브랜치",
      "전갈고기",
      "대형가오리"
    ],
    "description": "300m 군항 잔교. 야간 매크로 다이빙의 성지."
  },
  {
    "id": 10,
    "rank": 10,
    "name": "Richelieu Rock",
    "location": "Surin Islands, Thailand",
    "country": "Thailand",
    "region": "Southeast Asia",
    "lat": 9.375,
    "lng": 97.912,
    "difficulty": 3,
    "min_logs": 30,
    "special_experience": "강한 조류 경험",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      11,
      12
    ],
    "dive_type": [
      "pinnacle",
      "macro"
    ],
    "notable_species": [
      "고래상어",
      "만타레이",
      "하를레퀸쉬림프",
      "고스트파이프피시"
    ],
    "description": "고래상어 최고 목격지. 매크로~빅피시 모두 커버."
  },
  {
    "id": 11,
    "rank": 11,
    "name": "Darwin's Arch",
    "location": "Darwin Island, Galapagos, Ecuador",
    "country": "Ecuador",
    "region": "Pacific",
    "lat": -1.6744,
    "lng": -92.0044,
    "difficulty": 5,
    "min_logs": 100,
    "special_experience": "강한 조류·딥 다이빙·냉수 경험 필수",
    "avg_water_temp_c": 20,
    "wetsuit_mm": 7,
    "best_months": [
      1,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "drift",
      "deep"
    ],
    "notable_species": [
      "귀상어(군집)",
      "고래상어",
      "만타레이",
      "실키상어"
    ],
    "description": "해머헤드 수백 마리 군집. 세계에서 가장 강렬한 상어 다이빙 중 하나."
  },
  {
    "id": 12,
    "rank": 12,
    "name": "Elphinstone Reef",
    "location": "Egyptian Red Sea, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 25.48,
    "lng": 34.84,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "강한 조류, 딥월",
    "avg_water_temp_c": 25,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      3,
      4,
      5,
      6,
      9,
      10,
      11
    ],
    "dive_type": [
      "wall",
      "drift"
    ],
    "notable_species": [
      "오셔닉화이트팁상어",
      "해머헤드상어",
      "돌핀"
    ],
    "description": "300m 길이 리프. 얕은 수심에서 오셔닉 화이트팁 상어 관찰 가능한 희귀 포인트."
  },
  {
    "id": 13,
    "rank": 13,
    "name": "Tubbataha Reef",
    "location": "Palawan, Philippines",
    "country": "Philippines",
    "region": "Southeast Asia",
    "lat": 8.9,
    "lng": 119.9,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "리브어보드 전용, 조류",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      3,
      4,
      5,
      6
    ],
    "dive_type": [
      "reef",
      "wall",
      "drift"
    ],
    "notable_species": [
      "귀상어",
      "만타레이",
      "둑상어",
      "바다거북"
    ],
    "description": "유네스코 세계유산 산호초. 리브어보드로만 접근 가능한 원시 생태계."
  },
  {
    "id": 14,
    "rank": 14,
    "name": "President Coolidge",
    "location": "Espiritu Santo, Vanuatu",
    "country": "Vanuatu",
    "region": "Pacific",
    "lat": -15.5086,
    "lng": 167.18,
    "difficulty": 3,
    "min_logs": 30,
    "special_experience": "난파선 다이빙",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "wreck"
    ],
    "notable_species": [
      "누디브랜치",
      "리프피시"
    ],
    "description": "2차 대전 호화 유람선 침몰. 세계 최대 다이브어블 난파선 중 하나."
  },
  {
    "id": 15,
    "rank": 15,
    "name": "Big Brother Island",
    "location": "Egyptian Red Sea, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 26.57,
    "lng": 34.8667,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "딥월, 강한 조류",
    "avg_water_temp_c": 25,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      4,
      5,
      6,
      9,
      10,
      11
    ],
    "dive_type": [
      "wall",
      "wreck",
      "drift"
    ],
    "notable_species": [
      "해머헤드",
      "실키상어",
      "오셔닉화이트팁"
    ],
    "description": "리브어보드 전용. 두 척의 난파선과 수직 월. 대형 상어 어획."
  },
  {
    "id": 16,
    "rank": 16,
    "name": "Tiputa Pass",
    "location": "Rangiroa, French Polynesia, France",
    "country": "France",
    "region": "Pacific",
    "lat": -14.95,
    "lng": -147.62,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "강한 조류 드리프트",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "drift",
      "pass"
    ],
    "notable_species": [
      "귀상어",
      "돌고래",
      "만타레이",
      "나폴레옹래스"
    ],
    "description": "세계에서 가장 강한 드리프트 패스 중 하나. 돌핀 함께 유영 가능."
  },
  {
    "id": 17,
    "rank": 17,
    "name": "Ras Mohammed",
    "location": "Sharm el Sheikh, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 27.733,
    "lng": 34.25,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef",
      "wall"
    ],
    "notable_species": [
      "잭",
      "바라쿠다",
      "나폴레옹래스"
    ],
    "description": "홍해 최고 산호 다이버시티. 이집트 다이빙의 입문 명소."
  },
  {
    "id": 18,
    "rank": 18,
    "name": "Great White Wall",
    "location": "Taveuni, Fiji, Fiji",
    "country": "Fiji",
    "region": "Pacific",
    "lat": -16.823,
    "lng": -179.98,
    "difficulty": 3,
    "min_logs": 25,
    "special_experience": "강한 조류",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "wall",
      "drift"
    ],
    "notable_species": [
      "흰연산호",
      "상어",
      "참치"
    ],
    "description": "흰색 부채산호로 뒤덮인 수직 절벽. 피지 최고 월다이브."
  },
  {
    "id": 19,
    "rank": 19,
    "name": "Gordon's Rocks",
    "location": "Galapagos, Ecuador",
    "country": "Ecuador",
    "region": "Pacific",
    "lat": -0.7,
    "lng": -90.43,
    "difficulty": 5,
    "min_logs": 75,
    "special_experience": "강한 조류, 냉수",
    "avg_water_temp_c": 19,
    "wetsuit_mm": 7,
    "best_months": [
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "drift",
      "open water"
    ],
    "notable_species": [
      "귀상어",
      "갈라파고스상어",
      "가오리",
      "씰"
    ],
    "description": "갈라파고스 최고의 상어 다이빙. 강한 써모클라인과 조류."
  },
  {
    "id": 20,
    "rank": 20,
    "name": "Osprey Reef",
    "location": "Coral Sea, Australia",
    "country": "Australia",
    "region": "Pacific",
    "lat": -13.87,
    "lng": 146.58,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "리브어보드 전용, 딥월",
    "avg_water_temp_c": 26,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "wall",
      "open water"
    ],
    "notable_species": [
      "귀상어",
      "화이트팁상어",
      "만타레이"
    ],
    "description": "GBR 외해 아타울. 1000m 수직 월. 대형 상어 집결지."
  },
  {
    "id": 21,
    "rank": 21,
    "name": "Bloody Bay Wall",
    "location": "Little Cayman, Cayman Islands",
    "country": "Cayman Islands",
    "region": "Caribbean",
    "lat": 19.7,
    "lng": -80.05,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "wall"
    ],
    "notable_species": [
      "거북",
      "바라쿠다",
      "리프상어"
    ],
    "description": "10m에서 시작되는 수직 절벽. 시야 60m. 카리브 최고 월다이브."
  },
  {
    "id": 22,
    "rank": 22,
    "name": "Aliwal Shoal",
    "location": "KwaZulu-Natal, South Africa",
    "country": "South Africa",
    "region": "Indian Ocean",
    "lat": -30.27,
    "lng": 30.83,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "상어 다이빙 경험",
    "avg_water_temp_c": 21,
    "wetsuit_mm": 7,
    "best_months": [
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "reef",
      "shark"
    ],
    "notable_species": [
      "타이거샤크",
      "불상어",
      "귀상어",
      "라게도바래이가오리"
    ],
    "description": "타이거샤크 개체수 세계 최다. 사진가 필수 방문지."
  },
  {
    "id": 23,
    "rank": 23,
    "name": "Ulong Channel",
    "location": "Palau, Micronesia",
    "country": "Micronesia",
    "region": "Pacific",
    "lat": 7.22,
    "lng": 134.2,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "강한 조류, 리프훅",
    "avg_water_temp_c": 29,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      10,
      11,
      12
    ],
    "dive_type": [
      "channel",
      "drift"
    ],
    "notable_species": [
      "화이트팁상어",
      "나폴레옹래스",
      "엑소틱산호"
    ],
    "description": "팔라우 최고 드리프트 채널. 조류가 밀고 나가는 다이버를 상어들이 호위."
  },
  {
    "id": 24,
    "rank": 24,
    "name": "Sodwana Bay 7 Mile Reef",
    "location": "KwaZulu-Natal, South Africa",
    "country": "South Africa",
    "region": "Indian Ocean",
    "lat": -27.53,
    "lng": 32.69,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "없음",
    "avg_water_temp_c": 22,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "만타레이",
      "레몬상어",
      "누디브랜치"
    ],
    "description": "남아프리카 최고 산호 다이빙. 만타 목격 빈번."
  },
  {
    "id": 25,
    "rank": 25,
    "name": "Castle Rock - Komodo",
    "location": "Komodo, Flores, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -8.51,
    "lng": 119.56,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "강한 조류",
    "avg_water_temp_c": 26,
    "wetsuit_mm": 3,
    "best_months": [
      3,
      4,
      5,
      6,
      7,
      8
    ],
    "dive_type": [
      "pinnacle",
      "drift"
    ],
    "notable_species": [
      "귀상어",
      "독수리가오리",
      "만타레이"
    ],
    "description": "코모도 최고의 빅피시 포인트. 조류가 빅피시를 끌어모음."
  },
  {
    "id": 26,
    "rank": 26,
    "name": "Manta Reef",
    "location": "Tofo Beach, Mozambique",
    "country": "Mozambique",
    "region": "Indian Ocean",
    "lat": -23.86,
    "lng": 35.55,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 25,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "만타레이(수백 마리)",
      "고래상어"
    ],
    "description": "세계 최고 밀도의 만타레이 서식지. 연중 만타레이 사진 촬영 가능."
  },
  {
    "id": 27,
    "rank": 27,
    "name": "Sha'ab Rumi South",
    "location": "Sudan, Sudan",
    "country": "Sudan",
    "region": "Red Sea",
    "lat": 20.96,
    "lng": 37.24,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "딥 다이빙, 리브어보드",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      10,
      11,
      12
    ],
    "dive_type": [
      "wall",
      "drift"
    ],
    "notable_species": [
      "귀상어",
      "그레이리프상어",
      "돌피시"
    ],
    "description": "쿠스토의 수중 서식지 콩샬프 II 잔해가 있는 역사적 포인트."
  },
  {
    "id": 28,
    "rank": 28,
    "name": "Maaya Thila",
    "location": "South Ari Atoll, Maldives",
    "country": "Maldives",
    "region": "Indian Ocean",
    "lat": 3.67,
    "lng": 72.83,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "야간+야간 조류 경험",
    "avg_water_temp_c": 29,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      11,
      12
    ],
    "dive_type": [
      "thila",
      "night"
    ],
    "notable_species": [
      "흰팁리프상어",
      "너스상어",
      "귀상어"
    ],
    "description": "몰디브 최고의 야간 다이빙. 야간 조류 속 상어 먹이활동."
  },
  {
    "id": 29,
    "rank": 29,
    "name": "Blue Hole Dahab",
    "location": "Dahab, Sinai, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 28.57,
    "lng": 34.54,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "딥 다이빙(일반 레크리에이션은 55m 이하)",
    "avg_water_temp_c": 23,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      10,
      11,
      12
    ],
    "dive_type": [
      "blue hole",
      "shore"
    ],
    "notable_species": [
      "나폴레옹래스",
      "리프피시"
    ],
    "description": "프리다이버의 성지이자 세계에서 가장 위험한 다이브 포인트 중 하나."
  },
  {
    "id": 30,
    "rank": 30,
    "name": "Verde Island Drop Off",
    "location": "Puerto Galera, Mindoro, Philippines",
    "country": "Philippines",
    "region": "Southeast Asia",
    "lat": 13.57,
    "lng": 121.08,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "조류",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      11,
      12
    ],
    "dive_type": [
      "wall",
      "drift"
    ],
    "notable_species": [
      "누디브랜치",
      "리프피시",
      "이글레이"
    ],
    "description": "세계에서 가장 높은 해양 생물다양성 지점 중 하나."
  },
  {
    "id": 31,
    "rank": 31,
    "name": "Poor Knights Islands",
    "location": "Northland, New Zealand",
    "country": "New Zealand",
    "region": "Pacific",
    "lat": -35.47,
    "lng": 174.73,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "냉수 경험",
    "avg_water_temp_c": 18,
    "wetsuit_mm": 7,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      11,
      12
    ],
    "dive_type": [
      "wall",
      "cave"
    ],
    "notable_species": [
      "포아 피시",
      "누디브랜치",
      "가오리",
      "돌고래"
    ],
    "description": "세계 최고 아열대 어류 다양성. 수중 아치와 동굴 탐험."
  },
  {
    "id": 32,
    "rank": 32,
    "name": "Blue Magic",
    "location": "Raja Ampat, Papua, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -0.45,
    "lng": 130.85,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "강한 하강 조류",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      10,
      11,
      12
    ],
    "dive_type": [
      "pinnacle",
      "drift"
    ],
    "notable_species": [
      "만타레이(수십 마리)",
      "귀상어",
      "망치머리상어"
    ],
    "description": "라자암팟 최고 만타 스테이션. 하강 조류 위에 만타레이 클리닝."
  },
  {
    "id": 33,
    "rank": 33,
    "name": "Bikini Atoll",
    "location": "Marshall Islands, USA (Trust Territory)",
    "country": "USA (Trust Territory)",
    "region": "Pacific",
    "lat": 11.5,
    "lng": 165.38,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "딥 다이빙, 리브어보드",
    "avg_water_temp_c": 29,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "wreck"
    ],
    "notable_species": [
      "상어",
      "그루퍼"
    ],
    "description": "핵폭탄 실험 침몰함. 유네스코 세계유산. 특수 허가 필요."
  },
  {
    "id": 34,
    "rank": 34,
    "name": "Palancar Bricks",
    "location": "Cozumel, Mexico",
    "country": "Mexico",
    "region": "Caribbean",
    "lat": 20.27,
    "lng": -87.12,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef",
      "drift"
    ],
    "notable_species": [
      "독수리가오리",
      "거북",
      "그루퍼",
      "너스상어"
    ],
    "description": "코수멜 국립공원. 100년 된 산호 군집. 드리프트로 편리하게 탐험."
  },
  {
    "id": 35,
    "rank": 35,
    "name": "South Point",
    "location": "Sipadan Island, Malaysia",
    "country": "Malaysia",
    "region": "Southeast Asia",
    "lat": 4.105,
    "lng": 118.628,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "강한 조류",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "wall",
      "drift"
    ],
    "notable_species": [
      "그린터틀(수십 마리)",
      "화이트팁상어",
      "바라쿠다"
    ],
    "description": "시파단 포인트 중 거북 밀도 세계 최고."
  },
  {
    "id": 36,
    "rank": 36,
    "name": "Jackson Reef",
    "location": "Straits of Tiran, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 28.01,
    "lng": 34.46,
    "difficulty": 3,
    "min_logs": 25,
    "special_experience": "조류",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef",
      "drift"
    ],
    "notable_species": [
      "해머헤드",
      "바라쿠다",
      "나폴레옹래스"
    ],
    "description": "티란 해협 4개 리프 중 가장 흥미롭고 조류가 강한 포인트."
  },
  {
    "id": 37,
    "rank": 37,
    "name": "Wolf Island",
    "location": "Galapagos, Ecuador",
    "country": "Ecuador",
    "region": "Pacific",
    "lat": 1.384,
    "lng": -91.816,
    "difficulty": 5,
    "min_logs": 100,
    "special_experience": "강한 조류, 냉수, 딥",
    "avg_water_temp_c": 20,
    "wetsuit_mm": 7,
    "best_months": [
      1,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "drift",
      "open water"
    ],
    "notable_species": [
      "고래상어",
      "귀상어 (수백마리)",
      "만타레이"
    ],
    "description": "연중 고래상어 목격 최다. 귀상어 군집도 다르윈과 함께 최고."
  },
  {
    "id": 38,
    "rank": 38,
    "name": "San Francisco Maru",
    "location": "Chuuk Lagoon, Micronesia",
    "country": "Micronesia",
    "region": "Pacific",
    "lat": 7.35,
    "lng": 151.85,
    "difficulty": 3,
    "min_logs": 30,
    "special_experience": "딥 다이빙, 렉",
    "avg_water_temp_c": 29,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "wreck"
    ],
    "notable_species": [
      "대포",
      "탱크",
      "일본 전쟁 유물"
    ],
    "description": "일본 화물선 침몰. 갑판에 탱크·대포 원형 보존. 트럭 라군 최고 렉."
  },
  {
    "id": 39,
    "rank": 39,
    "name": "Magic Mountain",
    "location": "Raja Ampat, Papua, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -0.58,
    "lng": 130.72,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "강한 하강 조류",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      10,
      11,
      12
    ],
    "dive_type": [
      "seamount",
      "drift"
    ],
    "notable_species": [
      "만타레이",
      "귀상어",
      "독수리가오리"
    ],
    "description": "라자암팟 대표 만타 클리닝 스테이션. 블루매직과 함께 필수."
  },
  {
    "id": 40,
    "rank": 40,
    "name": "Bunaken Wall",
    "location": "Bunaken, Sulawesi, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": 1.62,
    "lng": 124.77,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "wall"
    ],
    "notable_species": [
      "바다거북",
      "상어",
      "피그미해마"
    ],
    "description": "수직 낙하 400m 월. 유리처럼 맑은 시야와 풍부한 생물 다양성."
  },
  {
    "id": 41,
    "rank": 41,
    "name": "Sipadan Drop Off",
    "location": "Sipadan Island, Malaysia",
    "country": "Malaysia",
    "region": "Southeast Asia",
    "lat": 4.118,
    "lng": 118.631,
    "difficulty": 3,
    "min_logs": 30,
    "special_experience": "조류",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "wall"
    ],
    "notable_species": [
      "바다거북",
      "그레이리프상어",
      "자이언트그루퍼"
    ],
    "description": "시파단 600m 절벽 시작점. 거북 산란지."
  },
  {
    "id": 42,
    "rank": 42,
    "name": "Apo Reef",
    "location": "Mindoro Strait, Philippines",
    "country": "Philippines",
    "region": "Southeast Asia",
    "lat": 12.67,
    "lng": 120.54,
    "difficulty": 3,
    "min_logs": 25,
    "special_experience": "조류",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      11,
      12
    ],
    "dive_type": [
      "reef",
      "wall"
    ],
    "notable_species": [
      "화이트팁상어",
      "귀상어",
      "바다거북"
    ],
    "description": "필리핀 최대 연속 산호 리프. 대양과 외해 생물 혼합."
  },
  {
    "id": 43,
    "rank": 43,
    "name": "Daedalus Reef",
    "location": "Egyptian Red Sea, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 24.928,
    "lng": 35.857,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "강한 조류, 딥",
    "avg_water_temp_c": 26,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      4,
      5,
      6,
      9,
      10,
      11
    ],
    "dive_type": [
      "reef",
      "wall",
      "drift"
    ],
    "notable_species": [
      "해머헤드",
      "실키상어",
      "오셔닉 화이트팁"
    ],
    "description": "홍해 외해 리프. 리브어보드 전용. 상어 집결지."
  },
  {
    "id": 44,
    "rank": 44,
    "name": "Similan Islands",
    "location": "Phang Nga Province, Thailand",
    "country": "Thailand",
    "region": "Southeast Asia",
    "lat": 8.65,
    "lng": 97.65,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      11,
      12
    ],
    "dive_type": [
      "reef",
      "boulders"
    ],
    "notable_species": [
      "고래상어",
      "만타레이",
      "너스상어",
      "바다거북"
    ],
    "description": "국립공원 10개 섬. 시야 30m 이상. 태국 최고 다이빙 환경."
  },
  {
    "id": 45,
    "rank": 45,
    "name": "Cod Hole",
    "location": "Ribbon Reef, Great Barrier Reef, Australia",
    "country": "Australia",
    "region": "Pacific",
    "lat": -14.67,
    "lng": 145.58,
    "difficulty": 1,
    "min_logs": 0,
    "special_experience": "없음",
    "avg_water_temp_c": 26,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "포테이토코드(자이언트그루퍼)",
      "리프상어"
    ],
    "description": "초대형 그루퍼들이 다이버에게 다가오는 독특한 체험. 가족 다이빙 가능."
  },
  {
    "id": 46,
    "rank": 46,
    "name": "Dos Ojos Cenote",
    "location": "Playa del Carmen, Mexico",
    "country": "Mexico",
    "region": "Caribbean",
    "lat": 20.35,
    "lng": -87.4,
    "difficulty": 3,
    "min_logs": 25,
    "special_experience": "케이브/커번 다이빙 자격증",
    "avg_water_temp_c": 25,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "cave",
      "cenote"
    ],
    "notable_species": [
      "눈 없는 물고기",
      "화석"
    ],
    "description": "유카탄 최대 수중 동굴. 2개의 눈(Dos Ojos)이 연결되는 신비로운 지하 시스템."
  },
  {
    "id": 47,
    "rank": 47,
    "name": "Straits of Tiran",
    "location": "Sharm el Sheikh, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 28.0,
    "lng": 34.45,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "조류",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef",
      "drift"
    ],
    "notable_species": [
      "해머헤드",
      "바라쿠다",
      "독수리가오리"
    ],
    "description": "4개 리프(잭슨·우드하우스·토마스·고든)이 연속된 홍해 최대 리프 단지."
  },
  {
    "id": 48,
    "rank": 48,
    "name": "Batu Bolong",
    "location": "Komodo, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -8.48,
    "lng": 119.57,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "강한 조류",
    "avg_water_temp_c": 26,
    "wetsuit_mm": 3,
    "best_months": [
      3,
      4,
      5,
      6,
      7,
      8
    ],
    "dive_type": [
      "pinnacle"
    ],
    "notable_species": [
      "귀상어",
      "만타레이",
      "피그미해마"
    ],
    "description": "코모도 부이 지점. 산호 밀도와 어류 밀도 세계 최고급."
  },
  {
    "id": 49,
    "rank": 49,
    "name": "Puerto Galera",
    "location": "Mindoro, Philippines",
    "country": "Philippines",
    "region": "Southeast Asia",
    "lat": 13.52,
    "lng": 120.95,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      11,
      12
    ],
    "dive_type": [
      "reef",
      "macro"
    ],
    "notable_species": [
      "누디브랜치",
      "피그미해마",
      "플로기시"
    ],
    "description": "마닐라 근교 최고 다이빙. 매크로 생물 다양성 극상."
  },
  {
    "id": 50,
    "rank": 50,
    "name": "Mnemba Island",
    "location": "Zanzibar, Tanzania",
    "country": "Tanzania",
    "region": "Indian Ocean",
    "lat": -5.85,
    "lng": 39.38,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 26,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "돌고래",
      "바다거북",
      "독수리가오리",
      "잭"
    ],
    "description": "잔지바르 최고의 산호초. 돌고래 함께 스노클링·다이빙."
  },
  {
    "id": 51,
    "rank": 51,
    "name": "Punta Sur / Devil's Throat",
    "location": "Cozumel, Mexico",
    "country": "Mexico",
    "region": "Caribbean",
    "lat": 20.23,
    "lng": -87.14,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "조류, 딥 다이빙",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      10,
      11,
      12
    ],
    "dive_type": [
      "wall",
      "drift"
    ],
    "notable_species": [
      "독수리가오리",
      "바라쿠다",
      "거북"
    ],
    "description": "코수멜 남단 최강 드리프트. 데빌스 스로트는 고급 다이버 전용."
  },
  {
    "id": 52,
    "rank": 52,
    "name": "Scott's Head Pinnacle",
    "location": "Dominica, Dominica",
    "country": "Dominica",
    "region": "Caribbean",
    "lat": 15.23,
    "lng": -61.36,
    "difficulty": 3,
    "min_logs": 25,
    "special_experience": "조류",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "pinnacle",
      "wall"
    ],
    "notable_species": [
      "향유고래",
      "돌핀",
      "만타레이"
    ],
    "description": "카리브 화산섬 최고 다이빙. 향유고래 최근 다이빙 목격 증가."
  },
  {
    "id": 53,
    "rank": 53,
    "name": "Fish Rock",
    "location": "South West Rocks, NSW, Australia",
    "country": "Australia",
    "region": "Pacific",
    "lat": -30.88,
    "lng": 153.05,
    "difficulty": 3,
    "min_logs": 25,
    "special_experience": "케이브 다이빙 권장",
    "avg_water_temp_c": 20,
    "wetsuit_mm": 7,
    "best_months": [
      1,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "cave",
      "reef"
    ],
    "notable_species": [
      "그레이너스상어",
      "가오리",
      "우블렉곤"
    ],
    "description": "125m 수중 동굴 터널. 너스상어 떼와 함께 수영."
  },
  {
    "id": 54,
    "rank": 54,
    "name": "The Boiler",
    "location": "San Benedicto, Revillagigedo Islands, Mexico",
    "country": "Mexico",
    "region": "Pacific",
    "lat": 18.8,
    "lng": -110.82,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "강한 조류, 리브어보드",
    "avg_water_temp_c": 26,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      11,
      12
    ],
    "dive_type": [
      "seamount"
    ],
    "notable_species": [
      "대형 만타레이(2m+)",
      "고래상어",
      "해머헤드"
    ],
    "description": "거대 만타레이 클리닝 스테이션. 다이버와 접촉 호기심 많은 만타."
  },
  {
    "id": 55,
    "rank": 55,
    "name": "Garuae Pass",
    "location": "Fakarava, French Polynesia, France",
    "country": "France",
    "region": "Pacific",
    "lat": -16.0,
    "lng": -145.5,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "강한 조류",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      6,
      7,
      8
    ],
    "dive_type": [
      "pass",
      "drift"
    ],
    "notable_species": [
      "회색리프상어 수백 마리",
      "나폴레옹래스",
      "참치"
    ],
    "description": "유네스코. 산란기 6~8월에 상어 700마리 이상 집결. '상어의 벽'."
  },
  {
    "id": 56,
    "rank": 56,
    "name": "Cannibal Rock",
    "location": "Komodo, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -8.67,
    "lng": 119.52,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "없음",
    "avg_water_temp_c": 26,
    "wetsuit_mm": 3,
    "best_months": [
      3,
      4,
      5,
      6,
      7,
      8
    ],
    "dive_type": [
      "reef",
      "macro"
    ],
    "notable_species": [
      "피그미해마",
      "누디브랜치",
      "고스트파이프피시"
    ],
    "description": "코모도 최고 매크로 포인트. 여러 겹의 생물층."
  },
  {
    "id": 57,
    "rank": 57,
    "name": "MS Zenobia",
    "location": "Larnaca, Cyprus",
    "country": "Cyprus",
    "region": "Mediterranean",
    "lat": 34.85,
    "lng": 33.75,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "렉 다이빙 기초",
    "avg_water_temp_c": 22,
    "wetsuit_mm": 5,
    "best_months": [
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "wreck"
    ],
    "notable_species": [
      "잭 대형 군집",
      "누디브랜치"
    ],
    "description": "지중해 최고의 렉 다이빙. 1980년 침몰 스웨덴 선박. 화물차 운반선."
  },
  {
    "id": 58,
    "rank": 58,
    "name": "Wakatobi Reef",
    "location": "Southeast Sulawesi, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -5.35,
    "lng": 123.64,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "피그미해마",
      "누디브랜치",
      "리프피시"
    ],
    "description": "세계 최고의 산호초 다양성. 월드클래스 리조트 다이빙."
  },
  {
    "id": 59,
    "rank": 59,
    "name": "Sangalaki Island",
    "location": "East Kalimantan, Borneo, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": 2.07,
    "lng": 118.36,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "없음",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "만타레이 집단 서식",
      "바다거북",
      "리전피시"
    ],
    "description": "세계 최대 거대 만타레이(Manta birostris) 집단 서식지."
  },
  {
    "id": 60,
    "rank": 60,
    "name": "East of Eden",
    "location": "Ko Similan (Similan Islands), Thailand",
    "country": "Thailand",
    "region": "Southeast Asia",
    "lat": 8.7,
    "lng": 97.68,
    "difficulty": 3,
    "min_logs": 25,
    "special_experience": "조류",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      11,
      12
    ],
    "dive_type": [
      "reef",
      "boulders"
    ],
    "notable_species": [
      "고래상어",
      "너스상어",
      "피그미해마"
    ],
    "description": "시밀란 최고 포인트. 거대 화강암 바위와 산호 정원."
  },
  {
    "id": 61,
    "rank": 61,
    "name": "Alcyone",
    "location": "Cocos Island, Costa Rica",
    "country": "Costa Rica",
    "region": "Pacific",
    "lat": 5.54,
    "lng": -87.1,
    "difficulty": 5,
    "min_logs": 100,
    "special_experience": "강한 조류, 리브어보드 전용",
    "avg_water_temp_c": 25,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "seamount",
      "drift"
    ],
    "notable_species": [
      "귀상어 500+",
      "고래상어",
      "만타레이"
    ],
    "description": "코코스 섬 대표 포인트. 쿠스토가 '신들의 바다'라 불렀던 곳."
  },
  {
    "id": 62,
    "rank": 62,
    "name": "Grand Central Station",
    "location": "Gizo, Solomon Islands, Solomon Islands",
    "country": "Solomon Islands",
    "region": "Pacific",
    "lat": -8.11,
    "lng": 156.85,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "조류",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "reef",
      "drift"
    ],
    "notable_species": [
      "망치머리상어",
      "화이트팁상어",
      "자이언트그루퍼"
    ],
    "description": "솔로몬 제도 최고 다이브 포인트. 독특한 어류 조합."
  },
  {
    "id": 63,
    "rank": 63,
    "name": "Molokini Crater Wall",
    "location": "Maui, Hawaii, USA",
    "country": "USA",
    "region": "Pacific",
    "lat": 20.634,
    "lng": -156.495,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "crater wall"
    ],
    "notable_species": [
      "화이트팁상어",
      "독수리가오리",
      "하와이언 거북"
    ],
    "description": "사화산 분화구 외벽 월 다이빙. 하와이 최고 시야."
  },
  {
    "id": 64,
    "rank": 64,
    "name": "Malpelo Island",
    "location": "Pacific Coast, Colombia",
    "country": "Colombia",
    "region": "Pacific",
    "lat": 3.99,
    "lng": -81.59,
    "difficulty": 5,
    "min_logs": 100,
    "special_experience": "강한 조류, 리브어보드",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "open water",
      "drift"
    ],
    "notable_species": [
      "귀상어 수백마리",
      "고래상어",
      "실키상어"
    ],
    "description": "유네스코 세계유산. 남미 최고 피셔리. 귀상어 군집 세계 최대."
  },
  {
    "id": 65,
    "rank": 65,
    "name": "Fujikawa Maru",
    "location": "Chuuk Lagoon, Micronesia",
    "country": "Micronesia",
    "region": "Pacific",
    "lat": 7.36,
    "lng": 151.87,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "렉 다이빙",
    "avg_water_temp_c": 29,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "wreck"
    ],
    "notable_species": [
      "렉 산호",
      "누디브랜치"
    ],
    "description": "트럭 라군 내 최고의 렉. 비행기 부품, 기관총 등 카고 원형 보존."
  },
  {
    "id": 66,
    "rank": 66,
    "name": "Silfra Fissure",
    "location": "Thingvellir National Park, Iceland",
    "country": "Iceland",
    "region": "Europe",
    "lat": 64.255,
    "lng": -21.1,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "드라이슈트 자격증 필수",
    "avg_water_temp_c": 2,
    "wetsuit_mm": 0,
    "best_months": [
      5,
      6,
      7,
      8,
      9
    ],
    "dive_type": [
      "fissure",
      "freshwater"
    ],
    "notable_species": [
      "드레드락 조류"
    ],
    "description": "지구상 두 대륙판 사이를 다이빙할 수 있는 유일한 장소. 시야 100m."
  },
  {
    "id": 67,
    "rank": 67,
    "name": "Scapa Flow",
    "location": "Orkney, UK",
    "country": "UK",
    "region": "Europe",
    "lat": 58.87,
    "lng": -3.07,
    "difficulty": 3,
    "min_logs": 25,
    "special_experience": "드라이슈트, 냉수",
    "avg_water_temp_c": 8,
    "wetsuit_mm": 0,
    "best_months": [
      5,
      6,
      7,
      8,
      9
    ],
    "dive_type": [
      "wreck"
    ],
    "notable_species": [
      "넙치",
      "대구",
      "큰 해파리"
    ],
    "description": "1차 대전 독일 함대 침몰지. 유럽 최대 렉 다이빙 성지."
  },
  {
    "id": 68,
    "rank": 68,
    "name": "Dirty Rock",
    "location": "Cocos Island, Costa Rica",
    "country": "Costa Rica",
    "region": "Pacific",
    "lat": 5.53,
    "lng": -87.09,
    "difficulty": 5,
    "min_logs": 100,
    "special_experience": "강한 조류, 리브어보드",
    "avg_water_temp_c": 25,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "seamount"
    ],
    "notable_species": [
      "귀상어",
      "마블레이",
      "만타레이"
    ],
    "description": "코코스 섬 인근 소규모 바위. 대형 회유어 집결."
  },
  {
    "id": 69,
    "rank": 69,
    "name": "Neptune's Arm",
    "location": "Vamizi Island, Mozambique",
    "country": "Mozambique",
    "region": "Indian Ocean",
    "lat": -11.03,
    "lng": 40.65,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "만타레이",
      "혹등고래(시즌)",
      "잭"
    ],
    "description": "모잠비크 최북단 원시 리프. 상업화되지 않은 극상 생태계."
  },
  {
    "id": 70,
    "rank": 70,
    "name": "Hin Muang",
    "location": "Trang Province, Thailand",
    "country": "Thailand",
    "region": "Southeast Asia",
    "lat": 7.2,
    "lng": 99.2,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "강한 조류, 딥",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      11,
      12
    ],
    "dive_type": [
      "pinnacle"
    ],
    "notable_species": [
      "고래상어",
      "만타레이",
      "귀상어",
      "화이트팁상어"
    ],
    "description": "태국 최고의 고래상어 목격 포인트. 수면 아래 수직 핀나클."
  },
  {
    "id": 71,
    "rank": 71,
    "name": "Half Moon Wall",
    "location": "Lighthouse Reef, Belize",
    "country": "Belize",
    "region": "Caribbean",
    "lat": 17.21,
    "lng": -87.56,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "wall"
    ],
    "notable_species": [
      "독수리가오리",
      "거북",
      "리프피시"
    ],
    "description": "블루홀 근처 최고 월. 완벽한 카리브 월 다이빙."
  },
  {
    "id": 72,
    "rank": 72,
    "name": "Perpendicular Wall",
    "location": "Christmas Island, Australia",
    "country": "Australia",
    "region": "Indian Ocean",
    "lat": -10.49,
    "lng": 105.62,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "wall"
    ],
    "notable_species": [
      "고래상어",
      "만타레이",
      "돔피시"
    ],
    "description": "크리스마스 섬 주변 수직 절벽. 수면에서 심해로 바로 낙하."
  },
  {
    "id": 73,
    "rank": 73,
    "name": "USS Saratoga",
    "location": "Bikini Atoll, Marshall Islands, USA (Trust Territory)",
    "country": "USA (Trust Territory)",
    "region": "Pacific",
    "lat": 11.55,
    "lng": 165.35,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "딥 다이빙, 리브어보드",
    "avg_water_temp_c": 29,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "wreck"
    ],
    "notable_species": [
      "상어",
      "그루퍼"
    ],
    "description": "항공모함 USS 사라토가. 비키니 환초 내 최대 난파선. 항공기 카고 탑재."
  },
  {
    "id": 74,
    "rank": 74,
    "name": "St. John's Reef",
    "location": "Egyptian Red Sea, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 22.37,
    "lng": 36.57,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "조류",
    "avg_water_temp_c": 26,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      4,
      5,
      6,
      9,
      10,
      11
    ],
    "dive_type": [
      "reef",
      "wall"
    ],
    "notable_species": [
      "화이트팁상어",
      "실버팁상어",
      "바라쿠다"
    ],
    "description": "홍해 남부 원시 리프. 과잉 개발 없는 깨끗한 산호와 어류."
  },
  {
    "id": 75,
    "rank": 75,
    "name": "Cirkewwa",
    "location": "Mellieha, Malta",
    "country": "Malta",
    "region": "Mediterranean",
    "lat": 35.99,
    "lng": 14.33,
    "difficulty": 1,
    "min_logs": 0,
    "special_experience": "없음",
    "avg_water_temp_c": 20,
    "wetsuit_mm": 7,
    "best_months": [
      1,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "reef",
      "wreck"
    ],
    "notable_species": [
      "문어",
      "씨브림",
      "바라쿠다"
    ],
    "description": "지중해 최고의 다이빙 입문 성지. 침선 + 아치 + 동굴."
  },
  {
    "id": 76,
    "rank": 76,
    "name": "Roca Partida",
    "location": "Revillagigedo Islands, Mexico",
    "country": "Mexico",
    "region": "Pacific",
    "lat": 18.71,
    "lng": -112.07,
    "difficulty": 5,
    "min_logs": 75,
    "special_experience": "강한 조류, 리브어보드",
    "avg_water_temp_c": 25,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      11,
      12
    ],
    "dive_type": [
      "seamount"
    ],
    "notable_species": [
      "고래상어",
      "만타레이",
      "귀상어 수백마리"
    ],
    "description": "태평양 외해의 바위기둥. 대형 회유어 집결지. 360도 수중 서커스."
  },
  {
    "id": 77,
    "rank": 77,
    "name": "Stingray City",
    "location": "Grand Cayman, Cayman Islands",
    "country": "Cayman Islands",
    "region": "Caribbean",
    "lat": 19.35,
    "lng": -81.43,
    "difficulty": 1,
    "min_logs": 0,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "sandbar"
    ],
    "notable_species": [
      "서던 스팅레이 수십 마리"
    ],
    "description": "세계 유일 스팅레이 터치 체험. 4m 모래밭에서 가오리와 함께."
  },
  {
    "id": 78,
    "rank": 78,
    "name": "Pixie Pinnacle & Pixie Wall",
    "location": "Ribbon Reef, Great Barrier Reef, Australia",
    "country": "Australia",
    "region": "Pacific",
    "lat": -14.5,
    "lng": 145.56,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 26,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "pinnacle",
      "wall"
    ],
    "notable_species": [
      "피그미해마",
      "워뱅크",
      "피그미씨호스"
    ],
    "description": "GBR 피그미해마 관찰 최고 포인트."
  },
  {
    "id": 79,
    "rank": 79,
    "name": "Ghiannis D",
    "location": "Hurghada, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 27.36,
    "lng": 33.8,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "렉 기초",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "wreck"
    ],
    "notable_species": [
      "산호로 뒤덮인 렉",
      "리프피시"
    ],
    "description": "홍해 훌르가다 최고 렉. 낮은 깊이로 초보자도 접근 가능."
  },
  {
    "id": 80,
    "rank": 80,
    "name": "Peleliu Express",
    "location": "Palau, Micronesia",
    "country": "Micronesia",
    "region": "Pacific",
    "lat": 6.99,
    "lng": 134.23,
    "difficulty": 5,
    "min_logs": 75,
    "special_experience": "강한 하강 조류 필수",
    "avg_water_temp_c": 29,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      10,
      11,
      12
    ],
    "dive_type": [
      "channel",
      "drift"
    ],
    "notable_species": [
      "귀상어 군집",
      "독수리가오리",
      "화이트팁상어"
    ],
    "description": "팔라우 최강 드리프트. 쏟아지는 상어와 가오리. 블루 코너 수준."
  },
  {
    "id": 81,
    "rank": 81,
    "name": "Protea Banks",
    "location": "KwaZulu-Natal, South Africa",
    "country": "South Africa",
    "region": "Indian Ocean",
    "lat": -30.83,
    "lng": 30.5,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "상어 다이빙 경험, 냉수",
    "avg_water_temp_c": 18,
    "wetsuit_mm": 7,
    "best_months": [
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "reef",
      "shark"
    ],
    "notable_species": [
      "불상어 떼",
      "타이거상어",
      "만타레이"
    ],
    "description": "세계 최고 불상어(Bull Shark) 다이빙. 피딩 없이 자연 서식."
  },
  {
    "id": 82,
    "rank": 82,
    "name": "Landslide, Wolf Island",
    "location": "Galapagos, Ecuador",
    "country": "Ecuador",
    "region": "Pacific",
    "lat": 1.39,
    "lng": -91.82,
    "difficulty": 5,
    "min_logs": 100,
    "special_experience": "강한 조류, 냉수",
    "avg_water_temp_c": 20,
    "wetsuit_mm": 7,
    "best_months": [
      1,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "wall",
      "open water"
    ],
    "notable_species": [
      "고래상어",
      "귀상어",
      "갈라파고스 씰"
    ],
    "description": "울프 아일랜드 두 번째 핵심 포인트. 대형 고래상어 필수 목격."
  },
  {
    "id": 83,
    "rank": 83,
    "name": "Dos Amigos Pequeña",
    "location": "Cocos Island, Costa Rica",
    "country": "Costa Rica",
    "region": "Pacific",
    "lat": 5.51,
    "lng": -87.07,
    "difficulty": 5,
    "min_logs": 100,
    "special_experience": "강한 조류",
    "avg_water_temp_c": 25,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "seamount"
    ],
    "notable_species": [
      "귀상어",
      "고래상어",
      "만타레이"
    ],
    "description": "코코스 섬 세 번째 핵심 포인트. 알시오네·더티록과 함께 세트."
  },
  {
    "id": 84,
    "rank": 84,
    "name": "Rainbow Reef",
    "location": "Taveuni, Fiji, Fiji",
    "country": "Fiji",
    "region": "Pacific",
    "lat": -16.8,
    "lng": -179.97,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "소프트 코랄 색채",
      "리프피시",
      "너스상어"
    ],
    "description": "소프트 코랄 색채가 압도적. 피지 다이빙의 아이콘."
  },
  {
    "id": 85,
    "rank": 85,
    "name": "Balls Pyramid",
    "location": "Lord Howe Island, Australia",
    "country": "Australia",
    "region": "Pacific",
    "lat": -31.75,
    "lng": 159.25,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "오픈워터 딥",
    "avg_water_temp_c": 21,
    "wetsuit_mm": 7,
    "best_months": [
      1,
      2,
      3,
      4,
      11,
      12
    ],
    "dive_type": [
      "wall",
      "open water"
    ],
    "notable_species": [
      "킹피시",
      "그루퍼",
      "피쉬락"
    ],
    "description": "세계 최고 높이 해양 바위 절벽. 외진 만큼 완전히 손대지 않은 생태계."
  },
  {
    "id": 86,
    "rank": 86,
    "name": "7 Mile Reef Sodwana Bay",
    "location": "KwaZulu-Natal, South Africa",
    "country": "South Africa",
    "region": "Indian Ocean",
    "lat": -27.53,
    "lng": 32.7,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "없음",
    "avg_water_temp_c": 22,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "만타레이",
      "레몬상어",
      "리프피시"
    ],
    "description": "소드와나베이 7마일 리프. 아프리카 인도양 최고 산호 다이빙."
  },
  {
    "id": 87,
    "rank": 87,
    "name": "Los Roques",
    "location": "Caribbean Coast, Venezuela",
    "country": "Venezuela",
    "region": "Caribbean",
    "lat": 11.85,
    "lng": -66.77,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef",
      "atoll"
    ],
    "notable_species": [
      "돌고래",
      "너스상어",
      "바다거북"
    ],
    "description": "베네수엘라 카리브 환초. 원시 생태계. 접근 어렵지만 그만큼 청정."
  },
  {
    "id": 88,
    "rank": 88,
    "name": "Canyon, Thomas Reef",
    "location": "Sharm el Sheikh, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 27.98,
    "lng": 34.46,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "조류",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef",
      "drift"
    ],
    "notable_species": [
      "해머헤드",
      "독수리가오리",
      "나폴레옹래스"
    ],
    "description": "티란 해협 4개 리프 중 하나. 캐년 지형으로 독특한 수중 경관."
  },
  {
    "id": 89,
    "rank": 89,
    "name": "Julian Rocks",
    "location": "Byron Bay, NSW, Australia",
    "country": "Australia",
    "region": "Pacific",
    "lat": -28.62,
    "lng": 153.64,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 22,
    "wetsuit_mm": 7,
    "best_months": [
      1,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "고래상어(시즌)",
      "만타레이",
      "우블렉곤상어"
    ],
    "description": "이스트 오스트레일리안 커런트 위. 마이그레이션 동물 목격 최다."
  },
  {
    "id": 90,
    "rank": 90,
    "name": "Holmes Reef",
    "location": "Coral Sea, Australia",
    "country": "Australia",
    "region": "Pacific",
    "lat": -16.48,
    "lng": 147.85,
    "difficulty": 3,
    "min_logs": 25,
    "special_experience": "리브어보드",
    "avg_water_temp_c": 26,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "wall",
      "open water"
    ],
    "notable_species": [
      "귀상어",
      "화이트팁상어",
      "그레이리프상어"
    ],
    "description": "GBR 외해 산호해 아타울. 리브어보드 전용 원시 생태계."
  },
  {
    "id": 91,
    "rank": 91,
    "name": "Jardines de la Reina",
    "location": "Ciego de Ávila Province, Cuba",
    "country": "Cuba",
    "region": "Caribbean",
    "lat": 20.84,
    "lng": -79.0,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      11,
      12
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "실키상어",
      "소금물 악어",
      "그루퍼",
      "엘크혼 산호"
    ],
    "description": "쿠바 정부 보호구역. 입장 제한으로 카리브 최고 생물다양성 유지."
  },
  {
    "id": 92,
    "rank": 92,
    "name": "Shark Alley",
    "location": "Grand Cayman, Cayman Islands",
    "country": "Cayman Islands",
    "region": "Caribbean",
    "lat": 19.3,
    "lng": -81.38,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "너스상어",
      "리프상어",
      "바라쿠다"
    ],
    "description": "그랜드 케이맨 대표 상어 다이빙. 너스상어들과 근거리 접촉."
  },
  {
    "id": 93,
    "rank": 93,
    "name": "Pedras Secas",
    "location": "Fernando de Noronha, Brazil",
    "country": "Brazil",
    "region": "Atlantic",
    "lat": -3.85,
    "lng": -32.43,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "조류",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef",
      "open water"
    ],
    "notable_species": [
      "너스상어",
      "바라쿠다",
      "돌고래",
      "청새치"
    ],
    "description": "브라질 최고의 다이빙. 대서양 원시 생태계. 유네스코 세계자연유산."
  },
  {
    "id": 94,
    "rank": 94,
    "name": "Split Rock",
    "location": "Kadavu Island, Fiji, Fiji",
    "country": "Fiji",
    "region": "Pacific",
    "lat": -18.95,
    "lng": 178.05,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "조류",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "dive_type": [
      "wall"
    ],
    "notable_species": [
      "소프트 코랄",
      "상어",
      "리프피시"
    ],
    "description": "카다부 아스트롤레이브 배리어 리프의 핵심 포인트."
  },
  {
    "id": 95,
    "rank": 95,
    "name": "Barra Reef",
    "location": "Inhambane, Mozambique",
    "country": "Mozambique",
    "region": "Indian Ocean",
    "lat": -23.77,
    "lng": 35.53,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 26,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "고래상어",
      "만타레이",
      "혹등고래(6~10월)"
    ],
    "description": "토포 인근. 만타레이 + 고래상어 연중 목격."
  },
  {
    "id": 96,
    "rank": 96,
    "name": "Aldabra Atoll",
    "location": "Outer Islands, Seychelles",
    "country": "Seychelles",
    "region": "Indian Ocean",
    "lat": -9.42,
    "lng": 46.35,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "특별 허가, 리브어보드",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "wall",
      "drift"
    ],
    "notable_species": [
      "만타레이",
      "귀상어",
      "대형 바다거북",
      "쥐가오리"
    ],
    "description": "세이셸 최외곽 환초. 유네스코 세계유산. 허가 없이 접근 불가."
  },
  {
    "id": 97,
    "rank": 97,
    "name": "Paradise Point",
    "location": "Milne Bay, Papua New Guinea, Papua New Guinea",
    "country": "Papua New Guinea",
    "region": "Pacific",
    "lat": -10.3,
    "lng": 150.45,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef",
      "macro"
    ],
    "notable_species": [
      "매크로 생물",
      "누디브랜치",
      "피그미해마"
    ],
    "description": "파푸아뉴기니 최고 매크로 다이빙. 세계 최고 누디브랜치 다양성."
  },
  {
    "id": 98,
    "rank": 98,
    "name": "Cathédrale",
    "location": "Hienghène, New Caledonia, France",
    "country": "France",
    "region": "Pacific",
    "lat": -20.68,
    "lng": 164.94,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "없음",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
    "best_months": [
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "wall",
      "cave"
    ],
    "notable_species": [
      "그레이리프상어",
      "바라쿠다",
      "리프피시"
    ],
    "description": "뉴칼레도니아 최고 다이빙. 거대 수중 대성당 지형."
  },
  {
    "id": 99,
    "rank": 99,
    "name": "Hilma Hooker",
    "location": "Bonaire, Netherlands Antilles",
    "country": "Netherlands Antilles",
    "region": "Caribbean",
    "lat": 12.07,
    "lng": -68.27,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "wreck"
    ],
    "notable_species": [
      "엔젤피시",
      "파랏피시",
      "리프피시"
    ],
    "description": "보네르 최고 렉. 1984년 마약 밀수선 침몰. 연중 다이빙 가능."
  },
  {
    "id": 100,
    "rank": 100,
    "name": "Mabul House Reef",
    "location": "Mabul Island, Malaysia",
    "country": "Malaysia",
    "region": "Southeast Asia",
    "lat": 4.25,
    "lng": 118.63,
    "difficulty": 1,
    "min_logs": 0,
    "special_experience": "없음",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "muck",
      "macro"
    ],
    "notable_species": [
      "피그미문어",
      "플로기시",
      "고스트파이프피시",
      "씨호스"
    ],
    "description": "마불 리조트 하우스 리프. 시파단 인근 최고 매크로. 머드 바닥의 숨겨진 보물들."
  }
];
