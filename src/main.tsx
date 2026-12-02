import { createRoot } from "react-dom/client";
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useReducer,
  useState,
} from "react";
import { MotionConfig, useReducedMotion } from "motion/react";
import "@medisudal/ui/styles.css";
import "@medisudal/ui/fonts.css";
import "driver.js/dist/driver.css";
import "./styles.css";
import {
  initialState,
  transition,
  currentDraft,
  currentProgress,
  guidedAction,
} from "./state";
import { JobBrowser } from "./JobBrowser";
import { Kanban } from "./Kanban";
import { CardFlight } from "./CardFlight";
import type { Flight } from "./CardFlight";
import { Submission } from "./Submission";
import { GuidedAction } from "./GuidedAction";
import { AuroraBackground } from "./AuroraBackground";
const LetterWorkspace = lazy(() => import("./LetterWorkspace"));
type View = "browse" | "board" | "write" | "submit";
function App() {
  const [state, dispatch] = useReducer(transition, initialState);
  const [view, setView] = useState<View>("browse");
  const [flight, setFlight] = useState<Flight | null>(null);
  const [deliveryArrived, setDeliveryArrived] = useState(false);
  const reduce = useReducedMotion();
  const finishFlight = useCallback(() => setFlight(null), []);
  const finishDelivery = useCallback(() => setDeliveryArrived(true), []);
  useEffect(() => {
    if (reduce) finishFlight();
  }, [reduce, finishFlight]);
  const guideAction = flight ? null : guidedAction(state, view);
  return (
    <MotionConfig reducedMotion="user">
      <AuroraBackground scene={view} arrived={deliveryArrived} />
      <main
        className={`desk view-${view}`}
        inert={!!flight}
        onKeyDownCapture={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        <div className="scene" key={view}>
          {view === "browse" && (
            <JobBrowser
              state={state}
              onPick={(job, from) => {
                dispatch({ type: "select", value: job.id });
                dispatch({ type: "save", value: true });
                setView("board");
                if (
                  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
                )
                  setFlight({ job, from });
              }}
            />
          )}
          {view === "board" && (
            <Kanban
              state={state}
              flying={flight?.job.id ?? null}
              onWrite={() => {
                dispatch({ type: "start-writing" });
                setView("write");
              }}
            />
          )}
          {view === "write" && (
            <Suspense
              fallback={
                <p className="loading" role="status">
                  작성 공간을 준비하고 있어요…
                </p>
              }
            >
              <LetterWorkspace
                guided
                state={state}
                dispatch={dispatch}
                onFinish={() => {
                  if (
                    !currentDraft(state).trim() ||
                    currentProgress(state).candidate !== null
                  )
                    return;
                  dispatch({ type: "finish-writing" });
                  setView("submit");
                }}
              />
            </Suspense>
          )}
          {view === "submit" && (
            <Submission state={state} onArrive={finishDelivery} />
          )}
        </div>
      </main>
      {flight && <CardFlight flight={flight} onComplete={finishFlight} />}
      <GuidedAction action={guideAction} job={state.selected} />
      <div className="sr-only" role="status">
        {flight ? `${flight.job.hospital} 공고를 내 공고에 담고 있어요.` : ""}
      </div>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
