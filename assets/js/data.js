/* =========================================================
   포트폴리오 콘텐츠 — 문구·순서·작품은 이 파일만 고치면 됩니다.
   경로는 site/ 기준 상대경로.
   ========================================================= */
window.SITE = {
  name: "SUNGWON LEE",
  nameKr: "이성원",
  role: "Motion Graphic Designer",
  email: "sungwonlee0114@gmail.com",
  instagram: { handle: "@popo_3978", url: "https://www.instagram.com/popo_3978/" },
  youtube: { handle: "@이성원SungwonLee", url: "https://www.youtube.com/@%EC%9D%B4%EC%84%B1%EC%9B%90SungwonLee" },
  heroLine: "기획부터 촬영, 3D, 모션, 편집까지<br><b>혼자서 끝까지 만드는</b> 모션 그래픽 디자이너",
  reel: { src: "assets/video/reel.mp4", mobile: "assets/video/reel_m.mp4", poster: "assets/img/reel_poster.jpg", length: "00:40" },

  statement: {
    kr: "글자가 움직이는 방식, 2D와 3D가 만나는 지점, 하늘에서 내려다본 장면. <em>보는 사람이 멈춰 서는 한 프레임</em>을 만들기 위해 기획부터 마지막 편집까지 직접 손댑니다.",
    en: "Kinetic type, 3D compositing and aerial cinematography — planned, shot, animated and cut by one person."
  },
  capabilities: [
    { no: "01", title: "Motion & Typography", kr: "모션 · 키네틱 타이포", text: "After Effects 중심의 타이틀, 인트로, 가사 모션, 트레일러 편집" },
    { no: "02", title: "3D & VFX", kr: "3D · 합성", text: "Maya 모델링·레이아웃, 실사 위 3D 오브젝트 합성" },
    { no: "03", title: "Film & Aerial", kr: "촬영 · 드론", text: "FPV·매빅 드론과 카메라 촬영, 컷 편집과 색보정 · 초경량비행장치 조종자증명 4종 보유" }
  ],

  /* ---------------- 작업 (목록 순서 = 노출 순서) ---------------- */
  projects: [
    {
      id: "kyo",
      title: "KYO",
      titleSub: "모션그래픽 단편",
      kicker: "Short Film — Lyric Motion Graphics",
      tags: ["motion", "3d"],
      field: "Motion Graphics · Kinetic Type · 3D",
      roleShort: "기획 · 디자인 · 3D · 편집",
      year: "2026",
      loop: "assets/loop/kyo.mp4",
      poster: "assets/img/stills/kyo_02.jpg",
      video: "assets/video/kyo.mp4",
      summary: "실리카겔(Silica Gel)의 곡 〈Kyo181〉 가사를 글자와 오브젝트로 옮긴 2분 12초짜리 모션그래픽. 〈영상미디어 전시회〉에서 A1 포스터와 함께 상영했습니다.",
      credits: [
        ["ROLE", "기획 · 디자인 · 애니메이션 · 3D · 편집 (단독)"],
        ["TOOLS", "After Effects, Photoshop, Maya"],
        ["FORMAT", "02:12 · 3840×2160 · 29.97fps"],
        ["YEAR", "2026"],
        ["SHOWN AT", "〈영상미디어 전시회〉<br>2026.11.17 – 11.20"]
      ],
      body: [
        "‘어디에 숨었니’, ‘무슨 생각이니’, ‘꿈을 꾸어봤니’ — 곡 속의 질문형 가사를 한 줄씩 화면에 던지는 구조로 짰습니다. 흑백 그레인을 기본 톤으로 깔고, 감정이 커지는 순간에만 블루와 레드를 써서 화면의 온도를 바꿨습니다.",
        "글자와 합성은 After Effects에서, 행성·반지·손 같은 입체 장면의 레이아웃과 카메라는 Maya에서 잡았습니다. 일부 3D 모델과 스카이박스는 외부 에셋을 썼고, 영상 엔딩 크레딧에 출처를 모두 밝혔습니다."
      ],
      stills: ["kyo_01", "kyo_03", "kyo_04", "kyo_05", "kyo_06", "kyo_07", "kyo_08", "kyo_09", "kyo_10", "kyo_11", "kyo_12", "kyo_02"],
      process: {
        steps: [
          ["가사 · 장면 구성", "곡의 흐름에 맞춰 질문형 가사를 장면 단위로 나누고, 장면마다 하나의 오브젝트를 정함"],
          ["스타일 프레임", "흑백 그레인 + 블루/레드 포인트 컬러 규칙, 장체 타이포 ‘KYO’를 반복 모티프로 설정"],
          ["3D 레이아웃 (Maya)", "행성·반지·손 오브젝트 배치와 카메라 무빙을 뷰포트에서 확인"],
          ["컴포지팅 (After Effects)", "키네틱 타이포, 그레인, 라이트·글로우 처리와 음악 싱크"],
          ["전시", "A1 포스터 디자인, 전시 상영"]
        ],
        compare: [
          ["assets/img/process/kyo_3_final.jpg", "assets/img/process/kyo_3_view.jpg"],
          ["assets/img/process/kyo_4_final.jpg", "assets/img/process/kyo_4_view.jpg"],
          ["assets/img/process/kyo_1_final.jpg", "assets/img/process/kyo_1_view.jpg"],
          ["assets/img/process/kyo_5_final.jpg", "assets/img/process/kyo_5_view.jpg"]
        ],
        viewport: { src: "assets/video/viewport.mp4", poster: "assets/img/process/kyo_3_view.jpg" },
        poster: "assets/img/kyo_poster.jpg"
      },
      note: "Music — Silica Gel 〈Kyo181〉. 음원과 일부 3D 에셋의 저작권은 원저작자에게 있습니다."
    },
    {
      id: "award",
      title: "디지털 시민성 챌린지",
      titleSub: "시상식 인트로",
      kicker: "Event Title Package — Client Work",
      tags: ["motion", "title"],
      field: "Event Title · Motion",
      roleShort: "인트로 타이틀 (외주)",
      year: "2026",
      loop: "assets/loop/award.mp4",
      poster: "assets/img/stills/award_02.jpg",
      video: "assets/video/award.mp4",
      summary: "부산광역시교육청 ‘2026 사제동행 디지털 시민성 챌린지 — 생성형 AI 활용 뮤직비디오 공모전’ 시상식에서, 수상작 상영 직전에 나간 인트로 타이틀입니다.",
      credits: [
        ["CLIENT", "부산광역시교육청 행사 (외주)"],
        ["ROLE", "인트로 타이틀 디자인 · 모션"],
        ["TOOLS", "Claude (생성형 AI) 활용"],
        ["FORMAT", "1920×1080 · 수상 등급별 2종"],
        ["YEAR", "2026"]
      ],
      body: [
        "행사명 → 수상 등급(월계관) → 작품명과 수상자 순서로 정보가 하나씩 드러나도록 설계했습니다. 수상 등급마다 배경 톤을 다르게 해서, 최우수상은 골드와 다크, 우수상은 퍼플 홀로그램으로 구분했습니다.",
        "제작 과정에 생성형 AI(Claude)를 활용했습니다. 이 페이지에는 제가 만든 인트로 타이틀 부분만 실었습니다. 이어지는 본편 뮤직비디오는 수상 학생들의 작품입니다."
      ],
      stills: ["award_01", "award_02", "award_03", "award_04"],
      note: "수상자 개인정보 보호를 위해 이름 부분을 흐리게 처리했습니다."
    },
    {
      id: "exhibition",
      title: "영상미디어 전시회",
      titleSub: "인트로 ×4",
      kicker: "Exhibition Identity Motion",
      tags: ["motion", "title"],
      field: "Exhibition Identity Motion",
      roleShort: "디자인 · 애니메이션",
      year: "2026",
      loop: "assets/loop/exhibition.mp4",
      poster: "assets/img/stills/exhibition_07.jpg",
      video: "assets/video/exhibition.mp4",
      summary: "2026 〈영상미디어 전시회〉 현장에서 쓰인 인트로 모션 4종. 전시 준비위원회의 요청으로 만들었습니다.",
      credits: [
        ["CONTEXT", "전시 준비위원회 요청 · 현장 상영"],
        ["ROLE", "디자인 · 애니메이션 (단독)"],
        ["TOOLS", "After Effects"],
        ["FORMAT", "00:35 · 3840×2160 · 4 versions"],
        ["YEAR", "2026.11"]
      ],
      body: [
        "‘영상 · 미디어 · 전시회’라는 단어 자체를 그래픽 요소로 썼습니다. 굵은 한글 타입이 화면을 가득 채우며 밀려왔다가 마지막에 행사명과 날짜로 정리되는 구조입니다.",
        "같은 구조를 네 가지 톤(불꽃놀이 네이비, 화이트, 타입 월, 블랙)으로 변주해서, 전시 중 시간대와 상영 순서에 맞춰 바꿔 틀 수 있게 했습니다."
      ],
      stills: ["exhibition_01", "exhibition_02", "exhibition_03", "exhibition_04", "exhibition_05", "exhibition_06", "exhibition_07", "exhibition_08", "exhibition_09", "exhibition_10", "exhibition_11", "exhibition_12"]
    },
    {
      id: "mouse",
      title: "MOUSE: P.I. For Hire",
      titleSub: "Class Project",
      kicker: "Opening Title Sequence — Unofficial",
      tags: ["title"],
      field: "Title Sequence",
      roleShort: "기획 · 디자인 · 애니메이션",
      year: "2026",
      loop: "assets/loop/mouse.mp4",
      poster: "assets/img/stills/mouse_08.jpg",
      video: "assets/video/mouse.mp4",
      summary: "1930년대 카툰 누아르 게임 〈MOUSE: P.I. For Hire〉의 오프닝 타이틀 시퀀스를 새로 만든 수업 과제입니다.",
      credits: [
        ["CONTEXT", "수업 과제 · 비공식 리디자인"],
        ["ROLE", "기획 · 디자인 · 애니메이션 · 편집 (단독)"],
        ["TOOLS", "After Effects, Photoshop"],
        ["FORMAT", "00:51 · 1920×1080"],
        ["YEAR", "2026"]
      ],
      body: [
        "탐정의 코르크 수사 보드를 무대로 삼았습니다. 사진, 신문, 수배 전단, 붉은 실 같은 소품이 카메라 앞을 지나가면서 스태프 크레딧과 등장인물을 소개합니다.",
        "세피아 톤과 비네팅, 필름 그레인으로 게임의 1930년대 분위기를 맞췄고, 랜섬 노트처럼 오려 붙인 글자로 탐정물의 긴장감을 더했습니다."
      ],
      stills: ["mouse_01", "mouse_02", "mouse_03", "mouse_04", "mouse_05", "mouse_06", "mouse_07", "mouse_08"],
      note: "게임 에셋의 저작권은 Fumi Games / PlaySide Studios에 있으며, 학습 목적으로 만든 비공식 작업입니다."
    },
    {
      id: "r6s",
      title: "Rainbow Six Siege X",
      titleSub: "Class Project",
      kicker: "KR Trailer Edit — Unofficial",
      tags: ["title"],
      field: "Trailer Edit · Motion Typography",
      roleShort: "편집 · 모션 타이포",
      year: "2026",
      loop: "assets/loop/r6s.mp4",
      poster: "assets/img/stills/r6s_03.jpg",
      video: "assets/video/r6s.mp4",
      summary: "〈Rainbow Six Siege X〉의 무료 플레이 전환을 알리는 한국어 트레일러를 다시 편집한 수업 과제입니다.",
      credits: [
        ["CONTEXT", "수업 과제 · 비공식"],
        ["ROLE", "편집 · 모션 타이포그래피 · 오퍼레이터 카드 구성 (단독)"],
        ["TOOLS", "Premiere Pro, After Effects"],
        ["FORMAT", "01:00 · 1920×1080"],
        ["YEAR", "2026"]
      ],
      body: [
        "‘돌파하라’, ‘파괴’, ‘함정’처럼 짧은 한글 카피를 붉은 타이포로 화면에 박아 넣어 편집 리듬을 만들었습니다.",
        "SLEDGE, ASH, SMOKE, JAGER 오퍼레이터 소개 카드를 모션 그래픽으로 구성해서, 처음 보는 사람도 각 캐릭터의 역할을 몇 초 안에 파악할 수 있게 했습니다."
      ],
      stills: ["r6s_02", "r6s_03", "r6s_04", "r6s_05", "r6s_06", "r6s_07", "r6s_08", "r6s_09"],
      note: "게임 영상과 로고의 저작권은 Ubisoft에 있으며, 학습 목적으로 만든 비공식 작업입니다."
    },
    {
      id: "webtoon",
      title: "돌아올 땐 해일처럼",
      titleSub: "Class Project",
      kicker: "Webtoon Motion Trailer",
      tags: ["title", "motion"],
      field: "Motion Trailer · 2D",
      roleShort: "컷 연출 · 모션 · 편집",
      year: "2025",
      loop: "assets/loop/webtoon.mp4",
      poster: "assets/img/stills/webtoon_02.jpg",
      video: "assets/video/webtoon.mp4",
      summary: "웹툰 〈돌아올 땐 해일처럼〉의 원고 컷으로 만든 모션 예고편. 수업 과제로 진행했습니다.",
      credits: [
        ["CONTEXT", "수업 과제 · 비공식"],
        ["ROLE", "기획 · 컷 연출 · 모션 · 편집 (단독)"],
        ["TOOLS", "After Effects, Photoshop"],
        ["FORMAT", "00:50 · 1920×1080"],
        ["YEAR", "2025"]
      ],
      body: [
        "정지된 패널과 말칸을 카메라 무빙, 컷 분할, 붉은 잉크가 번지는 전환으로 엮었습니다. ‘평범한 학생이 하루아침에 강해질 수 있을까’라는 질문이 점점 커지도록 장면 순서를 짰습니다.",
        "웹툰의 세로 스크롤 문법을 가로 화면으로 옮기면서, 칸과 칸 사이의 여백을 시간으로 바꾸는 데 집중했습니다."
      ],
      stills: ["webtoon_01", "webtoon_02", "webtoon_03", "webtoon_04", "webtoon_05", "webtoon_06", "webtoon_07", "webtoon_08"],
      note: "원작 웹툰 이미지의 저작권은 원작자에게 있으며, 학습 목적으로 만든 비공식 작업입니다."
    },
    {
      id: "vfx",
      title: "Can Drop",
      titleSub: "VFX",
      kicker: "3D Compositing Test",
      tags: ["3d"],
      field: "3D · Compositing",
      roleShort: "촬영 · 3D · 합성",
      year: "2026",
      loop: "assets/loop/vfx.mp4",
      poster: "assets/img/stills/vfx_02.jpg",
      video: "assets/video/vfx.mp4",
      summary: "직접 촬영한 실사 영상 위에 3D 캔을 떨어뜨려 합성한 VFX 테스트입니다.",
      credits: [
        ["CONTEXT", "개인 작업"],
        ["ROLE", "촬영 · 3D · 합성 (단독)"],
        ["TOOLS", "Maya, After Effects"],
        ["FORMAT", "00:05 · 1920×1080"],
        ["YEAR", "2026"]
      ],
      body: [
        "아파트 단지 보도에 찌그러진 캔들이 떨어져 튀고 굴러가는 장면입니다. 낡은 질감의 3D 캔을 만들고, 조명 방향과 바닥 그림자를 현장 영상에 맞춰 실사처럼 보이게 합성했습니다."
      ],
      stills: ["vfx_01", "vfx_02", "vfx_03"]
    },
    {
      id: "aerial",
      title: "Aerial Reel",
      titleSub: "FPV · Drone",
      kicker: "Aerial Cinematography",
      tags: ["film"],
      field: "Cinematography · Edit",
      roleShort: "드론 촬영 · 편집",
      year: "2023–25",
      loop: "assets/loop/aerial.mp4",
      poster: "assets/img/stills/fpv_03.jpg",
      video: "assets/video/fpv.mp4",
      videos: [
        { src: "assets/video/fpv.mp4", poster: "assets/img/stills/fpv_03.jpg", label: "COAST — DJI FPV · 01:10" },
        { src: "assets/video/jeju.mp4", poster: "assets/img/stills/jeju_04.jpg", label: "JEJU — DJI Mavic Air 2 · 01:31" }
      ],
      summary: "FPV 드론과 매빅 에어 2를 직접 조종해서 바닷가 도시와 제주를 찍고 편집한 영상입니다.",
      credits: [
        ["CONTEXT", "개인 작업"],
        ["ROLE", "드론 촬영 · 편집 · 색보정 (단독)"],
        ["GEAR", "DJI FPV, DJI Mavic Air 2"],
        ["LICENSE", "초경량비행장치 조종자증명 4종"],
        ["YEAR", "2023 – 2025"]
      ],
      body: [
        "FPV 드론으로는 해안의 빌딩 사이와 바다 위 조형물을 스치듯 빠르게 지나가고, 매빅 에어 2로는 제주의 해안선과 리조트를 천천히 내려다봤습니다. 같은 하늘이라도 기체에 따라 리듬이 완전히 달라집니다.",
        "초경량비행장치 조종자증명(4종)을 갖추고 있어서 비행 계획부터 촬영, 편집까지 혼자 진행합니다."
      ],
      stills: ["fpv_01", "fpv_02", "fpv_03", "fpv_04", "fpv_05", "fpv_06", "jeju_01", "jeju_02", "jeju_03", "jeju_04", "jeju_05", "jeju_06", "jeju_07", "jeju_08"]
    }
  ],

  /* ---------------- 아카이브 ---------------- */
  archive: [
    { type: "video", loop: "assets/loop/y2024.mp4", src: "assets/video/y2024.mp4", poster: "assets/img/archive/y2024_poster.jpg", label: "2024를 보내며 · 9:16", group: "Kinetic Type" },
    { type: "img", src: "assets/img/archive/maya_room.jpg", label: "MAYA · INTERIOR", group: "3D" },
    { type: "img", src: "assets/img/archive/ae_sun.jpg", label: "AE STUDY · SUN", group: "Motion Study" },
    { type: "img", src: "assets/img/archive/ae_kinetic2.jpg", label: "KINETIC TYPE · 大", group: "Kinetic Type" },
    { type: "img", src: "assets/img/archive/maya_arch.jpg", label: "MAYA · ARCHITECTURE", group: "3D" },
    { type: "img", src: "assets/img/archive/ae_crystal.jpg", label: "AE STUDY · CRYSTAL", group: "Motion Study" },
    { type: "img", src: "assets/img/archive/film_2.jpg", label: "FILM · B&W", group: "Film" },
    { type: "video", loop: "assets/loop/viewport.mp4", src: "assets/video/viewport.mp4", poster: "assets/img/archive/viewport_poster.jpg", label: "KYO · FINAL / VIEWPORT", group: "3D" },
    { type: "img", src: "assets/img/archive/ae_kinetic1.jpg", label: "KINETIC TYPE · 가만히", group: "Kinetic Type" },
    { type: "img", src: "assets/img/archive/maya_char.jpg", label: "MAYA · CHARACTER", group: "3D" },
    { type: "img", src: "assets/img/archive/ae_texpi.jpg", label: "AE STUDY · TEXPI", group: "Motion Study" },
    { type: "img", src: "assets/img/archive/film_3.jpg", label: "SHORT FILM", group: "Film" },
    { type: "img", src: "assets/img/archive/ae_moon.jpg", label: "AE STUDY · MOON", group: "Motion Study" },
    { type: "img", src: "assets/img/archive/maya_viewport.jpg", label: "MAYA · 4-VIEW", group: "3D" },
    { type: "img", src: "assets/img/archive/ae_kinetic3.jpg", label: "KINETIC TYPE · ERROR", group: "Kinetic Type" },
    { type: "img", src: "assets/img/archive/ps_thumb1.jpg", label: "PS · THUMBNAIL", group: "Design" },
    { type: "img", src: "assets/img/archive/ae_box.jpg", label: "AE STUDY · BOX", group: "Motion Study" },
    { type: "img", src: "assets/img/archive/film_1.jpg", label: "FILM · B&W", group: "Film" },
    { type: "img", src: "assets/img/archive/maya_room_white.jpg", label: "MAYA · INTERIOR (BASE)", group: "3D" },
    { type: "img", src: "assets/img/archive/ae_wave.jpg", label: "AE STUDY · WAVE", group: "Motion Study" },
    { type: "img", src: "assets/img/archive/ps_thumb2.jpg", label: "PS · THUMBNAIL", group: "Design" },
    { type: "img", src: "assets/img/archive/ae_texpi2.jpg", label: "AE STUDY · GRID", group: "Motion Study" }
  ],

  /* ---------------- 소개 ---------------- */
  about: {
    bio: "이성원 — 영상미디어를 전공한 모션 그래픽 디자이너입니다. 글자가 움직이는 방식과, 2D와 3D가 만나는 지점에 관심이 많습니다. After Effects를 중심으로 Maya, 카메라와 드론 촬영까지 다루기 때문에, 작업 하나를 기획부터 완성까지 혼자 끝낼 수 있습니다. 지금은 함께 일할 팀을 찾고 있습니다.",
    history: [
      ["2026.11", "〈영상미디어 전시회〉 — 〈KYO〉 상영"],
      ["2026.11", "〈영상미디어 전시회〉 인트로 모션 4종 제작"],
      ["2026", "디지털 시민성 챌린지 시상식 인트로 타이틀 (외주)"],
      ["2023", "ESG 문화예술 장학생 영상 부문 수상"]
    ],
    license: ["초경량비행장치 조종자증명 4종"],
    tools: ["After Effects", "Premiere Pro", "Photoshop", "Illustrator", "Maya", "Media Encoder", "DJI FPV · Mavic", "Claude (AI)"]
  }
};
