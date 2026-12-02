import { useEffect } from "react";
import { driver } from "driver.js";
import type { GuideAction, JobId } from "./state";

const hints: Record<GuideAction, string> = {
  write: "여기를 눌러 자소서를 시작해요",
  generate: "검체 확인 경험으로 만들어요",
  apply: "초안을 읽고 문서에 담아요",
  finish: "작성본을 읽고 완료해요",
};

export function GuidedAction({
  action,
  job,
}: {
  action: GuideAction | null;
  job: JobId;
}) {
  useEffect(() => {
    if (!action) return;
    const selector =
      action === "write"
        ? `[data-kanban-job="${job}"] [data-guide="write"]`
        : `[data-guide="${action}"]`;
    const guide = driver({
      animate: false,
      allowClose: false,
      allowKeyboardControl: false,
      overlayClickBehavior: "none",
      overlayColor: "#163c31",
      overlayOpacity: 0.26,
      stagePadding: 0,
      popoverOffset: 16,
      popoverClass: "next-action-hint",
      showButtons: [],
      focus: "element",
      smoothScroll: false,
      // The library raises only the current reading pane above its overlay.
      // Its other controls stay out of the pointer and keyboard interaction set.
      allowedElements:
        action === "apply" || action === "generate"
          ? '[data-guide-reading="chat"]'
          : action === "finish"
            ? '[data-guide-reading="document"]'
            : [],
      onInteraction: (_element, _step, { region }) => {
        if (region === "outside") return false;
      },
    });
    let active: HTMLElement | null = null;
    function connect(reposition = false) {
      const target = Array.from(
        document.querySelectorAll<HTMLElement>(selector),
      ).find((element) => element.getClientRects().length > 0);
      if (target === active && !reposition) return;
      if (!target) {
        if (active) guide.destroy();
        active = null;
        return;
      }
      active = target;
      guide.setConfig({
        ...guide.getConfig(),
        stageRadius:
          Number.parseFloat(getComputedStyle(target).borderTopLeftRadius) || 0,
      });
      guide.highlight({
        element: target,
        popover: {
          title: hints[action!],
          side: "top",
          align: "center",
        },
      });
    }
    // Lazy-loaded panels must exist before the page becomes modal.
    const observer = new MutationObserver(() => connect());
    observer.observe(document.getElementById("root")!, {
      childList: true,
      subtree: true,
    });
    const reposition = () => connect(true);
    window.addEventListener("resize", reposition);
    connect();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", reposition);
      guide.destroy();
    };
  }, [action, job]);
  return null;
}
