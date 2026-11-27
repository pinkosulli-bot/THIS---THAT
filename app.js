(() => {
  "use strict";

  const STORAGE_KEY = "this-that:v1";
  const TYPES = {
    curious: { name: "호기심 탐험형", emoji: "🧭", tagline: "새로운 세계를 발견하는 즐거움", greeting: "오늘은 어떤 새로운 세계를 발견해 볼까요?", focus: "예상하지 못했던 분야와 새로운 발견" },
    collector: { name: "취향 수집형", emoji: "🎧", tagline: "좋아하는 것을 더 깊고 넓게", greeting: "당신의 취향을 한 뼘 더 넓혀볼까요?", focus: "좋아하는 분야의 깊이 있는 콘텐츠" },
    doer: { name: "활동 도전형", emoji: "🥾", tagline: "직접 경험하며 쌓아가는 즐거움", greeting: "오늘은 어떤 새로운 경험에 도전해 볼까요?", focus: "직접 움직이고 시도해 볼 수 있는 활동" },
    learner: { name: "지식 성장형", emoji: "📚", tagline: "알아가며 자라나는 즐거움", greeting: "오늘은 무엇을 새롭게 알아가 볼까요?", focus: "배움과 지적 호기심을 채우는 이야기" },
    balanced: { name: "일상 균형형", emoji: "☕", tagline: "일상의 작은 순간을 풍성하게", greeting: "오늘, 일상을 즐겁게 할 작은 발견은 무엇일까요?", focus: "일상을 가볍고 풍성하게 만드는 아이디어" }
  };
  const CATEGORY_LABELS = {
    music: "음악", food: "음식", travel: "여행", art: "문화·예술", books: "독서", games: "게임",
    outdoors: "야외 활동", fitness: "운동", science: "과학", history: "역사", technology: "기술",
    lifestyle: "생활", coffee: "카페", film: "영화·영상", language: "언어", wellbeing: "마음 돌봄"
  };
  const CATEGORY_EMOJI = {
    music: "🎵", food: "🍜", travel: "🗺️", art: "🎨", books: "📖", games: "🎮", outdoors: "🌿",
    fitness: "🏃", science: "🔭", history: "🏛️", technology: "💡", lifestyle: "🪴", coffee: "☕",
    film: "🎬", language: "🗣️", wellbeing: "🌙"
  };
  const RELATED = {
    music: ["art", "history", "film"], food: ["travel", "lifestyle", "coffee"], travel: ["outdoors", "food", "history"],
    art: ["film", "history", "music"], books: ["history", "language", "science"], games: ["technology", "art", "music"],
    outdoors: ["travel", "fitness", "science"], fitness: ["outdoors", "wellbeing", "lifestyle"], science: ["technology", "books", "history"],
    history: ["art", "books", "travel"], technology: ["science", "games", "art"], lifestyle: ["food", "wellbeing", "coffee"],
    coffee: ["books", "food", "lifestyle"], film: ["art", "music", "history"], language: ["travel", "books", "art"],
    wellbeing: ["lifestyle", "books", "fitness"]
  };
  const QUESTIONS = [
    { title: "요즘 유독 눈길이 가는 분야가 있나요?", hint: "관심 가는 것을 모두 골라주세요.", multiple: true, options: [
      ["음악과 공연", ["music"], { collector: 2, curious: 1 }], ["음식과 새로운 맛", ["food"], { collector: 1, balanced: 2 }],
      ["여행과 낯선 장소", ["travel"], { curious: 2, doer: 1 }], ["예술과 디자인", ["art"], { collector: 2, curious: 1 }],
      ["책과 이야기", ["books"], { learner: 1, collector: 1 }], ["게임과 디지털 문화", ["games"], { collector: 1, curious: 1 }],
      ["운동과 야외 활동", ["fitness", "outdoors"], { doer: 2 }], ["과학과 기술", ["science", "technology"], { learner: 2, curious: 1 }]
    ] },
    { title: "시간 가는 줄 모르고 즐기는 취미는 무엇인가요?", hint: "지금 즐기는 취미를 골라주세요.", multiple: true, options: [
      ["플레이리스트 만들기", ["music"], { collector: 2 }], ["요리하거나 맛집 찾기", ["food"], { balanced: 1, collector: 1 }],
      ["산책이나 등산", ["outdoors"], { doer: 2, balanced: 1 }], ["읽기와 글쓰기", ["books"], { learner: 1, balanced: 1 }],
      ["사진·그림·만들기", ["art"], { collector: 1, doer: 1 }], ["게임이나 퍼즐", ["games"], { collector: 1, curious: 1 }],
      ["운동이나 춤", ["fitness"], { doer: 2 }], ["아직 찾는 중이에요", [], { curious: 1 }]
    ] },
    { title: "새롭게 해보고 싶은 경험은 무엇인가요?", hint: "아직 해보지 못한 것도 괜찮아요.", multiple: true, options: [
      ["낯선 동네를 천천히 걸어보기", ["travel", "outdoors"], { curious: 2, doer: 1 }], ["새로운 악기나 장르 만나기", ["music"], { collector: 1, curious: 1 }],
      ["처음 보는 음식을 맛보기", ["food"], { curious: 1, doer: 1 }], ["작은 프로젝트 완성하기", ["art", "technology"], { doer: 2, learner: 1 }],
      ["전시나 공연 보러 가기", ["art", "music"], { collector: 1, doer: 1 }], ["새로운 주제 공부하기", ["science", "history"], { learner: 2 }],
      ["편안한 루틴 만들어보기", ["wellbeing", "lifestyle"], { balanced: 2 }]
    ] },
    { title: "어떤 콘텐츠를 가장 즐겨 보나요?", hint: "가장 가까운 하나를 골라주세요.", multiple: false, options: [
      ["짧고 가볍게 읽을 수 있는 이야기", ["film", "lifestyle"], { balanced: 2 }], ["깊이 있게 파고드는 긴 콘텐츠", ["books", "science"], { learner: 2, collector: 1 }],
      ["사진과 영상으로 보는 콘텐츠", ["art", "travel"], { curious: 1, collector: 1 }], ["직접 따라 해볼 수 있는 콘텐츠", ["fitness", "food"], { doer: 2 }],
      ["새로운 관점을 주는 콘텐츠", ["history", "art"], { curious: 2, learner: 1 }]
    ] },
    { title: "새로운 것을 발견할 때 어떤 방식이 좋아요?", hint: "더 끌리는 방식을 골라주세요.", multiple: false, options: [
      ["우연히 만나는 뜻밖의 추천", [], { curious: 2 }], ["좋아하는 것과 닮은 추천", [], { collector: 2 }],
      ["직접 찾아보고 비교하기", [], { learner: 2 }], ["친구와 함께 경험해보기", [], { doer: 1, balanced: 1 }],
      ["부담 없이 편안하게 둘러보기", [], { balanced: 2 }]
    ] },
    { title: "대체로 어떤 방식으로 즐기는 편인가요?", hint: "상황에 따라 달라도 괜찮아요.", multiple: false, options: [
      ["혼자 집중해서 즐기는 시간", [], { learner: 1, collector: 1, balanced: 1 }], ["친구나 가족과 함께하는 시간", [], { doer: 1, balanced: 1 }],
      ["혼자도 함께도 모두 좋아요", [], { curious: 1, balanced: 1 }]
    ] },
    { title: "마음이 더 편안해지는 경험은 무엇인가요?", hint: "요즘의 나에게 가까운 쪽을 골라주세요.", multiple: false, options: [
      ["몸을 움직이고 에너지를 쓰는 것", [], { doer: 2 }], ["차분히 보고 듣고 생각하는 것", [], { learner: 1, balanced: 1 }],
      ["둘 다 적당히 섞인 것", [], { curious: 1, balanced: 1 }]
    ] },
    { title: "요즘 새롭게 알아가고 싶은 주제는?", hint: "여러 개를 골라도 좋아요.", multiple: true, options: [
      ["자연과 우주의 원리", ["science"], { learner: 2, curious: 1 }], ["사람과 사회의 이야기", ["history"], { learner: 2 }],
      ["다른 나라의 언어와 문화", ["language", "travel"], { curious: 1, learner: 1 }], ["디지털 기술과 미래", ["technology"], { learner: 2, curious: 1 }],
      ["몸과 마음을 돌보는 방법", ["wellbeing"], { balanced: 1, learner: 1 }], ["요리와 식재료", ["food"], { balanced: 1, collector: 1 }]
    ] },
    { title: "일상에서 더 중요하게 느끼는 것은?", hint: "지금의 마음에 가까운 것을 골라주세요.", multiple: false, options: [
      ["새로운 자극과 변화", [], { curious: 2 }], ["좋아하는 것에 몰입하기", [], { collector: 2 }],
      ["직접 해보고 얻는 경험", [], { doer: 2 }], ["배우고 성장하는 감각", [], { learner: 2 }],
      ["편안함과 작은 즐거움", [], { balanced: 2 }]
    ] },
    { title: "어떤 추천을 받아보고 싶나요?", hint: "관심 있는 것을 모두 골라주세요.", multiple: true, options: [
      ["지금 좋아하는 분야의 새로운 발견", [], { collector: 2 }], ["평소 몰랐던 낯선 주제", [], { curious: 2 }],
      ["오늘 바로 해볼 수 있는 활동", [], { doer: 2 }], ["쉽고 흥미로운 배움", [], { learner: 2 }],
      ["일상을 기분 좋게 바꾸는 아이디어", [], { balanced: 2 }]
    ] },
    { title: "새로운 일을 시도할 때 어떤 편인가요?", hint: "정답은 없어요. 요즘의 나를 떠올려주세요.", multiple: false, options: [
      ["생각나면 일단 해보는 편", [], { doer: 2, curious: 1 }], ["조금 알아본 뒤 도전하는 편", [], { learner: 1, curious: 1 }],
      ["익숙한 것부터 천천히 넓히는 편", [], { collector: 1, balanced: 1 }], ["편안한 범위 안에서 즐기는 편", [], { balanced: 2 }]
    ] },
    { title: "콘텐츠를 볼 때 어떤 깊이가 좋아요?", hint: "상황에 따라 달라져도 괜찮아요.", multiple: false, options: [
      ["핵심만 쉽고 빠르게", [], { balanced: 1 }], ["배경까지 차근차근 알아보기", [], { learner: 2 }],
      ["한 분야를 깊고 넓게 파고들기", [], { collector: 2, learner: 1 }], ["가볍게 여러 주제를 둘러보기", [], { curious: 2 }]
    ] }
  ];
  const CONTENT = [
    { id: "c1", title: "좋아하는 음악을 더 깊게 듣는 법", category: "music", emoji: "🎧", color: "#e5dbe8", type: "collector", tags: ["music", "art"], description: "익숙한 곡에서 새로운 소리를 발견하는 작은 감상 습관." },
    { id: "c2", title: "동네 시장에서 시작하는 한 끼 여행", category: "food", emoji: "🍜", color: "#f0d9c9", type: "curious", tags: ["food", "travel"], description: "제철 재료와 오래된 가게에서 만나는 지역의 이야기." },
    { id: "c3", title: "초보자를 위한 별자리 산책", category: "science", emoji: "🔭", color: "#d8dced", type: "learner", tags: ["science", "outdoors"], description: "이번 달 밤하늘에서 눈으로 찾을 수 있는 별과 행성." },
    { id: "c4", title: "처음 가는 도시를 걷는 즐거움", category: "travel", emoji: "🗺️", color: "#d6e5dc", type: "doer", tags: ["travel", "outdoors"], description: "계획을 조금 비워두고 골목의 리듬을 따라가 보세요." },
    { id: "c5", title: "하루 10분, 마음을 정돈하는 기록", category: "wellbeing", emoji: "🌙", color: "#e6e1d5", type: "balanced", tags: ["wellbeing", "lifestyle", "books"], description: "잘 쓰려 하지 않아도 괜찮은 짧은 마음 기록법." },
    { id: "c6", title: "영화 속 색으로 보는 감정의 언어", category: "film", emoji: "🎬", color: "#e7d8d2", type: "collector", tags: ["film", "art"], description: "장면의 색감이 이야기를 전하는 방식을 살펴봅니다." },
    { id: "c7", title: "주말에 도전하는 쉬운 홈베이킹", category: "food", emoji: "🥐", color: "#f0e2c9", type: "doer", tags: ["food", "lifestyle"], description: "재료 몇 가지로 시작하는 향긋한 작은 프로젝트." },
    { id: "c8", title: "오래된 건축물에 숨은 생활의 흔적", category: "history", emoji: "🏛️", color: "#e8dfd3", type: "learner", tags: ["history", "art", "travel"], description: "건물의 모양과 재료로 읽어보는 그 시대의 일상." },
    { id: "c9", title: "나만의 산책 플레이리스트 만들기", category: "music", emoji: "🎼", color: "#dbe4ea", type: "balanced", tags: ["music", "outdoors"], description: "걸음의 속도에 맞춰 하루의 분위기를 바꿔보세요." },
    { id: "c10", title: "작은 화분 하나로 시작하는 식물 생활", category: "lifestyle", emoji: "🪴", color: "#dce8d9", type: "balanced", tags: ["lifestyle", "wellbeing"], description: "햇빛과 물, 작은 관심으로 키워가는 초록 루틴." },
    { id: "c11", title: "게임 사운드가 몰입을 만드는 순간", category: "games", emoji: "🎮", color: "#d9dce9", type: "curious", tags: ["games", "technology", "music"], description: "효과음과 배경음악이 플레이 경험을 바꾸는 방식." },
    { id: "c12", title: "커피 한 잔으로 알아보는 향의 세계", category: "coffee", emoji: "☕", color: "#e8d9cf", type: "collector", tags: ["coffee", "food"], description: "원두와 추출 방식이 만드는 다채로운 향의 차이." },
    { id: "c13", title: "가볍게 시작하는 사진 산책", category: "art", emoji: "📷", color: "#e6e2d7", type: "doer", tags: ["art", "travel"], description: "특별한 장비 없이 오늘의 빛과 모양을 담아보세요." },
    { id: "c14", title: "인공지능은 어떻게 문장을 이해할까?", category: "technology", emoji: "🤖", color: "#d9e3e7", type: "learner", tags: ["technology", "science"], description: "복잡한 기술을 일상적인 예시로 천천히 들여다봅니다." },
    { id: "c15", title: "처음 만나는 재즈, 듣기 가이드", category: "music", emoji: "🎷", color: "#e8ddc8", type: "collector", tags: ["music", "art", "history"], description: "리듬과 즉흥 연주의 매력을 편안하게 느껴보세요." },
    { id: "c16", title: "도시 가까이에서 만나는 숲길", category: "outdoors", emoji: "🌳", color: "#d6e5d7", type: "doer", tags: ["outdoors", "fitness", "travel"], description: "복잡한 준비 없이 가볍게 떠날 수 있는 초록 코스." },
    { id: "c17", title: "짧은 이야기로 배우는 우주의 시간", category: "science", emoji: "🌌", color: "#dedcee", type: "learner", tags: ["science", "books"], description: "별빛을 통해 아주 오래전 우주의 모습을 상상합니다." },
    { id: "c18", title: "취향을 모으는 작은 컬렉션 아이디어", category: "art", emoji: "🖼️", color: "#eadbd7", type: "collector", tags: ["art", "books", "lifestyle"], description: "엽서, 문장, 색처럼 마음에 남는 것을 모아보세요." },
    { id: "c19", title: "집에서 따라 하는 5분 스트레칭", category: "fitness", emoji: "🧘", color: "#dce8e2", type: "doer", tags: ["fitness", "wellbeing"], description: "오래 앉아 있던 몸을 부드럽게 깨우는 짧은 움직임." },
    { id: "c20", title: "세계의 아침 식탁 구경하기", category: "food", emoji: "🥣", color: "#efe2ca", type: "curious", tags: ["food", "travel", "history"], description: "각기 다른 하루의 시작에 담긴 문화와 풍경." },
    { id: "c21", title: "책 한 권에서 시작하는 새로운 분야", category: "books", emoji: "📚", color: "#dcded3", type: "curious", tags: ["books", "science", "history"], description: "관심 없던 분야도 첫 장은 의외로 재미있을 수 있어요." },
    { id: "c22", title: "하루를 바꾸는 나만의 저녁 루틴", category: "lifestyle", emoji: "🕯️", color: "#e8dfd4", type: "balanced", tags: ["lifestyle", "wellbeing"], description: "바쁜 하루의 끝을 차분하게 마무리하는 작은 습관." },
    { id: "c23", title: "언어마다 다른 재미있는 표현들", category: "language", emoji: "💬", color: "#dce3e9", type: "curious", tags: ["language", "travel", "books"], description: "말과 표현 속에서 발견하는 낯선 문화의 시선." },
    { id: "c24", title: "음악 페스티벌을 더 즐겁게 준비하기", category: "music", emoji: "🎤", color: "#ecd9dd", type: "doer", tags: ["music", "travel", "outdoors"], description: "좋아하는 무대를 온전히 즐기기 위한 가벼운 준비." },
    { id: "c25", title: "매일 쓰는 물건의 디자인 이야기", category: "art", emoji: "🪑", color: "#e5e0d5", type: "learner", tags: ["art", "technology", "history"], description: "평범한 물건이 지금의 모양이 되기까지의 생각." },
    { id: "c26", title: "동네 카페에서 보내는 느린 오후", category: "coffee", emoji: "☕", color: "#e9ded3", type: "balanced", tags: ["coffee", "books", "lifestyle"], description: "잠깐 멈춰서 주변의 분위기를 천천히 즐겨보세요." },
    { id: "c27", title: "가볍게 즐기는 보드게임의 세계", category: "games", emoji: "🎲", color: "#e3dfe9", type: "doer", tags: ["games", "art"], description: "처음 만난 사람과도 웃으며 즐길 수 있는 놀이들." },
    { id: "c28", title: "작은 습관으로 만드는 움직임의 기쁨", category: "fitness", emoji: "🚲", color: "#dce6da", type: "balanced", tags: ["fitness", "outdoors", "wellbeing"], description: "운동을 목표보다 기분 좋은 일상의 일부로 만들어보세요." }
  ];

  const app = document.getElementById("app");
  const toast = document.getElementById("toast");
  const modalRoot = document.getElementById("modal-root");
  let toastTimer;
  let currentPage = "discover";
  let surveyStep = -1;
  let surveyAnswers = {};
  let categoryFilter = "all";
  let searchText = "";
  let chatMessages = [{ role: "assistant", text: "안녕하세요! 관심 있는 주제나 궁금한 점을 편하게 물어보세요. 지금의 관심사에 맞춰 함께 탐색해 볼게요." }];
  let state = loadState();

  function defaultState() {
    return { userId: createId(), profile: null, answers: {}, draftAnswers: {}, draftStep: -1, savedIds: [], dismissedIds: [], viewedIds: [], goals: [], theme: null, discoveries: [] };
  }
  function createId() {
    return globalThis.crypto && typeof globalThis.crypto.randomUUID === "function"
      ? globalThis.crypto.randomUUID()
      : `visitor-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }
  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return defaultState();
      const parsed = JSON.parse(saved);
      const base = defaultState();
      const candidate = parsed.profile;
      const profile = candidate && TYPES[candidate.primary] && candidate.scores && typeof candidate.scores === "object"
        ? {
            primary: candidate.primary,
            secondary: Array.isArray(candidate.secondary) ? candidate.secondary.filter(type => TYPES[type]) : [],
            scores: Object.fromEntries(Object.keys(TYPES).map(type => [type, Number.isFinite(candidate.scores[type]) ? candidate.scores[type] : 0])),
            interests: Array.isArray(candidate.interests) ? candidate.interests.filter(tag => CATEGORY_LABELS[tag]) : [],
            selectionStats: answerStatistics(parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {}),
            updatedAt: typeof candidate.updatedAt === "string" ? candidate.updatedAt : new Date().toISOString()
          }
        : null;
      return {
        ...base,
        ...parsed,
        userId: typeof parsed.userId === "string" && parsed.userId ? parsed.userId : base.userId,
        profile,
        answers: parsed.answers && typeof parsed.answers === "object" && !Array.isArray(parsed.answers) ? parsed.answers : {},
        draftAnswers: parsed.draftAnswers && typeof parsed.draftAnswers === "object" && !Array.isArray(parsed.draftAnswers) ? parsed.draftAnswers : {},
        draftStep: Number.isInteger(parsed.draftStep) && parsed.draftStep >= 0 && parsed.draftStep < QUESTIONS.length ? parsed.draftStep : -1,
        savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds.filter(id => CONTENT.some(item => item.id === id)) : [],
        dismissedIds: Array.isArray(parsed.dismissedIds) ? parsed.dismissedIds.filter(id => CONTENT.some(item => item.id === id)) : [],
        viewedIds: Array.isArray(parsed.viewedIds) ? parsed.viewedIds.filter(id => CONTENT.some(item => item.id === id)) : [],
        goals: Array.isArray(parsed.goals) ? parsed.goals.filter(goal => goal && typeof goal.text === "string") : [],
        discoveries: Array.isArray(parsed.discoveries) ? parsed.discoveries.filter(item => item && CONTENT.some(content => content.id === item.id)) : [],
        theme: parsed.theme === "dark" || parsed.theme === "light" ? parsed.theme : null
      };
    } catch (error) {
      console.error("개인화 데이터를 불러오지 못했습니다.", error);
      return defaultState();
    }
  }
  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      console.error("개인화 데이터를 저장하지 못했습니다.", error);
      showToast("브라우저 저장 공간에 기록하지 못했어요. 저장 공간을 확인해 주세요.");
      return false;
    }
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }
  function setTheme(theme) {
    state.theme = theme;
    document.body.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#171816" : "#f7f7f5";
    document.getElementById("theme-toggle").textContent = theme === "dark" ? "☀" : "☾";
    document.getElementById("theme-toggle").setAttribute("aria-label", theme === "dark" ? "화이트모드로 전환" : "다크모드로 전환");
    persist();
  }
  function escAttr(value) { return escapeHtml(value); }
  function toSelected(questionIndex, answer) {
    const options = QUESTIONS[questionIndex].options;
    return options.findIndex(option => option[0] === answer);
  }
  function answerStatistics(answers) {
    const byQuestion = QUESTIONS.map((question, questionIndex) => {
      const answer = answers?.[questionIndex];
      const selected = answer === undefined || answer === null ? [] : Array.isArray(answer) ? answer : [answer];
      const selections = [];
      for (const label of selected) {
        if (toSelected(questionIndex, label) >= 0) {
          const existing = selections.find(item => item.label === label);
          if (existing) existing.count++;
          else selections.push({ label, count: 1 });
        }
      }
      return { title: question.title, selections };
    }).filter(question => question.selections.length);
    return {
      totalSelections: byQuestion.reduce((total, question) => total + question.selections.reduce((sum, item) => sum + item.count, 0), 0),
      byQuestion
    };
  }
  function renderSelectionStats(answers) {
    const stats = answerStatistics(answers);
    if (!stats.totalSelections) return `<div class="empty-state"><strong>아직 집계된 답변이 없어요</strong>설문에 답하면 선택한 항목이 여기에 모여요.</div>`;
    return `<p class="muted selection-summary">총 ${stats.totalSelections}개 항목을 선택했어요. 복수 선택 문항은 선택한 항목을 모두 집계합니다. 통계는 이 브라우저의 개인 응답 기준이에요.</p>
      <div class="answer-stats">${stats.byQuestion.map(question => `<div class="answer-stat-row"><strong>${escapeHtml(question.title)}</strong><div>${question.selections.map(item => `<span class="chip">${escapeHtml(item.label)} <b>×${item.count}</b></span>`).join("")}</div></div>`).join("")}</div>`;
  }
  function calculateProfile(answers) {
    const totals = Object.fromEntries(Object.keys(TYPES).map(type => [type, 0]));
    const interests = {};
    for (let questionIndex = 0; questionIndex < QUESTIONS.length; questionIndex++) {
      const question = QUESTIONS[questionIndex];
      let selected = answers[questionIndex];
      if (selected === undefined || selected === null) continue;
      if (!Array.isArray(selected)) selected = [selected];
      for (const label of selected) {
        const index = toSelected(questionIndex, label);
        if (index < 0) continue;
        const [, tags, scores] = question.options[index];
        Object.entries(scores).forEach(([type, score]) => { totals[type] += score; });
        tags.forEach(tag => { interests[tag] = (interests[tag] || 0) + 1; });
      }
    }
    const sum = Object.values(totals).reduce((total, score) => total + score, 0);
    const percentages = Object.fromEntries(Object.entries(totals).map(([type, score]) => [type, sum ? Math.round(score / sum * 100) : 0]));
    const roundedSum = Object.values(percentages).reduce((total, score) => total + score, 0);
    if (sum && roundedSum !== 100) {
      const top = Object.keys(percentages).sort((a, b) => percentages[b] - percentages[a])[0];
      percentages[top] += 100 - roundedSum;
    }
    const rankedTypes = Object.keys(percentages).sort((a, b) => percentages[b] - percentages[a]);
    const rankedInterests = Object.entries(interests).sort((a, b) => b[1] - a[1]).map(([category]) => category);
    return {
      scores: percentages,
      primary: rankedTypes[0],
      secondary: rankedTypes.slice(1, 3),
      interests: rankedInterests,
      selectionStats: answerStatistics(answers),
      updatedAt: new Date().toISOString()
    };
  }
  function selectedTypes() {
    return state.profile ? Object.keys(TYPES).sort((a, b) => state.profile.scores[b] - state.profile.scores[a]) : Object.keys(TYPES);
  }
  function categoryOrder() {
    const interests = state.profile?.interests || [];
    return Object.keys(CATEGORY_LABELS).sort((a, b) => {
      const aIndex = interests.indexOf(a), bIndex = interests.indexOf(b);
      if (aIndex !== -1 || bIndex !== -1) return (aIndex === -1 ? 99 : aIndex) - (bIndex === -1 ? 99 : bIndex);
      const aTypeScore = CONTENT.filter(item => item.category === a).reduce((total, item) => total + (state.profile?.scores[item.type] || 0), 0);
      const bTypeScore = CONTENT.filter(item => item.category === b).reduce((total, item) => total + (state.profile?.scores[item.type] || 0), 0);
      return bTypeScore - aTypeScore || CATEGORY_LABELS[a].localeCompare(CATEGORY_LABELS[b], "ko");
    });
  }
  function recommendations(limit = 8) {
    const interests = state.profile?.interests || [];
    const related = [...new Set(interests.flatMap(tag => RELATED[tag] || []))].filter(tag => !interests.includes(tag));
    const savedTags = CONTENT.filter(item => state.savedIds.includes(item.id)).flatMap(item => item.tags);
    const dismissed = new Set(state.dismissedIds || []);
    const viewed = new Set(state.viewedIds || []);
    const eligible = CONTENT.filter(item => !dismissed.has(item.id));
    const score = item => {
      const direct = item.tags.filter(tag => interests.includes(tag)).length;
      const adjacent = item.tags.filter(tag => related.includes(tag)).length;
      const savedAffinity = item.tags.filter(tag => savedTags.includes(tag)).length;
      const typeScore = state.profile?.scores[item.type] || 0;
      return direct * 100 + adjacent * 25 + savedAffinity * 18 + typeScore / 5;
    };
    const byScore = (a, b) => score(b) - score(a) || a.id.localeCompare(b.id);
    const direct = eligible.filter(item => item.tags.some(tag => interests.includes(tag))).sort(byScore);
    const adjacent = eligible.filter(item => !direct.includes(item) && item.tags.some(tag => related.includes(tag))).sort(byScore);
    const newToUser = eligible.filter(item => !direct.includes(item) && !adjacent.includes(item)).sort(byScore);
    const counts = [Math.round(limit * .6), Math.round(limit * .3), 0];
    counts[2] = limit - counts[0] - counts[1];
    const chosen = [];
    [direct, adjacent, newToUser].forEach((bucket, index) => {
      const unseen = bucket.filter(item => !viewed.has(item.id));
      chosen.push(...unseen.slice(0, counts[index]));
    });
    if (chosen.length < limit) {
      const used = new Set(chosen.map(item => item.id));
      chosen.push(...eligible.filter(item => !used.has(item.id) && !viewed.has(item.id)).sort(byScore).slice(0, limit - chosen.length));
    }
    if (chosen.length < Math.min(limit, eligible.length)) {
      const used = new Set(chosen.map(item => item.id));
      chosen.push(...eligible.filter(item => !used.has(item.id)).sort(byScore).slice(0, limit - chosen.length));
    }
    return chosen;
  }
  function recommendationHeading() {
    const type = TYPES[state.profile?.primary] || TYPES.curious;
    const headings = {
      curious: ["오늘의 새로운 발견", "평소 접하지 않았던 세계를 만나보세요."],
      collector: ["당신의 취향을 더 깊게", "좋아하는 것에서 이어지는 새로운 이야기를 골랐어요."],
      doer: ["오늘의 작은 도전", "직접 경험해 볼 수 있는 새로운 아이디어예요."],
      learner: ["오늘의 지식 한 조각", "쉽게 시작해 더 깊이 알아갈 수 있는 주제예요."],
      balanced: ["일상을 위한 작은 발견", "오늘을 조금 더 풍성하게 해줄 콘텐츠예요."]
    };
    return headings[state.profile?.primary] || [type.name, type.focus];
  }
  function renderCard(item) {
    const saved = state.savedIds.includes(item.id);
    return `<article class="content-card">
      <div class="card-art" style="--card-color:${item.color}">
        <span aria-hidden="true">${item.emoji}</span>
        <div class="card-actions">
          <button class="round-action" data-action="save" data-id="${item.id}" aria-label="${saved ? "저장 취소" : "저장"}">${saved ? "♥" : "♡"}</button>
          <button class="round-action" data-action="dismiss" data-id="${item.id}" aria-label="관심 없음">×</button>
        </div>
      </div>
      <div class="card-body">
        <span class="card-category">${CATEGORY_LABELS[item.category]}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
        <button class="text-button" data-action="detail" data-id="${item.id}">살펴보기 →</button>
      </div>
    </article>`;
  }
  function renderCards(items) {
    if (!items.length) return `<div class="empty-state"><strong>새로운 발견이 기다리고 있어요</strong>관심 없음을 표시한 콘텐츠가 많아요. 취향을 다시 알아보거나 저장된 콘텐츠를 둘러보세요.</div>`;
    return `<div class="content-grid">${items.map(renderCard).join("")}</div>`;
  }
  function renderHome() {
    const type = TYPES[state.profile?.primary] || TYPES.curious;
    const hello = type.greeting;
    const [heading, subheading] = recommendationHeading();
    const recommended = recommendations(8);
    const categories = categoryOrder().slice(0, 10);
    const ranked = selectedTypes();
    const secondary = TYPES[ranked[1]] || TYPES.collector;
    const savedCount = state.savedIds.length;
    return `<section class="hero">
      <div class="hero-copy">
        <span class="eyebrow">YOUR WORLD, YOUR WAY</span>
        <h1>${escapeHtml(hello)}</h1>
        <p>${escapeHtml(type.focus)}를 중심으로, 당신의 관심사에서 이어지는 새로운 발견을 모았어요.</p>
        <button class="button" data-action="random">무엇이든 발견하기 <span aria-hidden="true">↗</span></button>
      </div>
      <div class="hero-art" aria-hidden="true"><span class="hero-symbol">&</span></div>
    </section>
    <section>
      <div class="section-head"><div><span class="eyebrow">PICKED FOR YOU</span><h2>${escapeHtml(heading)}</h2><p>${escapeHtml(subheading)}</p></div><button class="text-button" data-action="page" data-page="discover">모두 보기 →</button></div>
      ${renderCards(recommended.slice(0, 4))}
    </section>
    <section>
      <div class="section-head"><div><span class="eyebrow">FOLLOW YOUR CURIOSITY</span><h2>관심 분야를 따라가 볼까요?</h2><p>관심사와 선호 유형을 바탕으로 순서를 정했어요.</p></div></div>
      <div class="category-row">${categories.map(category => `<button class="chip" data-action="category" data-category="${category}">${CATEGORY_EMOJI[category]} ${CATEGORY_LABELS[category]}</button>`).join("")}</div>
    </section>
    <section class="split-section">
      <article class="feature-tile"><div><span class="tile-icon">${TYPES[ranked[0]].emoji}</span><h3>${escapeHtml(TYPES[ranked[0]].name)}를 위한 ${ranked[0] === "learner" ? "배움" : ranked[0] === "doer" ? "도전" : "탐험"}</h3><p>${escapeHtml(TYPES[ranked[0]].focus)}에서 이어지는 콘텐츠를 모아봤어요.</p></div><button class="button secondary small" data-action="type-feed" data-type="${ranked[0]}">둘러보기</button></article>
      <article class="feature-tile"><div><span class="tile-icon">${secondary.emoji}</span><h3>${escapeHtml(secondary.name)}의 시선도 더해볼게요</h3><p>당신의 다른 취향도 놓치지 않고 새로운 관점을 제안해요.</p></div><button class="button secondary small" data-action="type-feed" data-type="${ranked[1]}">새로운 조합 보기</button></article>
    </section>
    <section>
      <div class="section-head"><div><span class="eyebrow">YOUR COLLECTION</span><h2>나를 위한 공간</h2><p>저장한 콘텐츠 ${savedCount}개와 목표를 모아두었어요.</p></div><button class="button secondary small" data-action="page" data-page="space">내 공간 열기</button></div>
    </section>`;
  }
  function renderDiscover() {
    const items = recommendations(CONTENT.length).filter(item => {
      const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
      const matchesSearch = !searchText || `${item.title} ${item.description} ${CATEGORY_LABELS[item.category]}`.toLowerCase().includes(searchText.toLowerCase());
      return matchesCategory && matchesSearch;
    });
    return `<div class="page-title"><div><span class="eyebrow">EXPLORE SOMETHING NEW</span><h1>발견하기</h1><p>좋아하는 것에서 출발해, 아직 몰랐던 곳까지 둘러보세요.</p></div><button class="button secondary small" data-action="random">랜덤 발견 ↗</button></div>
      <div class="discover-toolbar"><input class="search-input" type="search" id="content-search" placeholder="관심 있는 콘텐츠 찾기" value="${escAttr(searchText)}" aria-label="콘텐츠 검색"><div class="category-row">
        <button class="chip ${categoryFilter === "all" ? "active" : ""}" data-action="category-filter" data-category="all">전체</button>
        ${categoryOrder().map(category => `<button class="chip ${categoryFilter === category ? "active" : ""}" data-action="category-filter" data-category="${category}">${CATEGORY_LABELS[category]}</button>`).join("")}
      </div></div>
      ${renderCards(items)}
      <p class="empty-note">${state.dismissedIds.length ? "관심 없음으로 표시한 콘텐츠는 추천에서 제외하고 있어요." : "추천은 관심 분야 60%, 연결된 분야 30%, 새로운 분야 10% 비중으로 구성돼요."}</p>`;
  }
  function scoreRows(compact = false) {
    return selectedTypes().map(type => {
      const score = state.profile?.scores?.[type] || 0;
      return `<div class="${compact ? "mini-score" : "score-row"}"><span>${TYPES[type].emoji} ${TYPES[type].name}</span><div class="score-bar"><span style="width:${score}%"></span></div><strong>${score}%</strong></div>`;
    }).join("");
  }
  function renderSpace() {
    const profile = state.profile;
    const saved = CONTENT.filter(item => state.savedIds.includes(item.id));
    const recent = (state.discoveries || []).slice(-5).reverse();
    const mainType = TYPES[profile?.primary] || TYPES.curious;
    return `<div class="page-title"><div><span class="eyebrow">A LITTLE SPACE, JUST FOR YOU</span><h1>내 공간</h1><p>취향은 고정된 답이 아니라, 지금의 나를 비추는 기록이에요.</p></div></div>
      <div class="space-grid">
        <section class="space-panel"><h2>나의 개인화 유형</h2><div class="profile-overview"><span class="type-emoji">${mainType.emoji}</span><div><strong>${mainType.name}</strong><small>${mainType.tagline}</small></div></div>
          <div class="mini-scores">${scoreRows(true)}</div>
          <div class="section-head" style="margin:22px 0 8px"><div><h3 style="font-size:14px">주요 관심 분야</h3></div></div>
          <div class="interest-chips">${(profile?.interests || []).length ? profile.interests.map(tag => `<span class="chip">${CATEGORY_EMOJI[tag]} ${CATEGORY_LABELS[tag]}</span>`).join("") : `<span class="muted">아직 등록된 관심사가 없어요.</span>`}</div>
          <div class="inline-actions" style="margin-top:22px"><button class="button small" data-action="retake">취향 다시 알아보기</button><button class="button secondary small" data-action="reset">개인화 데이터 초기화</button></div>
        </section>
        <section class="space-panel"><h2>목표와 계획</h2><form class="goal-form" id="goal-form"><input id="goal-input" maxlength="80" placeholder="작은 목표를 적어보세요" aria-label="새 목표"><button class="button small" type="submit">추가</button></form>
          <div class="goal-list">${state.goals.length ? state.goals.map((goal, index) => `<div class="goal-item"><span>${escapeHtml(goal.text)}</span><button data-action="remove-goal" data-index="${index}" aria-label="목표 삭제">×</button></div>`).join("") : `<p class="muted" style="font-size:12px">아직 목표가 없어요. 작은 계획부터 적어보세요.</p>`}</div>
        </section>
        <section class="space-panel"><h2>저장한 콘텐츠 <span class="muted" style="font-size:13px;font-weight:400">(${saved.length})</span></h2>${saved.length ? `<div class="record-list">${saved.map(item => `<div class="record-item"><span>${item.emoji}</span><strong>${escapeHtml(item.title)}</strong><small>${CATEGORY_LABELS[item.category]}</small><button class="text-button" data-action="detail" data-id="${item.id}">보기</button></div>`).join("")}</div>` : `<div class="empty-state"><strong>아직 저장한 콘텐츠가 없어요</strong>마음에 드는 발견을 저장하면 여기에 모아둘게요.</div>`}</section>
        <section class="space-panel"><h2>나의 발견 기록</h2>${recent.length ? `<div class="record-list">${recent.map(item => `<div class="record-item"><span>${item.emoji}</span><strong>${escapeHtml(item.title)}</strong><small>${CATEGORY_LABELS[item.category]}</small></div>`).join("")}</div>` : `<div class="empty-state"><strong>첫 발견을 기다리고 있어요</strong>콘텐츠를 살펴보면 기록에 남아요.</div>`}</section>
        <section class="space-panel"><h2>설문 선택 항목 통계</h2>${renderSelectionStats(state.answers)}</section>
      </div>
      <p class="empty-note">이 브라우저에만 저장되는 개인화 정보 · 사용자 ID ${escapeHtml(profile ? state.userId.slice(0, 8) : "방문자")}</p>`;
  }
  function renderAssistant() {
    const interestLabels = state.profile?.interests.slice(0, 5).map(tag => CATEGORY_LABELS[tag]) || [];
    return `<div class="page-title"><div><span class="eyebrow">A COMPANION FOR CURIOSITY</span><h1>AI 도우미</h1><p>궁금한 것을 물어보고, 관심사에서 이어지는 탐색을 시작해 보세요.</p></div></div>
      <div class="assistant-layout"><section class="chat-panel"><div class="chat-messages" id="chat-messages">${chatMessages.map(message => `<div class="message ${message.role}">${escapeHtml(message.text)}</div>`).join("")}</div>
        <form class="chat-form" id="chat-form"><input id="chat-input" autocomplete="off" maxlength="500" placeholder="무엇이 궁금한가요?" aria-label="질문 입력"><button class="button" type="submit">보내기 ↗</button></form></section>
        <aside class="context-panel"><h3>당신의 관심사</h3><p>질문을 가장 먼저 다루고, 관련 탐색은 원할 때만 덧붙일게요.</p><div class="context-tags">${interestLabels.length ? interestLabels.map(tag => `<span class="chip">${tag}</span>`).join("") : `<span class="muted" style="font-size:12px">관심사를 아직 등록하지 않았어요.</span>`}</div><div class="notice">현재 도우미는 외부 생성형 AI를 호출하지 않는 로컬 데모예요. 질문에 맞춘 기본 안내와 관심사 기반 탐색 제안을 제공하며, 복잡한 질문에는 한계가 있어요.</div></aside>
      </div>`;
  }
  function render() {
    document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.page === currentPage));
    if (surveyStep >= 0 && surveyStep <= QUESTIONS.length) {
      app.innerHTML = surveyStep === QUESTIONS.length ? renderResult() : renderQuestion();
      return;
    }
    if (!state.profile) {
      app.innerHTML = renderWelcome();
      return;
    }
    app.innerHTML = currentPage === "assistant" ? renderAssistant() : currentPage === "space" ? renderSpace() : currentPage === "discover" ? renderHome() : renderDiscover();
  }
  function renderWelcome() {
    return `<section class="welcome"><span class="eyebrow">THIS & THAT · PERSONAL DISCOVERY</span><h1>당신만의 발견 공간을<br>만들어 볼까요?</h1><p>몇 가지 질문에 답하면 당신의 취향과 관심사에 맞는 특별한 탐색 공간을 만들어 드릴게요. 지금의 관심사를 살펴보는 과정이며, 어떤 성격을 규정하지 않아요.</p>
      <div class="welcome-points"><div class="welcome-point"><strong>약 3분</strong><span>12개의 가벼운 질문에 답해요</span></div><div class="welcome-point"><strong>내 취향대로</strong><span>여러 관심사를 함께 선택할 수 있어요</span></div><div class="welcome-point"><strong>언제든 수정</strong><span>결과는 나중에 다시 바꿀 수 있어요</span></div></div>
      <button class="button" data-action="begin-survey">${state.draftStep >= 0 ? "이어서 답하기" : "나의 취향 알아보기"} <span>→</span></button></section>`;
  }
  function renderQuestion() {
    const question = QUESTIONS[surveyStep];
    const answer = surveyAnswers[surveyStep];
    const selected = answer === undefined ? [] : Array.isArray(answer) ? answer : [answer];
    return `<section class="survey-card"><div class="survey-top"><span>나의 취향 알아보기</span><span>${surveyStep + 1} / ${QUESTIONS.length}</span></div>
      <div class="progress-track"><div class="progress-fill" style="width:${(surveyStep + 1) / QUESTIONS.length * 100}%"></div></div>
      <h2 class="question-title">${escapeHtml(question.title)}</h2><p class="question-hint">${escapeHtml(question.hint)} ${question.multiple ? "여러 개 선택 가능" : "하나만 선택"}</p>
      <div class="option-list">${question.options.map(([label], index) => `<button class="option ${selected.includes(label) ? "selected" : ""}" data-action="answer" data-index="${index}" data-multiple="${question.multiple}" aria-pressed="${selected.includes(label)}"><span class="option-check">${selected.includes(label) ? "✓" : ""}</span>${escapeHtml(label)}</button>`).join("")}</div>
      <div class="survey-actions"><button class="button ghost" data-action="previous" ${surveyStep === 0 ? "disabled" : ""}>← 이전</button><div class="survey-actions-right"><button class="button secondary" data-action="skip">건너뛰기</button><button class="button" data-action="next">${surveyStep === QUESTIONS.length - 1 ? "결과 보기" : "다음"} →</button></div></div>
    </section>`;
  }
  function renderResult() {
    const profile = calculateProfile(surveyAnswers);
    const main = TYPES[profile.primary];
    const interests = profile.interests.slice(0, 6);
    const previewItems = previewRecommendations(profile, surveyAnswers);
    return `<div class="result-wrap"><div class="result-header"><span class="eyebrow">YOUR DISCOVERY PROFILE</span><h1>당신만의 세상이 준비됐어요.</h1><p>당신의 관심사와 취향을 바탕으로 새로운 발견의 공간을 만들었어요.</p></div>
      <section class="result-card"><div class="primary-type"><span class="type-emoji">${main.emoji}</span><div><strong>${main.name}</strong><small>${main.tagline}</small></div></div>
        <div class="score-list">${Object.keys(TYPES).sort((a,b) => profile.scores[b] - profile.scores[a]).map(type => `<div class="score-row"><span>${TYPES[type].emoji} ${TYPES[type].name}</span><div class="score-bar"><span style="width:${profile.scores[type]}%"></span></div><strong>${profile.scores[type]}%</strong></div>`).join("")}</div>
        <h3 style="margin:25px 0 0">주요 관심 분야</h3><div class="interest-chips">${interests.length ? interests.map(tag => `<span class="chip">${CATEGORY_EMOJI[tag]} ${CATEGORY_LABELS[tag]}</span>`).join("") : `<span class="muted">다양한 주제로 탐험을 시작해 볼게요.</span>`}</div>
        <h3 style="margin:25px 0 0">선택 항목별 응답 통계</h3>${renderSelectionStats(surveyAnswers)}
        <h3 style="margin:25px 0 0">새로운 발견 미리보기</h3><div class="content-grid" style="margin-top:14px">${previewItems.map(item => `<article class="content-card"><div class="card-art" style="--card-color:${item.color}">${item.emoji}</div><div class="card-body"><span class="card-category">${CATEGORY_LABELS[item.category]}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></div></article>`).join("")}</div>
        <p class="result-note">이 결과는 고정된 성격 유형이 아니라 지금 선택한 관심사와 취향을 나타내요. 언제든 내 공간에서 다시 알아볼 수 있어요.</p>
      </section><div class="result-actions"><button class="button" data-action="finish-survey">나만의 공간 시작하기 →</button><button class="button secondary" data-action="edit-survey">답변 수정</button></div></div>`;
  }
  function previewRecommendations(profile, answers) {
    const previousProfile = state.profile;
    state.profile = profile;
    const list = recommendations(3);
    state.profile = previousProfile;
    return list.length ? list : CONTENT.slice(0, 3);
  }
  function recordViewed(item) {
    state.viewedIds = [...new Set([...(state.viewedIds || []), item.id])].slice(-50);
    state.discoveries = [...(state.discoveries || []).filter(record => record.id !== item.id), { id: item.id, title: item.title, emoji: item.emoji, category: item.category }].slice(-20);
    persist();
  }
  function showDetail(id) {
    const item = CONTENT.find(content => content.id === id);
    if (!item) return;
    recordViewed(item);
    const saved = state.savedIds.includes(item.id);
    modalRoot.innerHTML = `<div class="modal-backdrop" data-action="close-modal"><article class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" data-action="close-modal" aria-label="닫기">×</button>
      <div class="modal-art" style="background:${item.color}">${item.emoji}</div><span class="eyebrow">${CATEGORY_LABELS[item.category]}</span><h2 id="modal-title">${escapeHtml(item.title)}</h2><p>${escapeHtml(item.description)}<br><br>이 주제에서 더 알아볼 만한 연결 분야: ${item.tags.filter(tag => tag !== item.category).map(tag => CATEGORY_LABELS[tag]).join(", ") || "새로운 발견"}.</p>
      <div class="modal-actions"><button class="button" data-action="save" data-id="${item.id}">${saved ? "저장됨 ♥" : "콘텐츠 저장 ♡"}</button><button class="button secondary" data-action="dismiss" data-id="${item.id}">관심 없음</button></div></article></div>`;
  }
  function toggleSaved(id) {
    if (state.savedIds.includes(id)) {
      state.savedIds = state.savedIds.filter(savedId => savedId !== id);
      showToast("저장 목록에서 삭제했어요.");
    } else {
      state.savedIds.push(id);
      showToast("내 공간에 저장했어요.");
    }
    persist();
    if (modalRoot.innerHTML) showDetail(id);
    else render();
  }
  function dismissContent(id) {
    state.dismissedIds = [...new Set([...state.dismissedIds, id])];
    persist();
    modalRoot.innerHTML = "";
    showToast("이 콘텐츠를 추천에서 제외했어요.");
    render();
  }
  function chooseAnswer(optionIndex) {
    const question = QUESTIONS[surveyStep];
    const label = question.options[optionIndex][0];
    if (question.multiple) {
      const selected = Array.isArray(surveyAnswers[surveyStep]) ? [...surveyAnswers[surveyStep]] : [];
      surveyAnswers[surveyStep] = selected.includes(label) ? selected.filter(value => value !== label) : [...selected, label];
    } else {
      surveyAnswers[surveyStep] = label;
    }
    state.draftAnswers = surveyAnswers;
    state.draftStep = surveyStep;
    persist();
    render();
  }
  function advanceSurvey(skip = false) {
    if (!skip && surveyAnswers[surveyStep] === undefined) {
      showToast("답변을 선택하거나 건너뛰어 주세요.");
      return;
    }
    if (surveyStep === QUESTIONS.length - 1) surveyStep = QUESTIONS.length;
    else surveyStep++;
    state.draftStep = surveyStep === QUESTIONS.length ? -1 : surveyStep;
    persist();
    render();
  }
  function beginRetake() {
    surveyAnswers = { ...(state.answers || {}) };
    state.draftAnswers = surveyAnswers;
    surveyStep = 0;
    state.draftStep = 0;
    persist();
    render();
  }
  function generateAssistantReply(question) {
    const normalized = question.toLowerCase();
    const interestNames = (state.profile?.interests || []).slice(0, 3).map(tag => CATEGORY_LABELS[tag]);
    let response;
    if (/안녕|하이|hello/.test(normalized)) response = "안녕하세요! 오늘 궁금한 주제가 있나요? 작은 질문부터 같이 살펴봐요.";
    else if (/추천|뭐|무엇|할까|해볼/.test(normalized)) {
      const item = recommendations(1)[0];
      response = item
        ? `지금 바로 시작할 만한 것으로는 “${item.title}”을 추천해요. ${item.description}`
        : "발견하기에서 아직 둘러보지 않은 콘텐츠를 살펴보세요.";
    } else if (/배우|공부|알아|지식|원리/.test(normalized)) {
      response = "궁금한 주제를 작은 질문으로 나눠 하나씩 살펴보면 이해하기 쉬워요. 먼저 알고 싶은 범위나 배경을 정하고, 예시와 함께 확인해 보세요.";
    } else if (/여행|장소|가볼/.test(normalized)) {
      response = "목적지를 정했다면 이동 시간과 관심 있는 분위기를 함께 살펴보세요. 계획 사이에 여유를 조금 두면 예상 밖의 장소도 발견할 수 있어요.";
    } else {
      response = `“${question}”에 대해 더 알아보고 싶은 부분을 좁혀보면 좋아요. 먼저 핵심 개념이나 상황을 정리하고, 구체적인 예시를 하나씩 확인해 보세요.`;
    }
    if (interestNames.length) response += `\n\n당신의 관심사인 ${interestNames.join(", ")}와 연결해 살펴볼 수도 있어요.`;
    response += "\n\n※ 로컬 데모 도우미의 기본 안내예요. 최신 정보나 전문적인 판단은 신뢰할 수 있는 자료로 확인해 주세요.";
    return response;
  }

  document.getElementById("theme-toggle").addEventListener("click", () => setTheme(document.body.dataset.theme === "dark" ? "light" : "dark"));
  document.querySelector(".main-nav").addEventListener("click", event => {
    const button = event.target.closest("[data-page]");
    if (!button) return;
    if (!state.profile) {
      if (surveyStep >= 0 && surveyStep < QUESTIONS.length) showToast("취향 설문을 마치면 메뉴를 둘러볼 수 있어요.");
      else { surveyStep = -1; render(); }
      return;
    }
    if (surveyStep >= 0 && surveyStep < QUESTIONS.length) {
      showToast("취향 설문을 마치면 메뉴를 둘러볼 수 있어요.");
      return;
    }
    currentPage = button.dataset.page;
    render();
  });
  app.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const { action, id, index, page, category, type } = button.dataset;
    if (action === "begin-survey") { surveyAnswers = { ...(state.draftAnswers || {}) }; surveyStep = state.draftStep >= 0 ? state.draftStep : 0; render(); }
    else if (action === "answer") chooseAnswer(Number(index));
    else if (action === "previous") { surveyStep = Math.max(0, surveyStep - 1); state.draftStep = surveyStep; persist(); render(); }
    else if (action === "skip") advanceSurvey(true);
    else if (action === "next") advanceSurvey(false);
    else if (action === "edit-survey") { surveyStep = 0; render(); }
    else if (action === "finish-survey") {
      state.answers = { ...surveyAnswers };
      state.profile = calculateProfile(surveyAnswers);
      state.draftAnswers = {};
      state.draftStep = -1;
      if (!state.userId) state.userId = createId();
      persist();
      currentPage = "discover";
      surveyStep = -1;
      showToast("당신만의 발견 공간을 만들었어요.");
      render();
    } else if (action === "page") { currentPage = page; render(); }
    else if (action === "category" || action === "category-filter") {
      categoryFilter = category;
      if (action === "category") currentPage = "feed";
      render();
      if (action === "category") {
        const filtered = CONTENT.filter(item => item.category === category && !state.dismissedIds.includes(item.id));
        app.innerHTML = `<div class="page-title"><div><span class="eyebrow">EXPLORE A CATEGORY</span><h1>${CATEGORY_LABELS[category]}</h1><p>관심 분야에서 이어지는 콘텐츠를 살펴보세요.</p></div><button class="button secondary small" data-action="page" data-page="discover">전체 발견하기</button></div>${renderCards(filtered)}`;
      }
    } else if (action === "save") toggleSaved(id);
    else if (action === "dismiss") dismissContent(id);
    else if (action === "detail") showDetail(id);
    else if (action === "random") {
      const pool = recommendations(CONTENT.length);
      const unseen = pool.filter(item => !state.viewedIds.includes(item.id));
      const item = (unseen.length ? unseen : pool)[Math.floor(Math.random() * (unseen.length || pool.length))];
      if (item) showDetail(item.id);
    } else if (action === "type-feed") {
      currentPage = "feed";
      const selected = CONTENT.filter(item => item.type === type && !state.dismissedIds.includes(item.id));
      app.innerHTML = `<div class="page-title"><div><span class="eyebrow">A DIFFERENT PERSPECTIVE</span><h1>${TYPES[type].name}</h1><p>${TYPES[type].focus}</p></div><button class="button secondary small" data-action="page" data-page="discover">홈으로 돌아가기</button></div>${renderCards(selected)}`;
    } else if (action === "retake") beginRetake();
    else if (action === "reset") {
      if (!confirm("저장된 취향, 답변, 목표, 기록을 모두 초기화할까요?")) return;
      const theme = state.theme;
      localStorage.removeItem(STORAGE_KEY);
      state = defaultState();
      state.theme = theme;
      surveyAnswers = {};
      surveyStep = -1;
      currentPage = "discover";
      showToast("개인화 데이터를 초기화했어요.");
      render();
    } else if (action === "remove-goal") {
      state.goals.splice(Number(index), 1);
      persist();
      render();
    }
  });
  app.addEventListener("submit", event => {
    if (event.target.id === "goal-form") {
      event.preventDefault();
      const input = document.getElementById("goal-input");
      const text = input.value.trim();
      if (!text) return;
      state.goals.push({ text, createdAt: new Date().toISOString() });
      persist();
      render();
      showToast("목표를 내 공간에 추가했어요.");
    } else if (event.target.id === "chat-form") {
      event.preventDefault();
      const input = document.getElementById("chat-input");
      const question = input.value.trim();
      if (!question) return;
      chatMessages.push({ role: "user", text: question }, { role: "assistant", text: generateAssistantReply(question) });
      if (chatMessages.length > 16) chatMessages = chatMessages.slice(-16);
      render();
      document.getElementById("chat-messages").scrollTop = document.getElementById("chat-messages").scrollHeight;
      document.getElementById("chat-input").focus();
    }
  });
  app.addEventListener("input", event => {
    if (event.target.id === "content-search") {
      const position = event.target.selectionStart;
      searchText = event.target.value;
      render();
      const input = document.getElementById("content-search");
      input.focus();
      input.setSelectionRange(position, position);
    }
  });
  modalRoot.addEventListener("click", event => {
    if (event.target.classList.contains("modal-backdrop") || event.target.closest('[data-action="close-modal"]')) modalRoot.innerHTML = "";
    const action = event.target.closest("[data-action]");
    if (action?.dataset.action === "save") toggleSaved(action.dataset.id);
    if (action?.dataset.action === "dismiss") dismissContent(action.dataset.id);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") modalRoot.innerHTML = "";
  });

  const initialTheme = state.theme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.body.dataset.theme = initialTheme;
  document.getElementById("theme-toggle").textContent = initialTheme === "dark" ? "☀" : "☾";
  document.getElementById("theme-toggle").setAttribute("aria-label", initialTheme === "dark" ? "화이트모드로 전환" : "다크모드로 전환");
  if (state.profile && state.draftStep >= 0) {
    surveyAnswers = { ...state.draftAnswers };
    surveyStep = state.draftStep;
  } else if (!state.profile && Object.keys(state.draftAnswers || {}).length) surveyAnswers = state.draftAnswers;
  render();
})();
