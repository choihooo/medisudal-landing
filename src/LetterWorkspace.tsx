import {
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { Dispatch, KeyboardEvent } from "react";
import { useReducedMotion } from "motion/react";
import { ActionButton } from "@medisudal/ui/components/action-button";
import { Tabs } from "@medisudal/ui/components/tabs";
import { TextField } from "@medisudal/ui/components/text-field";
import type { DocumentEditorHandle } from "@medisudal/ui/components/document-editor";
import {
  ChatPanel,
  ChatHeader,
  ChatTabs,
  ChatTab,
  ChatTabContent,
  ChatThread,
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
  ChevronLeftIcon,
  ArrowRightIcon,
  FileTextIcon,
  MessageCircleIcon,
  PlusIcon,
  CheckIcon,
} from "@medisudal/ui/icons";
import mascot from "@medisudal/ui/assets/mascot/imdali-empty-box-v01.webp";
import {
  currentJob,
  currentProgress,
  currentDraft,
  questionList,
  questionText,
} from "./state";
import type { Action, State, Experience } from "./state";
import { OrganizationLogo } from "./OrganizationLogo";

const DocumentEditor = lazy(() =>
  import("@medisudal/ui/components/document-editor").then((module) => ({
    default: module.DocumentEditor,
  })),
);
export default function LetterWorkspace({
  state,
  dispatch,
  onBack,
  onFinish,
  initialPanel = "chat",
  guided = false,
}: {
  state: State;
  dispatch: Dispatch<Action>;
  onBack?: () => void;
  onFinish: () => void;
  initialPanel?: "chat" | "document";
  guided?: boolean;
}) {
  const job = currentJob(state),
    progress = currentProgress(state),
    draft = currentDraft(state);
  const items = questionList(progress);
  const extraQuestion = progress.extraQuestions.find(
    (item) => item.id === progress.question,
  );
  const [mobilePanel, setMobilePanel] = useState<"chat" | "document">(
    initialPanel,
  );
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState("");
  const editor = useRef<DocumentEditorHandle>(null);
  const documentPanel = useRef<HTMLDivElement>(null);
  const questionTabs = useRef<HTMLDivElement>(null);
  const questionTitle = useRef<HTMLInputElement>(null);
  const focusAddedQuestion = useRef(false);
  const editorText = useRef(draft);
  const editorQuestion = useRef(progress.question);
  const thread = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const panel = documentPanel.current;
    if (!guided || !panel) return;
    // The current public DocumentEditor has no readOnly prop. Adapt only its
    // rendered native editing surface; keep the DS package and its UI intact.
    const originals = new Map<HTMLElement, (string | null)[]>();
    const attributes = ["contenteditable", "aria-readonly", "tabindex"];
    const makeReadOnly = () => {
      panel
        .querySelectorAll<HTMLElement>('[contenteditable="true"]')
        .forEach((surface) => {
          if (!originals.has(surface))
            originals.set(
              surface,
              attributes.map((name) => surface.getAttribute(name)),
            );
          surface.contentEditable = "false";
          surface.setAttribute("aria-readonly", "true");
          surface.tabIndex = -1;
        });
    };
    const blockInput = (event: Event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    const inputEvents = ["beforeinput", "paste", "drop"];
    inputEvents.forEach((type) =>
      panel.addEventListener(type, blockInput, true),
    );
    const observer = new MutationObserver(makeReadOnly);
    observer.observe(panel, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["contenteditable"],
    });
    makeReadOnly();
    return () => {
      observer.disconnect();
      inputEvents.forEach((type) =>
        panel.removeEventListener(type, blockInput, true),
      );
      originals.forEach((values, surface) => {
        attributes.forEach((name, index) => {
          const value = values[index];
          if (value === null) surface.removeAttribute(name);
          else surface.setAttribute(name, value);
        });
      });
    };
  }, [guided]);
  useLayoutEffect(() => {
    questionTabs.current
      ?.querySelector('[role="tab"][aria-selected="true"]')
      ?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: "instant",
      });
    if (focusAddedQuestion.current) {
      questionTitle.current?.focus({ preventScroll: true });
      focusAddedQuestion.current = false;
    }
  }, [progress.question]);
  useEffect(() => {
    if (initialPanel === "document")
      documentPanel.current?.focus({ preventScroll: true });
    else back.current?.focus({ preventScroll: true });
  }, [initialPanel]);
  useEffect(() => {
    if (editorQuestion.current !== progress.question) {
      editorQuestion.current = progress.question;
      editorText.current = draft;
      return;
    }
    if (editor.current && editorText.current !== draft) {
      editorText.current = draft;
      editor.current.replaceAll(draft);
    }
  }, [draft, progress.question]);
  useEffect(() => {
    const frame = requestAnimationFrame(() =>
      thread.current?.scrollTo({
        top: thread.current.scrollHeight,
        behavior: reduce ? "instant" : "smooth",
      }),
    );
    return () => cancelAnimationFrame(frame);
  }, [progress.messages.length, progress.candidate, reduce]);
  function focusChat() {
    setMobilePanel("chat");
    requestAnimationFrame(() =>
      document
        .getElementById("letter-chat-input")
        ?.focus({ preventScroll: true }),
    );
  }
  function readPage(event: KeyboardEvent<HTMLDivElement>) {
    if (!guided || event.target !== event.currentTarget) return;
    if (event.key !== "PageUp" && event.key !== "PageDown") return;
    // Keep page keys local to the permitted reader inside the DS tab panel.
    event.preventDefault();
    event.stopPropagation();
    const direction = event.key === "PageDown" ? 1 : -1;
    event.currentTarget.scrollBy({
      top: direction * Math.max(1, event.currentTarget.clientHeight - 48),
      behavior: "instant",
    });
  }
  function generate(experience?: Experience) {
    if (experience) dispatch({ type: "experience", value: experience });
    dispatch({ type: "generate" });
    setMobilePanel("chat");
    setFeedback("");
  }
  function send() {
    if (!input.trim()) return;
    dispatch({ type: "chat", value: input });
    setInput("");
    setMobilePanel("chat");
    setFeedback("");
  }
  function apply() {
    dispatch({ type: "accept-candidate" });
    setMobilePanel("document");
    setFeedback(
      guided
        ? "문서에 담았어요. 작성본을 확인해 주세요."
        : "문서에 적용했어요. 내 경험에 맞게 다듬어보세요.",
    );
    requestAnimationFrame(() => {
      const surface =
        documentPanel.current?.querySelector<HTMLElement>("[contenteditable]");
      if (guided) {
        surface?.scrollIntoView({ block: "start", behavior: "instant" });
        documentPanel.current
          ?.querySelector<HTMLElement>('[data-guide-reading="document"]')
          ?.focus({ preventScroll: true });
      } else (surface ?? documentPanel.current)?.focus({ preventScroll: true });
    });
  }
  return (
    <section
      className={`workspace letter-workspace${guided ? " is-guided" : ""}${guided && progress.candidate !== null ? " is-reviewing-proposal" : ""}`}
      aria-label={`${job.hospital} 자소서 만들기`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && !event.defaultPrevented) onBack?.();
      }}
    >
      <div className="letter-heading">
        {onBack && (
          <ActionButton
            ref={back}
            variant="ghost"
            size="small"
            onClick={onBack}
            leadingIcon={<ChevronLeftIcon size={17} />}
          >
            내 공고
          </ActionButton>
        )}
        <div className="current-organization">
          <span className="mini-logo">
            <OrganizationLogo number={job.number} />
          </span>
          <div>
            <strong>{job.hospital}</strong>
            <span>{job.role}</span>
          </div>
        </div>
        <span className="heading-context">자소서 만들기</span>
      </div>
      <nav className="mobile-editor-tabs" aria-label="작성 공간">
        <ActionButton
          size="small"
          variant={mobilePanel === "chat" ? "brandSolid" : "neutralWeak"}
          onClick={() => setMobilePanel("chat")}
          leadingIcon={<MessageCircleIcon size={16} />}
          aria-current={mobilePanel === "chat" ? "page" : undefined}
        >
          임달이와 대화
        </ActionButton>
        <ActionButton
          size="small"
          variant={mobilePanel === "document" ? "brandSolid" : "neutralWeak"}
          onClick={() => setMobilePanel("document")}
          leadingIcon={<FileTextIcon size={16} />}
          aria-current={mobilePanel === "document" ? "page" : undefined}
        >
          작성본 {draft ? `${draft.length}자` : ""}
        </ActionButton>
      </nav>
      <div className={`writing-panels show-${mobilePanel}`}>
        <div className="document-panel" ref={documentPanel} tabIndex={-1}>
          <div
            className="document-scroll"
            data-guide-reading={guided ? "document" : undefined}
            role={guided ? "region" : undefined}
            aria-label={guided ? "작성본 읽기" : undefined}
            tabIndex={guided ? 0 : undefined}
            onKeyDownCapture={readPage}
          >
            <div className="question-tabs-shell" ref={questionTabs}>
              <Tabs
                className="question-tabs"
                label="자소서 문항"
                value={progress.question}
                onValueChange={(value) => {
                  const item = items.find((question) => question.id === value);
                  if (item) {
                    dispatch({ type: "question", value: item.id });
                    setFeedback("");
                  }
                }}
                items={items.map((item, index) => ({
                  value: item.id,
                  label: `Q${index + 1}`,
                  content:
                    item.id === progress.question ? (
                      <>
                        <ActionButton
                          className="add-question"
                          variant="ghost"
                          size="small"
                          layout="iconOnly"
                          aria-label="문항 추가"
                          leadingIcon={<PlusIcon size={18} />}
                          onClick={() => {
                            focusAddedQuestion.current = true;
                            dispatch({ type: "add-question" });
                            setFeedback("");
                          }}
                        />
                        <div className="question-content">
                          {extraQuestion ? (
                            <TextField
                              ref={questionTitle}
                              className="custom-question"
                              label={
                                <span className="sr-only">
                                  Q{index + 1} 문항
                                </span>
                              }
                              variant="underline"
                              value={extraQuestion.title}
                              maxLength={200}
                              placeholder="문항을 입력해 주세요."
                              onChange={(event) =>
                                dispatch({
                                  type: "question-title",
                                  value: event.target.value,
                                })
                              }
                            />
                          ) : (
                            <h1 className="document-question">
                              {questionText(progress)}
                            </h1>
                          )}
                          <Suspense
                            fallback={
                              <p className="loading" role="status">
                                작성란을 준비하고 있어요…
                              </p>
                            }
                          >
                            <DocumentEditor
                              key={`${job.id}-${progress.question}`}
                              ref={editor}
                              initialValue={
                                progress.documents[progress.question] ?? draft
                              }
                              label="자기소개서 작성본"
                              placeholder="임달이와 대화해서 첫 문장을 만들어보세요."
                              onChange={(text, value) => {
                                if (guided) return;
                                editorText.current = text;
                                dispatch({
                                  type: "edit",
                                  value: text,
                                  document: value,
                                });
                              }}
                              onAskAi={focusChat}
                            />
                          </Suspense>
                          <div className="document-meta">
                            <span>{draft.length}자</span>
                            <span>새로고침하면 초기화돼요.</span>
                          </div>
                        </div>
                      </>
                    ) : null,
                }))}
              />
            </div>
          </div>
          <div className="document-actions">
            <ActionButton
              data-guide="finish"
              fluid
              disabled={!draft.trim() || progress.candidate !== null}
              onClick={onFinish}
              trailingIcon={<ArrowRightIcon size={17} />}
            >
              작성 완료
            </ActionButton>
            {progress.candidate !== null && (
              <p>
                {guided
                  ? "대화의 제안을 문서에 적용한 뒤 완료할 수 있어요."
                  : "대화의 제안을 적용하거나 버린 뒤 완료할 수 있어요."}
              </p>
            )}
          </div>
        </div>
        <ChatPanel
          className="letter-chat"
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
                <span>
                  {job.field} · {job.focus}
                </span>
              </div>
            </div>
            <ChatTabs aria-label="대화 방식">
              <ChatTab value="chat">채팅</ChatTab>
            </ChatTabs>
          </ChatHeader>
          <ChatTabContent value="chat">
            <ChatThread
              ref={thread}
              data-guide-reading={guided ? "chat" : undefined}
              role={guided ? "region" : undefined}
              aria-label={guided ? "대화와 초안 읽기" : undefined}
              tabIndex={guided ? 0 : undefined}
              onKeyDownCapture={readPage}
            >
              <ChatMessages
                role="log"
                aria-label="준비 대화"
                aria-live="polite"
                aria-relevant="additions"
              >
                <ChatMessage role="assistant">
                  검체 확인 경험으로 첫 문장을 만들어볼까요?
                  {!guided && (
                    <>
                      <br />
                      다른 경험은 아래에서 골라도 좋아요.
                    </>
                  )}
                </ChatMessage>
                {progress.messages.map((message, index) => (
                  <ChatMessage
                    key={`${index}-${message.role}`}
                    role={message.role}
                  >
                    {message.text}
                  </ChatMessage>
                ))}
              </ChatMessages>
              {(!progress.messages.length ||
                (guided && !draft.trim() && progress.candidate === null)) && (
                <div className="chat-start">
                  <ActionButton
                    data-guide="generate"
                    variant="ai"
                    size="small"
                    onClick={() => generate()}
                  >
                    자소서 만들기
                  </ActionButton>
                </div>
              )}
              {progress.candidate !== null && (
                <ChatEditProposal
                  data-guide="proposal"
                  before={draft}
                  after={progress.candidate}
                  scope="현재 문항"
                  onApply={apply}
                  onDismiss={() => {
                    dispatch({ type: "dismiss-candidate" });
                    setFeedback("기존 작성본을 유지했어요.");
                    focusChat();
                  }}
                />
              )}
              {progress.candidate === null && draft.trim() && (
                <div className="chat-next">
                  <ChatMessage role="assistant">
                    {guided
                      ? "작성본을 확인하고, 제출 준비로 넘어가요."
                      : "작성본을 다듬었다면, 제출 준비로 넘어가요."}
                  </ChatMessage>
                  <ActionButton
                    data-guide="finish"
                    variant="ai"
                    size="small"
                    onClick={onFinish}
                    trailingIcon={<ArrowRightIcon size={15} />}
                  >
                    작성 완료
                  </ActionButton>
                </div>
              )}
            </ChatThread>
            {guided && progress.candidate !== null && (
              <div className="guided-chat-actions">
                <ActionButton
                  data-guide="apply"
                  fluid
                  size="small"
                  onClick={apply}
                  leadingIcon={<CheckIcon size={16} />}
                >
                  문서에 적용
                </ActionButton>
              </div>
            )}
            <ChatComposer
              onSubmit={(event) => {
                event.preventDefault();
                send();
              }}
            >
              <ChatQuickActions aria-label="경험 예시">
                <ChatQuickAction onClick={() => generate("lab")}>
                  검체 확인
                </ChatQuickAction>
                <ChatQuickAction onClick={() => generate("blood")}>
                  채혈 실습
                </ChatQuickAction>
                <ChatQuickAction onClick={() => generate("team")}>
                  팀 프로젝트
                </ChatQuickAction>
              </ChatQuickActions>
              <ChatInputLabel htmlFor="letter-chat-input">
                자소서에 넣을 경험
              </ChatInputLabel>
              <ChatInput
                id="letter-chat-input"
                value={input}
                maxLength={1000}
                onChange={(event) => setInput(event.target.value)}
                placeholder="해본 일을 한 문장으로 적어주세요."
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
                disabled={!input.trim()}
              />
            </ChatComposer>
          </ChatTabContent>
        </ChatPanel>
      </div>
      <div className="workspace-note" role="status">
        {feedback ||
          (guided
            ? "초안을 확인하고 문서에 적용해요."
            : "제안은 확인하고 적용해요. 작성본은 직접 고칠 수 있어요.")}
      </div>
    </section>
  );
}
