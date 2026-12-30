import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';

interface MarketGridArtProps {
  aligned: boolean;
  onToggleAlign: () => void;
}

const SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 24,
  mass: 0.85,
};

// Three horizontal letterpress slices inside viewBox="0 0 680 300"
const SLICE_TOP_CLIP = '22,22 658,22 658,118 22,118';
const SLICE_MID_CLIP = '22,118 658,118 658,202 22,202';
const SLICE_BOT_CLIP = '22,202 658,202 658,278 22,278';

const CROP_MARKS = [
  'M 22 6 L 22 16 M 6 22 L 16 22',
  'M 658 6 L 658 16 M 664 22 L 674 22',
  'M 22 284 L 22 294 M 6 278 L 16 278',
  'M 658 284 L 658 294 M 664 278 L 674 278',
];

const RULER_TICKS = Array.from({ length: 21 }, (_, i) => 60 + i * 28);

export const MarketGridArt: React.FC<MarketGridArtProps> = ({
  aligned,
  onToggleAlign,
}) => {
  const containerRef = useRef<HTMLButtonElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!containerRef.current || aligned) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const topX = aligned ? 0 : -20 + tilt.x * 13 + (hovered ? 6 : 0);
  const midX = aligned ? 0 : 22 - tilt.x * 15 - (hovered ? 7 : 0);
  const botX = aligned ? 0 : -12 + tilt.x * 9 + (hovered ? 4 : 0);

  return (
    <div className="w-full max-w-3xl mx-auto select-none">
      <button
        ref={containerRef}
        type="button"
        onClick={onToggleAlign}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={
          aligned
            ? 'Tatashi Market poster aligned. Tap to shift plates.'
            : 'Shifted Tatashi Market poster. Tap to snap into alignment.'
        }
        className="w-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-50 rounded-sm"
      >
        <svg
          viewBox="0 0 680 300"
          className="w-full h-auto overflow-visible text-zinc-950 dark:text-zinc-50"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="mg-slice-top">
              <polygon points={SLICE_TOP_CLIP} />
            </clipPath>
            <clipPath id="mg-slice-mid">
              <polygon points={SLICE_MID_CLIP} />
            </clipPath>
            <clipPath id="mg-slice-bot">
              <polygon points={SLICE_BOT_CLIP} />
            </clipPath>
            <pattern
              id="mg-blueprint-hatch"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-45)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="8"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeOpacity="0.16"
              />
            </pattern>
          </defs>

          {/* Exposed hatched blueprint cavity beneath the sliding plates */}
          <motion.rect
            x="22"
            y="22"
            width="636"
            height="256"
            fill="url(#mg-blueprint-hatch)"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 6"
            strokeOpacity="0.3"
            animate={{ opacity: aligned ? 0 : 0.92 }}
            transition={{ duration: 0.28 }}
          />

          {/* Four outer print crop marks */}
          {CROP_MARKS.map((d, idx) => (
            <path
              key={idx}
              d={d}
              stroke="currentColor"
              strokeWidth="1.5"
              strokeOpacity="0.35"
            />
          ))}

          {/* Extended horizontal cut guides */}
          <line
            x1="4"
            y1="118"
            x2="676"
            y2="118"
            stroke="currentColor"
            strokeOpacity={aligned ? 0.14 : 0.35}
            strokeWidth="1"
            strokeDasharray={aligned ? 'none' : '3 5'}
          />
          <line
            x1="4"
            y1="202"
            x2="676"
            y2="202"
            stroke="currentColor"
            strokeOpacity={aligned ? 0.14 : 0.35}
            strokeWidth="1"
            strokeDasharray={aligned ? 'none' : '3 5'}
          />

          {/* Center alignment plumb line when locked */}
          <motion.line
            x1="340"
            y1="6"
            x2="340"
            y2="294"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 4"
            initial={false}
            animate={{ opacity: aligned ? 0.22 : 0 }}
            transition={{ duration: 0.25 }}
          />

          {/* TOP SLICE — TATASHI */}
          <motion.g
            animate={{
              x: topX,
              y: aligned ? 0 : -5 + tilt.y * 2.5,
            }}
            transition={SPRING}
          >
            <g clipPath="url(#mg-slice-top)">
              <rect
                x="22"
                y="22"
                width="636"
                height="256"
                className="fill-white dark:fill-[#09090B]"
              />
              <rect
                x="26"
                y="26"
                width="628"
                height="248"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
              />
              <rect
                x="40"
                y="40"
                width="600"
                height="220"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.2"
                strokeWidth="1.25"
              />

              {/* Index mark & state */}
              <rect x="48" y="47" width="8" height="8" fill="currentColor" />
              <text
                x="64"
                y="55"
                fill="currentColor"
                fillOpacity="0.6"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
                letterSpacing="0.14em"
              >
                TM / 01
              </text>
              <text
                x="632"
                y="55"
                textAnchor="end"
                fill="currentColor"
                fillOpacity="0.6"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
                letterSpacing="0.14em"
              >
                {aligned ? 'IN ORDER' : 'SHIFTED'}
              </text>

              {/* Monumental top word */}
              <text
                x="340"
                y="112"
                textAnchor="middle"
                fill="currentColor"
                fontSize="74"
                fontWeight="900"
                fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
                letterSpacing="-0.052em"
              >
                TATASHI
              </text>
            </g>
          </motion.g>

          {/* MIDDLE SLICE — MARKET (heavy inverted block with side grip notches) */}
          <motion.g
            animate={{
              x: midX,
              y: aligned ? 0 : tilt.y * 1.6,
            }}
            transition={SPRING}
          >
            <g clipPath="url(#mg-slice-mid)">
              <rect
                x="22"
                y="118"
                width="636"
                height="84"
                className="fill-zinc-950 dark:fill-zinc-50"
              />
              {/* Side mechanical grip chevrons */}
              <path
                d="M 52 152 L 42 160 L 52 168"
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="square"
                className="stroke-white/45 dark:stroke-[#09090B]/45"
              />
              <path
                d="M 628 152 L 638 160 L 628 168"
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="square"
                className="stroke-white/45 dark:stroke-[#09090B]/45"
              />

              <text
                x="340"
                y="184"
                textAnchor="middle"
                className="fill-white dark:fill-[#09090B]"
                fontSize="72"
                fontWeight="900"
                fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
                letterSpacing="-0.042em"
              >
                MARKET
              </text>
            </g>
          </motion.g>

          {/* BOTTOM SLICE — Vernier ruler + Stock / Ledger / Orders */}
          <motion.g
            animate={{
              x: botX,
              y: aligned ? 0 : 5 + tilt.y * 2.5,
            }}
            transition={SPRING}
          >
            <g clipPath="url(#mg-slice-bot)">
              <rect
                x="22"
                y="22"
                width="636"
                height="256"
                className="fill-white dark:fill-[#09090B]"
              />
              <rect
                x="26"
                y="26"
                width="628"
                height="248"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
              />
              <rect
                x="40"
                y="40"
                width="600"
                height="220"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.2"
                strokeWidth="1.25"
              />

              {/* Precision tick ruler */}
              {RULER_TICKS.map((tx, i) => (
                <line
                  key={tx}
                  x1={tx}
                  y1="202"
                  x2={tx}
                  y2={i % 5 === 0 ? '217' : '210'}
                  stroke="currentColor"
                  strokeOpacity={i % 5 === 0 ? '0.45' : '0.2'}
                  strokeWidth="1.25"
                />
              ))}

              {/* 1. Stock icon */}
              <g transform="translate(148, 240)">
                <rect
                  x="-9"
                  y="-9"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
                <line x1="-9" y1="-2" x2="9" y2="-2" stroke="currentColor" strokeWidth="2" />
                <text
                  x="19"
                  y="4"
                  fill="currentColor"
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                  letterSpacing="0.12em"
                >
                  STOCK
                </text>
              </g>

              {/* 2. Ledger icon */}
              <g transform="translate(316, 240)">
                <line x1="-9" y1="-6" x2="9" y2="-6" stroke="currentColor" strokeWidth="2.8" />
                <line x1="-9" y1="0" x2="5" y2="0" stroke="currentColor" strokeWidth="2.8" />
                <line x1="-9" y1="6" x2="9" y2="6" stroke="currentColor" strokeWidth="2.8" />
                <text
                  x="19"
                  y="4"
                  fill="currentColor"
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                  letterSpacing="0.12em"
                >
                  LEDGER
                </text>
              </g>

              {/* 3. Orders icon */}
              <g transform="translate(494, 240)">
                <circle
                  cx="0"
                  cy="0"
                  r="8.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
                <circle cx="0" cy="0" r="3" fill="currentColor" />
                <text
                  x="18"
                  y="4"
                  fill="currentColor"
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                  letterSpacing="0.12em"
                >
                  ORDERS
                </text>
              </g>
            </g>
          </motion.g>

          {/* Locking corner crosshairs appear once aligned */}
          {[
            [22, 22],
            [658, 22],
            [22, 278],
            [658, 278],
          ].map(([cx, cy], idx) => (
            <motion.g
              key={idx}
              initial={false}
              animate={{
                opacity: aligned ? 1 : 0,
                scale: aligned ? 1 : 0.4,
              }}
              transition={{ ...SPRING, delay: aligned ? 0.12 + idx * 0.03 : 0 }}
              style={{ transformOrigin: `${cx}px ${cy}px` }}
            >
              <line
                x1={cx - 12}
                y1={cy}
                x2={cx + 12}
                y2={cy}
                stroke="currentColor"
                strokeWidth="2.4"
              />
              <line
                x1={cx}
                y1={cy - 12}
                x2={cx}
                y2={cy + 12}
                stroke="currentColor"
                strokeWidth="2.4"
              />
            </motion.g>
          ))}
        </svg>
      </button>

      <div className="mt-5 flex items-center justify-center">
        <button
          type="button"
          onClick={onToggleAlign}
          className="text-[11px] font-mono-code font-bold uppercase tracking-[0.16em] text-zinc-400 dark:text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors cursor-pointer"
        >
          {aligned ? 'In order — tap to shift' : 'Move or tap to align'}
        </button>
      </div>
    </div>
  );
};
