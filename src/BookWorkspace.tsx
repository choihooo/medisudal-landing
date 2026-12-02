import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { Dispatch } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ActionButton,
  IconButton,
} from "@medisudal/ui/components/action-button";
import { Badge } from "@medisudal/ui/components/badge";
import { Checkbox } from "@medisudal/ui/components/checkbox";
import { Select } from "@medisudal/ui/components/select";
import type { DocumentEditorHandle } from "@medisudal/ui/components/document-editor";
import {
  ChatPanel,
  ChatHeader,
  ChatTabs,
  ChatTab,
  ChatTabContent,
  ChatThread,
  ChatDisclaimer,
  ChatMessages,
  ChatMessage,
  ChatComposer,
  ChatQuickActions,
  ChatQuickAction,
  ChatInputLabel,
  ChatInput,
  ChatSendButton,
  ChatEditProposal,
} from "@medisudal/ui/components/chat";
import {
  XIcon,
  CheckIcon,
  ArrowRightIcon,
  BookmarkIcon,
  FileTextIcon,
  MessageCircleIcon,
  CircleCheckIcon,
} from "@medisudal/ui/icons";
import mascot from "@medisudal/ui/assets/mascot/imdali-empty-box-v01.webp";
import {
  currentJob,
  currentProgress,
  currentDraft,
  questions,
  summaryText,
} from "./state";
import type { Action, State, Question, Experience } from "./state";
import { OrganizationLogo } from "./OrganizationLogo";
type Chapter = "job" | "write" | "apply";
const DocumentEditor = lazy(() =>
  import("@medisudal/ui/components/document-editor").then((module) => ({
    default: module.DocumentEditor,
  })),
);
export default function BookWorkspace({
  state,
  dispatch,
  onClose,
}: {
  state: State;
  dispatch: Dispatch<Action>;
  onClose: () => void;
}) {
  const job = currentJob(state),
    p = currentProgress(state),
    draft = currentDraft(state);
  const [chapter, setChapter] = useState<Chapter>(
    p.recorded ? "apply" : p.saved ? "write" : "job",
  );
  const [mobileLeaf, setMobileLeaf] = useState<"page" | "chat">("page");
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [submitView, setSubmitView] = useState(false);
  const editorRef = useRef<DocumentEditorHandle>(null);
  const documentPageRef = useRef<HTMLDivElement>(null);
  const editorText = useRef(draft);
  const threadRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    if (editorRef.current && editorText.current !== draft) {
      editorText.current = draft;
      editorRef.current.replaceAll(draft);
    }
  }, [draft, chapter, p.question]);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const thread = threadRef.current;
      if (thread)
        thread.scrollTo({
          top: thread.scrollHeight,
          behavior: reduce ? "instant" : "smooth",
        });
    });
    return () => cancelAnimationFrame(frame);
  }, [p.messages.length, p.candidate, reduce]);
  function go(next: Chapter) {
    setChapter(next);
    setMobileLeaf("page");
    setFeedback("");
  }
  function keep() {
    dispatch({ type: "save", value: true });
    setChapter("write");
    setMobileLeaf("chat");
    setFeedback("내 공고에 담았어요.");
  }
  function useExperience(experience: Experience) {
    dispatch({ type: "experience", value: experience });
    dispatch({ type: "generate" });
    setChapter("write");
    setMobileLeaf("chat");
  }
  function applyProposal() {
    dispatch({ type: "accept-candidate" });
    setChapter("write");
    setMobileLeaf("page");
    setFeedback("초안을 문서에 담았어요. 직접 다듬어보세요.");
    requestAnimationFrame(() => {
      const target =
        documentPageRef.current?.querySelector<HTMLElement>(
          '[contenteditable="true"]',
        ) ?? documentPageRef.current;
      target?.focus({ preventScroll: true });
    });
  }
  function send() {
    if (!input.trim()) return;
    dispatch({ type: "chat", value: input });
    setInput("");
    setChapter("write");
    setMobileLeaf("chat");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setFeedback("작성본을 복사했어요. 지원 상태는 그대로예요.");
    } catch {
      setFeedback("복사할 수 없어요. 준비 요약 파일로 받아 주세요.");
    }
  }
  function download() {
    const url = URL.createObjectURL(
      new Blob(["\uFEFF", summaryText(state)], {
        type: "text/plain;charset=utf-8",
      }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "메디수달-첫지원-준비노트.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    setFeedback("준비 요약 파일을 내려받아요.");
  }
  const ready = p.saved && !!draft.trim();
  return (
    <motion.section
      className="open-book"
      layoutId={`book-${job.id}`}
      aria-label={`${job.hospital} 지원 준비 책`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && !event.defaultPrevented) onClose();
      }}
      initial={{ rotate: -2 }}
      animate={{ rotate: 0 }}
      transition={
        reduce
          ? { duration: 0 }
          : { type: "spring", stiffness: 150, damping: 24 }
      }
    >
      <div className="book-binding" aria-hidden="true" />
      <div className="book-topline">
        <div className="book-identity">
          <span className="book-organization-logo">
            <OrganizationLogo number={job.number} />
          </span>
          <span className="book-id">{job.number}</span>
          <strong>{job.hospital}</strong>
          <Badge variant="outline" size="medium">
            {p.recorded
              ? "지원 완료 · 체험"
              : p.saved
                ? "내 공고"
                : "공고 예시"}
          </Badge>
        </div>
        <IconButton
          id="close-book"
          ref={closeRef}
          label="책 닫고 다른 공고 보기"
          icon={<XIcon size={18} />}
          variant="ghost"
          onClick={onClose}
        />
      </div>
      <nav className="book-tabs" aria-label="책 속 페이지">
        <ActionButton
          variant={
            chapter === "job" && mobileLeaf === "page"
              ? "brandSolid"
              : "neutralWeak"
          }
          size="small"
          onClick={() => go("job")}
          leadingIcon={<BookmarkIcon size={15} />}
          aria-current={
            chapter === "job" && mobileLeaf === "page" ? "page" : undefined
          }
        >
          공고
        </ActionButton>
        <ActionButton
          variant={
            chapter === "write" && mobileLeaf === "page"
              ? "brandSolid"
              : "neutralWeak"
          }
          size="small"
          disabled={!p.saved}
          onClick={() => go("write")}
          leadingIcon={<FileTextIcon size={15} />}
          aria-current={
            chapter === "write" && mobileLeaf === "page" ? "page" : undefined
          }
        >
          자소서
        </ActionButton>
        <ActionButton
          className="chat-page-tab"
          variant={mobileLeaf === "chat" ? "brandSolid" : "neutralWeak"}
          size="small"
          onClick={() => setMobileLeaf("chat")}
          leadingIcon={<MessageCircleIcon size={15} />}
          aria-current={mobileLeaf === "chat" ? "page" : undefined}
        >
          대화
        </ActionButton>
        <ActionButton
          variant={
            chapter === "apply" && mobileLeaf === "page"
              ? "brandSolid"
              : "neutralWeak"
          }
          size="small"
          disabled={!ready}
          onClick={() => go("apply")}
          leadingIcon={<CircleCheckIcon size={15} />}
          aria-current={
            chapter === "apply" && mobileLeaf === "page" ? "page" : undefined
          }
        >
          지원
        </ActionButton>
      </nav>
      <div className={`book-spread leaf-${mobileLeaf}`}>
        <section
          className="left-page"
          aria-label={
            chapter === "job"
              ? "공고 내용"
              : chapter === "write"
                ? "자소서 작성본"
                : "지원 과정"
          }
        >
          <div className="page-scroll">
            {chapter === "job" && (
              <div className="job-page">
                <span className="page-eyebrow">채용 공고</span>
                <h2>
                  {job.hospital}
                  <br />
                  <em>{job.role}</em>
                </h2>
                <div className="job-badges">
                  <Badge>{job.region}</Badge>
                  <Badge tone="brand">{job.career}</Badge>
                </div>
                <dl className="job-details">
                  <div>
                    <dt>하는 일</dt>
                    <dd>{job.tasks}</dd>
                  </div>
                  <div>
                    <dt>지원 자격</dt>
                    <dd>{job.qualification}</dd>
                  </div>
                  <div>
                    <dt>근무</dt>
                    <dd>{job.schedule}</dd>
                  </div>
                </dl>
                <div className="page-mascot">
                  <img src={mascot} alt="공고를 챙겨주는 임달이" />
                  <span>같이 준비해요.</span>
                </div>
                <p className="page-note">
                  가상 공고예요. 실제 자격·마감은 원문에서 확인해요.
                </p>
              </div>
            )}
            {chapter === "write" && (
              <div
                className="document-page"
                ref={documentPageRef}
                tabIndex={-1}
              >
                <Select
                  label="자소서 문항"
                  compact
                  options={[
                    { value: "strength", label: "직무 역량 · 예시" },
                    { value: "teamwork", label: "협업 경험 · 예시" },
                  ]}
                  value={p.question}
                  onValueChange={(value) => {
                    if (value)
                      dispatch({ type: "question", value: value as Question });
                  }}
                />
                <h2 className="document-question">{questions[p.question]}</h2>
                <Suspense
                  fallback={
                    <p className="page-note" role="status">
                      작성란을 준비하고 있어요…
                    </p>
                  }
                >
                  <DocumentEditor
                    key={`${job.id}-${p.question}`}
                    ref={editorRef}
                    initialValue={p.documents[p.question] ?? draft}
                    label="자기소개서 작성본"
                    placeholder="임달이와 대화해서 첫 문장을 만들어 보세요."
                    onChange={(text, value) => {
                      editorText.current = text;
                      dispatch({ type: "edit", value: text, document: value });
                    }}
                    onAskAi={() => {
                      setMobileLeaf("chat");
                      requestAnimationFrame(() =>
                        document.getElementById("book-chat-input")?.focus(),
                      );
                    }}
                  />
                </Suspense>
                <div className="document-meta">
                  <span>{draft.length}자</span>
                  <span>새로고침하면 초기화돼요.</span>
                </div>
              </div>
            )}
            {chapter === "apply" &&
              (p.recorded ? (
                <div className="completed-page">
                  <span className="completion-mark">
                    <CheckIcon size={28} />
                  </span>
                  <p className="page-eyebrow">지원 완료 · 체험</p>
                  <h2>
                    첫 지원까지,
                    <br />
                    <em>한 권 완료!</em>
                  </h2>
                  <img src={mascot} alt="함께 준비한 임달이" />
                  <div className="receipt">
                    <strong>{job.hospital}</strong>
                    <span>자소서 {draft.length}자 · 내 공고에 기록</span>
                  </div>
                  <p className="page-note">실제 지원서는 전송되지 않았어요.</p>
                  <ActionButton
                    variant="ghost"
                    size="small"
                    onClick={() => {
                      dispatch({ type: "record", value: false });
                      dispatch({ type: "review", value: false });
                      setSubmitView(false);
                    }}
                  >
                    체험 기록 되돌리기
                  </ActionButton>
                </div>
              ) : (
                <div className="application-page">
                  <span className="page-eyebrow">
                    {submitView ? "채용 사이트 제출 화면 · 예시" : "지원 준비"}
                  </span>
                  <h2>
                    {submitView
                      ? "마지막으로 확인해요."
                      : "이제 지원해 볼까요?"}
                  </h2>
                  <div className="application-route">
                    <span className="done">
                      <CheckIcon size={13} /> 작성
                    </span>
                    <span>→</span>
                    <span className={submitView ? "current" : ""}>제출</span>
                    <span>→</span>
                    <span>기록</span>
                  </div>
                  <div className="application-sheet">
                    <div className="application-sheet-title">
                      <strong>{job.hospital}</strong>
                      <Badge variant="outline">임상병리사</Badge>
                    </div>
                    <span className="page-eyebrow">
                      {questions[p.question]}
                    </span>
                    <p className="application-text">{draft}</p>
                  </div>
                  {submitView ? (
                    <div className="application-confirm">
                      <p className="page-note">
                        실제 제출은 기관 채용 사이트에서 진행해요.
                      </p>
                      <Checkbox
                        id="review-confirmation"
                        label="실제 제출 없는 체험임을 확인했어요."
                        checked={p.reviewed}
                        onChange={(event) =>
                          dispatch({
                            type: "review",
                            value: event.target.checked,
                          })
                        }
                      />
                    </div>
                  ) : (
                    <p className="page-note">
                      작성본을 옮겨 기관 채용 사이트에서 제출해요.
                    </p>
                  )}
                </div>
              ))}
          </div>
          <div className="page-actions">
            {chapter === "job" && (
              <ActionButton
                id="keep-job"
                fluid
                onClick={keep}
                trailingIcon={<ArrowRightIcon size={18} />}
              >
                {p.saved ? "이어서 준비하기" : "내 공고에 담기"}
              </ActionButton>
            )}
            {chapter === "write" && (
              <>
                <ActionButton
                  id="copy-draft"
                  variant="neutralOutline"
                  disabled={!draft.trim()}
                  onClick={copy}
                >
                  복사
                </ActionButton>
                <ActionButton
                  id="review-application"
                  fluid
                  disabled={!ready}
                  onClick={() => go("apply")}
                  trailingIcon={<ArrowRightIcon size={18} />}
                >
                  지원 준비
                </ActionButton>
              </>
            )}
            {chapter === "apply" &&
              (p.recorded ? (
                <ActionButton id="download-summary" fluid onClick={download}>
                  내 준비 요약 저장하기
                </ActionButton>
              ) : submitView ? (
                <ActionButton
                  id="record-application"
                  fluid
                  disabled={!p.reviewed}
                  leadingIcon={<CheckIcon size={17} />}
                  onClick={() => {
                    dispatch({ type: "record", value: true });
                    setFeedback("지원 완료로 기록했어요. 실제 전송은 없어요.");
                  }}
                >
                  지원 완료로 기록 · 체험
                </ActionButton>
              ) : (
                <>
                  <ActionButton variant="neutralOutline" onClick={copy}>
                    복사
                  </ActionButton>
                  <ActionButton
                    id="open-application"
                    fluid
                    onClick={() => {
                      setSubmitView(true);
                      dispatch({ type: "review", value: false });
                    }}
                    trailingIcon={<ArrowRightIcon size={18} />}
                  >
                    제출 단계 보기
                  </ActionButton>
                </>
              ))}
          </div>
        </section>
        <ChatPanel
          className="book-chat"
          aria-label="임달이와 자소서 준비"
          defaultTabValue="chat"
        >
          <ChatHeader>
            <div className="chat-guide">
              <span className="otter-avatar">
                <img src={mascot} alt="" />
              </span>
              <div>
                <strong>임달이와 준비하기</strong>
                <span>{job.hospital}</span>
              </div>
            </div>
            <ChatTabs aria-label="대화 방식">
              <ChatTab value="chat">채팅</ChatTab>
            </ChatTabs>
          </ChatHeader>
          <ChatTabContent value="chat">
            <ChatThread ref={threadRef}>
              <ChatDisclaimer>AI 응답은 체험용 예시예요.</ChatDisclaimer>
              <ChatMessages
                role="log"
                aria-label="준비 대화"
                aria-live="polite"
                aria-relevant="additions"
              >
                <ChatMessage role="assistant">
                  {p.saved
                    ? "담아두었어요! 어떤 경험을 자소서에 넣어볼까요?"
                    : "마음에 드는 공고인가요? 내 공고에 담고, 같이 준비해요."}
                </ChatMessage>
                {p.messages.map((message, index) => (
                  <ChatMessage
                    key={`${index}-${message.role}`}
                    role={message.role}
                  >
                    {message.text}
                  </ChatMessage>
                ))}
              </ChatMessages>
              {p.candidate !== null && (
                <ChatEditProposal
                  before={draft}
                  after={p.candidate}
                  scope="현재 문항"
                  onApply={applyProposal}
                  onDismiss={() => {
                    dispatch({ type: "dismiss-candidate" });
                    setFeedback("현재 작성본을 유지했어요.");
                    requestAnimationFrame(() =>
                      document
                        .getElementById("book-chat-input")
                        ?.focus({ preventScroll: true }),
                    );
                  }}
                />
              )}
              {p.candidate === null && draft.trim() && (
                <div className="chat-next">
                  <ChatMessage role="assistant">
                    {p.recorded
                      ? "준비한 내용을 요약 파일로 받아두세요."
                      : chapter === "apply"
                        ? "실제 지원은 기관 채용 사이트에서 해요. 여기서는 제출과 기록을 체험해요."
                        : "작성본을 다듬고, 지원 준비를 이어가요."}
                  </ChatMessage>
                  <ActionButton
                    variant="ai"
                    size="small"
                    onClick={() => {
                      if (p.recorded) download();
                      else go(chapter === "apply" ? "write" : "apply");
                    }}
                  >
                    {p.recorded
                      ? "준비 요약 저장"
                      : chapter === "apply"
                        ? "자소서 다시 보기"
                        : "지원 단계로"}
                  </ActionButton>
                </div>
              )}
              {!p.saved && (
                <ActionButton variant="ai" size="small" onClick={keep}>
                  내 공고에 담고 시작
                </ActionButton>
              )}
            </ChatThread>
            <ChatComposer
              onSubmit={(event) => {
                event.preventDefault();
                send();
              }}
            >
              <ChatQuickActions aria-label="경험 예시">
                <ChatQuickAction
                  disabled={!p.saved}
                  onClick={() => useExperience("lab")}
                >
                  검체 확인
                </ChatQuickAction>
                <ChatQuickAction
                  disabled={!p.saved}
                  onClick={() => useExperience("blood")}
                >
                  채혈 실습
                </ChatQuickAction>
                <ChatQuickAction
                  disabled={!p.saved}
                  onClick={() => useExperience("team")}
                >
                  팀 프로젝트
                </ChatQuickAction>
              </ChatQuickActions>
              <ChatInputLabel htmlFor="book-chat-input">
                자소서에 넣을 경험
              </ChatInputLabel>
              <ChatInput
                id="book-chat-input"
                value={input}
                disabled={!p.saved}
                maxLength={1000}
                onChange={(event) => setInput(event.target.value)}
                placeholder={
                  p.saved
                    ? "해본 일을 한 문장으로 적어주세요."
                    : "공고를 담으면 대화를 시작해요."
                }
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !event.shiftKey &&
                    !event.nativeEvent.isComposing
                  ) {
                    event.preventDefault();
                    send();
                  }
                }}
              />
              <ChatSendButton
                aria-label="경험 보내기"
                disabled={!p.saved || !input.trim()}
              />
            </ChatComposer>
          </ChatTabContent>
        </ChatPanel>
      </div>
      <div className="book-footnote">
        <span className="book-feedback" role="status">
          {feedback || "공고부터 지원까지, 이 책에서."}
        </span>
        <span>{job.number} / medisudal</span>
      </div>
    </motion.section>
  );
}
