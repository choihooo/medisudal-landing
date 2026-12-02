import { useEffect, useRef } from "react";
import { ActionButton } from "@medisudal/ui/components/action-button";
import {
  ArrowRightIcon,
  FileTextIcon,
  BookmarkIcon,
  CircleCheckIcon,
} from "@medisudal/ui/icons";
import { OpportunityCard } from "./OpportunityCard";
import { jobs, boardStage } from "./state";
import type { State, JobId } from "./state";

const columns = [
  {
    id: "saved",
    title: "내 공고",
    icon: BookmarkIcon,
    empty: "마음에 드는 공고를 담아보세요.",
  },
  {
    id: "writing",
    title: "작성 중",
    icon: FileTextIcon,
    empty: "경험이 자소서가 되는 곳.",
  },
  {
    id: "ready",
    title: "제출 준비",
    icon: CircleCheckIcon,
    empty: "작성을 마치면 여기로.",
  },
] as const;
export function Kanban({
  state,
  flying,
  onWrite,
}: {
  state: State;
  flying: JobId | null;
  onWrite: () => void;
}) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (flying) return;
    const action = root.current?.querySelector<HTMLButtonElement>(
      `[data-kanban-job="${state.selected}"] .kanban-action`,
    );
    action?.focus({ preventScroll: true });
    action?.closest(".kanban-column")?.scrollIntoView({
      behavior: "instant",
      block: "nearest",
      inline: "center",
    });
  }, [flying, state.selected]);
  return (
    <section
      ref={root}
      className="workspace kanban-workspace"
      aria-labelledby="kanban-title"
    >
      <div className="workspace-heading">
        <div>
          <h1 id="kanban-title">내 공고에 담았어요.</h1>
        </div>
      </div>
      <div className="kanban-board" aria-label="지원 준비 칸반">
        {columns.map((column) => {
          const entries = jobs.filter(
            (job) =>
              state.progress[job.id]?.saved &&
              boardStage(state.progress[job.id]!) === column.id,
          );
          const Icon = column.icon;
          return (
            <section
              className={`kanban-column column-${column.id}`}
              key={column.id}
              aria-label={column.title}
            >
              <div className="column-heading">
                <Icon size={17} />
                <h2>{column.title}</h2>
                <span>{entries.length}</span>
              </div>
              <div className="column-cards">
                {entries.map((job) => (
                  <div
                    className={`kanban-entry ${flying === job.id ? "is-landing" : ""}`}
                    data-kanban-job={job.id}
                    key={job.id}
                  >
                    <div className="kanban-card" data-flight-target={job.id}>
                      <OpportunityCard job={job} saved />
                    </div>
                    <ActionButton
                      className="kanban-action"
                      data-guide="write"
                      fluid
                      size="small"
                      variant={column.id === "ready" ? "brandSolid" : "ai"}
                      onClick={onWrite}
                      trailingIcon={<ArrowRightIcon size={16} />}
                    >
                      자소서 쓰러가기
                    </ActionButton>
                  </div>
                ))}
                {!entries.length && (
                  <div className="column-empty">
                    <Icon size={28} strokeWidth={1.25} />
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
