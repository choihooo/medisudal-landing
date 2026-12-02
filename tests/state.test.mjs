import test from "node:test";
import assert from "node:assert/strict";
import {
  initialState,
  transition,
  currentProgress,
  currentDraft,
  summaryText,
  boardStage,
  guidedAction,
} from "../src/state.ts";

const act = (state, type, value) => transition(state, { type, value });

test("browsing stays open and the chosen job follows one guided path", () => {
  assert.equal(guidedAction(initialState, "browse"), null);
  let state = act(initialState, "select", "bada");
  state = act(state, "save", true);
  assert.equal(guidedAction(state, "browse"), null);
  assert.equal(guidedAction(state, "board"), "write");
  state = act(state, "start-writing");
  assert.equal(guidedAction(state, "write"), "generate");
  state = act(state, "generate");
  assert.equal(guidedAction(state, "write"), "apply");
  assert.equal(currentDraft(state), "");
  state = act(state, "finish-writing");
  assert.equal(guidedAction(state, "write"), "apply");
  state = act(state, "accept-candidate");
  assert.match(currentDraft(state), /바다의료원/);
  assert.equal(state.progress.saebom, undefined);
  assert.equal(guidedAction(state, "write"), "finish");
  state = act(state, "finish-writing");
  assert.equal(guidedAction(state, "submit"), null);
});

test("resuming guidance preserves existing text and resolves pending proposals first", () => {
  let state = act(initialState, "save", true);
  state = act(state, "edit", "이미 직접 쓴 자소서");
  assert.equal(guidedAction(state, "write"), "finish");
  state = act(state, "generate");
  assert.equal(guidedAction(state, "write"), "apply");
  assert.equal(currentDraft(state), "이미 직접 쓴 자소서");
  state = act(state, "dismiss-candidate");
  assert.equal(guidedAction(state, "write"), "finish");
  assert.equal(currentDraft(state), "이미 직접 쓴 자소서");
});

test("the same job retains its saved status and edited letter when browsing another file", () => {
  let state = act(initialState, "save", true);
  state = act(state, "edit", "직접 다듬은 검사실 실습 문장");
  state = act(state, "select", "ongyeol");
  assert.equal(currentProgress(state).saved, false);
  assert.equal(currentDraft(state), "");
  state = act(state, "select", "saebom");
  assert.equal(currentProgress(state).saved, true);
  assert.equal(currentDraft(state), "직접 다듬은 검사실 실습 문장");
});

test("changing experience never silently replaces the current draft", () => {
  let state = act(initialState, "edit", "사용자가 직접 쓴 내용");
  state = act(state, "experience", "team");
  state = act(state, "generate");
  assert.equal(currentDraft(state), "사용자가 직접 쓴 내용");
  assert.match(currentProgress(state).candidate, /팀/);
  state = act(state, "dismiss-candidate");
  assert.equal(currentDraft(state), "사용자가 직접 쓴 내용");
  state = act(state, "generate");
  const candidate = currentProgress(state).candidate;
  state = act(state, "accept-candidate");
  assert.equal(currentDraft(state), candidate);
  assert.equal(currentProgress(state).candidate, null);
});

test("each question keeps exactly one current draft", () => {
  let state = act(initialState, "edit", "직무 역량에 대한 내 답변");
  state = act(state, "question", "teamwork");
  assert.equal(currentDraft(state), "");
  state = act(state, "generate");
  assert.equal(currentDraft(state), "");
  state = act(state, "accept-candidate");
  assert.ok(currentDraft(state).length > 0);
  state = act(state, "question", "strength");
  assert.equal(currentDraft(state), "직무 역량에 대한 내 답변");
});

test("adding a question starts a separate draft and keeps each job's questions", () => {
  let state = act(initialState, "save", true);
  state = act(state, "edit", "첫 문항에 쓴 답변");
  state = act(state, "generate");
  state = act(state, "add-question");
  const added = currentProgress(state).question;
  assert.notEqual(added, "strength");
  assert.equal(currentDraft(state), "");
  assert.equal(currentProgress(state).candidate, null);
  state = act(state, "edit", "추가 문항의 답변");
  state = act(state, "add-question");
  assert.notEqual(currentProgress(state).question, added);
  state = act(state, "question", "strength");
  assert.equal(currentDraft(state), "첫 문항에 쓴 답변");
  state = act(state, "select", "bada");
  assert.equal(currentProgress(state).extraQuestions.length, 0);
  state = act(state, "select", "saebom");
  state = act(state, "question", added);
  assert.equal(currentDraft(state), "추가 문항의 답변");
  assert.equal(currentProgress(state).extraQuestions.length, 2);
});

test("an added question exports its title and draft, and renaming needs a new review", () => {
  let state = act(initialState, "save", true);
  state = act(state, "add-question");
  state = act(state, "question-title", "지원 동기를 알려 주세요.");
  state = act(state, "edit", "검사실에서 배운 경험을 이어가고 싶습니다.");
  state = act(state, "finish-writing");
  assert.equal(boardStage(currentProgress(state)), "ready");
  assert.match(summaryText(state), /지원 동기를 알려 주세요\./);
  assert.match(
    summaryText(state),
    /검사실에서 배운 경험을 이어가고 싶습니다\./,
  );
  assert.doesNotMatch(summaryText(state), /undefined/);
  state = act(state, "generate");
  state = act(state, "question-title", "입사 후 목표를 알려 주세요.");
  assert.equal(currentProgress(state).candidate, null);
  assert.equal(boardStage(currentProgress(state)), "writing");
  assert.equal(
    currentDraft(state),
    "검사실에서 배운 경험을 이어가고 싶습니다.",
  );
  assert.match(summaryText(state), /입사 후 목표를 알려 주세요\./);
  assert.doesNotMatch(summaryText(state), /지원 동기를 알려 주세요\./);
});

test("kanban requires an applied draft and explicit finish before submission readiness", () => {
  let state = act(initialState, "finish-writing");
  assert.equal(boardStage(currentProgress(state)), "saved");
  state = act(state, "save", true);
  state = act(state, "start-writing");
  assert.equal(boardStage(currentProgress(state)), "writing");
  state = act(state, "generate");
  state = act(state, "finish-writing");
  assert.equal(boardStage(currentProgress(state)), "writing");
  state = act(state, "accept-candidate");
  assert.equal(boardStage(currentProgress(state)), "writing");
  state = act(state, "finish-writing");
  assert.equal(boardStage(currentProgress(state)), "ready");
  assert.equal(currentProgress(state).readyQuestion, "strength");
  state = act(state, "edit", "새롭게 수정한 문장");
  assert.equal(boardStage(currentProgress(state)), "writing");
});

test("saving the same job twice preserves one card and its completed draft", () => {
  let state = act(initialState, "save", true);
  state = act(state, "edit", "나의 작성본");
  state = act(state, "finish-writing");
  state = act(state, "save", true);
  assert.equal(Object.values(state.progress).filter((p) => p.saved).length, 1);
  assert.equal(currentDraft(state), "나의 작성본");
  assert.equal(boardStage(currentProgress(state)), "ready");
});

test("readiness identifies the completed question when another question is opened", () => {
  let state = act(initialState, "save", true);
  state = act(state, "edit", "완성한 역량 문항");
  state = act(state, "finish-writing");
  state = act(state, "question", "teamwork");
  assert.equal(currentDraft(state), "");
  assert.equal(currentProgress(state).readyQuestion, "strength");
  state = act(state, "edit", "협업 문항 작성 중");
  assert.equal(currentProgress(state).readyQuestion, "strength");
  state = act(state, "question", "strength");
  state = act(state, "edit", "완성한 역량 문항");
  assert.equal(boardStage(currentProgress(state)), "ready");
  state = act(state, "edit", "");
  assert.equal(boardStage(currentProgress(state)), "writing");
});

test("summary includes selected job and draft, and says ready rather than submitted", () => {
  let state = act(initialState, "select", "ongyeol");
  state = act(state, "save", true);
  state = act(state, "edit", "내가 편집한 문장입니다.");
  state = act(state, "finish-writing");
  const text = summaryText(state);
  assert.match(text, /온결검진센터/);
  assert.match(text, /내가 편집한 문장입니다\./);
  assert.match(text, /제출 준비/);
  assert.match(text, /실제 지원서가 전송되지 않았습니다/);
  assert.doesNotMatch(text, /지원 완료/);
  assert.doesNotMatch(text, /새봄의료원/);
});

test("chat uses the entered experience, previews before applying, and stays with its book", () => {
  let state = act(initialState, "save", true);
  state = act(
    state,
    "chat",
    "실습에서 검체 라벨과 의뢰서를 두 번 대조했습니다.",
  );
  assert.equal(currentDraft(state), "");
  assert.match(currentProgress(state).candidate, /검체 라벨과 의뢰서를 두 번/);
  assert.equal(
    currentProgress(state).messages.at(-2).text,
    "실습에서 검체 라벨과 의뢰서를 두 번 대조했습니다.",
  );
  state = act(state, "accept-candidate");
  const draft = currentDraft(state);
  state = act(state, "select", "bada");
  assert.equal(currentProgress(state).messages.length, 0);
  state = act(state, "select", "saebom");
  assert.equal(currentDraft(state), draft);
  assert.ok(currentProgress(state).messages.length >= 2);
});
