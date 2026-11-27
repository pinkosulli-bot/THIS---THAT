const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");

class Element {
  constructor(dataset = {}) {
    this.dataset = dataset;
    this.listeners = {};
    this.classList = { add() {}, remove() {}, toggle() {} };
    this.attributes = {};
    this.value = "";
    this.innerHTML = "";
    this.textContent = "";
  }
  addEventListener(type, handler) { this.listeners[type] = handler; }
  setAttribute(name, value) { this.attributes[name] = value; }
  closest(selector) {
    if (selector === "[data-action]" || selector === "[data-page]") return this;
    return null;
  }
  focus() {}
  setSelectionRange() {}
}

function createApp(storage = new Map()) {
  const elements = new Map();
  for (const id of ["app", "toast", "modal-root", "theme-toggle"]) elements.set(id, new Element());
  const app = elements.get("app");
  const nav = new Element();
  const navLinks = ["discover", "assistant", "space"].map(page => new Element({ page }));
  const meta = {};
  const document = {
    body: { dataset: {} },
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, new Element());
      return elements.get(id);
    },
    querySelector(selector) { return selector === ".main-nav" ? nav : selector.startsWith("meta") ? meta : null; },
    querySelectorAll(selector) { return selector === ".nav-link" ? navLinks : []; },
    addEventListener() {}
  };
  const storageApi = {
    getItem(key) { return storage.has(key) ? storage.get(key) : null; },
    setItem(key, value) { storage.set(key, value); },
    removeItem(key) { storage.delete(key); }
  };
  const context = {
    document,
    localStorage: storageApi,
    window: { matchMedia: () => ({ matches: false }) },
    console,
    Math,
    Date,
    JSON,
    Object,
    Array,
    String,
    Number,
    Set,
    Map,
    RegExp,
    Error,
    confirm: () => true,
    setTimeout: () => 1,
    clearTimeout() {}
  };
  vm.runInNewContext(source, context);

  function click(target, handler = app.listeners.click) {
    assert.ok(handler, "expected a click handler");
    handler({ target: new Element(target) });
  }
  function savedState() {
    return JSON.parse(storage.get("this-that:v1"));
  }
  return { app, elements, storage, click, savedState, nav, navLinks };
}

function completeSurvey(app, answers) {
  app.click({ action: "begin-survey" });
  for (const answerIndex of answers) {
    app.click({ action: "answer", index: String(answerIndex) });
    app.click({ action: "next" });
  }
  app.click({ action: "finish-survey" });
}

const personas = [
  { name: "호기심 탐험형", answers: [2, 7, 0, 4, 0, 2, 2, 2, 0, 1, 0, 3] },
  { name: "지식 성장형", answers: [7, 7, 5, 1, 2, 0, 1, 0, 3, 3, 1, 1] },
  { name: "활동 도전형", answers: [6, 2, 3, 3, 3, 1, 0, 4, 2, 2, 0, 3] }
];

test("first visit supports multi-select answers and resumes an unfinished survey", () => {
  const storage = new Map();
  const firstVisit = createApp(storage);
  assert.match(firstVisit.app.innerHTML, /당신만의 발견 공간을/);
  firstVisit.click({ action: "begin-survey" });
  firstVisit.click({ action: "answer", index: "0" });
  firstVisit.click({ action: "answer", index: "1" });
  assert.equal(firstVisit.savedState().draftAnswers[0].length, 2);
  firstVisit.click({ action: "answer", index: "0" });
  assert.equal(firstVisit.savedState().draftAnswers[0].length, 1);
  firstVisit.click({ action: "next" });

  const reloaded = createApp(storage);
  reloaded.click({ action: "begin-survey" });
  assert.match(reloaded.app.innerHTML, /2 \/ 12/);
  assert.match(reloaded.app.innerHTML, /시간 가는 줄 모르고/);
});

test("multiple selections are all scored, stored, and included in per-option statistics", () => {
  const app = createApp();
  app.click({ action: "begin-survey" });
  app.click({ action: "answer", index: "0" });
  app.click({ action: "answer", index: "1" });
  app.click({ action: "next" });
  for (let question = 1; question < 12; question++) app.click({ action: "skip" });

  assert.match(app.app.innerHTML, /총 2개 항목을 선택했어요/);
  assert.match(app.app.innerHTML, /음악과 공연 <b>×1<\/b>/);
  assert.match(app.app.innerHTML, /음식과 새로운 맛 <b>×1<\/b>/);
  app.click({ action: "finish-survey" });
  const saved = app.savedState();
  assert.equal(saved.answers[0].length, 2);
  assert.ok(saved.profile.interests.includes("music"));
  assert.ok(saved.profile.interests.includes("food"));
  assert.equal(saved.profile.selectionStats.totalSelections, 2);
  assert.deepEqual(saved.profile.selectionStats.byQuestion[0].selections.map(item => item.count), [1, 1]);
  app.nav.listeners.click({ target: new Element({ page: "space" }) });
  assert.match(app.app.innerHTML, /설문 선택 항목 통계/);
});

test("three different survey profiles create distinct personalized home screens", () => {
  const renderedHomes = personas.map(persona => {
    const app = createApp();
    completeSurvey(app, persona.answers);
    const saved = app.savedState();
    assert.equal(saved.profile.primary, persona.name === "호기심 탐험형" ? "curious" : persona.name === "지식 성장형" ? "learner" : "doer");
    assert.equal(Object.values(saved.profile.scores).reduce((total, value) => total + value, 0), 100);
    assert.match(app.app.innerHTML, new RegExp(persona.name === "호기심 탐험형" ? "새로운 세계를 발견" : persona.name === "지식 성장형" ? "무엇을 새롭게 알아가" : "새로운 경험에 도전"));
    return app.app.innerHTML;
  });
  assert.equal(new Set(renderedHomes).size, 3);
});

test("saved and dismissed content, theme preference, and profile survive reload", () => {
  const storage = new Map();
  const app = createApp(storage);
  completeSurvey(app, personas[0].answers);
  const firstSave = app.app.innerHTML.match(/data-action="save" data-id="(c\d+)"/);
  const firstDismiss = app.app.innerHTML.match(/data-action="dismiss" data-id="(c\d+)"/);
  assert.ok(firstSave);
  assert.ok(firstDismiss);
  app.click({ action: "save", id: firstSave[1] });
  app.click({ action: "dismiss", id: firstDismiss[1] });
  app.elements.get("theme-toggle").listeners.click();

  const saved = app.savedState();
  assert.ok(saved.savedIds.includes(firstSave[1]));
  assert.ok(saved.dismissedIds.includes(firstDismiss[1]));
  assert.equal(saved.theme, "dark");
  const reloaded = createApp(storage);
  assert.match(reloaded.app.innerHTML, /오늘은 어떤 새로운 세계를 발견해 볼까요/);
  assert.equal(reloaded.savedState().profile.primary, "curious");
  assert.equal(reloaded.app.innerHTML.includes(`data-id="${firstDismiss[1]}"`), false);
});

test("retaking the survey updates the existing profile and resumes after reload", () => {
  const storage = new Map();
  const app = createApp(storage);
  completeSurvey(app, personas[0].answers);
  app.click({ action: "retake" });
  app.click({ action: "answer", index: "2" });
  app.click({ action: "next" });
  const resumed = createApp(storage);
  assert.match(resumed.app.innerHTML, /2 \/ 12/);

  resumed.click({ action: "previous" });
  const original = personas[0].answers;
  for (let question = 0; question < personas[1].answers.length; question++) {
    const oldIndex = original[question];
    const newIndex = personas[1].answers[question];
    if ([0, 1, 2, 7, 9].includes(question) && oldIndex !== newIndex) {
      resumed.click({ action: "answer", index: String(oldIndex) });
      resumed.click({ action: "answer", index: String(newIndex) });
    } else {
      resumed.click({ action: "answer", index: String(newIndex) });
    }
    resumed.click({ action: "next" });
  }
  resumed.click({ action: "finish-survey" });
  assert.equal(resumed.savedState().profile.primary, "learner");
  assert.equal(Object.values(resumed.savedState().profile.scores).reduce((total, value) => total + value, 0), 100);
});
