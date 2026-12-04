/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   start 는 정문 진입로 안쪽, yaw 는 본관 쪽. */
window.SCHOOL = {
 "id": "knsu",
 "short": [
  "한체대",
  "KNSU"
 ],
 "full": [
  "한국체육대학교",
  "Korea National Sport University"
 ],
 "campus": [
  "송파캠퍼스",
  "Songpa campus"
 ],
 "start": [
  20,
  196
 ],
 "yaw": -3.037,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "캠퍼스 산책러",
   "Campus Stroller"
  ],
  [
   5,
   "지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "트랙 새벽반",
   "Dawn Track Regular"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "체육관 야간 훈련생",
   "Late-Night Gym Regular"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "캠퍼스 안내자",
   "Campus Guide"
  ],
  [
   30,
   "한체대 전설",
   "KNSU Legend"
  ]
 ],
 "quests": [
  {
   "id": "halls",
   "t": [
    "훈련관 세 곳(오륜관, 승리관, 필승관)",
    "Three training halls (Oryun, Seungni, Pilseung)"
   ],
   "rx": "오륜관|승리관|필승관",
   "goal": 3,
   "xp": 120
  },
  {
   "id": "sci",
   "t": [
    "체육과학관과 실내수영장 들르기",
    "Drop by the Sport Science Hall and Indoor Pool"
   ],
   "rx": "체육과학관|실내수영장",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "union",
   "t": [
    "본관과 학생회관 찾아가기",
    "Visit the Main Building and Student Union"
   ],
   "rx": "^본관$|학생회관",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "dorm",
   "t": [
    "생활관과 기숙사 둘러보기",
    "Tour the residence halls"
   ],
   "kind": "dorm",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "clubs",
   "t": [
    "동아리방과 체육 시설 4곳",
    "4 club rooms and sports spots"
   ],
   "kind": "club",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "pool",
   "t": [
    "실내수영장에서 몸 풀기",
    "Warm up at the indoor pool"
   ],
   "rx": "실내수영장",
   "goal": 1,
   "xp": 40
  },
  {
   "id": "laurel",
   "t": [
    "월계관에서 이론 수업 듣기",
    "Sit through a theory class at Wolgye Hall"
   ],
   "rx": "월계관",
   "goal": 1,
   "xp": 40
  }
 ],
 "testBuilding": "본관"
};
document.documentElement.style.setProperty("--c1", "#0a3d91");
document.documentElement.style.setProperty("--c2", "#e94e1b");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#c8102e",
  "accent": "#00a19a"
 },
 "mascot": {
  "kind": "horse",
  "body": "#ffffff",
  "dark": "#c9d6e8",
  "wings": "#e8f0ff",
  "name": [
   "천마",
   "Cheonma"
  ],
  "about": [
   "한체대 마스코트 천마는 하늘을 달리는 말이에요. 본관 앞 천마상과 가을 천마축제에서도 만날 수 있어요.",
   "KNSU's mascot Cheonma is a sky-running horse. You can also see it as the statue by the main building and at the autumn Cheonma Festival."
  ],
  "lines": [
   [
    "스트레칭은 하고 뛰는 거죠?",
    "You did stretch before running, right?"
   ]
  ],
  "source": "https://www.knsu.ac.kr/knsu/info/character.do",
  "emoji": "🐴"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [40.6, 195.4], "name": ["한국체육대학교 정문", "KNSU Main Gate"], "plate": ["한국체육대학교", "KOREA NATIONAL SPORT UNIVERSITY"], "about": ["양재대로 쪽 입구는 문 구조물 없이 열려 있어요. 오른쪽에 납작지붕 경비동이 있고 왼쪽 위로 보행 데크가 지나가요.", "The entrance on the Yangjae-daero side is open with no gate frame, just a flat-roofed guard house on the right and a walking deck above on the left."], "w": 8, "parts": [{"t": "box", "s": [10, 3.0, 4], "p": [10, 1.5, 2], "c": "#b9bcbf"}, {"t": "box", "s": [11, 0.4, 5], "p": [10, 3.2, 2], "c": "#8e9296"}, {"t": "plate", "s": [3, 0.6], "p": [13, 2.4, 4.02], "text": ["정문", "Main Gate"], "bg": "#8e9296", "fg": "#ffffff"}, {"t": "box", "s": [4.4, 1.3, 0.9], "p": [-9, 0.65, 1], "c": "#c8c4ba", "r": [0, 0, 0]}, {"t": "plate", "s": [3.5200000000000005, 0.546], "p": [-9, 0.7150000000000001, 1.47], "bg": "#c8c4ba", "fg": "#203a63", "ry": 0}]},
 {"id": "pegasus", "kind": "animal", "at": [-21.1, -37.4], "name": ["천마상", "Pegasus Statue"], "about": ["날개 달린 말, 천마상. 한체대 선수들의 비상을 상징해요.", "The winged horse statue, a symbol of KNSU athletes taking flight."], "animal": {"kind": "horse", "wings": "#f4f1e8"}, "bronze": "#e9e4d8", "size": 3.2},
 {"id": "olympic", "kind": "obelisk", "at": [-369.8, 136.3], "name": ["88서울올림픽 기념비", "1988 Seoul Olympics Monument"], "about": ["1988 서울올림픽을 기념하는 비. 올림픽공원이 바로 옆이에요.", "A monument to the 1988 Seoul Olympics. Olympic Park is right next door."], "h": 9}
];

/* 교내 셔틀(공용 school-routes.js): loop는 campus-traffic.js 의 고리 이름, stops는 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리] */
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"], loop: "shuttle", stops: [
    ["gate", "정문", "Main Gate", null, [45, 218], 3.5],
    ["hq", "본관", "Main Building", "본관", null, 3.5],
    ["union", "학생회관", "Student Union", "학생회관", null, 3.5],
    ["pil", "필승관", "Pilseung Hall", "필승관", null, 3.5],
    ["seung", "승리관", "Seungni Hall", "승리관", null, 3.5],
    ["dorm", "생활관", "Residence Hall", "생활관", null, 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["닭가슴살 샐러드", "Chicken breast salad", "🥗", 1.2, 90], ["단백질 듬뿍 정식", "High-protein set meal", "💪", 1.18, 150]];

/* 화면(공용 갈래 줄 campus-dock.js): 학교 대표 기능을 아래 줄에 바로 꺼내 둔다 */
window.SCHOOL.ui = Object.assign({ pin: ["race"] }, window.SCHOOL.ui || {});
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 공개 자료에 재료 설명이 거의 없어 1970년대 말 지은 체육 시설 캠퍼스에 흔한 콘크리트 위주로 두고 이름 규칙은 본관, 기숙사만 맞춤 로드뷰(2026-12-04): 과학관(105)은 회갈색 석재판에 가는 띠창, 연어색 시계탑 머리, 옆 동은 붉은 벽돌.
window.SCHOOL.facades = { mix: {stone:.4, brick:.3, ribbon:.2, glass:.1}, names: [["본관", "stone"], ["기숙사|생활관", "dorm"]], tint: {stone:"#ddd0c6"} };
