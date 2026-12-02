import { useEffect, useRef, useState } from "react";
import EmblaCarousel from "embla-carousel";
import type { EmblaCarouselType } from "embla-carousel";
import { WheelGestures } from "wheel-gestures";
import { motion, useReducedMotion } from "motion/react";
import logo from "@medisudal/ui/assets/logos/medisudal-logo-horizontal-v02.png";
import { OpportunityCard } from "./OpportunityCard";
import type { Job } from "./OpportunityCard";
import { jobs } from "./state";
import type { JobId, State } from "./state";
import type { Flight } from "./CardFlight";
import { createBookWheelStep } from "./book-wheel";

export function JobBrowser({
  state,
  onPick,
}: {
  state: State;
  onPick: (job: Job, from: Flight["from"]) => void;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const api = useRef<EmblaCarouselType>(null);
  const initialIndex = useRef(
    jobs.findIndex((job) => job.id === state.selected),
  );
  const [selected, setSelected] = useState(initialIndex.current);
  const [visibleCards, setVisibleCards] = useState<Set<JobId>>(new Set());
  const [fanGap, setFanGap] = useState(64);
  const focusSelection = useRef(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const root = viewport.current!;
    const carousel = EmblaCarousel(root, {
      loop: true,
      align: "center",
      containScroll: false,
      startIndex: initialIndex.current,
      duration: 28,
      watchFocus: false,
    });
    api.current = carousel;
    carousel.on("select", () => setSelected(carousel.selectedScrollSnap()));
    const fit = () =>
      setFanGap(
        Number.parseFloat(
          getComputedStyle(root.parentElement!).getPropertyValue(
            "--card-fan-gap",
          ),
        ),
      );
    fit();
    carousel.on("resize", fit);
    const wheel = WheelGestures({
      preventWheelAction: false,
      reverseSign: false,
    });
    wheel.on(
      "wheel",
      createBookWheelStep((direction) => {
        const instant = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        if (direction > 0) carousel.scrollNext(instant);
        else carousel.scrollPrev(instant);
      }),
    );
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      wheel.feedWheel(event);
    };
    root.addEventListener("wheel", onWheel, { passive: false });
    const visibility = new IntersectionObserver(
      (entries) => {
        setVisibleCards((previous) => {
          const next = new Set(previous);
          for (const entry of entries) {
            const id = (entry.target as HTMLElement).dataset.job as JobId;
            if (entry.intersectionRatio >= 0.99) next.add(id);
            else next.delete(id);
          }
          return next;
        });
      },
      { root, rootMargin: "0px -12px", threshold: 0.99 },
    );
    root.querySelectorAll(".browser-card").forEach((card) => {
      visibility.observe(card);
    });
    return () => {
      root.removeEventListener("wheel", onWheel);
      visibility.disconnect();
      wheel.disconnect();
      carousel.destroy();
      api.current = null;
    };
  }, []);
  useEffect(() => {
    api.current?.reInit({ duration: reduce ? 0 : 28 });
  }, [reduce]);
  useEffect(() => {
    if (!focusSelection.current) return;
    focusSelection.current = false;
    viewport.current
      ?.querySelector<HTMLButtonElement>(
        `[data-job="${jobs[selected].id}"] button`,
      )
      ?.focus({ preventScroll: true });
  }, [selected]);

  function pick(job: Job) {
    const face = viewport.current!.querySelector<HTMLElement>(
      `[data-job="${job.id}"]`,
    )!;
    const slide = face.parentElement!;
    const rect = slide.getBoundingClientRect();
    const matrix = new DOMMatrixReadOnly(getComputedStyle(face).transform);
    // Keep the unprojected card size and its current 3D pose for the handoff.
    // The carousel and Motion still own scrolling and animation respectively.
    const left = face.offsetLeft + matrix.m41;
    const top = face.offsetTop + matrix.m42;
    onPick(job, {
      x: rect.x + left,
      y: rect.y + top,
      width: face.offsetWidth,
      height: face.offsetHeight,
      rotateY: (Math.atan2(-matrix.m13, matrix.m11) * 180) / Math.PI,
      perspectiveOrigin: `${slide.clientWidth / 2 - left}px ${slide.clientHeight / 2 - top}px`,
    });
  }

  return (
    <section className="job-browser" aria-labelledby="browse-title">
      <img className="brand-logo" src={logo} alt="메디수달" />
      <h1 id="browse-title">
        공고 한 장에서,
        <br />
        <em>나의 첫 지원까지.</em>
      </h1>
      <p className="browse-description">임상병리사 · 가상 공고 체험</p>
      <div
        className="card-carousel"
        role="region"
        aria-roledescription="캐러셀"
        aria-label="공고 고르기"
        aria-describedby="card-navigation"
        onKeyDown={(event) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
            return;
          event.preventDefault();
          const current = api.current?.selectedScrollSnap() ?? selected;
          const next =
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? jobs.length - 1
                : (current +
                    (event.key === "ArrowRight" ? 1 : -1) +
                    jobs.length) %
                  jobs.length;
          focusSelection.current = true;
          api.current?.scrollTo(next, !!reduce);
        }}
      >
        <p id="card-navigation" className="sr-only">
          좌우 방향키로 공고를 넘기고 Enter로 선택하세요.
        </p>
        <div className="card-viewport" ref={viewport}>
          <div className="card-track">
            {jobs.map((job, index) => {
              const distance =
                ((index - selected + jobs.length * 1.5) % jobs.length) -
                jobs.length / 2;
              const active = index === selected;
              const visible = active || visibleCards.has(job.id);
              return (
                <div
                  className="browser-slide"
                  key={job.id}
                  style={{ zIndex: jobs.length - Math.abs(distance) }}
                >
                  <motion.div
                    className="browser-card"
                    data-job={job.id}
                    data-current={active || undefined}
                    aria-hidden={!visible || undefined}
                    style={{ visibility: visible ? "visible" : "hidden" }}
                    initial={false}
                    animate={{
                      rotateY: active ? 0 : 66,
                      y: active ? -16 : 10,
                      x: active ? 0 : Math.sign(distance) * fanGap,
                    }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 170, damping: 22 }
                    }
                  >
                    <OpportunityCard
                      job={job}
                      tabIndex={active ? 0 : -1}
                      onOpen={() => pick(job)}
                    />
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
        <span className="sr-only" aria-live="polite">
          {jobs[selected].hospital}
        </span>
      </div>
    </section>
  );
}
