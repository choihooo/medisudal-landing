import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import { Badge } from "@medisudal/ui/components/badge";
import { JobCard } from "@medisudal/ui/components/job-card";
import type { jobs } from "./state";

export type Job = (typeof jobs)[number];
export function OpportunityCard({
  job,
  onOpen,
  saved = false,
  tabIndex = 0,
}: {
  job: Job;
  onOpen?: () => void;
  saved?: boolean;
  tabIndex?: number;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [tagHost, setTagHost] = useState<HTMLElement | null>(null);
  // The pinned JobCard API has one status label. Compose its public Badge in
  // the existing wrapping footer for the second condition, keeping DS intact.
  useLayoutEffect(() => {
    setTagHost(
      root.current?.querySelector<HTMLElement>(".mds-job-card__footer") ?? null,
    );
  }, []);
  // JobCard's public API names the title button after the role. Add institution
  // context and carousel tab order without copying or modifying the DS source.
  useLayoutEffect(() => {
    const button = root.current?.querySelector("button");
    if (button) {
      button.tabIndex = tabIndex;
      button.setAttribute(
        "aria-label",
        `${job.hospital}, ${job.role}, ${saved ? "내 공고 보기" : "내 공고에 담기"}`,
      );
    }
  }, [job, saved, tabIndex, onOpen]);
  const index = Number(job.number) - 1;
  return (
    <div
      ref={root}
      className="job-card-shell"
      style={
        {
          "--organization-x": `${(index % 5) * 25}%`,
          "--organization-y": `${Math.floor(index / 5) * (100 / 3)}%`,
        } as CSSProperties
      }
    >
      <JobCard
        className="opportunity-card"
        organizationName={job.hospital}
        title={job.role}
        qualification={job.region}
        closed={false}
        statusLabel={job.career}
        onOpen={onOpen}
      />
      {tagHost &&
        createPortal(<Badge tone="brand">{job.eligibility}</Badge>, tagHost)}
    </div>
  );
}
