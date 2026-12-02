import { useLayoutEffect, useState } from "react";
import { motion } from "motion/react";
import { OpportunityCard } from "./OpportunityCard";
import type { Job } from "./OpportunityCard";

export interface Flight {
  job: Job;
  from: {
    x: number;
    y: number;
    width: number;
    height: number;
    rotateY?: number;
    perspectiveOrigin?: string;
  };
}
export function CardFlight({
  flight,
  onComplete,
}: {
  flight: Flight;
  onComplete: () => void;
}) {
  const [destination, setDestination] = useState<DOMRect>();
  useLayoutEffect(() => {
    const target = document.querySelector(
      `[data-flight-target="${flight.job.id}"]`,
    );
    target?.closest(".kanban-column")?.scrollIntoView({
      behavior: "instant",
      block: "nearest",
      inline: "center",
    });
    if (target) setDestination(target.getBoundingClientRect());
    else onComplete();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onComplete();
    };
    window.addEventListener("resize", onComplete);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onComplete);
      window.removeEventListener("keydown", onKey);
    };
  }, [flight.job.id, onComplete]);
  if (!destination) return null;
  const from = flight.from;
  const centerX = (window.innerWidth - from.width) / 2;
  const centerY = (window.innerHeight - from.height) / 2;
  const radiusX = Math.max(0, centerX - 16),
    radiusY = Math.max(0, centerY - 16);
  // A closed ellipse, then the measured kanban destination. Motion owns all
  // interpolation and completion; there is no hand-written animation loop.
  const orbit = Array.from({ length: 25 }, (_, i) => {
    const angle = -Math.PI / 2 + (i / 24) * Math.PI * 2;
    return {
      x: centerX + Math.cos(angle) * radiusX,
      y: centerY + Math.sin(angle) * radiusY,
      tilt: Math.cos(angle) * 9,
    };
  });
  const times = [0, ...orbit.map((_, i) => 0.1 + (i / 24) * 0.72), 1];
  return (
    <motion.div
      className="flying-card"
      aria-hidden="true"
      style={{
        width: from.width,
        height: from.height,
      }}
      initial={{
        x: from.x,
        y: from.y,
        width: from.width,
        height: from.height,
        scale: 1,
        rotate: 0,
      }}
      animate={{
        x: [from.x, ...orbit.map((p) => p.x), destination.x],
        y: [from.y, ...orbit.map((p) => p.y), destination.y],
        rotate: [0, ...orbit.map((p) => p.tilt), 0],
        width: [from.width, ...orbit.map(() => from.width), destination.width],
        height: [
          from.height,
          ...orbit.map(() => from.height),
          destination.height,
        ],
        scale: [1, ...orbit.map(() => 0.76), 1],
      }}
      transition={{ duration: 1.8, times, ease: "linear" }}
      onAnimationComplete={onComplete}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          perspective: 1100,
          perspectiveOrigin: from.perspectiveOrigin,
        }}
      >
        <motion.div
          className="flying-card-face"
          style={{ width: "100%", height: "100%" }}
          initial={{ rotateY: from.rotateY ?? 0 }}
          animate={{ rotateY: [from.rotateY ?? 0, ...orbit.map(() => 0), 0] }}
          transition={{ duration: 1.8, times, ease: "linear" }}
        >
          <OpportunityCard job={flight.job} saved />
        </motion.div>
      </div>
    </motion.div>
  );
}
