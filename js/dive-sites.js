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
  },
  {
    "id": 101,
    "rank": 101,
    "name": "Tulamben Drop Off",
    "location": "Tulamben, Bali, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -8.278,
    "lng": 115.599,
    "difficulty": 2,
    "min_logs": 10,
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
      "wall"
    ],
    "notable_species": [
      "만타레이",
      "거북",
      "상어"
    ],
    "description": "리버티 렉 옆 월 다이빙. 모래언덕에서 바로 수직 낙하."
  },
  {
    "id": 102,
    "rank": 102,
    "name": "Manta Point",
    "location": "Nusa Penida, Bali, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -8.726,
    "lng": 115.508,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 26,
    "wetsuit_mm": 5,
    "best_months": [
      1,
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
      "몰라몰라(시즌)"
    ],
    "description": "누사페니다 서쪽 만타 클리닝 스테이션. 개방형이라 너울 주의."
  },
  {
    "id": 103,
    "rank": 103,
    "name": "Crystal Bay",
    "location": "Nusa Penida, Bali, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -8.736,
    "lng": 115.53,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "강한 조류, 냉수용류",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
    "best_months": [
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "몰라몰라(개복치)",
      "만타레이"
    ],
    "description": "세계 최고 몰라몰라(개복치) 목격지. 냉수 용승으로 7~10월 집중."
  },
  {
    "id": 104,
    "rank": 104,
    "name": "Thresher Shark Point",
    "location": "Malapascua, Cebu, Philippines",
    "country": "Philippines",
    "region": "Southeast Asia",
    "lat": 11.33,
    "lng": 124.11,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "이른 새벽 다이빙",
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
      "seamount"
    ],
    "notable_species": [
      "환도상어(쓰레셔)",
      "귀상어"
    ],
    "description": "세계에서 유일하게 쓰레셔상어를 정기적으로 볼 수 있는 포인트. 일출 전 입수."
  },
  {
    "id": 105,
    "rank": 105,
    "name": "Tubbataha Sharks Ridge",
    "location": "Sulu Sea, Philippines",
    "country": "Philippines",
    "region": "Southeast Asia",
    "lat": 8.86,
    "lng": 120.01,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "리브어보드, 조류",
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
      "wall"
    ],
    "notable_species": [
      "귀상어",
      "화이트팁",
      "블랙팁"
    ],
    "description": "투바타하 두 번째 핵심 포인트. 상어 집결 밀도 극상."
  },
  {
    "id": 106,
    "rank": 106,
    "name": "Moalboal Sardine Run",
    "location": "Moalboal, Cebu, Philippines",
    "country": "Philippines",
    "region": "Southeast Asia",
    "lat": 9.94,
    "lng": 123.39,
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
      "reef"
    ],
    "notable_species": [
      "정어리 수백만 마리",
      "참치",
      "돌고래"
    ],
    "description": "연중 정어리 베이트볼. 해안 바로 앞. 세계 최고 접근성 빅샷."
  },
  {
    "id": 107,
    "rank": 107,
    "name": "Balicasag Island",
    "location": "Bohol, Philippines",
    "country": "Philippines",
    "region": "Southeast Asia",
    "lat": 9.51,
    "lng": 123.7,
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
      11,
      12
    ],
    "dive_type": [
      "wall",
      "reef"
    ],
    "notable_species": [
      "거북",
      "잭 군집",
      "바라쿠다"
    ],
    "description": "보홀 최고의 월 다이빙. 잭 피시 토네이도."
  },
  {
    "id": 108,
    "rank": 108,
    "name": "South Leyte Whale Shark",
    "location": "Padre Burgos, Leyte, Philippines",
    "country": "Philippines",
    "region": "Southeast Asia",
    "lat": 10.01,
    "lng": 125.01,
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
      11,
      12
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "고래상어",
      "귀상어",
      "만타레이"
    ],
    "description": "어부의 정박 어선에 몰리는 고래상어. 책임감 있는 투어로 방문."
  },
  {
    "id": 109,
    "rank": 109,
    "name": "Oslob Whale Shark",
    "location": "Oslob, Cebu, Philippines",
    "country": "Philippines",
    "region": "Southeast Asia",
    "lat": 9.49,
    "lng": 123.38,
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
      "reef"
    ],
    "notable_species": [
      "고래상어"
    ],
    "description": "연중 고래상어 보장. 단, 먹이 주기 논란 있어 윤리적 판단 후 방문."
  },
  {
    "id": 110,
    "rank": 110,
    "name": "Anilao Muck Diving",
    "location": "Anilao, Batangas, Philippines",
    "country": "Philippines",
    "region": "Southeast Asia",
    "lat": 13.69,
    "lng": 120.9,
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
      10,
      11,
      12
    ],
    "dive_type": [
      "macro",
      "muck"
    ],
    "notable_species": [
      "피그미해마",
      "고스트파이프피시",
      "미믹옥토퍼스"
    ],
    "description": "매크로 사진가들의 성지. 마닐라 2시간 거리. 밤낮 최고 매크로."
  },
  {
    "id": 111,
    "rank": 111,
    "name": "Komodo Bat Cave",
    "location": "Komodo, Flores, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -8.56,
    "lng": 119.54,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "조류",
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
      "cave",
      "reef"
    ],
    "notable_species": [
      "만타레이",
      "귀상어"
    ],
    "description": "코모도 내 박쥐동굴 수중 구역. 독특한 지형과 만타레이."
  },
  {
    "id": 112,
    "rank": 112,
    "name": "Manta Alley",
    "location": "Komodo, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -8.68,
    "lng": 119.56,
    "difficulty": 2,
    "min_logs": 10,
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
      "reef"
    ],
    "notable_species": [
      "만타레이(수십 마리)"
    ],
    "description": "코모도 만타레이 클리닝 스테이션. 전세계 만타 사진가 필수 방문."
  },
  {
    "id": 113,
    "rank": 113,
    "name": "Lembeh Strait Muck",
    "location": "Lembeh, North Sulawesi, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": 1.47,
    "lng": 125.25,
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
      "muck",
      "macro"
    ],
    "notable_species": [
      "미믹옥토퍼스",
      "피그미씨호스",
      "플로기시",
      "드래곤씨모스"
    ],
    "description": "세계 매크로 다이빙의 수도. 렘베 해협 흑모래 바닥에 희귀 생물 집결."
  },
  {
    "id": 114,
    "rank": 114,
    "name": "Derawan Island",
    "location": "East Kalimantan, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": 2.28,
    "lng": 118.25,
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
      "대형 만타레이",
      "거북",
      "바라쿠다"
    ],
    "description": "데라완 섬 본섬 주변 리프. 상가랄라키와 연계 리브어보드."
  },
  {
    "id": 115,
    "rank": 115,
    "name": "Taka Bonerate",
    "location": "South Sulawesi, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -7.2,
    "lng": 121.0,
    "difficulty": 3,
    "min_logs": 25,
    "special_experience": "리브어보드",
    "avg_water_temp_c": 28,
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
      "reef",
      "atoll"
    ],
    "notable_species": [
      "귀상어",
      "리프상어",
      "만타레이"
    ],
    "description": "세계 세 번째로 큰 환초. 거의 방문자 없는 원시 생태계."
  },
  {
    "id": 116,
    "rank": 116,
    "name": "Koh Tao Chumphon Pinnacle",
    "location": "Koh Tao, Thailand",
    "country": "Thailand",
    "region": "Southeast Asia",
    "lat": 10.1,
    "lng": 99.83,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "조류",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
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
      "pinnacle"
    ],
    "notable_species": [
      "고래상어(시즌)",
      "잭",
      "바라쿠다"
    ],
    "description": "꼬따오 외해 최고 핀나클. 고래상어 목격 빈번."
  },
  {
    "id": 117,
    "rank": 117,
    "name": "Sail Rock",
    "location": "Koh Phangan, Thailand",
    "country": "Thailand",
    "region": "Southeast Asia",
    "lat": 9.92,
    "lng": 100.04,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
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
      "pinnacle"
    ],
    "notable_species": [
      "고래상어",
      "잭",
      "바라쿠다"
    ],
    "description": "태국만 최고의 핀나클. 고래상어 목격 태국 최다 기록."
  },
  {
    "id": 118,
    "rank": 118,
    "name": "Hin Daeng",
    "location": "Trang Province, Thailand",
    "country": "Thailand",
    "region": "Southeast Asia",
    "lat": 7.18,
    "lng": 99.22,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "강한 조류",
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
      "귀상어"
    ],
    "description": "힌무앙 인근 핀나클. 태국 최고 빅피시 듀오로 함께 다이빙."
  },
  {
    "id": 119,
    "rank": 119,
    "name": "Koh Bon Manta Station",
    "location": "Phang Nga Province, Thailand",
    "country": "Thailand",
    "region": "Southeast Asia",
    "lat": 9.15,
    "lng": 97.8,
    "difficulty": 3,
    "min_logs": 20,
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
      "reef"
    ],
    "notable_species": [
      "만타레이",
      "화이트팁상어"
    ],
    "description": "시밀란 인근 만타레이 클리닝 스테이션. 시밀란 리브어보드 루트 포함."
  },
  {
    "id": 120,
    "rank": 120,
    "name": "Blue Ringed Octopus Muck",
    "location": "Bima, Sumbawa, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -8.46,
    "lng": 118.72,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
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
      "muck",
      "macro"
    ],
    "notable_species": [
      "파란고리문어",
      "누디브랜치",
      "플로기시"
    ],
    "description": "숨바와 섬 매크로 성지. 파란고리문어 정기 목격."
  },
  {
    "id": 121,
    "rank": 121,
    "name": "Mergui Archipelago",
    "location": "Tanintharyi Region, Myanmar",
    "country": "Myanmar",
    "region": "Southeast Asia",
    "lat": 12.5,
    "lng": 98.0,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "리브어보드",
    "avg_water_temp_c": 28,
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
      "reef",
      "drift"
    ],
    "notable_species": [
      "고래상어",
      "만타레이",
      "귀상어"
    ],
    "description": "미얀마 제도. 허가 필요. 방문자 적어 원시 생태계 보존."
  },
  {
    "id": 122,
    "rank": 122,
    "name": "Con Dao National Park",
    "location": "Ba Ria-Vung Tau, Vietnam",
    "country": "Vietnam",
    "region": "Southeast Asia",
    "lat": 8.69,
    "lng": 106.61,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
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
      "바다거북",
      "리프상어",
      "이글레이"
    ],
    "description": "베트남 최고 다이빙. 국립공원. 바다거북 산란지."
  },
  {
    "id": 123,
    "rank": 123,
    "name": "Pulau Weh / Sabang",
    "location": "Aceh, Sumatra, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": 5.86,
    "lng": 95.32,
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
      "wall"
    ],
    "notable_species": [
      "돌고래",
      "귀상어",
      "고래상어"
    ],
    "description": "수마트라 북단 다이빙. 인도양과 안다만해 생물 혼합."
  },
  {
    "id": 124,
    "rank": 124,
    "name": "Kapalai House Reef",
    "location": "Kapalai Island, Malaysia",
    "country": "Malaysia",
    "region": "Southeast Asia",
    "lat": 4.2,
    "lng": 118.54,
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
      "피그미씨호스",
      "미믹옥토퍼스",
      "누디브랜치"
    ],
    "description": "수상 리조트 하우스 리프. 마불·시파단 연계. 세계 최고 수준 매크로."
  },
  {
    "id": 125,
    "rank": 125,
    "name": "Lankayan Island",
    "location": "Sandakan, Sabah, Malaysia",
    "country": "Malaysia",
    "region": "Southeast Asia",
    "lat": 6.54,
    "lng": 117.9,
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
      "reef",
      "macro"
    ],
    "notable_species": [
      "고래상어",
      "거북",
      "바라쿠다"
    ],
    "description": "란카얀 섬 에코 리조트. 고래상어 시즌(3~5월) 최고."
  },
  {
    "id": 126,
    "rank": 126,
    "name": "Layang Layang Atoll",
    "location": "Sabah, Malaysia, Malaysia",
    "country": "Malaysia",
    "region": "Southeast Asia",
    "lat": 7.37,
    "lng": 113.84,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "리브어보드, 조류",
    "avg_water_temp_c": 28,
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
      "wall",
      "atoll"
    ],
    "notable_species": [
      "해머헤드 군집",
      "귀상어",
      "만타레이"
    ],
    "description": "말레이시아 외해 환초. 귀상어 군집 동남아 최고."
  },
  {
    "id": 127,
    "rank": 127,
    "name": "Mataking House Reef",
    "location": "Tawau, Sabah, Malaysia",
    "country": "Malaysia",
    "region": "Southeast Asia",
    "lat": 4.45,
    "lng": 118.6,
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
      "reef",
      "macro"
    ],
    "notable_species": [
      "피그미해마",
      "누디브랜치",
      "거북"
    ],
    "description": "사바 최남단 리조트 다이빙. 초보자 최적."
  },
  {
    "id": 128,
    "rank": 128,
    "name": "Pulau Tioman",
    "location": "Pahang, Malaysia",
    "country": "Malaysia",
    "region": "Southeast Asia",
    "lat": 2.82,
    "lng": 104.17,
    "difficulty": 2,
    "min_logs": 10,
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
      "reef"
    ],
    "notable_species": [
      "리프상어",
      "바다거북",
      "귀상어"
    ],
    "description": "말레이반도 동해안 최고 다이빙 섬."
  },
  {
    "id": 129,
    "rank": 129,
    "name": "Banda Sea Liveaboard",
    "location": "Maluku, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -4.5,
    "lng": 130.0,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "리브어보드",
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
      "wall"
    ],
    "notable_species": [
      "망치머리상어",
      "만타레이",
      "고래상어"
    ],
    "description": "반다해 리브어보드 루트. 원시 생태계. 향신료 역사 섬."
  },
  {
    "id": 130,
    "rank": 130,
    "name": "Alor Island",
    "location": "East Nusa Tenggara, Indonesia",
    "country": "Indonesia",
    "region": "Southeast Asia",
    "lat": -8.25,
    "lng": 124.5,
    "difficulty": 3,
    "min_logs": 25,
    "special_experience": "조류",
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
      "reef",
      "wall"
    ],
    "notable_species": [
      "피그미해마",
      "바다거북",
      "귀상어"
    ],
    "description": "알로르 섬 다이빙. 코모도·라자암팟 사이 숨겨진 보석."
  },
  {
    "id": 131,
    "rank": 131,
    "name": "Truk Lagoon - Nippo Maru",
    "location": "Chuuk, Micronesia",
    "country": "Micronesia",
    "region": "Pacific",
    "lat": 7.34,
    "lng": 151.84,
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
    "description": "트럭 라군 탱크 카고 렉. 산호 완전 피복."
  },
  {
    "id": 132,
    "rank": 132,
    "name": "Fakarava South Pass",
    "location": "Tuamotu, French Polynesia, France",
    "country": "France",
    "region": "Pacific",
    "lat": -16.5,
    "lng": -145.45,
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
      "회색리프상어 700+",
      "나폴레옹래스"
    ],
    "description": "파카라바 남쪽 패스. 북쪽 가루에보다 상어 밀도 더 높은 시즌 있음."
  },
  {
    "id": 133,
    "rank": 133,
    "name": "Tetamanu Pass",
    "location": "Fakarava South, France",
    "country": "France",
    "region": "Pacific",
    "lat": -16.52,
    "lng": -145.44,
    "difficulty": 3,
    "min_logs": 25,
    "special_experience": "조류",
    "avg_water_temp_c": 28,
    "wetsuit_mm": 3,
    "best_months": [
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "pass"
    ],
    "notable_species": [
      "상어",
      "나폴레옹래스",
      "돌고래"
    ],
    "description": "테타마누 마을 앞 패스. 소규모 마을 숙소에서 직접 다이빙."
  },
  {
    "id": 134,
    "rank": 134,
    "name": "Bora Bora Lagoon",
    "location": "Society Islands, France",
    "country": "France",
    "region": "Pacific",
    "lat": -16.51,
    "lng": -151.74,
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
      "reef",
      "lagoon"
    ],
    "notable_species": [
      "리프상어",
      "가오리",
      "거북"
    ],
    "description": "보라보라 석호. 초보자 드림 다이빙. 레이 없는 리프상어 스노클링."
  },
  {
    "id": 135,
    "rank": 135,
    "name": "Moorea Shark & Ray",
    "location": "Society Islands, France",
    "country": "France",
    "region": "Pacific",
    "lat": -17.53,
    "lng": -149.83,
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
      "reef"
    ],
    "notable_species": [
      "리프상어",
      "스팅레이",
      "리모라"
    ],
    "description": "모오레아 상어·가오리 먹이 다이빙. 가족 투어 가능."
  },
  {
    "id": 136,
    "rank": 136,
    "name": "Tonga Humpback Whale",
    "location": "Vava'u Group, Tonga",
    "country": "Tonga",
    "region": "Pacific",
    "lat": -18.65,
    "lng": -173.98,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
    "best_months": [
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "open water"
    ],
    "notable_species": [
      "혹등고래(수영 가능)"
    ],
    "description": "세계 유일 혹등고래와 함께 수영 허가 국가. 7~10월 산란기."
  },
  {
    "id": 137,
    "rank": 137,
    "name": "Palau Jellyfish Lake",
    "location": "Eil Malk Island, Palau, Micronesia",
    "country": "Micronesia",
    "region": "Pacific",
    "lat": 7.16,
    "lng": 134.38,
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
      "lake"
    ],
    "notable_species": [
      "황금해파리 수백만 마리"
    ],
    "description": "팔라우 해파리 호수. 스쿠버 장비 금지. 스노클로 수백만 해파리 체험."
  },
  {
    "id": 138,
    "rank": 138,
    "name": "German Channel, Palau",
    "location": "Palau, Micronesia",
    "country": "Micronesia",
    "region": "Pacific",
    "lat": 7.13,
    "lng": 134.21,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "조류",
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
      "channel"
    ],
    "notable_species": [
      "만타레이",
      "리프상어"
    ],
    "description": "팔라우 만타레이 클리닝 채널. 블루코너와 함께 필수."
  },
  {
    "id": 139,
    "rank": 139,
    "name": "Vanuatu Million Dollar Point",
    "location": "Espiritu Santo, Vanuatu",
    "country": "Vanuatu",
    "region": "Pacific",
    "lat": -15.56,
    "lng": 167.22,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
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
      "무기 더미 렉",
      "산호"
    ],
    "description": "2차 대전 후 미군이 바다에 버린 군장비 더미. 독특한 인공 리프."
  },
  {
    "id": 140,
    "rank": 140,
    "name": "Madang Reef",
    "location": "Madang, Papua New Guinea",
    "country": "Papua New Guinea",
    "region": "Pacific",
    "lat": -5.22,
    "lng": 145.79,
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
      "wreck"
    ],
    "notable_species": [
      "만타레이",
      "바라쿠다",
      "리프피시"
    ],
    "description": "PNG 북해안 최고 다이빙 기지. 항공기 렉 포함."
  },
  {
    "id": 141,
    "rank": 141,
    "name": "Kimbe Bay",
    "location": "West New Britain, PNG, Papua New Guinea",
    "country": "Papua New Guinea",
    "region": "Pacific",
    "lat": -5.55,
    "lng": 150.1,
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
      "reef"
    ],
    "notable_species": [
      "피그미해마",
      "만타레이",
      "화이트팁상어"
    ],
    "description": "킴베만 산호 다양성 세계 최상위. The Nature Conservancy 선정."
  },
  {
    "id": 142,
    "rank": 142,
    "name": "Munda Wrecks",
    "location": "Western Province, Solomon Islands, Solomon Islands",
    "country": "Solomon Islands",
    "region": "Pacific",
    "lat": -8.33,
    "lng": 157.27,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "렉 기초",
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
      "wreck"
    ],
    "notable_species": [
      "항공기 렉",
      "일본 군함"
    ],
    "description": "솔로몬 군도 2차 대전 항공기·군함 밀집 지역."
  },
  {
    "id": 143,
    "rank": 143,
    "name": "Fiji Beqa Shark Dive",
    "location": "Beqa Lagoon, Fiji, Fiji",
    "country": "Fiji",
    "region": "Pacific",
    "lat": -18.38,
    "lng": 178.07,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "상어 다이빙 경험",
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
      "shark"
    ],
    "notable_species": [
      "불샤크",
      "타이거상어",
      "리프상어",
      "너스상어"
    ],
    "description": "피지 최고 상어 다이빙. 8종 이상 상어 동시 목격. 연중 가능."
  },
  {
    "id": 144,
    "rank": 144,
    "name": "Cook Islands Rarotonga",
    "location": "Rarotonga, Cook Islands",
    "country": "Cook Islands",
    "region": "Pacific",
    "lat": -21.25,
    "lng": -159.78,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 26,
    "wetsuit_mm": 3,
    "best_months": [
      1,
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
      "너스상어",
      "리프피시",
      "거북"
    ],
    "description": "쿡 아일랜드 최고 다이빙. 청정 원시 산호."
  },
  {
    "id": 145,
    "rank": 145,
    "name": "Niue Humpback Whale",
    "location": "Niue Island, Niue",
    "country": "Niue",
    "region": "Pacific",
    "lat": -19.05,
    "lng": -169.87,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 26,
    "wetsuit_mm": 3,
    "best_months": [
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "open water"
    ],
    "notable_species": [
      "혹등고래",
      "리프상어",
      "거북"
    ],
    "description": "뉴에 섬. 세계 최청정 해역. 혹등고래 수영 가능."
  },
  {
    "id": 146,
    "rank": 146,
    "name": "Yap Manta Ray Bay",
    "location": "Yap State, Micronesia",
    "country": "Micronesia",
    "region": "Pacific",
    "lat": 9.51,
    "lng": 138.13,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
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
      "channel",
      "reef"
    ],
    "notable_species": [
      "리프 만타레이(상주)",
      "만다린피시"
    ],
    "description": "리프 만타레이(작은 종) 세계 최대 상주 개체군. 만다린피시 야간 산란."
  },
  {
    "id": 147,
    "rank": 147,
    "name": "Marshall Islands Mili Atoll",
    "location": "Mili, Marshall Islands, Marshall Islands",
    "country": "Marshall Islands",
    "region": "Pacific",
    "lat": 6.08,
    "lng": 171.9,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "리브어보드",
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
      "wreck",
      "atoll"
    ],
    "notable_species": [
      "2차 대전 렉",
      "리프상어"
    ],
    "description": "태평양 2차 대전 격전지. 환초 내 다수의 난파선."
  },
  {
    "id": 148,
    "rank": 148,
    "name": "Cocos Island - Manuelita",
    "location": "Cocos Island, Costa Rica",
    "country": "Costa Rica",
    "region": "Pacific",
    "lat": 5.52,
    "lng": -87.05,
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
      "reef",
      "drift"
    ],
    "notable_species": [
      "귀상어",
      "고래상어",
      "실키상어"
    ],
    "description": "코코스 섬 4번째 핵심 포인트. 알시오네·더티록·도스아미고스와 세트."
  },
  {
    "id": 149,
    "rank": 149,
    "name": "Malpelo - El Arrecife",
    "location": "Malpelo Island, Colombia",
    "country": "Colombia",
    "region": "Pacific",
    "lat": 3.98,
    "lng": -81.58,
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
      "wall"
    ],
    "notable_species": [
      "귀상어",
      "고래상어",
      "리프상어"
    ],
    "description": "말페로 두 번째 핵심 포인트. 귀상어 군집 월 다이빙."
  },
  {
    "id": 150,
    "rank": 150,
    "name": "Galapagos - Cousin's Rock",
    "location": "Santiago, Galapagos, Ecuador",
    "country": "Ecuador",
    "region": "Pacific",
    "lat": -0.2,
    "lng": -90.5,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "조류, 냉수",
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
      "reef",
      "wall"
    ],
    "notable_species": [
      "귀상어",
      "씰",
      "갈라파고스상어"
    ],
    "description": "갈라파고스 중부 섬 포인트. 씰·갈라파고스상어 근거리 접촉."
  },
  {
    "id": 151,
    "rank": 151,
    "name": "Great Barrier Reef - Ribbon Reef 9",
    "location": "Cairns, Queensland, Australia",
    "country": "Australia",
    "region": "Pacific",
    "lat": -14.2,
    "lng": 145.5,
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
      "reef"
    ],
    "notable_species": [
      "화이트팁상어",
      "거북",
      "나폴레옹래스"
    ],
    "description": "GBR 리본 리프 9번. 케언즈 리브어보드 루트."
  },
  {
    "id": 152,
    "rank": 152,
    "name": "Coral Sea - Bougainville Reef",
    "location": "Coral Sea, Australia",
    "country": "Australia",
    "region": "Pacific",
    "lat": -15.5,
    "lng": 147.1,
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
      "만타레이",
      "그레이리프상어"
    ],
    "description": "산호해 부갱빌 리프. GBR 외해 원시 리프."
  },
  {
    "id": 153,
    "rank": 153,
    "name": "Lord Howe Island Submarine",
    "location": "Lord Howe Island, Australia",
    "country": "Australia",
    "region": "Pacific",
    "lat": -31.54,
    "lng": 159.09,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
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
      "reef",
      "wall"
    ],
    "notable_species": [
      "킹피시",
      "가오리",
      "독특한 로컬 어종"
    ],
    "description": "로드하우 섬 남반구 최북단 온대 산호. 유네스코."
  },
  {
    "id": 154,
    "rank": 154,
    "name": "Poor Knights - Middle Arch",
    "location": "Northland, New Zealand",
    "country": "New Zealand",
    "region": "Pacific",
    "lat": -35.48,
    "lng": 174.74,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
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
      "arch",
      "cave"
    ],
    "notable_species": [
      "가오리",
      "누디브랜치",
      "씰"
    ],
    "description": "Poor Knights 대형 아치 포인트. 세계 최고 수중 아치 중 하나."
  },
  {
    "id": 155,
    "rank": 155,
    "name": "Kapiti Island",
    "location": "Wellington Region, New Zealand",
    "country": "New Zealand",
    "region": "Pacific",
    "lat": -40.87,
    "lng": 174.92,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "냉수",
    "avg_water_temp_c": 16,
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
      "reef"
    ],
    "notable_species": [
      "리틀블루펭귄",
      "씰",
      "대형 암초 어류"
    ],
    "description": "웰링턴 근처. 펭귄·씰과 함께 다이빙."
  },
  {
    "id": 156,
    "rank": 156,
    "name": "Hawaii - First Cathedral",
    "location": "Lanai, Hawaii, USA",
    "country": "USA",
    "region": "Pacific",
    "lat": 20.73,
    "lng": -156.91,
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
      "cave",
      "arch"
    ],
    "notable_species": [
      "하와이 거북",
      "화이트팁상어",
      "스피너돌핀"
    ],
    "description": "라나이 섬 용암 동굴. 빛이 스테인드글라스처럼 스며드는 캐시드럴."
  },
  {
    "id": 157,
    "rank": 157,
    "name": "Truk - Shinkoku Maru",
    "location": "Chuuk Lagoon, Micronesia",
    "country": "Micronesia",
    "region": "Pacific",
    "lat": 7.35,
    "lng": 151.86,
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
      "병원선 의료 장비",
      "산호 피복"
    ],
    "description": "트럭 라군 병원선. 의료기기·약품·수술실 원형 보존."
  },
  {
    "id": 158,
    "rank": 158,
    "name": "Marianas Trench",
    "location": "Saipan, CNMI, USA",
    "country": "USA",
    "region": "Pacific",
    "lat": 15.18,
    "lng": 145.75,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "없음(관광 지점)",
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
      "스피너돌핀",
      "리프피시",
      "바다거북"
    ],
    "description": "사이판 인근. 마리아나 해구 위 얕은 리프. 청정 시야."
  },
  {
    "id": 159,
    "rank": 159,
    "name": "Guam Blue Hole",
    "location": "Guam, USA",
    "country": "USA",
    "region": "Pacific",
    "lat": 13.44,
    "lng": 144.65,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "딥 다이빙",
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
      "blue hole"
    ],
    "notable_species": [
      "리프피시",
      "상어",
      "거북"
    ],
    "description": "괌 블루홀. 수직 굴뚝에서 외해로 출구 통과."
  },
  {
    "id": 160,
    "rank": 160,
    "name": "American Samoa Rose Atoll",
    "location": "Rose Atoll, USA",
    "country": "USA",
    "region": "Pacific",
    "lat": -14.54,
    "lng": -168.16,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "리브어보드",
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
      "atoll",
      "reef"
    ],
    "notable_species": [
      "거북",
      "상어",
      "희귀 리프피시"
    ],
    "description": "국립 야생동물 보호구. 방문 허가 필요. 원시 생태계."
  },
  {
    "id": 161,
    "rank": 161,
    "name": "Okinawa Blue Cave",
    "location": "Cape Maeda, Okinawa, Japan",
    "country": "Japan",
    "region": "East Asia",
    "lat": 26.41,
    "lng": 127.72,
    "difficulty": 1,
    "min_logs": 0,
    "special_experience": "없음",
    "avg_water_temp_c": 23,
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
      "cave",
      "reef"
    ],
    "notable_species": [
      "만타레이(시즌)",
      "리프피시",
      "거북"
    ],
    "description": "일본 다이빙 1번지. 동굴 안으로 파란빛 반사. 입문자 OK."
  },
  {
    "id": 162,
    "rank": 162,
    "name": "Yonaguni Monument",
    "location": "Yonaguni, Okinawa, Japan",
    "country": "Japan",
    "region": "East Asia",
    "lat": 24.47,
    "lng": 122.95,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "강한 조류",
    "avg_water_temp_c": 23,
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
      "wall",
      "monument"
    ],
    "notable_species": [
      "해머헤드상어(시즌)",
      "거북"
    ],
    "description": "요나구니 해저 유적(자연/인공 논란). 해머헤드 군집 시즌(1~4월)."
  },
  {
    "id": 163,
    "rank": 163,
    "name": "Iriomote Manta Scramble",
    "location": "Iriomote, Okinawa, Japan",
    "country": "Japan",
    "region": "East Asia",
    "lat": 24.31,
    "lng": 123.81,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "조류",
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
      "channel"
    ],
    "notable_species": [
      "만타레이",
      "리프상어",
      "거북"
    ],
    "description": "이리오모테 만타 스크램블. 리프 만타레이 정기 목격."
  },
  {
    "id": 164,
    "rank": 164,
    "name": "Ogasawara Sperm Whale",
    "location": "Ogasawara Islands, Japan",
    "country": "Japan",
    "region": "East Asia",
    "lat": 27.09,
    "lng": 142.2,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "리브어보드",
    "avg_water_temp_c": 25,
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
      "open water"
    ],
    "notable_species": [
      "향유고래",
      "돌고래",
      "바다거북"
    ],
    "description": "도쿄에서 25시간 배. 세계 최고 향유고래 다이빙. 유네스코."
  },
  {
    "id": 165,
    "rank": 165,
    "name": "Kerama Islands",
    "location": "Kerama, Okinawa, Japan",
    "country": "Japan",
    "region": "East Asia",
    "lat": 26.21,
    "lng": 127.3,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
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
      "혹등고래(1~3월)",
      "거북",
      "만타레이"
    ],
    "description": "오키나와 최고의 산호 다이버시티. 겨울 혹등고래 노래 가능."
  },
  {
    "id": 166,
    "rank": 166,
    "name": "Jeju Munseom",
    "location": "Jeju Island, South Korea",
    "country": "South Korea",
    "region": "East Asia",
    "lat": 33.24,
    "lng": 126.59,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "냉수",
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
      "wall"
    ],
    "notable_species": [
      "제주 해녀",
      "부드러운 산호",
      "잭"
    ],
    "description": "제주 문섬. 부드러운 연산호 군락. 해녀 작업 모습 관찰 가능."
  },
  {
    "id": 167,
    "rank": 167,
    "name": "Jeju Seopseom",
    "location": "Jeju Island, South Korea",
    "country": "South Korea",
    "region": "East Asia",
    "lat": 33.23,
    "lng": 126.51,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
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
      "reef"
    ],
    "notable_species": [
      "복어",
      "돔",
      "연산호"
    ],
    "description": "제주 섶섬. 유리알 같은 수중 경관. 연산호 밀도 제주 최고."
  },
  {
    "id": 168,
    "rank": 168,
    "name": "Pohang Underwater Sculpture",
    "location": "Pohang, North Gyeongsang, South Korea",
    "country": "South Korea",
    "region": "East Asia",
    "lat": 36.02,
    "lng": 129.42,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 16,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "reef",
      "macro"
    ],
    "notable_species": [
      "문어",
      "해삼",
      "불가사리"
    ],
    "description": "포항 해중 조각공원. 인공어초 위 해양생물 서식. 독특한 경험."
  },
  {
    "id": 169,
    "rank": 169,
    "name": "Geoje Maemul Island",
    "location": "Geoje, South Gyeongsang, South Korea",
    "country": "South Korea",
    "region": "East Asia",
    "lat": 34.8,
    "lng": 128.65,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 17,
    "wetsuit_mm": 7,
    "best_months": [
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "무태상어",
      "문어",
      "연산호"
    ],
    "description": "거제 매물도. 한국 남해 최고 다이빙 포인트 중 하나."
  },
  {
    "id": 170,
    "rank": 170,
    "name": "Taiwan Green Island",
    "location": "Lyudao, Taitung, Taiwan",
    "country": "Taiwan",
    "region": "East Asia",
    "lat": 22.66,
    "lng": 121.49,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 25,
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
      "reef",
      "wall"
    ],
    "notable_species": [
      "바다거북",
      "리프상어",
      "만타레이"
    ],
    "description": "타이완 가장 인기 다이빙 섬. 거북 밀도 매우 높음."
  },
  {
    "id": 171,
    "rank": 171,
    "name": "Taiwan Orchid Island",
    "location": "Lanyu, Taitung, Taiwan",
    "country": "Taiwan",
    "region": "East Asia",
    "lat": 22.05,
    "lng": 121.54,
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
      "만타레이",
      "귀상어",
      "고래상어(시즌)"
    ],
    "description": "란위 섬. 원주민 야미족 문화 + 청정 다이빙."
  },
  {
    "id": 172,
    "rank": 172,
    "name": "Yaeyama Coral Gardens",
    "location": "Ishigaki, Okinawa, Japan",
    "country": "Japan",
    "region": "East Asia",
    "lat": 24.34,
    "lng": 124.16,
    "difficulty": 1,
    "min_logs": 0,
    "special_experience": "없음",
    "avg_water_temp_c": 25,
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
      "리프피시",
      "거북"
    ],
    "description": "이시가키 만타 스크램블 + 대형 산호 정원."
  },
  {
    "id": 173,
    "rank": 173,
    "name": "Zamami Coral",
    "location": "Kerama Islands, Okinawa, Japan",
    "country": "Japan",
    "region": "East Asia",
    "lat": 26.23,
    "lng": 127.28,
    "difficulty": 1,
    "min_logs": 0,
    "special_experience": "없음",
    "avg_water_temp_c": 24,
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
      "거북",
      "리프피시",
      "바라쿠다"
    ],
    "description": "자마미 섬. 오키나와 케라마 산호 다이빙의 핵심."
  },
  {
    "id": 174,
    "rank": 174,
    "name": "Chichi-jima",
    "location": "Ogasawara, Tokyo, Japan",
    "country": "Japan",
    "region": "East Asia",
    "lat": 27.08,
    "lng": 142.18,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 25,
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
      "reef",
      "open water"
    ],
    "notable_species": [
      "돌핀",
      "만타레이",
      "거북"
    ],
    "description": "오가사와라 치치지마. 돌핀 스위밍 + 청정 리프."
  },
  {
    "id": 175,
    "rank": 175,
    "name": "Bali Mola Mola Season",
    "location": "Nusa Penida, Bali, Indonesia",
    "country": "Indonesia",
    "region": "East Asia",
    "lat": -8.74,
    "lng": 115.52,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "냉수 용승",
    "avg_water_temp_c": 22,
    "wetsuit_mm": 5,
    "best_months": [
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "몰라몰라(개복치)"
    ],
    "description": "누사페니다 몰라몰라 집중 시즌. 크리스탈 베이와 함께 필수."
  },
  {
    "id": 176,
    "rank": 176,
    "name": "Penghu Archipelago",
    "location": "Penghu, Taiwan, Taiwan",
    "country": "Taiwan",
    "region": "East Asia",
    "lat": 23.57,
    "lng": 119.57,
    "difficulty": 2,
    "min_logs": 10,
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
      "reef"
    ],
    "notable_species": [
      "리프피시",
      "산호",
      "문어"
    ],
    "description": "타이완 해협 제도. 해류가 만드는 풍부한 영양 생태계."
  },
  {
    "id": 177,
    "rank": 177,
    "name": "Ulleungdo Rock Wall",
    "location": "Ulleungdo Island, South Korea",
    "country": "South Korea",
    "region": "East Asia",
    "lat": 37.5,
    "lng": 130.87,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "냉수, 파도",
    "avg_water_temp_c": 14,
    "wetsuit_mm": 7,
    "best_months": [
      7,
      8,
      9
    ],
    "dive_type": [
      "wall"
    ],
    "notable_species": [
      "대형 놀래기",
      "우럭",
      "해삼"
    ],
    "description": "울릉도 수중 현무암 절벽. 한국 동해 최고 시야."
  },
  {
    "id": 178,
    "rank": 178,
    "name": "Dokdo Waters",
    "location": "Dokdo, East Sea, South Korea",
    "country": "South Korea",
    "region": "East Asia",
    "lat": 37.24,
    "lng": 131.86,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "외해 파도, 냉수",
    "avg_water_temp_c": 14,
    "wetsuit_mm": 7,
    "best_months": [
      7,
      8,
      9
    ],
    "dive_type": [
      "open water",
      "wall"
    ],
    "notable_species": [
      "물개",
      "대형 어류",
      "해삼"
    ],
    "description": "독도 인근 해역. 물개 서식. 허가·기상 조건 까다롭지만 원시 생태계."
  },
  {
    "id": 179,
    "rank": 179,
    "name": "Amami Oshima",
    "location": "Amami, Kagoshima, Japan",
    "country": "Japan",
    "region": "East Asia",
    "lat": 28.37,
    "lng": 129.5,
    "difficulty": 2,
    "min_logs": 10,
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
      "reef",
      "mangrove"
    ],
    "notable_species": [
      "리프피시",
      "맹그로브 생물"
    ],
    "description": "아마미 오시마. 유네스코 자연유산. 맹그로브 수중 탐험."
  },
  {
    "id": 180,
    "rank": 180,
    "name": "Jeju Hwasun Port Wall",
    "location": "Jeju Island, South Korea",
    "country": "South Korea",
    "region": "East Asia",
    "lat": 33.24,
    "lng": 126.47,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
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
      "wall",
      "macro"
    ],
    "notable_species": [
      "부채산호",
      "해마",
      "갯민숭달팽이"
    ],
    "description": "제주 화순항 수중 월. 부채산호 군락지."
  },
  {
    "id": 181,
    "rank": 181,
    "name": "Sha'ab Abu Nuhas Wrecks",
    "location": "Northern Red Sea, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 27.58,
    "lng": 33.92,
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
      "리프피시"
    ],
    "description": "홍해 최고 다중 렉 포인트. 4개 난파선이 한 리프에 집결."
  },
  {
    "id": 182,
    "rank": 182,
    "name": "Zabargad Island",
    "location": "Southern Red Sea, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 23.61,
    "lng": 36.2,
    "difficulty": 3,
    "min_logs": 25,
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
      "해머헤드",
      "귀상어",
      "만타레이"
    ],
    "description": "홍해 최남단 외해 섬. 대형 상어 집결. 리브어보드 전용."
  },
  {
    "id": 183,
    "rank": 183,
    "name": "Rocky Island",
    "location": "Southern Red Sea, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 23.98,
    "lng": 35.7,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "강한 조류",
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
      "drift"
    ],
    "notable_species": [
      "귀상어",
      "실버팁상어",
      "오셔닉화이트팁"
    ],
    "description": "홍해 외해 바위섬. 대형 상어 집결지."
  },
  {
    "id": 184,
    "rank": 184,
    "name": "Fury Shoals",
    "location": "Southern Red Sea, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 24.05,
    "lng": 35.47,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "없음",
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
      "reef"
    ],
    "notable_species": [
      "돌고래",
      "바다거북",
      "만타레이"
    ],
    "description": "홍해 최고 산호 다양성 지역 중 하나. 퓨리 숄스 리프 단지."
  },
  {
    "id": 185,
    "rank": 185,
    "name": "Abu Dabab",
    "location": "Marsa Alam, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 25.05,
    "lng": 34.92,
    "difficulty": 1,
    "min_logs": 0,
    "special_experience": "없음",
    "avg_water_temp_c": 25,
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
      "reef",
      "shore"
    ],
    "notable_species": [
      "듀공(상주)",
      "거북",
      "리프피시"
    ],
    "description": "세계에서 가장 쉽게 듀공을 볼 수 있는 포인트. 모래 해초 지대."
  },
  {
    "id": 186,
    "rank": 186,
    "name": "Marsa Shona",
    "location": "Marsa Alam, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 25.04,
    "lng": 34.91,
    "difficulty": 1,
    "min_logs": 0,
    "special_experience": "없음",
    "avg_water_temp_c": 25,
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
      "reef",
      "shore"
    ],
    "notable_species": [
      "듀공",
      "거북",
      "독수리가오리"
    ],
    "description": "마르사 알람 해변 접근 다이빙. 듀공 + 거북 복합 서식지."
  },
  {
    "id": 187,
    "rank": 187,
    "name": "Hamata Islands",
    "location": "Southern Egypt, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 23.62,
    "lng": 36.3,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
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
      "reef"
    ],
    "notable_species": [
      "만타레이",
      "돌핀",
      "산호"
    ],
    "description": "하마타 제도. 홍해 최남단 접근 가능 포인트."
  },
  {
    "id": 188,
    "rank": 188,
    "name": "Numidia Wreck",
    "location": "Big Brother, Egypt, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 26.58,
    "lng": 34.87,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "딥 렉, 조류",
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
      "wreck",
      "wall"
    ],
    "notable_species": [
      "귀상어",
      "실버팁상어"
    ],
    "description": "빅 브라더 섬 누미디아 렉. 1901년 침몰. 산호 완전 피복."
  },
  {
    "id": 189,
    "rank": 189,
    "name": "Aida Wreck - Little Brother",
    "location": "Egyptian Red Sea, Egypt",
    "country": "Egypt",
    "region": "Red Sea",
    "lat": 26.3,
    "lng": 34.85,
    "difficulty": 4,
    "min_logs": 50,
    "special_experience": "딥, 강한 조류",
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
      "wreck",
      "wall"
    ],
    "notable_species": [
      "귀상어",
      "오셔닉화이트팁",
      "해머헤드"
    ],
    "description": "리틀 브라더 섬 아이다 렉. 빅 브라더와 리브어보드 세트."
  },
  {
    "id": 190,
    "rank": 190,
    "name": "Sanganeb Lighthouse",
    "location": "Sudan, Sudan",
    "country": "Sudan",
    "region": "Red Sea",
    "lat": 19.74,
    "lng": 37.43,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "조류",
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
      "reef",
      "wall"
    ],
    "notable_species": [
      "귀상어",
      "해머헤드",
      "만타레이"
    ],
    "description": "수단 산가네브 리프. 쿠스토 빌리지 있던 역사적 포인트."
  },
  {
    "id": 191,
    "rank": 191,
    "name": "Aqaba Japanese Garden",
    "location": "Aqaba, Jordan",
    "country": "Jordan",
    "region": "Red Sea",
    "lat": 29.51,
    "lng": 35.0,
    "difficulty": 1,
    "min_logs": 0,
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
      "reef",
      "shore"
    ],
    "notable_species": [
      "누디브랜치",
      "리프피시",
      "나폴레옹래스"
    ],
    "description": "요르단 아카바 최고 포인트. 풍부한 산호 정원."
  },
  {
    "id": 192,
    "rank": 192,
    "name": "Gulf of Aqaba Cedar Pride Wreck",
    "location": "Aqaba, Jordan",
    "country": "Jordan",
    "region": "Red Sea",
    "lat": 29.5,
    "lng": 35.01,
    "difficulty": 2,
    "min_logs": 10,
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
      "wreck"
    ],
    "notable_species": [
      "리프피시",
      "산호 피복"
    ],
    "description": "요르단 시더 프라이드 렉. 1985년 의도적 침선."
  },
  {
    "id": 193,
    "rank": 193,
    "name": "Farasan Banks",
    "location": "Saudi Arabia Red Sea, Saudi Arabia",
    "country": "Saudi Arabia",
    "region": "Red Sea",
    "lat": 16.7,
    "lng": 41.8,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "리브어보드",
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
      "wall"
    ],
    "notable_species": [
      "귀상어",
      "만타레이",
      "산호"
    ],
    "description": "사우디 파라산 군도. 외국인 다이빙 제한 완화 중인 신규 오픈 지역."
  },
  {
    "id": 194,
    "rank": 194,
    "name": "Musandam Fjords",
    "location": "Musandam Peninsula, Oman",
    "country": "Oman",
    "region": "Red Sea",
    "lat": 26.3,
    "lng": 56.4,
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
      "fjord",
      "reef"
    ],
    "notable_species": [
      "귀상어",
      "고래상어",
      "돌고래"
    ],
    "description": "아라비아의 노르웨이. 피요르드 수중 탐험. 고래상어 정기 목격."
  },
  {
    "id": 195,
    "rank": 195,
    "name": "Daymaniyat Islands",
    "location": "Muscat, Oman",
    "country": "Oman",
    "region": "Red Sea",
    "lat": 23.8,
    "lng": 57.9,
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
      "거북",
      "고래상어(시즌)",
      "리프피시"
    ],
    "description": "오만 다이마니야트 제도. 오만 최고 다이빙. 거북 산란지."
  },
  {
    "id": 196,
    "rank": 196,
    "name": "Saba Marine Park",
    "location": "Saba Island, Netherlands Antilles",
    "country": "Netherlands Antilles",
    "region": "Caribbean",
    "lat": 17.63,
    "lng": -63.23,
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
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "wall",
      "pinnacle"
    ],
    "notable_species": [
      "너스상어",
      "고래상어(시즌)",
      "만타레이"
    ],
    "description": "사바 섬 화산 수중 절벽. 카리브 최고 월 중 하나."
  },
  {
    "id": 197,
    "rank": 197,
    "name": "Playa del Carmen C-58 Wreck",
    "location": "Quintana Roo, Mexico",
    "country": "Mexico",
    "region": "Caribbean",
    "lat": 20.63,
    "lng": -87.08,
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
      "리프피시",
      "바라쿠다",
      "너스상어"
    ],
    "description": "멕시코 C-58 소해함 렉. 얕고 조류 없어 초보자 최적."
  },
  {
    "id": 198,
    "rank": 198,
    "name": "Roatan West Bay Wall",
    "location": "Bay Islands, Honduras",
    "country": "Honduras",
    "region": "Caribbean",
    "lat": 16.32,
    "lng": -86.56,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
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
      "wall",
      "reef"
    ],
    "notable_species": [
      "독수리가오리",
      "리프상어",
      "거북"
    ],
    "description": "로아탄 서베이 월. 중미 두 번째 최대 산호초 인근."
  },
  {
    "id": 199,
    "rank": 199,
    "name": "Turks and Caicos Grace Bay",
    "location": "Providenciales, Turks and Caicos",
    "country": "Turks and Caicos",
    "region": "Caribbean",
    "lat": 21.83,
    "lng": -72.24,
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
      11,
      12
    ],
    "dive_type": [
      "wall",
      "reef"
    ],
    "notable_species": [
      "고래상어(시즌)",
      "돌고래",
      "리프상어"
    ],
    "description": "터크스 카이코스 최고 다이빙. 고래상어 + 돌고래 투어."
  },
  {
    "id": 200,
    "rank": 200,
    "name": "Bahamas Tiger Beach",
    "location": "Grand Bahama, Bahamas",
    "country": "Bahamas",
    "region": "Caribbean",
    "lat": 27.0,
    "lng": -78.9,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "상어 다이빙 경험",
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
      "sandbar",
      "shark"
    ],
    "notable_species": [
      "타이거샤크",
      "리프상어",
      "너스상어"
    ],
    "description": "세계 최고 타이거샤크 다이빙. 얕은 모래밭에서 4m 내외 접근."
  },
  {
    "id": 201,
    "rank": 201,
    "name": "Exuma Cays Shark Dive",
    "location": "Exumas, Bahamas, Bahamas",
    "country": "Bahamas",
    "region": "Caribbean",
    "lat": 24.1,
    "lng": -76.3,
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
      "shark"
    ],
    "notable_species": [
      "리프상어",
      "너스상어",
      "돌고래"
    ],
    "description": "바하마 엑수마 케이스. 상어 핸들링 역사적 장소."
  },
  {
    "id": 202,
    "rank": 202,
    "name": "Cuba Playa Santa Lucia",
    "location": "Camaguey, Cuba",
    "country": "Cuba",
    "region": "Caribbean",
    "lat": 21.63,
    "lng": -77.04,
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
      11,
      12
    ],
    "dive_type": [
      "reef",
      "shark"
    ],
    "notable_species": [
      "불상어 먹이다이빙",
      "산호"
    ],
    "description": "쿠바 불샤크 핸드피딩 다이빙. 독특한 경험. 윤리 여부 확인 후 방문."
  },
  {
    "id": 203,
    "rank": 203,
    "name": "St. Kitts River Taw Wreck",
    "location": "St. Kitts, St. Kitts and Nevis",
    "country": "St. Kitts and Nevis",
    "region": "Caribbean",
    "lat": 17.3,
    "lng": -62.73,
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
      "너스상어",
      "리프피시"
    ],
    "description": "세인트키츠 리버 토우 렉. 카리브 렉 다이빙 입문."
  },
  {
    "id": 204,
    "rank": 204,
    "name": "Grenada Bianca C Wreck",
    "location": "St. George's, Grenada",
    "country": "Grenada",
    "region": "Caribbean",
    "lat": 12.05,
    "lng": -61.72,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "렉 다이빙",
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
      "리프피시",
      "산호 피복",
      "거북"
    ],
    "description": "카리브의 타이타닉. 1961년 화재로 침몰한 이탈리아 여객선."
  },
  {
    "id": 205,
    "rank": 205,
    "name": "Belize Gladden Spit Whale Shark",
    "location": "Stann Creek, Belize",
    "country": "Belize",
    "region": "Caribbean",
    "lat": 16.48,
    "lng": -87.47,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      3,
      4,
      5,
      6
    ],
    "dive_type": [
      "open water"
    ],
    "notable_species": [
      "고래상어(산란 시즌)",
      "참치"
    ],
    "description": "벨리즈 글래든 스피트. 돔피시 산란기에 고래상어 집결 세계 최고 밀도."
  },
  {
    "id": 206,
    "rank": 206,
    "name": "Guadeloupe Pigeon Island",
    "location": "Pigeon Island, France",
    "country": "France",
    "region": "Caribbean",
    "lat": 16.19,
    "lng": -61.78,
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
      "reef"
    ],
    "notable_species": [
      "너스상어",
      "리프피시",
      "거북"
    ],
    "description": "쿠스토가 보호구역으로 지정. 산호 풍부. 프랑스 카리브 최고."
  },
  {
    "id": 207,
    "rank": 207,
    "name": "Aruba Antilla Wreck",
    "location": "Aruba, Netherlands Antilles",
    "country": "Netherlands Antilles",
    "region": "Caribbean",
    "lat": 12.6,
    "lng": -70.07,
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
      "바라쿠다",
      "그루퍼",
      "렉 산호"
    ],
    "description": "카리브 최대 렉. 400ft 독일 화물선. 아루바 다이빙 아이콘."
  },
  {
    "id": 208,
    "rank": 208,
    "name": "Bonaire Hilma Hooker Area",
    "location": "Bonaire, Netherlands Antilles",
    "country": "Netherlands Antilles",
    "region": "Caribbean",
    "lat": 12.06,
    "lng": -68.28,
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
      "reef",
      "shore"
    ],
    "notable_species": [
      "리프피시",
      "누디브랜치",
      "바다거북"
    ],
    "description": "보네르 해안 드라이브 다이빙. 렌터카+탱크로 혼자 포인트 이동."
  },
  {
    "id": 209,
    "rank": 209,
    "name": "Curacao Mushroom Forest",
    "location": "Curacao, Netherlands Antilles",
    "country": "Netherlands Antilles",
    "region": "Caribbean",
    "lat": 12.11,
    "lng": -68.94,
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
      "버섯 형태 산호",
      "리프피시",
      "거북"
    ],
    "description": "퀴라소 최고 포인트. 버섯 모양 산호 군락이 만드는 독특한 경관."
  },
  {
    "id": 210,
    "rank": 210,
    "name": "Trinidad & Tobago Speyside",
    "location": "Tobago, Trinidad and Tobago",
    "country": "Trinidad and Tobago",
    "region": "Caribbean",
    "lat": 11.3,
    "lng": -60.53,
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
      "reef",
      "drift"
    ],
    "notable_species": [
      "대형 만타레이",
      "리프피시",
      "상어"
    ],
    "description": "토바고 스페이사이드. 카리브 최대 만타레이 중 하나 정기 방문."
  },
  {
    "id": 211,
    "rank": 211,
    "name": "Puerto Rico La Parguera Wall",
    "location": "Lajas, USA",
    "country": "USA",
    "region": "Caribbean",
    "lat": 17.97,
    "lng": -67.05,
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
      11,
      12
    ],
    "dive_type": [
      "wall"
    ],
    "notable_species": [
      "리프상어",
      "독수리가오리",
      "거북"
    ],
    "description": "푸에르토리코 라 파르게라 월. 수직 절벽 + 카리브 산호."
  },
  {
    "id": 212,
    "rank": 212,
    "name": "USVI Buck Island",
    "location": "St. Croix, USA",
    "country": "USA",
    "region": "Caribbean",
    "lat": 17.79,
    "lng": -64.62,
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
      11,
      12
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "가오리",
      "리프피시",
      "거북"
    ],
    "description": "미국령 버진아일랜드 국립천연기념물. 수중 트레일 안내판 있음."
  },
  {
    "id": 213,
    "rank": 213,
    "name": "St. Lucia Anse Chastanet",
    "location": "Soufriere, St. Lucia",
    "country": "St. Lucia",
    "region": "Caribbean",
    "lat": 13.85,
    "lng": -61.07,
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
      "wall"
    ],
    "notable_species": [
      "리프피시",
      "산호",
      "너스상어"
    ],
    "description": "세인트루시아 피통 산 아래. 화산 리프."
  },
  {
    "id": 214,
    "rank": 214,
    "name": "Martinique Diamond Rock",
    "location": "Le Marin, France",
    "country": "France",
    "region": "Caribbean",
    "lat": 14.46,
    "lng": -61.03,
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
      11,
      12
    ],
    "dive_type": [
      "pinnacle"
    ],
    "notable_species": [
      "바라쿠다",
      "너스상어",
      "가오리"
    ],
    "description": "나폴레옹 시대 HMS 다이아몬드 록. 화산 핀나클 다이빙."
  },
  {
    "id": 215,
    "rank": 215,
    "name": "Barbados Carlisle Bay Wrecks",
    "location": "Bridgetown, Barbados",
    "country": "Barbados",
    "region": "Caribbean",
    "lat": 13.07,
    "lng": -59.62,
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
      "수중 조각 공원",
      "리프피시"
    ],
    "description": "바베이도스 6척 렉 + 수중 조각 공원. 카리브 렉 다이빙 허브."
  },
  {
    "id": 216,
    "rank": 216,
    "name": "Maldives South Ari Shark Atoll",
    "location": "South Ari Atoll, Maldives",
    "country": "Maldives",
    "region": "Indian Ocean",
    "lat": 3.35,
    "lng": 72.85,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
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
      "reef",
      "shark"
    ],
    "notable_species": [
      "고래상어(연중)",
      "귀상어",
      "만타레이"
    ],
    "description": "몰디브 고래상어 연중 목격 1위 구역."
  },
  {
    "id": 217,
    "rank": 217,
    "name": "Maldives Manta Point Baa Atoll",
    "location": "Baa Atoll, Maldives",
    "country": "Maldives",
    "region": "Indian Ocean",
    "lat": 5.0,
    "lng": 73.0,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 29,
    "wetsuit_mm": 3,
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
      "reef"
    ],
    "notable_species": [
      "만타레이 수백마리(시즌)"
    ],
    "description": "UNESCO 생물권. 5~11월 만타레이 군집 세계 최대 규모."
  },
  {
    "id": 218,
    "rank": 218,
    "name": "Maldives Fish Head (Mushimasmingali Thila)",
    "location": "North Ari Atoll, Maldives",
    "country": "Maldives",
    "region": "Indian Ocean",
    "lat": 4.17,
    "lng": 72.83,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "강한 조류",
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
      "thila"
    ],
    "notable_species": [
      "그레이리프상어",
      "화이트팁상어",
      "이글레이"
    ],
    "description": "몰디브 최고 상어 쓸라. 강한 조류 속 상어 집결."
  },
  {
    "id": 219,
    "rank": 219,
    "name": "Maldives Lankan Manta Point",
    "location": "North Male Atoll, Maldives",
    "country": "Maldives",
    "region": "Indian Ocean",
    "lat": 4.27,
    "lng": 73.56,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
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
      "reef"
    ],
    "notable_species": [
      "만타레이",
      "리프상어"
    ],
    "description": "말레 환초 최고 만타레이 클리닝. 리조트 데이 트립 가능."
  },
  {
    "id": 220,
    "rank": 220,
    "name": "Seychelles Alphonse Atoll",
    "location": "Outer Islands, Seychelles",
    "country": "Seychelles",
    "region": "Indian Ocean",
    "lat": -7.05,
    "lng": 52.83,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "리브어보드",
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
      "reef",
      "atoll"
    ],
    "notable_species": [
      "상어",
      "리프피시",
      "거북"
    ],
    "description": "세이셸 알폰스 환초. 알다브라 가는 루트의 핵심 포인트."
  },
  {
    "id": 221,
    "rank": 221,
    "name": "Seychelles Cosmoledo Atoll",
    "location": "Outer Islands, Seychelles",
    "country": "Seychelles",
    "region": "Indian Ocean",
    "lat": -9.71,
    "lng": 47.57,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "리브어보드",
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
      "atoll",
      "reef"
    ],
    "notable_species": [
      "귀상어",
      "리프상어",
      "자이언트트레발리"
    ],
    "description": "세이셸 코스모레도. 낚시 겸 다이빙 리브어보드 전용."
  },
  {
    "id": 222,
    "rank": 222,
    "name": "Reunion Island Shark Diving",
    "location": "Saint-Gilles, France",
    "country": "France",
    "region": "Indian Ocean",
    "lat": -21.05,
    "lng": 55.22,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "상어 경험",
    "avg_water_temp_c": 25,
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
      "reef",
      "shark"
    ],
    "notable_species": [
      "불샤크",
      "타이거샤크",
      "화이트팁"
    ],
    "description": "레위니옹 섬. 상어 다이빙 논란 지역이나 관리형 투어 운영 중."
  },
  {
    "id": 223,
    "rank": 223,
    "name": "Mayotte Lagoon",
    "location": "Mayotte, France",
    "country": "France",
    "region": "Indian Ocean",
    "lat": -12.82,
    "lng": 45.17,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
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
      "lagoon",
      "reef"
    ],
    "notable_species": [
      "혹등고래(시즌)",
      "거북",
      "만타레이"
    ],
    "description": "마요트 석호. 세계 최대 석호 중 하나. 혹등고래 산란지."
  },
  {
    "id": 224,
    "rank": 224,
    "name": "Sri Lanka Whale Shark",
    "location": "Kalpitiya, Sri Lanka",
    "country": "Sri Lanka",
    "region": "Indian Ocean",
    "lat": 8.23,
    "lng": 79.77,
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
      11,
      12
    ],
    "dive_type": [
      "open water",
      "reef"
    ],
    "notable_species": [
      "고래상어",
      "스피너돌핀",
      "리프피시"
    ],
    "description": "스리랑카 칼피티야. 고래상어 + 스피너돌핀 스위밍."
  },
  {
    "id": 225,
    "rank": 225,
    "name": "Andaman Islands Havelock",
    "location": "Andaman Islands, India",
    "country": "India",
    "region": "Indian Ocean",
    "lat": 11.97,
    "lng": 93.0,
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
      10,
      11,
      12
    ],
    "dive_type": [
      "reef",
      "wall"
    ],
    "notable_species": [
      "만타레이",
      "귀상어",
      "리프피시"
    ],
    "description": "안다만 해블록 섬. 인도 최고 다이빙. 원시 산호와 빅피시."
  },
  {
    "id": 226,
    "rank": 226,
    "name": "Lakshadweep Islands",
    "location": "Agatti Island, India",
    "country": "India",
    "region": "Indian Ocean",
    "lat": 10.85,
    "lng": 72.19,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "입도 허가",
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
      "atoll",
      "reef"
    ],
    "notable_species": [
      "만타레이",
      "귀상어",
      "거북"
    ],
    "description": "인도 락샤드위프 환초. 허가 필요. 원시 산호 생태계."
  },
  {
    "id": 227,
    "rank": 227,
    "name": "Madagascar Nosy Be",
    "location": "Nosy Be, Madagascar",
    "country": "Madagascar",
    "region": "Indian Ocean",
    "lat": -13.33,
    "lng": 48.27,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "고래상어(시즌)",
      "혹등고래",
      "리프피시"
    ],
    "description": "마다가스카르 노시베. 고래상어(9~12월) + 혹등고래(7~9월)."
  },
  {
    "id": 228,
    "rank": 228,
    "name": "Pemba Island",
    "location": "Zanzibar Archipelago, Tanzania",
    "country": "Tanzania",
    "region": "Indian Ocean",
    "lat": -5.0,
    "lng": 39.8,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "조류",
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
      "wall",
      "reef"
    ],
    "notable_species": [
      "귀상어",
      "화이트팁상어",
      "만타레이"
    ],
    "description": "잔지바르 북쪽 펨바 섬. 잔지바르보다 원시적이고 조류 강함."
  },
  {
    "id": 229,
    "rank": 229,
    "name": "Tofo Whale Shark & Manta",
    "location": "Tofo, Mozambique, Mozambique",
    "country": "Mozambique",
    "region": "Indian Ocean",
    "lat": -23.86,
    "lng": 35.54,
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
      "open water"
    ],
    "notable_species": [
      "고래상어",
      "만타레이(수백마리)"
    ],
    "description": "토포 해변. 세계 최고 밀도 만타+고래상어 다이빙 비치."
  },
  {
    "id": 230,
    "rank": 230,
    "name": "Ponta do Ouro",
    "location": "Mozambique, Mozambique",
    "country": "Mozambique",
    "region": "Indian Ocean",
    "lat": -26.86,
    "lng": 32.89,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "조류",
    "avg_water_temp_c": 23,
    "wetsuit_mm": 5,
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
      "reef",
      "shark"
    ],
    "notable_species": [
      "돌고래(수영)",
      "리프상어",
      "만타레이"
    ],
    "description": "모잠비크 남단. 돌고래 스위밍 + 리프 다이빙."
  },
  {
    "id": 231,
    "rank": 231,
    "name": "Kenya Watamu Marine Park",
    "location": "Watamu, Kenya",
    "country": "Kenya",
    "region": "Indian Ocean",
    "lat": -3.36,
    "lng": 40.01,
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
      "거북",
      "리프피시",
      "고래상어(시즌)"
    ],
    "description": "케냐 와타무 해양공원. 고래상어 12~3월 시즌."
  },
  {
    "id": 232,
    "rank": 232,
    "name": "Cocos Keeling Atoll",
    "location": "Cocos Islands, Australia",
    "country": "Australia",
    "region": "Indian Ocean",
    "lat": -12.1,
    "lng": 96.87,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "리브어보드",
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
      "atoll",
      "reef"
    ],
    "notable_species": [
      "귀상어",
      "만타레이",
      "리프피시"
    ],
    "description": "인도양 코코스 킬링 환초. 오스트레일리아령. 원시 생태계."
  },
  {
    "id": 233,
    "rank": 233,
    "name": "Mozambique Channel Whale Highway",
    "location": "Bazaruto Archipelago, Mozambique",
    "country": "Mozambique",
    "region": "Indian Ocean",
    "lat": -21.5,
    "lng": 35.45,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "없음",
    "avg_water_temp_c": 25,
    "wetsuit_mm": 3,
    "best_months": [
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "open water"
    ],
    "notable_species": [
      "혹등고래",
      "듀공",
      "만타레이"
    ],
    "description": "바자루토 제도. 듀공 인도양 최대 서식지 + 혹등고래 회유 루트."
  },
  {
    "id": 234,
    "rank": 234,
    "name": "Oman Hallaniyat Islands",
    "location": "Dhofar, Oman",
    "country": "Oman",
    "region": "Indian Ocean",
    "lat": 17.5,
    "lng": 56.0,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "리브어보드",
    "avg_water_temp_c": 25,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      2,
      3,
      4,
      9,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef",
      "wall"
    ],
    "notable_species": [
      "고래상어",
      "귀상어",
      "돌핀"
    ],
    "description": "오만 할라니야트 제도. 소말리 해류 영양 풍부. 빅피시 집결."
  },
  {
    "id": 235,
    "rank": 235,
    "name": "Chagos Archipelago",
    "location": "British Indian Ocean Territory, UK",
    "country": "UK",
    "region": "Indian Ocean",
    "lat": -6.0,
    "lng": 71.5,
    "difficulty": 5,
    "min_logs": 100,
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
      "atoll",
      "reef"
    ],
    "notable_species": [
      "귀상어",
      "만타레이",
      "고래상어"
    ],
    "description": "세계 최대 해양보호구역 내 원시 산호. 허가 극도 제한."
  },
  {
    "id": 236,
    "rank": 236,
    "name": "Malta Inland Sea Tunnel",
    "location": "Dwejra, Gozo, Malta",
    "country": "Malta",
    "region": "Mediterranean",
    "lat": 36.05,
    "lng": 14.19,
    "difficulty": 2,
    "min_logs": 10,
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
      "cave",
      "tunnel"
    ],
    "notable_species": [
      "문어",
      "씨브림",
      "누디브랜치"
    ],
    "description": "고조 섬 내해 터널. 바위 터널로 외해 연결. 사진 명소."
  },
  {
    "id": 237,
    "rank": 237,
    "name": "Malta Azure Window (Post-2017)",
    "location": "Dwejra, Gozo, Malta",
    "country": "Malta",
    "region": "Mediterranean",
    "lat": 36.05,
    "lng": 14.19,
    "difficulty": 2,
    "min_logs": 10,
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
      "rubble"
    ],
    "notable_species": [
      "문어",
      "씨브림",
      "리프피시"
    ],
    "description": "2017년 붕괴 후 잔해가 인공리프로 변신. 지층 관찰 명소."
  },
  {
    "id": 238,
    "rank": 238,
    "name": "Malta Um El Faroud Wreck",
    "location": "Wied iz-Zurrieq, Malta",
    "country": "Malta",
    "region": "Mediterranean",
    "lat": 35.81,
    "lng": 14.45,
    "difficulty": 2,
    "min_logs": 10,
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
      "wreck"
    ],
    "notable_species": [
      "문어",
      "바라쿠다",
      "씨브림"
    ],
    "description": "몰타 움엘파루드 렉. 1990년 폭발로 침몰한 리비아 유조선."
  },
  {
    "id": 239,
    "rank": 239,
    "name": "Croatia Vis Island Cave",
    "location": "Vis Island, Croatia",
    "country": "Croatia",
    "region": "Mediterranean",
    "lat": 43.05,
    "lng": 16.15,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 18,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "cave",
      "reef"
    ],
    "notable_species": [
      "그루퍼",
      "문어",
      "누디브랜치"
    ],
    "description": "비스 섬 동굴 다이빙. 지중해 최고 투명도."
  },
  {
    "id": 240,
    "rank": 240,
    "name": "Croatia Kornati Wall",
    "location": "Kornati National Park, Croatia",
    "country": "Croatia",
    "region": "Mediterranean",
    "lat": 43.85,
    "lng": 15.35,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 18,
    "wetsuit_mm": 7,
    "best_months": [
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
      "그루퍼",
      "문어",
      "거대 조개"
    ],
    "description": "코르나티 국립공원 수직 절벽. 아드리아해 최고 지중해 생물."
  },
  {
    "id": 241,
    "rank": 241,
    "name": "Greece Alonissos Marine Park",
    "location": "Alonissos, Greece",
    "country": "Greece",
    "region": "Mediterranean",
    "lat": 39.16,
    "lng": 23.85,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 19,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "지중해 수도사 물범",
      "그루퍼",
      "리프피시"
    ],
    "description": "그리스 최대 해양공원. 지중해 물범 관찰 그리스 최고 기회."
  },
  {
    "id": 242,
    "rank": 242,
    "name": "Greece Santorini Submerged Caldera",
    "location": "Santorini, Greece",
    "country": "Greece",
    "region": "Mediterranean",
    "lat": 36.4,
    "lng": 25.4,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "없음",
    "avg_water_temp_c": 19,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "caldera"
    ],
    "notable_species": [
      "열수 분출공",
      "리프피시",
      "문어"
    ],
    "description": "산토리니 화산 분화구 수중. 따뜻한 열수 + 독특한 지형."
  },
  {
    "id": 243,
    "rank": 243,
    "name": "Turkey Bodrum Wrecks",
    "location": "Bodrum, Turkey",
    "country": "Turkey",
    "region": "Mediterranean",
    "lat": 37.03,
    "lng": 27.43,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 19,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "wreck",
      "reef"
    ],
    "notable_species": [
      "문어",
      "씨브림",
      "리프피시"
    ],
    "description": "보드룸 고대 난파선 다이빙. 그리스·비잔틴·오스만 유물."
  },
  {
    "id": 244,
    "rank": 244,
    "name": "Turkey Kaş Arch",
    "location": "Kas, Turkey",
    "country": "Turkey",
    "region": "Mediterranean",
    "lat": 36.2,
    "lng": 29.64,
    "difficulty": 2,
    "min_logs": 10,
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
      "arch",
      "reef"
    ],
    "notable_species": [
      "바라쿠다",
      "참치",
      "그루퍼"
    ],
    "description": "터키 카쉬 아치. 지중해 최고 아치 다이빙."
  },
  {
    "id": 245,
    "rank": 245,
    "name": "Italy Ustica Island",
    "location": "Sicily, Italy",
    "country": "Italy",
    "region": "Mediterranean",
    "lat": 38.71,
    "lng": 13.18,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 19,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "reef",
      "wall"
    ],
    "notable_species": [
      "그루퍼",
      "참치",
      "문어"
    ],
    "description": "이탈리아 최고 다이빙 섬. 지중해 해양보호구역."
  },
  {
    "id": 246,
    "rank": 246,
    "name": "Italy Ponza Island",
    "location": "Lazio, Italy",
    "country": "Italy",
    "region": "Mediterranean",
    "lat": 40.89,
    "lng": 12.96,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 19,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "cave",
      "reef"
    ],
    "notable_species": [
      "그루퍼",
      "문어",
      "씨브림"
    ],
    "description": "이탈리아 폰자 섬. 화산 동굴과 아치. 로마 인근."
  },
  {
    "id": 247,
    "rank": 247,
    "name": "Spain Islas Medas",
    "location": "Costa Brava, Catalonia, Spain",
    "country": "Spain",
    "region": "Mediterranean",
    "lat": 42.05,
    "lng": 3.21,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 17,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "그루퍼(대형)",
      "문어",
      "누디브랜치"
    ],
    "description": "스페인 메다 군도 해양보호구역. 그루퍼 개체수 지중해 최다."
  },
  {
    "id": 248,
    "rank": 248,
    "name": "Spain El Hierro Mar de las Calmas",
    "location": "El Hierro, Canary Islands, Spain",
    "country": "Spain",
    "region": "Mediterranean",
    "lat": 27.74,
    "lng": -18.0,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 21,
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
      "reef",
      "volcanic"
    ],
    "notable_species": [
      "리프피시",
      "거북",
      "대형 그루퍼"
    ],
    "description": "카나리아 제도 엘이에로. UNESCO 생물권. 화산 용암 지형."
  },
  {
    "id": 249,
    "rank": 249,
    "name": "Spain Lanzarote Museo Atlantico",
    "location": "Lanzarote, Canary Islands, Spain",
    "country": "Spain",
    "region": "Mediterranean",
    "lat": 28.92,
    "lng": -13.69,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 21,
    "wetsuit_mm": 7,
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
      "museum"
    ],
    "notable_species": [
      "수중 조각상 300개",
      "리프피시"
    ],
    "description": "세계 최초 수중 현대 미술관. 450개 시멘트 조각상 설치."
  },
  {
    "id": 250,
    "rank": 250,
    "name": "France Nice Corsair Wreck",
    "location": "Nice, France",
    "country": "France",
    "region": "Mediterranean",
    "lat": 43.69,
    "lng": 7.27,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 17,
    "wetsuit_mm": 7,
    "best_months": [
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
      "씨브림",
      "문어",
      "누디브랜치"
    ],
    "description": "니스 근처 2차 대전 침몰 미국 폭격기. 도심 접근 렉."
  },
  {
    "id": 251,
    "rank": 251,
    "name": "France Riou Archipelago",
    "location": "Marseille, France",
    "country": "France",
    "region": "Mediterranean",
    "lat": 43.16,
    "lng": 5.35,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 17,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "reef",
      "wall"
    ],
    "notable_species": [
      "그루퍼",
      "씨브림",
      "문어"
    ],
    "description": "마르세유 리우 군도. 칼랑크 국립공원. 수중 석회암 지형."
  },
  {
    "id": 252,
    "rank": 252,
    "name": "Portugal Azores Blue Shark",
    "location": "Faial, Azores, Portugal",
    "country": "Portugal",
    "region": "Mediterranean",
    "lat": 38.58,
    "lng": -28.72,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "오픈워터",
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
      "open water",
      "blue water"
    ],
    "notable_species": [
      "청상어",
      "밍크고래",
      "돌고래"
    ],
    "description": "아조레스 블루워터 다이빙. 청상어와 오픈워터에서 대면."
  },
  {
    "id": 253,
    "rank": 253,
    "name": "Portugal Azores Princess Alice Bank",
    "location": "Azores, Portugal",
    "country": "Portugal",
    "region": "Mediterranean",
    "lat": 37.0,
    "lng": -29.15,
    "difficulty": 5,
    "min_logs": 75,
    "special_experience": "리브어보드, 강한 조류",
    "avg_water_temp_c": 19,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "seamount"
    ],
    "notable_species": [
      "귀상어",
      "만타레이",
      "고래상어"
    ],
    "description": "아조레스 해저 산. 대서양 귀상어 군집 세계 최고."
  },
  {
    "id": 254,
    "rank": 254,
    "name": "Tunisia La Galite Archipelago",
    "location": "Bizerte, Tunisia",
    "country": "Tunisia",
    "region": "Mediterranean",
    "lat": 37.51,
    "lng": 8.9,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "리브어보드",
    "avg_water_temp_c": 18,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "reef",
      "wall"
    ],
    "notable_species": [
      "지중해 물범",
      "그루퍼",
      "씨브림"
    ],
    "description": "튀니지 라 갈리트. 지중해 수도사 물범 관찰 핵심 지역."
  },
  {
    "id": 255,
    "rank": 255,
    "name": "Albania Sazan Island",
    "location": "Vlore Bay, Albania",
    "country": "Albania",
    "region": "Mediterranean",
    "lat": 40.49,
    "lng": 19.28,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "허가 필요",
    "avg_water_temp_c": 17,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "wreck",
      "reef"
    ],
    "notable_species": [
      "이탈리아 군함",
      "문어",
      "씨브림"
    ],
    "description": "알바니아 사잔 섬. 이탈리아 전쟁 침몰함. 비밀스러운 다이빙 성지."
  },
  {
    "id": 256,
    "rank": 256,
    "name": "Egypt Alexandria Ancient Harbor",
    "location": "Alexandria, Egypt",
    "country": "Egypt",
    "region": "Mediterranean",
    "lat": 31.2,
    "lng": 29.92,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 19,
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
      "archaeological"
    ],
    "notable_species": [
      "고대 그리스 유물",
      "리프피시"
    ],
    "description": "알렉산드리아 수중 고고학. 클레오파트라 궁전 잔해. 허가 필요."
  },
  {
    "id": 257,
    "rank": 257,
    "name": "Morocco Atlantic Iles Purpuraires",
    "location": "Essaouira, Morocco",
    "country": "Morocco",
    "region": "Mediterranean",
    "lat": 31.51,
    "lng": -9.8,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 18,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "그루퍼",
      "문어",
      "씨브림"
    ],
    "description": "모로코 에사우이라 앞바다. 대서양 차가운 리프."
  },
  {
    "id": 258,
    "rank": 258,
    "name": "Libya Lepcis Magna Underwater",
    "location": "Khoms, Libya",
    "country": "Libya",
    "region": "Mediterranean",
    "lat": 32.63,
    "lng": 14.3,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음(정치 상황 확인)",
    "avg_water_temp_c": 20,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "archaeological"
    ],
    "notable_species": [
      "로마 유물",
      "리프피시"
    ],
    "description": "레프시스 마그나 수중 로마 항구. 정치 상황 안정 시 방문."
  },
  {
    "id": 259,
    "rank": 259,
    "name": "Israel Caesarea Maritima Underwater",
    "location": "Caesarea, Israel",
    "country": "Israel",
    "region": "Mediterranean",
    "lat": 32.49,
    "lng": 34.89,
    "difficulty": 2,
    "min_logs": 10,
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
      "archaeological"
    ],
    "notable_species": [
      "로마 항구 유물",
      "리프피시"
    ],
    "description": "카이사리아 수중 로마 항구. 헤롯왕 건설. 수중 고고학."
  },
  {
    "id": 260,
    "rank": 260,
    "name": "Lebanon Tyre Ancient Harbor",
    "location": "Tyre, Lebanon",
    "country": "Lebanon",
    "region": "Mediterranean",
    "lat": 33.28,
    "lng": 35.2,
    "difficulty": 2,
    "min_logs": 10,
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
      "archaeological"
    ],
    "notable_species": [
      "페니키아 유물",
      "리프피시"
    ],
    "description": "페니키아 티레 항구 유적 수중 탐험. 3000년 역사의 닻과 기둥."
  },
  {
    "id": 261,
    "rank": 261,
    "name": "Norway Alesund Fjord",
    "location": "Alesund, Norway",
    "country": "Norway",
    "region": "Europe",
    "lat": 62.47,
    "lng": 6.15,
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
      "fjord",
      "cold water"
    ],
    "notable_species": [
      "대구",
      "킹크랩",
      "해마"
    ],
    "description": "노르웨이 오슬로 인근 피요르드. 냉수 마크로 다이빙."
  },
  {
    "id": 262,
    "rank": 262,
    "name": "Norway Sognefjord Wreck",
    "location": "Sognefjord, Norway",
    "country": "Norway",
    "region": "Europe",
    "lat": 61.0,
    "lng": 6.5,
    "difficulty": 3,
    "min_logs": 25,
    "special_experience": "드라이슈트",
    "avg_water_temp_c": 7,
    "wetsuit_mm": 0,
    "best_months": [
      5,
      6,
      7,
      8,
      9
    ],
    "dive_type": [
      "wreck",
      "fjord"
    ],
    "notable_species": [
      "대형 연어",
      "킹크랩",
      "해파리"
    ],
    "description": "숭네 피요르드 수중. 2차 대전 독일 잠수함 잔해."
  },
  {
    "id": 263,
    "rank": 263,
    "name": "Sweden Raaö Wreck",
    "location": "Gothenburg, Sweden",
    "country": "Sweden",
    "region": "Europe",
    "lat": 57.7,
    "lng": 11.8,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "드라이슈트",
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
      "링피시",
      "씰"
    ],
    "description": "스웨덴 예테보리 근처 2차 대전 렉."
  },
  {
    "id": 264,
    "rank": 264,
    "name": "Finland Archipelago National Park",
    "location": "Southwestern Finland, Finland",
    "country": "Finland",
    "region": "Europe",
    "lat": 59.85,
    "lng": 21.5,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "드라이슈트",
    "avg_water_temp_c": 6,
    "wetsuit_mm": 0,
    "best_months": [
      6,
      7,
      8,
      9
    ],
    "dive_type": [
      "wreck",
      "freshwater"
    ],
    "notable_species": [
      "파이크",
      "퍼치",
      "역사 선박"
    ],
    "description": "핀란드 군도. 발트해 수중 고고학. 목선 수백 년 보존."
  },
  {
    "id": 265,
    "rank": 265,
    "name": "Denmark Kattegat Seahorse",
    "location": "Jutland, Denmark",
    "country": "Denmark",
    "region": "Europe",
    "lat": 56.5,
    "lng": 10.5,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "드라이슈트",
    "avg_water_temp_c": 10,
    "wetsuit_mm": 0,
    "best_months": [
      6,
      7,
      8,
      9
    ],
    "dive_type": [
      "reef",
      "macro"
    ],
    "notable_species": [
      "해마",
      "가자미",
      "씰"
    ],
    "description": "덴마크 카테가트 해협. 유럽 해마 관찰 핵심 지역."
  },
  {
    "id": 266,
    "rank": 266,
    "name": "Netherlands Zeeland Wrecks",
    "location": "Zeeland, Netherlands",
    "country": "Netherlands",
    "region": "Europe",
    "lat": 51.5,
    "lng": 3.7,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "드라이슈트",
    "avg_water_temp_c": 10,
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
      "씰",
      "2차 대전 렉"
    ],
    "description": "네덜란드 질란트 렉 다이빙. 씰과 2차 대전 난파선."
  },
  {
    "id": 267,
    "rank": 267,
    "name": "Belgium Spiegel van de Zee",
    "location": "Nieuwpoort, Belgium",
    "country": "Belgium",
    "region": "Europe",
    "lat": 51.14,
    "lng": 2.76,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "드라이슈트",
    "avg_water_temp_c": 10,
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
      "1차 대전 렉",
      "씰"
    ],
    "description": "벨기에 니우포르트 1차 대전 난파선. 북해 역사 렉."
  },
  {
    "id": 268,
    "rank": 268,
    "name": "Germany Stralsund Wrecks",
    "location": "Stralsund, Germany",
    "country": "Germany",
    "region": "Europe",
    "lat": 54.31,
    "lng": 13.09,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "드라이슈트",
    "avg_water_temp_c": 8,
    "wetsuit_mm": 0,
    "best_months": [
      6,
      7,
      8,
      9
    ],
    "dive_type": [
      "wreck"
    ],
    "notable_species": [
      "발트해 리프피시",
      "역사 선박"
    ],
    "description": "독일 슈트랄준트. 발트해 한자 동맹 시대 선박 잔해."
  },
  {
    "id": 269,
    "rank": 269,
    "name": "UK St Abbs Marine Reserve",
    "location": "Scottish Borders, UK",
    "country": "UK",
    "region": "Europe",
    "lat": 55.9,
    "lng": -2.14,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "냉수, 드라이슈트",
    "avg_water_temp_c": 9,
    "wetsuit_mm": 0,
    "best_months": [
      5,
      6,
      7,
      8,
      9
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "씰",
      "넙치",
      "문어",
      "누디브랜치"
    ],
    "description": "스코틀랜드 성 압스 해양보호구역. 영국 최고 콜드워터 리프 다이빙."
  },
  {
    "id": 270,
    "rank": 270,
    "name": "UK Lundy Island",
    "location": "Devon, UK",
    "country": "UK",
    "region": "Europe",
    "lat": 51.18,
    "lng": -4.65,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "냉수",
    "avg_water_temp_c": 12,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "씰",
      "킹크랩",
      "누디브랜치"
    ],
    "description": "영국 런디 섬 해양보호구역. 회색 씰 떼와 함께 다이빙."
  },
  {
    "id": 271,
    "rank": 271,
    "name": "Ireland Malin Head",
    "location": "Donegal, Ireland",
    "country": "Ireland",
    "region": "Europe",
    "lat": 55.38,
    "lng": -7.4,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "드라이슈트, 조류",
    "avg_water_temp_c": 10,
    "wetsuit_mm": 0,
    "best_months": [
      5,
      6,
      7,
      8,
      9
    ],
    "dive_type": [
      "wall",
      "reef"
    ],
    "notable_species": [
      "바사킹상어(시즌)",
      "씰",
      "누디브랜치"
    ],
    "description": "아일랜드 최북단. 바사킹상어(6~9월) 세계 최고 목격 확률."
  },
  {
    "id": 272,
    "rank": 272,
    "name": "Iceland Silfra Snorkeling",
    "location": "Thingvellir, Iceland",
    "country": "Iceland",
    "region": "Europe",
    "lat": 64.255,
    "lng": -21.1,
    "difficulty": 2,
    "min_logs": 0,
    "special_experience": "드라이슈트 권장",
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
      "snorkel"
    ],
    "notable_species": [
      "지각 틈새 조류"
    ],
    "description": "실프라 스노클링 버전. 드라이슈트 + 마스크로 두 대륙 사이 수영."
  },
  {
    "id": 273,
    "rank": 273,
    "name": "Iceland Strytan Hydrothermal Chimneys",
    "location": "Eyjafjordur, Iceland",
    "country": "Iceland",
    "region": "Europe",
    "lat": 65.8,
    "lng": -18.1,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "드라이슈트",
    "avg_water_temp_c": 3,
    "wetsuit_mm": 0,
    "best_months": [
      5,
      6,
      7,
      8,
      9
    ],
    "dive_type": [
      "hydrothermal"
    ],
    "notable_species": [
      "스트리탄 굴뚝(55m 높이)",
      "냉수 어류"
    ],
    "description": "세계 최초 얕은 수심의 열수 굴뚝. 55m 높이 수중 굴뚝 숲."
  },
  {
    "id": 274,
    "rank": 274,
    "name": "Russia Lake Baikal Ice Dive",
    "location": "Baikal, Russia",
    "country": "Russia",
    "region": "Europe",
    "lat": 53.5,
    "lng": 108.0,
    "difficulty": 4,
    "min_logs": 30,
    "special_experience": "빙상 다이빙 훈련",
    "avg_water_temp_c": 2,
    "wetsuit_mm": 0,
    "best_months": [
      3,
      4
    ],
    "dive_type": [
      "ice",
      "freshwater"
    ],
    "notable_species": [
      "바이칼 씰",
      "가재",
      "투명 빙하"
    ],
    "description": "세계 최심 담수호 빙상 다이빙. 3~4월 얼음 아래 수정 같은 시야."
  },
  {
    "id": 275,
    "rank": 275,
    "name": "Poland Baltic Wrecks",
    "location": "Gdansk, Poland",
    "country": "Poland",
    "region": "Europe",
    "lat": 54.4,
    "lng": 18.6,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "드라이슈트",
    "avg_water_temp_c": 8,
    "wetsuit_mm": 0,
    "best_months": [
      6,
      7,
      8,
      9
    ],
    "dive_type": [
      "wreck"
    ],
    "notable_species": [
      "2차 대전 잠수함",
      "발트해 어류"
    ],
    "description": "폴란드 그단스크 발트해. 2차 대전 독일 U보트 잔해."
  },
  {
    "id": 276,
    "rank": 276,
    "name": "Estonia Tallinn Bay Wrecks",
    "location": "Tallinn, Estonia",
    "country": "Estonia",
    "region": "Europe",
    "lat": 59.44,
    "lng": 24.75,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "드라이슈트",
    "avg_water_temp_c": 8,
    "wetsuit_mm": 0,
    "best_months": [
      6,
      7,
      8,
      9
    ],
    "dive_type": [
      "wreck"
    ],
    "notable_species": [
      "중세 한자 동맹 선박",
      "발트해 어류"
    ],
    "description": "탈린만 수중. 1994년 에스토니아 페리 침몰지 근처."
  },
  {
    "id": 277,
    "rank": 277,
    "name": "Latvia Liepaja Naval Port Wrecks",
    "location": "Liepaja, Latvia",
    "country": "Latvia",
    "region": "Europe",
    "lat": 56.5,
    "lng": 21.0,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "드라이슈트",
    "avg_water_temp_c": 8,
    "wetsuit_mm": 0,
    "best_months": [
      6,
      7,
      8,
      9
    ],
    "dive_type": [
      "wreck"
    ],
    "notable_species": [
      "소련 군함",
      "잠수함"
    ],
    "description": "라트비아 리에파야 소련 해군 기지 잔해. 냉전 시대 군함."
  },
  {
    "id": 278,
    "rank": 278,
    "name": "Canary Islands El Bajón",
    "location": "Fuerteventura, Spain",
    "country": "Spain",
    "region": "Europe",
    "lat": 28.06,
    "lng": -14.22,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "조류",
    "avg_water_temp_c": 21,
    "wetsuit_mm": 7,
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
      "drift"
    ],
    "notable_species": [
      "엔젤상어",
      "가오리",
      "바라쿠다"
    ],
    "description": "푸에르테벤투라 최고 포인트. 엔젤상어(모래 위 잠복)."
  },
  {
    "id": 279,
    "rank": 279,
    "name": "Madeira Island Garajau",
    "location": "Madeira, Portugal",
    "country": "Portugal",
    "region": "Europe",
    "lat": 32.62,
    "lng": -16.84,
    "difficulty": 2,
    "min_logs": 10,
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
      "reserve"
    ],
    "notable_species": [
      "그루퍼",
      "바라쿠다",
      "씨브림"
    ],
    "description": "마데이라 가라하우 해양보호구역. 그루퍼 개체수 회복 최고 사례."
  },
  {
    "id": 280,
    "rank": 280,
    "name": "Cape Verde Boavista Whale Shark",
    "location": "Boavista Island, Cape Verde",
    "country": "Cape Verde",
    "region": "Europe",
    "lat": 16.17,
    "lng": -22.82,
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
      11,
      12
    ],
    "dive_type": [
      "open water"
    ],
    "notable_species": [
      "고래상어",
      "만타레이",
      "참다랑어"
    ],
    "description": "카보 베르데 보아비스타. 고래상어 + 만타 오픈워터 다이빙."
  },
  {
    "id": 281,
    "rank": 281,
    "name": "Azores Pico Sperm Whale",
    "location": "Pico Island, Azores, Portugal",
    "country": "Portugal",
    "region": "Atlantic",
    "lat": 38.47,
    "lng": -28.32,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 19,
    "wetsuit_mm": 7,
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
      "open water"
    ],
    "notable_species": [
      "향유고래",
      "큰돌고래"
    ],
    "description": "아조레스 피코 섬. 향유고래 수영 세계 최고 확률. 인도양 오가사와라와 양대 산맥."
  },
  {
    "id": 282,
    "rank": 282,
    "name": "Canary Islands La Palma El Bajón",
    "location": "La Palma, Spain",
    "country": "Spain",
    "region": "Atlantic",
    "lat": 28.68,
    "lng": -17.9,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "없음",
    "avg_water_temp_c": 21,
    "wetsuit_mm": 7,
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
      "reef"
    ],
    "notable_species": [
      "엔젤상어",
      "바라쿠다",
      "리프피시"
    ],
    "description": "라팔마 섬. 별빛 보호구역 + 청정 다이빙."
  },
  {
    "id": 283,
    "rank": 283,
    "name": "Canary Islands Tenerife El Puertito",
    "location": "Tenerife, Spain",
    "country": "Spain",
    "region": "Atlantic",
    "lat": 28.0,
    "lng": -16.7,
    "difficulty": 1,
    "min_logs": 0,
    "special_experience": "없음",
    "avg_water_temp_c": 20,
    "wetsuit_mm": 7,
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
      "등갑상어(Angels)",
      "가오리",
      "리프피시"
    ],
    "description": "테네리페 에코레스트. 엔젤상어가 모래 위에서 쉬는 모습 연중 관찰."
  },
  {
    "id": 284,
    "rank": 284,
    "name": "South Africa False Bay Kelp Forest",
    "location": "Cape Peninsula, South Africa",
    "country": "South Africa",
    "region": "Atlantic",
    "lat": -34.1,
    "lng": 18.63,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "냉수",
    "avg_water_temp_c": 13,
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
      "kelp"
    ],
    "notable_species": [
      "케이프 씰",
      "칠성장어",
      "문어"
    ],
    "description": "케이프 반도 캘프 숲 다이빙. 씰 떼와 유영."
  },
  {
    "id": 285,
    "rank": 285,
    "name": "South Africa Great White Cage Diving",
    "location": "Gansbaai, South Africa",
    "country": "South Africa",
    "region": "Atlantic",
    "lat": -34.59,
    "lng": 19.36,
    "difficulty": 2,
    "min_logs": 0,
    "special_experience": "없음",
    "avg_water_temp_c": 14,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "cage",
      "shark"
    ],
    "notable_species": [
      "백상아리"
    ],
    "description": "간스바이 케이지 다이빙. 세계 최고 백상아리 밀도. 라이선스 불필요."
  },
  {
    "id": 286,
    "rank": 286,
    "name": "Brazil TAMAR Turtle Project Dive",
    "location": "Praia do Forte, Brazil",
    "country": "Brazil",
    "region": "Atlantic",
    "lat": -12.57,
    "lng": -38.02,
    "difficulty": 1,
    "min_logs": 0,
    "special_experience": "없음",
    "avg_water_temp_c": 27,
    "wetsuit_mm": 3,
    "best_months": [
      1,
      2,
      3,
      10,
      11,
      12
    ],
    "dive_type": [
      "reef"
    ],
    "notable_species": [
      "hawksbill거북",
      "바라쿠다",
      "리프피시"
    ],
    "description": "브라질 거북 보호 프로젝트. 복원된 리프에서 거북 다이빙."
  },
  {
    "id": 287,
    "rank": 287,
    "name": "Argentina Patagonia Orca Encounter",
    "location": "Patagonia, Argentina",
    "country": "Argentina",
    "region": "Atlantic",
    "lat": -42.5,
    "lng": -64.5,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "냉수, 오픈워터",
    "avg_water_temp_c": 10,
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
      "open water",
      "wildlife"
    ],
    "notable_species": [
      "범고래",
      "남방코끼리물범",
      "마젤란펭귄"
    ],
    "description": "파타고니아 범고래 다이빙. 발데스 반도 인근."
  },
  {
    "id": 288,
    "rank": 288,
    "name": "Colombia Providencia Sea of Seven Colors",
    "location": "Providencia, Colombia",
    "country": "Colombia",
    "region": "Atlantic",
    "lat": 13.37,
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
      "7가지 색깔 리프",
      "리프상어",
      "거북"
    ],
    "description": "7색 바다. 유네스코 생물권. 중미 가장 청정한 산호초."
  },
  {
    "id": 289,
    "rank": 289,
    "name": "Venezuela Los Roques Liveaboard",
    "location": "Los Roques Archipelago, Venezuela",
    "country": "Venezuela",
    "region": "Atlantic",
    "lat": 11.86,
    "lng": -66.66,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "리브어보드",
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
      "atoll",
      "reef"
    ],
    "notable_species": [
      "만타레이",
      "귀상어",
      "고래상어"
    ],
    "description": "로스로케스 리브어보드 루트. 항공 접근 후 6일 리브어보드."
  },
  {
    "id": 290,
    "rank": 290,
    "name": "Trinidad & Tobago Buccoo Reef",
    "location": "Tobago, Trinidad and Tobago",
    "country": "Trinidad and Tobago",
    "region": "Atlantic",
    "lat": 11.17,
    "lng": -60.83,
    "difficulty": 1,
    "min_logs": 0,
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
      "리프피시",
      "거북",
      "너스상어"
    ],
    "description": "토바고 부쿠 리프. 카리브 최고 암초 중 하나."
  },
  {
    "id": 291,
    "rank": 291,
    "name": "St. Helena Island Whale Shark",
    "location": "St. Helena, UK",
    "country": "UK",
    "region": "Atlantic",
    "lat": -15.97,
    "lng": -5.72,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "리브어보드",
    "avg_water_temp_c": 22,
    "wetsuit_mm": 5,
    "best_months": [
      1,
      2,
      3,
      4,
      5,
      12
    ],
    "dive_type": [
      "open water"
    ],
    "notable_species": [
      "고래상어",
      "돌핀",
      "세인트헬레나 리프피시"
    ],
    "description": "나폴레옹 유배지. 외딴 고래상어 집결지. 리브어보드 전용."
  },
  {
    "id": 292,
    "rank": 292,
    "name": "Ascension Island Boatswain Bird",
    "location": "Ascension Island, UK",
    "country": "UK",
    "region": "Atlantic",
    "lat": -7.94,
    "lng": -14.37,
    "difficulty": 4,
    "min_logs": 40,
    "special_experience": "리브어보드",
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
      "reef",
      "open water"
    ],
    "notable_species": [
      "귀상어",
      "만타레이",
      "세인트폴 물고기"
    ],
    "description": "어센션 섬. 남대서양 원시 생태계. 연간 방문객 극소수."
  },
  {
    "id": 293,
    "rank": 293,
    "name": "Madeira Desertas Islands",
    "location": "Desertas, Madeira, Portugal",
    "country": "Portugal",
    "region": "Atlantic",
    "lat": 32.5,
    "lng": -16.5,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "허가, 리브어보드",
    "avg_water_temp_c": 20,
    "wetsuit_mm": 7,
    "best_months": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "dive_type": [
      "reef",
      "wall"
    ],
    "notable_species": [
      "지중해 물범",
      "참치",
      "바라쿠다"
    ],
    "description": "마데이라 데세르타스 섬. 지중해 수도사 물범 보호구역."
  },
  {
    "id": 294,
    "rank": 294,
    "name": "Falkland Islands Shipwrecks",
    "location": "Stanley, UK",
    "country": "UK",
    "region": "Atlantic",
    "lat": -51.7,
    "lng": -57.9,
    "difficulty": 4,
    "min_logs": 30,
    "special_experience": "냉수, 드라이슈트",
    "avg_water_temp_c": 6,
    "wetsuit_mm": 0,
    "best_months": [
      1,
      2,
      3,
      4,
      11,
      12
    ],
    "dive_type": [
      "wreck",
      "cold water"
    ],
    "notable_species": [
      "남방씰",
      "포클랜드 전쟁 군함"
    ],
    "description": "포클랜드 전쟁 침몰함 + 켈프 숲. 서던 씰 함께 다이빙."
  },
  {
    "id": 295,
    "rank": 295,
    "name": "South Georgia Underwater",
    "location": "South Georgia, UK",
    "country": "UK",
    "region": "Atlantic",
    "lat": -54.27,
    "lng": -36.51,
    "difficulty": 5,
    "min_logs": 50,
    "special_experience": "리브어보드, 극지 경험",
    "avg_water_temp_c": 2,
    "wetsuit_mm": 0,
    "best_months": [
      1,
      2,
      11,
      12
    ],
    "dive_type": [
      "cold water",
      "wildlife"
    ],
    "notable_species": [
      "레오파드씰",
      "킹펭귄",
      "남극고래"
    ],
    "description": "세계 최남단 다이빙 중 하나. 극지 리브어보드. 남극 동물 탐험."
  },
  {
    "id": 296,
    "rank": 296,
    "name": "USA Blue Heron Bridge",
    "location": "Riviera Beach, Florida, USA",
    "country": "USA",
    "region": "Atlantic",
    "lat": 26.78,
    "lng": -80.06,
    "difficulty": 1,
    "min_logs": 0,
    "special_experience": "없음",
    "avg_water_temp_c": 26,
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
      "shore",
      "macro"
    ],
    "notable_species": [
      "플로기시",
      "미믹옥토퍼스",
      "씨호스"
    ],
    "description": "플로리다 수중 매크로 성지. 2m 수심. 세계 최고 저소음 얕은 매크로."
  },
  {
    "id": 297,
    "rank": 297,
    "name": "USA Flower Garden Banks",
    "location": "Gulf of Mexico, USA",
    "country": "USA",
    "region": "Atlantic",
    "lat": 27.91,
    "lng": -93.59,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "오프쇼어 다이빙",
    "avg_water_temp_c": 24,
    "wetsuit_mm": 5,
    "best_months": [
      1,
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
      "귀상어",
      "만타레이",
      "거북"
    ],
    "description": "멕시코만 최고 리프. 텍사스·루이지애나 앞바다 산호 정원."
  },
  {
    "id": 298,
    "rank": 298,
    "name": "USA North Carolina Graveyard of Atlantic",
    "location": "Outer Banks, NC, USA",
    "country": "USA",
    "region": "Atlantic",
    "lat": 35.5,
    "lng": -75.5,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "조류",
    "avg_water_temp_c": 18,
    "wetsuit_mm": 7,
    "best_months": [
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
      "모래상어",
      "나폴레옹래스",
      "2차 대전 렉"
    ],
    "description": "대서양 그레이브야드. 독일 U보트·연합군 선박 수십 척."
  },
  {
    "id": 299,
    "rank": 299,
    "name": "Canada British Columbia Sea Wolf",
    "location": "Campbell River, BC, Canada",
    "country": "Canada",
    "region": "Atlantic",
    "lat": 50.02,
    "lng": -125.24,
    "difficulty": 3,
    "min_logs": 20,
    "special_experience": "냉수, 드라이슈트",
    "avg_water_temp_c": 10,
    "wetsuit_mm": 0,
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
      "wreck",
      "cold water"
    ],
    "notable_species": [
      "울프일"
    ],
    "description": "브리티시컬럼비아 씨울프 렉. 오징어·울프일·킹크랩."
  },
  {
    "id": 300,
    "rank": 300,
    "name": "Canada Vancouver Island Wolf Eels",
    "location": "Hornby Island, BC, Canada",
    "country": "Canada",
    "region": "Atlantic",
    "lat": 49.52,
    "lng": -124.67,
    "difficulty": 2,
    "min_logs": 10,
    "special_experience": "냉수, 드라이슈트",
    "avg_water_temp_c": 10,
    "wetsuit_mm": 0,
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
      "cold water"
    ],
    "notable_species": [
      "울프일",
      "씰",
      "킹크랩"
    ],
    "description": "혼비 섬. 거대 울프일과 씰 함께 다이빙."
  }
];
