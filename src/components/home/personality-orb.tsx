"use client";

import { hapticSelection } from "@/lib/platform/haptics";

interface PersonalityOrbProps {
  onTap?: () => void;
}

export function PersonalityOrb({ onTap }: PersonalityOrbProps) {
  const spikes = Array.from({ length: 9 }, (_, i) => i);

  return (
    <button
      type="button"
      onClick={() => {
        void hapticSelection();
        onTap?.();
      }}
      className="orb-wrap relative mx-auto aspect-square w-[min(70vw,320px)] rounded-full focus:outline-none"
      aria-label="Tap to begin assessment"
    >
      <svg viewBox="0 0 320 320" className="h-full w-full">
        <defs>
          <radialGradient id="orbCore" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="rgba(10,132,255,0.45)" />
            <stop offset="100%" stopColor="rgba(10,132,255,0.05)" />
          </radialGradient>
        </defs>

        <circle cx="160" cy="160" r="130" fill="url(#orbCore)" className="orb-glow" />
        <circle cx="160" cy="160" r="98" className="orb-ring" />
        <circle cx="160" cy="160" r="70" className="orb-inner" />

        {spikes.map((index) => {
          const angle = (index / spikes.length) * Math.PI * 2;
          const x1 = 160 + Math.cos(angle) * 102;
          const y1 = 160 + Math.sin(angle) * 102;
          const x2 = 160 + Math.cos(angle) * 132;
          const y2 = 160 + Math.sin(angle) * 132;
          const nodeX = 160 + Math.cos(angle) * 138;
          const nodeY = 160 + Math.sin(angle) * 138;
          return (
            <g key={index} className={`orb-spike orb-spike-${index}`}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} className="orb-spike-line" />
              <circle cx={nodeX} cy={nodeY} r="4.5" className="orb-spike-node" />
            </g>
          );
        })}
      </svg>
      <span className="pointer-events-none absolute inset-x-0 bottom-8 text-center text-sm font-medium text-gray-700 dark:text-gray-300">
        Tap to Begin
      </span>
    </button>
  );
}
