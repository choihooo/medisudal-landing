import { motion, useReducedMotion } from "motion/react";

type Scene = "browse" | "board" | "write" | "submit";

const positions = {
  browse: { x: "-3%", y: "0%", rotate: -17, scale: 1.05 },
  board: { x: "3%", y: "-3%", rotate: -11, scale: 1 },
  write: { x: "0%", y: "2%", rotate: -15, scale: 1 },
  submit: { x: "-2%", y: "-5%", rotate: -8, scale: 1.08 },
};

export function AuroraBackground({
  scene,
  arrived,
}: {
  scene: Scene;
  arrived: boolean;
}) {
  const reduce = useReducedMotion();
  const reading = scene === "write";
  const finalScene = scene === "submit" && arrived;
  const transition = {
    duration: reduce || reading ? 0 : finalScene ? 2.4 : 3.6,
    ease: [0.22, 1, 0.36, 1] as const,
  };
  return (
    <div className="aurora-background" aria-hidden="true" data-scene={scene}>
      <motion.div
        className="aurora-light"
        initial={false}
        animate={{ opacity: reading ? 0.3 : finalScene ? 1 : 0.8 }}
        transition={transition}
      >
        <motion.div
          className="aurora-ribbon aurora-ribbon-primary"
          initial={
            reduce ? false : { x: "-7%", y: "5%", rotate: -22, scale: 1.05 }
          }
          animate={{
            ...positions[scene],
            scale: finalScene ? 1.17 : positions[scene].scale,
          }}
          transition={transition}
        />
        <motion.div
          className="aurora-ribbon aurora-ribbon-secondary"
          initial={false}
          animate={{
            x: finalScene ? "-5%" : "0%",
            y: finalScene ? "-2%" : "4%",
            rotate: scene === "browse" ? 18 : 10,
            scale: finalScene ? 1.12 : 1,
          }}
          transition={transition}
        />
      </motion.div>
    </div>
  );
}
