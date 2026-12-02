import { createRoot } from "react-dom/client";
import { lazy, Suspense, useCallback, useReducer, useState } from "react";
import { LayoutGroup, MotionConfig, useReducedMotion } from "motion/react";
import "@medisudal/ui/styles.css";
import "@medisudal/ui/fonts.css";
import "./styles.css";
import { initialState, transition } from "./state";
import type { JobId } from "./state";
import { Shelf } from "./Shelf";
const BookWorkspace = lazy(() => import("./BookWorkspace"));
function App() {
  const [state, dispatch] = useReducer(transition, initialState);
  const [open, setOpen] = useState(false);
  const [returnFocus, setReturnFocus] = useState(false);
  const reduce = useReducedMotion();
  const select = useCallback(
    (id: JobId) => dispatch({ type: "select", value: id }),
    [],
  );
  return (
    <MotionConfig
      reducedMotion="user"
      transition={
        reduce
          ? { duration: 0 }
          : { type: "spring", stiffness: 150, damping: 24 }
      }
    >
      <LayoutGroup>
        <main className={`desk ${open ? "is-reading" : ""}`}>
          {open ? (
            <Suspense
              fallback={
                <div className="book-loading" role="status">
                  책을 펼치고 있어요…
                </div>
              }
            >
              <BookWorkspace
                state={state}
                dispatch={dispatch}
                onClose={() => {
                  setOpen(false);
                  setReturnFocus(true);
                }}
              />
            </Suspense>
          ) : (
            <Shelf
              state={state}
              onSelect={select}
              onOpen={() => setOpen(true)}
              returnFocus={returnFocus}
            />
          )}
        </main>
      </LayoutGroup>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
