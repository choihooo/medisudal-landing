import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import EmblaCarousel from "embla-carousel";
import type { EmblaCarouselType } from "embla-carousel";
import { WheelGestures } from "wheel-gestures";
import { createBookWheelStep } from "./book-wheel";
import { motion, useReducedMotion } from "motion/react";
import { CheckIcon } from "@medisudal/ui/icons";
import { OrganizationLogo } from "./OrganizationLogo";
import logo from "@medisudal/ui/assets/logos/medisudal-logo-horizontal-v02.png";
import { jobs } from "./state";
import type { JobId, State } from "./state";
export const coverColors = [
  "var(--palette-green-100)",
  "var(--palette-gray-100)",
  "var(--palette-green-200)",
  "var(--palette-green-50)",
  "var(--palette-gray-200)",
  "var(--palette-green-100)",
];
export function Shelf({
  state,
  onSelect,
  onOpen,
  returnFocus,
}: {
  state: State;
  onSelect: (id: JobId) => void;
  onOpen: () => void;
  returnFocus: boolean;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const [api, setApi] = useState<EmblaCarouselType>();
  const [visibleBooks, setVisibleBooks] = useState<Set<JobId>>(
    () => new Set([state.selected]),
  );
  const [fanGap, setFanGap] = useState(54);
  const reduce = useReducedMotion();
  const selected = jobs.findIndex((job) => job.id === state.selected);
  const initial = useRef({ selected: state.selected, returnFocus });
  useEffect(() => {
    const carousel = EmblaCarousel(viewport.current!, {
      align: "center",
      containScroll: false,
      startIndex: jobs.findIndex((job) => job.id === initial.current.selected),
      duration: 28,
      watchFocus: false,
    });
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
    const wheelTarget = viewport.current!;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      wheel.feedWheel(event);
    };
    wheelTarget.addEventListener("wheel", onWheel, { passive: false });
    carousel.on("select", () =>
      onSelect(jobs[carousel.selectedScrollSnap()].id),
    );
    const fitShelf = () => {
      const width = viewport.current!.clientWidth;
      setFanGap(width < 360 ? -16 : width < 768 ? 12 : 54);
    };
    fitShelf();
    carousel.on("resize", fitShelf);
    // Only show complete covers at the screen edges. Scrolling stays with Embla.
    const visibility = new IntersectionObserver(
      (entries) => {
        setVisibleBooks((previous) => {
          const next = new Set(previous);
          for (const entry of entries) {
            const id = (entry.target as HTMLElement).dataset.job as JobId;
            if (entry.intersectionRatio >= 0.99) next.add(id);
            else next.delete(id);
          }
          return next;
        });
      },
      { root: viewport.current, rootMargin: "0px -16px", threshold: 0.99 },
    );
    viewport.current!.querySelectorAll(".job-book").forEach((book) => {
      visibility.observe(book);
    });
    setApi(carousel);
    if (initial.current.returnFocus)
      viewport
        .current!.querySelector<HTMLButtonElement>(
          `[data-job="${initial.current.selected}"]`,
        )
        ?.focus({ preventScroll: true });
    return () => {
      wheelTarget.removeEventListener("wheel", onWheel);
      wheel.disconnect();
      visibility.disconnect();
      carousel.destroy();
    };
  }, [onSelect]);
  useEffect(() => {
    api?.reInit({ duration: reduce ? 0 : 28 });
  }, [api, reduce]);
  return (
    <section className="shelf-room" aria-labelledby="shelf-title">
      <img className="shelf-brand" src={logo} alt="메디수달" />
      <p className="shelf-kicker">임상병리사의 첫 취업 준비</p>
      <h1 id="shelf-title">
        공고 한 권,
        <br className="small-break" /> 첫 지원까지.
      </h1>
      <div
        className="book-shelf"
        role="region"
        aria-roledescription="캐러셀"
        aria-label="공고 책 고르기"
        onKeyDown={(event) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
            return;
          event.preventDefault();
          const next =
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? jobs.length - 1
                : Math.max(
                    0,
                    Math.min(
                      jobs.length - 1,
                      selected + (event.key === "ArrowRight" ? 1 : -1),
                    ),
                  );
          api?.scrollTo(next, !!reduce);
          viewport.current
            ?.querySelector<HTMLButtonElement>(`[data-job="${jobs[next].id}"]`)
            ?.focus({ preventScroll: true });
        }}
      >
        <div className="shelf-viewport" ref={viewport}>
          <div className="shelf-track">
            {jobs.map((item, index) => {
              const active = index === selected;
              const visible = active || visibleBooks.has(item.id);
              const recorded = state.progress[item.id]?.recorded;
              return (
                <div
                  className="shelf-slide"
                  key={item.id}
                  style={{ zIndex: jobs.length - Math.abs(index - selected) }}
                >
                  <motion.button
                    className="job-book"
                    data-job={item.id}
                    aria-pressed={active}
                    aria-hidden={!visible || undefined}
                    aria-label={`${item.hospital}, ${item.region}, ${item.career}, 책 펼치기`}
                    tabIndex={active ? 0 : -1}
                    style={
                      {
                        "--cover-color":
                          coverColors[index % coverColors.length],
                        pointerEvents: visible ? "auto" : "none",
                      } as CSSProperties
                    }
                    animate={{
                      rotateY: active ? -9 : 66,
                      rotateZ: active ? -4 : 0,
                      y: active ? -24 : 12,
                      x: active ? 0 : Math.sign(index - selected) * fanGap,
                      opacity: visible ? 1 : 0,
                    }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 170, damping: 22 }
                    }
                    onClick={() => {
                      onSelect(item.id);
                      onOpen();
                    }}
                  >
                    <motion.div
                      className="book-cover"
                      layoutId={active ? `book-${item.id}` : undefined}
                    >
                      <span className="cover-corner">
                        {recorded ? <CheckIcon size={15} /> : item.number}
                      </span>
                      <span className="cover-overline">공고 예시</span>
                      <strong className="cover-title">{item.hospital}</strong>
                      <span className="cover-role">{item.role}</span>
                      <div className="organization-sticker">
                        <OrganizationLogo number={item.number} />
                      </div>
                      <div className="cover-bottom">
                        <span>
                          {item.region} · {item.career}
                        </span>
                        <span className="cover-flower" aria-hidden="true">
                          ✳
                        </span>
                      </div>
                    </motion.div>
                    <span className="book-spine" aria-hidden="true">
                      <span>{item.number}</span>
                      <strong>{item.hospital}</strong>
                      <span>메디수달</span>
                    </span>
                    <span className="book-pages" aria-hidden="true" />
                  </motion.button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <p className="shelf-hint">좌우로 넘기고, 책을 눌러보세요.</p>
    </section>
  );
}
