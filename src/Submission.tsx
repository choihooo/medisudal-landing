import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ActionLink } from "@medisudal/ui/components/action-button";
import { ArrowRightIcon } from "@medisudal/ui/icons";
import { currentJob } from "./state";
import type { State } from "./state";
import { PaperDelivery } from "./PaperDelivery";

export function Submission({
  state,
  onArrive,
}: {
  state: State;
  onArrive: () => void;
}) {
  const reduce = useReducedMotion();
  const job = currentJob(state);
  const [arrived, setArrived] = useState(Boolean(reduce));
  const cta = useRef<HTMLAnchorElement>(null);
  const arrive = useCallback(() => {
    setArrived(true);
    onArrive();
  }, [onArrive]);
  useEffect(() => {
    if (reduce) arrive();
  }, [reduce, arrive]);
  useEffect(() => {
    if (arrived) {
      cta.current?.focus({ preventScroll: true });
      cta.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  }, [arrived]);
  return (
    <section
      className={`closing-workspace ${arrived ? "has-arrived" : "is-delivering"}`}
      aria-labelledby="closing-title"
      aria-busy={!arrived}
    >
      <div className="closing-copy">
        <h1 id="closing-title">
          {arrived ? (
            <>
              의료기사 지원,
              <br />
              <em>수달이와 함께할래요?</em>
            </>
          ) : (
            <>
              한 장의 준비가,
              <br />
              <em>첫 지원을 향해.</em>
            </>
          )}
        </h1>
        <div
          className="closing-invitation"
          inert={!arrived}
          aria-hidden={!arrived}
        >
          <p>이제 실제 공고를 만나보세요.</p>
          <motion.div
            initial={false}
            animate={{ opacity: arrived ? 1 : 0, y: arrived ? 0 : 8 }}
            transition={{ duration: reduce ? 0 : 0.3 }}
          >
            <ActionLink
              className="closing-cta"
              ref={cta}
              href="https://medisudal.vercel.app/jobs"
              size="large"
              tabIndex={arrived ? 0 : -1}
            >
              수달이와 시작하기 <ArrowRightIcon size={18} />
            </ActionLink>
          </motion.div>
        </div>
      </div>
      <div className="closing-art">
        <motion.div
          className="closing-delivery"
          aria-hidden={arrived}
          initial={false}
          animate={{ opacity: arrived ? 0 : 1 }}
          transition={{ duration: reduce ? 0 : 0.6 }}
        >
          <PaperDelivery job={job} settled={arrived} onArrive={arrive} />
        </motion.div>
        <motion.figure
          className="closing-welcome"
          aria-hidden={!arrived}
          initial={false}
          animate={{ opacity: arrived ? 1 : 0, y: arrived || reduce ? 0 : 14 }}
          transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src="/brand/imdali-paper-bird-v01.webp"
            width="960"
            height="960"
            alt="종이새를 손에 올리고 반갑게 손을 흔드는 임달이"
            decoding="async"
          />
          <figcaption>{job.hospital} 지원 준비를 함께했어요.</figcaption>
        </motion.figure>
      </div>
      <span className="sr-only" role="status">
        {arrived
          ? "수달이와 시작하기 버튼에서 실제 공고를 살펴보세요."
          : "종이 한 장이 새로 접혀 선택한 기관으로 날아가요."}
      </span>
    </section>
  );
}
