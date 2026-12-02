import { motion } from "motion/react";
import { OpportunityCard } from "./OpportunityCard";
import type { Job } from "./OpportunityCard";

const openWing = "M -12 8 L -110 -110 L 62 -24 L 45 18 Z";
const foldedWing = "M -12 8 L -65 -12 L 62 -24 L 45 18 Z";
const lowerWing = "M 0 10 L -30 100 L 74 35 L 45 18 Z";
const raisedLowerWing = "M 0 10 L -42 24 L 74 35 L 45 18 Z";
const ease = [0.22, 1, 0.36, 1] as const;

function BirdBody() {
  return (
    <>
      <path
        d="M -42 10 L -94 37 L -14 31 L 43 46 L 76 21 L 45 9 Z"
        fill="#087c58"
      />
      <path
        d="M 43 21 L 93 -44 L 123 -29 L 105 -24 L 75 39 Z"
        fill="#fafffc"
        stroke="#7bb79d"
        strokeWidth="2"
      />
      <path d="M 93 -44 L 123 -29 L 105 -32 Z" fill="#009462" />
      <path d="M -14 31 L 43 46 L 45 9 Z" fill="#6ac49d" />
    </>
  );
}

export function PaperDelivery({
  job,
  settled,
  onArrive,
}: {
  job: Job;
  settled: boolean;
  onArrive: () => void;
}) {
  return (
    <svg
      className="paper-delivery"
      viewBox="0 0 760 460"
      role="img"
      aria-label={`${job.hospital} 공고가 종이새로 접혀 선택한 기관으로 향하는 장면`}
    >
      <ellipse cx="456" cy="370" rx="260" ry="25" fill="#dceee5" />
      <circle cx="575" cy="235" r="145" fill="#e3f3ea" />
      <path
        d="M 70 388 H 708"
        stroke="#bedbcf"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g className="delivery-hospital">
        <rect
          x="468"
          y="265"
          width="60"
          height="114"
          rx="12"
          fill="#deeee5"
          stroke="#adcdbd"
          strokeWidth="2"
        />
        <rect
          x="510"
          y="167"
          width="184"
          height="212"
          rx="16"
          fill="#fbfffc"
          stroke="#adcdbd"
          strokeWidth="2"
        />
        <path
          d="M 528 167 V 151 Q 528 141 540 141 H 664 Q 676 141 676 151 V 167"
          fill="#0b885f"
        />
        <circle
          cx="602"
          cy="139"
          r="31"
          fill="#fbfffc"
          stroke="#b4d6c4"
          strokeWidth="2"
        />
        <path
          d="M 602 124 V 154 M 587 139 H 617"
          stroke="#07875c"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <text
          x="602"
          y="211"
          textAnchor="middle"
          fill="#184b39"
          fontSize="20"
          fontWeight="700"
        >
          {job.hospital}
        </text>
        {[536, 582, 628].map((x) =>
          [235, 278].map((y) => (
            <g key={`${x}-${y}`}>
              <rect x={x} y={y} width="29" height="27" rx="4" fill="#d8eee2" />
              <path
                d={`M ${x + 14.5} ${y + 2} V ${y + 25}`}
                stroke="#b7d7c6"
                strokeWidth="2"
              />
            </g>
          )),
        )}
        <rect
          x="580"
          y="327"
          width="45"
          height="52"
          rx="7"
          fill={settled ? "#d8c98d" : "#b8d8c6"}
        />
        <path d="M 602 330 V 377" stroke="#8cad99" strokeWidth="2" />
        <rect x="561" y="375" width="84" height="7" rx="3.5" fill="#b6d2c2" />
        <path
          d="M 450 378 V 326"
          stroke="#86af96"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <ellipse cx="450" cy="319" rx="24" ry="34" fill="#a8d6b8" />
        <path
          d="M 703 380 V 350"
          stroke="#86af96"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="703" cy="344" r="15" fill="#badfc5" />
      </g>
      <motion.path
        d="M 180 230 C 280 65 380 70 474 192 S 540 280 596 339"
        fill="none"
        stroke="#84b69e"
        strokeWidth="2"
        strokeDasharray="3 10"
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: settled ? 0.45 : [0, 0, 0.5, 0.5] }}
        transition={{ duration: settled ? 0 : 4.2, times: [0, 0.36, 0.5, 1] }}
      />
      {settled ? (
        <g
          className="delivered-bird"
          transform="translate(580 337) scale(.3) rotate(-12)"
        >
          <path d={openWing} fill="#fafffc" stroke="#7bb79d" strokeWidth="2" />
          <path d={lowerWing} fill="#b1e6cb" stroke="#7bb79d" strokeWidth="2" />
          <BirdBody />
        </g>
      ) : (
        <motion.g
          className="delivery-flight"
          style={{ transformBox: "view-box", originX: 0, originY: 0 }}
          initial={{ x: 180, y: 230, scale: 1, rotate: 0 }}
          animate={{
            x: [180, 180, 180, 285, 400, 515, 580],
            y: [230, 230, 230, 115, 136, 225, 337],
            scale: [1, 1, 0.8, 0.67, 0.6, 0.44, 0.3],
            rotate: [0, 0, -8, -18, 5, 20, -12],
          }}
          transition={{
            duration: 4.2,
            times: [0, 0.18, 0.42, 0.56, 0.7, 0.84, 1],
            ease,
          }}
          onAnimationComplete={onArrive}
        >
          <motion.foreignObject
            className="delivery-paper"
            x="-100"
            y="-140"
            width="200"
            height="280"
            initial={{ opacity: 1 }}
            animate={{ opacity: [1, 1, 0] }}
            transition={{ duration: 1.1, times: [0, 0.55, 1] }}
          >
            <OpportunityCard job={job} saved tabIndex={-1} />
          </motion.foreignObject>
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.6 }}
          >
            <motion.path
              fill="#fbfffc"
              stroke="#7bb79d"
              strokeWidth="2"
              strokeLinejoin="round"
              initial={{ d: "M -100 -140 L 0 -140 L 0 140 L -100 140 Z" }}
              animate={{
                d: [
                  "M -100 -140 L 0 -140 L 0 140 L -100 140 Z",
                  "M -85 -95 L 0 -140 L 45 70 L -20 110 Z",
                  openWing,
                  foldedWing,
                  openWing,
                  foldedWing,
                  openWing,
                ],
              }}
              transition={{
                duration: 3.4,
                delay: 0.6,
                times: [0, 0.18, 0.36, 0.5, 0.65, 0.8, 1],
                ease,
              }}
            />
            <motion.path
              fill="#b1e6cb"
              stroke="#7bb79d"
              strokeWidth="2"
              strokeLinejoin="round"
              initial={{ d: "M 0 -140 L 100 -140 L 100 140 L 0 140 Z" }}
              animate={{
                d: [
                  "M 0 -140 L 100 -140 L 100 140 L 0 140 Z",
                  "M 0 -140 L 85 -90 L 25 110 L -20 60 Z",
                  lowerWing,
                  raisedLowerWing,
                  lowerWing,
                  raisedLowerWing,
                  lowerWing,
                ],
              }}
              transition={{
                duration: 3.4,
                delay: 0.6,
                times: [0, 0.18, 0.36, 0.5, 0.65, 0.8, 1],
                ease,
              }}
            />
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 1.4 }}
            >
              <BirdBody />
            </motion.g>
          </motion.g>
        </motion.g>
      )}
    </svg>
  );
}
