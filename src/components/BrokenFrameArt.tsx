import React, { useState } from 'react';
import { motion } from 'motion/react';

interface BrokenFrameArtProps {
  /** 0 = fully broken, 1 = fully mended */
  progress?: number;
  /** True when the user has explicitly mended or submitted */
  fixed: boolean;
  /** Optional toggle callback when the user clicks the frame */
  onToggleFix: () => void;
  /** Display words split across the fracture */
  title?: string;
  /** Subtle mono corner label */
  tag?: string;
}

// Shared jagged fracture coordinates inside viewBox="0 0 680 264"
const LEFT_CLIP_POINTS =
  '22,22 362,22 332,66 370,110 314,154 354,198 310,242 22,242';
const RIGHT_CLIP_POINTS =
  '362,22 658,22 658,242 310,242 354,198 314,154 370,110 332,66';
const SEAM_PATH =
  'M 362 22 L 332 66 L 370 110 L 314 154 L 354 198 L 310 242';

const SHARDS = [
  { x: 338, y: 84, d: 'M0,0 L13,-5 L8,11 Z', rot: -20, dx: -3, dy: -12 },
  { x: 320, y: 138, d: 'M0,0 L11,4 L2,14 Z', rot: 26, dx: -12, dy: 5 },
  { x: 348, y: 178, d: 'M0,0 L14,3 L6,13 Z', rot: -32, dx: 9, dy: 14 },
  { x: 318, y: 218, d: 'M0,0 L8,-4 L7,9 Z', rot: 40, dx: -8, dy: 18 },
];

const STITCHES = [
  { x1: 334, y1: 50, x2: 358, y2: 60 },
  { x1: 328, y1: 128, x2: 354, y2: 138 },
  { x1: 322, y1: 208, x2: 346, y2: 218 },
];

const CROP_MARKS = [
  'M 22 6 L 22 16 M 6 22 L 16 22',
  'M 658 6 L 658 16 M 664 22 L 674 22',
  'M 22 248 L 22 258 M 6 242 L 16 242',
  'M 658 248 L 658 258 M 664 242 L 674 242',
];

const SPRING = {
  type: 'spring' as const,
  stiffness: 250,
  damping: 24,
  mass: 0.9,
};

export const BrokenFrameArt: React.FC<BrokenFrameArtProps> = ({
  progress = 0,
  fixed,
  onToggleFix,
  title = 'COMING SOON',
  tag = 'TATASHI / 01',
}) => {
  const [hovered, setHovered] = useState(false);

  // Pull halves closer as user types (progress) or hovers, snap to 1 when fixed
  const clamped = Math.max(0, Math.min(1, progress));
  const effectivePull = fixed ? 1 : Math.min(0.9, clamped * 0.68 + (hovered ? 0.22 : 0));
  const openFactor = 1 - effectivePull;

  return (
    <div className="w-full max-w-3xl mx-auto select-none">
      <button
        type="button"
        onClick={onToggleFix}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={fixed ? 'Frame mended. Click to break apart.' : 'Broken frame. Click to mend.'}
        className="w-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-50 rounded-sm"
      >
        <svg
          viewBox="0 0 680 264"
          className="w-full h-auto overflow-visible text-zinc-950 dark:text-zinc-50"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="bf-left-half">
              <polygon points={LEFT_CLIP_POINTS} />
            </clipPath>
            <clipPath id="bf-right-half">
              <polygon points={RIGHT_CLIP_POINTS} />
            </clipPath>
            <pattern
              id="bf-crack-hatch"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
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

          {/* Exposed hatched blueprint cavity behind the fracture */}
          <motion.rect
            x="22"
            y="22"
            width="636"
            height="220"
            fill="url(#bf-crack-hatch)"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 6"
            strokeOpacity="0.3"
            animate={{ opacity: fixed ? 0 : Math.max(0.15, openFactor * 0.95) }}
            transition={{ duration: 0.28 }}
          />

          {/* Subtle print crop marks */}
          {CROP_MARKS.map((d, i) => (
            <path
              key={i}
              d={d}
              stroke="currentColor"
              strokeWidth="1.5"
              strokeOpacity="0.35"
            />
          ))}

          {/* Magnetic alignment pull arrows visible when cracked */}
          <motion.g
            animate={{ opacity: fixed ? 0 : 0.45 * openFactor }}
            transition={{ duration: 0.2 }}
          >
            <line
              x1="286"
              y1="132"
              x2="314"
              y2="132"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="2 3"
            />
            <line
              x1="366"
              y1="132"
              x2="394"
              y2="132"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="2 3"
            />
          </motion.g>

          {/* LEFT HALF */}
          <motion.g
            animate={{
              x: -26 * openFactor,
              y: -12 * openFactor,
              rotate: -3.5 * openFactor,
            }}
            transition={SPRING}
            style={{ transformOrigin: '200px 132px' }}
          >
            <g clipPath="url(#bf-left-half)">
              <rect
                x="22"
                y="22"
                width="636"
                height="220"
                className="fill-white dark:fill-[#09090B]"
              />
              {/* Drafting horizontal rules */}
              <line x1="22" y1="64" x2="658" y2="64" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
              <line x1="22" y1="200" x2="658" y2="200" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />

              {/* Heavy architectural frame */}
              <rect
                x="26"
                y="26"
                width="628"
                height="212"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
              />
              {/* Inner hairline */}
              <rect
                x="40"
                y="40"
                width="600"
                height="184"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1.25"
              />

              {/* Solid left corner index block */}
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
                {tag}
              </text>

              {/* Monumental split headline */}
              <text
                x="340"
                y="153"
                textAnchor="middle"
                fill="currentColor"
                fontSize="72"
                fontWeight="900"
                fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
                letterSpacing="-0.048em"
              >
                {title}
              </text>

              {/* Bottom-left tick ruler */}
              <text
                x="48"
                y="218"
                fill="currentColor"
                fillOpacity="0.45"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
                letterSpacing="0.14em"
              >
                L / 02
              </text>
            </g>

            {/* Exposed jagged break edge */}
            <path
              d={SEAM_PATH}
              fill="none"
              stroke="currentColor"
              strokeWidth={fixed ? 1.2 : 5}
              strokeOpacity={fixed ? 0.2 : 1}
              strokeLinejoin="miter"
            />
          </motion.g>

          {/* RIGHT HALF */}
          <motion.g
            animate={{
              x: 28 * openFactor,
              y: 14 * openFactor,
              rotate: 3.1 * openFactor,
            }}
            transition={SPRING}
            style={{ transformOrigin: '485px 132px' }}
          >
            <g clipPath="url(#bf-right-half)">
              <rect
                x="22"
                y="22"
                width="636"
                height="220"
                className="fill-white dark:fill-[#09090B]"
              />
              {/* Drafting horizontal rules */}
              <line x1="22" y1="64" x2="658" y2="64" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
              <line x1="22" y1="200" x2="658" y2="200" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />

              {/* Heavy architectural frame */}
              <rect
                x="26"
                y="26"
                width="628"
                height="212"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
              />
              {/* Inner hairline */}
              <rect
                x="40"
                y="40"
                width="600"
                height="184"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1.25"
              />

              {/* Top-right live state */}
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
                {fixed ? 'MENDED' : 'PAUSED'}
              </text>

              {/* Monumental split headline */}
              <text
                x="340"
                y="153"
                textAnchor="middle"
                fill="currentColor"
                fontSize="72"
                fontWeight="900"
                fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
                letterSpacing="-0.048em"
              >
                {title}
              </text>

              {/* Bottom-right index & registration cross */}
              <text
                x="608"
                y="218"
                textAnchor="end"
                fill="currentColor"
                fillOpacity="0.45"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
                letterSpacing="0.14em"
              >
                R / 02
              </text>
              <path
                d="M618,214 L630,214 M624,208 L624,220"
                stroke="currentColor"
                strokeWidth="2"
              />
            </g>

            {/* Exposed jagged break edge */}
            <path
              d={SEAM_PATH}
              fill="none"
              stroke="currentColor"
              strokeWidth={fixed ? 1.2 : 5}
              strokeOpacity={fixed ? 0.2 : 1}
              strokeLinejoin="miter"
            />
          </motion.g>

          {/* Floating fracture shards while broken */}
          {SHARDS.map((shard, idx) => (
            <motion.path
              key={idx}
              d={shard.d}
              fill="currentColor"
              initial={false}
              animate={{
                x: shard.x + shard.dx * openFactor,
                y: shard.y + shard.dy * openFactor,
                rotate: shard.rot * openFactor,
                scale: fixed ? 0 : 0.72 + 0.32 * openFactor,
                opacity: fixed ? 0 : 0.92 * openFactor,
              }}
              transition={SPRING}
            />
          ))}

          {/* Tactile staple stitch marks appear cleanly once mended */}
          {STITCHES.map((s, idx) => (
            <motion.line
              key={idx}
              x1={s.x1}
              y1={s.y1}
              x2={s.x2}
              y2={s.y2}
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="square"
              initial={false}
              animate={{
                opacity: fixed ? 1 : 0,
                scale: fixed ? 1 : 0.5,
              }}
              transition={{ ...SPRING, delay: fixed ? 0.14 + idx * 0.05 : 0 }}
            />
          ))}
        </svg>
      </button>

      <div className="mt-5 flex items-center justify-center">
        <button
          type="button"
          onClick={onToggleFix}
          className="text-[11px] font-mono-code font-bold uppercase tracking-[0.16em] text-zinc-400 dark:text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors cursor-pointer"
        >
          {fixed ? 'Mended — tap to split' : 'Tap frame to mend'}
        </button>
      </div>
    </div>
  );
};
