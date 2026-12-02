import test from "node:test";
import assert from "node:assert/strict";
import {
  initialState,
  transition,
  currentProgress,
  currentDraft,
  summaryText,
} from "../src/state.ts";

const act = (state, type, value) => transition(state, { type, value });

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

test("viewing an application does not mark it submitted; recording requires a saved job, a draft, and explicit demo confirmation", () => {
  let state = act(initialState, "record", true);
  assert.equal(currentProgress(state).recorded, false);
  state = act(state, "save", true);
  state = act(state, "generate");
  state = act(state, "accept-candidate");
  state = act(state, "record", true);
  assert.equal(currentProgress(state).recorded, false);
  state = act(state, "review", true);
  assert.equal(currentProgress(state).recorded, false);
  state = act(state, "record", true);
  assert.equal(currentProgress(state).recorded, true);
  state = act(state, "record", false);
  assert.equal(currentProgress(state).recorded, false);
});

test("summary includes the selected file, edited draft and demo status without claiming a real submission", () => {
  let state = act(initialState, "select", "ongyeol");
  state = act(state, "save", true);
  state = act(state, "edit", "내가 편집한 문장입니다.");
  state = act(state, "review", true);
  state = act(state, "record", true);
  const text = summaryText(state);
  assert.match(text, /온결검진센터/);
  assert.match(text, /내가 편집한 문장입니다\./);
  assert.match(text, /지원 완료로 기록 \(체험\)/);
  assert.match(text, /실제 지원서가 전송되지 않았습니다/);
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
