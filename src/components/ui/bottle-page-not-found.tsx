import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export interface BottleNotFoundProps {
  /** Small line above the title. */
  eyebrow?: string
  /** Main heading. */
  title?: string
  /** Supporting paragraph under the title. */
  description?: string
  /** The address that was not found, shown in a pill. Omit to hide it. */
  path?: string
  /** Buttons or links under the text, e.g. "Back home". */
  actions?: ReactNode
  /** Fill the whole viewport height (default) or size to the content. */
  fullScreen?: boolean
  className?: string
}

/**
 * A 404 / "not found" page: a message in a bottle bobbing on two layers of
 * drifting waves. Pure SVG + CSS, no dependencies. Follows your theme tokens
 * (background, foreground, muted-foreground, border) and switches to a night
 * sea with a moon in dark mode. Motion stops under prefers-reduced-motion.
 */
export function BottleNotFound({
  eyebrow = "404 · still on its way",
  title = "This page hasn't washed ashore yet.",
  description = "Maybe it's still being written, like the message in this bottle. Try again a little later, or head back home.",
  path,
  actions,
  fullScreen = true,
  className,
}: BottleNotFoundProps) {
  return (
    <section
      className={cn(
        "bnf bg-background text-foreground relative grid place-items-center overflow-hidden px-6 py-16 text-center",
        fullScreen && "min-h-dvh",
        className
      )}
    >
      <style>{STYLES}</style>
      <div
        className="bnf-glow pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[34rem]">
        <BottleScene />

        <p className="text-muted-foreground mt-8 font-mono text-[12px] tracking-[0.08em] uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-serif text-[clamp(2rem,5vw,3.1rem)] leading-[1.05] font-[340] tracking-[-0.028em] text-balance">
          {title}
        </h1>
        <p className="text-muted-foreground mx-auto mt-5 max-w-[42ch] text-[17px] leading-relaxed">
          {description}
        </p>

        {path && (
          <p className="border-border bg-background/60 text-muted-foreground mx-auto mt-8 inline-flex max-w-full items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11.5px] backdrop-blur-sm">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e4704a]"
              aria-hidden="true"
            />
            <span className="truncate">{path}</span>
          </p>
        )}

        {actions && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {actions}
          </div>
        )}
      </div>
    </section>
  )
}

/** Sun (moon in dark mode), the bobbing bottle, and two drifting wave layers. */
function BottleScene() {
  return (
    <svg
      viewBox="0 0 320 200"
      className="bnf-scene mx-auto w-[min(340px,82vw)]"
      role="img"
      aria-label="A message in a bottle floating on the sea"
    >
      <circle cx="252" cy="52" r="26" className="bnf-sun-halo" />
      <circle cx="252" cy="52" r="17" className="bnf-sun" />

      <g className="bnf-wave bnf-wave-back">
        <path
          d="M-40 128 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V220 H-40 Z"
          className="bnf-sea-back"
        />
      </g>

      <g className="bnf-bottle">
        <g transform="translate(160 112) rotate(-14)">
          <rect
            x="-46"
            y="-19"
            width="74"
            height="38"
            rx="17"
            className="bnf-glass"
            strokeWidth="2.5"
          />
          <path
            d="M28 -9 h14 a5 5 0 0 1 5 5 v8 a5 5 0 0 1 -5 5 h-14 z"
            className="bnf-glass"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect
            x="46"
            y="-7"
            width="11"
            height="14"
            rx="3"
            fill="#b4855c"
            stroke="#8a613f"
            strokeWidth="2"
          />
          <rect
            x="-34"
            y="-9"
            width="50"
            height="18"
            rx="3"
            fill="#fbf4e4"
            stroke="#d8c7a3"
            strokeWidth="1.5"
          />
          <path
            d="M-28 -3 h26 M-28 3 h16"
            stroke="#c9b48c"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="3 3"
          />
          <path
            d="M-38 -12 q14 -6 30 -5"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />
        </g>
      </g>

      <g className="bnf-wave bnf-wave-front">
        <path
          d="M-40 140 q20 -9 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V220 H-40 Z"
          className="bnf-sea-front"
        />
        <path
          d="M-40 140 q20 -9 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0"
          fill="none"
          className="bnf-foam"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}

const STYLES = `
.bnf {
  --bnf-glow: #fbe9d3;
  --bnf-sun: #f2b55f;
  --bnf-sun-halo: #f6cf8a;
  --bnf-sea-back: #9fd3dc;
  --bnf-sea-front: #4fa9b8;
  --bnf-foam: #e9f6f7;
  --bnf-glass: #d9eef0;
  --bnf-glass-line: #5f9aa3;
}
.dark .bnf, .bnf.dark {
  --bnf-glow: #1d2a44;
  --bnf-sun: #f3ecd2;
  --bnf-sun-halo: #8e9ab8;
  --bnf-sea-back: #2c5864;
  --bnf-sea-front: #1f7f8f;
  --bnf-foam: #a9dbe2;
  --bnf-glass: #bfdde2;
  --bnf-glass-line: #78b3bc;
}
.bnf-glow { background: radial-gradient(60rem 30rem at 50% -10%, var(--bnf-glow) 0%, transparent 60%); }
.bnf-sun { fill: var(--bnf-sun); opacity: .85; }
.bnf-sun-halo { fill: var(--bnf-sun-halo); opacity: .5; }
.bnf-sea-back { fill: var(--bnf-sea-back); }
.bnf-sea-front { fill: var(--bnf-sea-front); }
.bnf-foam { stroke: var(--bnf-foam); opacity: .8; }
.bnf-glass { fill: var(--bnf-glass); fill-opacity: .85; stroke: var(--bnf-glass-line); }
.bnf-scene {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 18%, #000 82%, transparent), linear-gradient(to bottom, #000 72%, transparent);
  -webkit-mask-composite: source-in;
  mask-image: linear-gradient(to right, transparent, #000 18%, #000 82%, transparent), linear-gradient(to bottom, #000 72%, transparent);
  mask-composite: intersect;
}
.bnf-bottle { transform-box: fill-box; transform-origin: center; animation: bnf-bob 4.2s ease-in-out infinite; }
@keyframes bnf-bob {
  0%, 100% { transform: translateY(0) rotate(-3deg); }
  50% { transform: translateY(-7px) rotate(4deg); }
}
.bnf-wave { animation: bnf-drift linear infinite; }
.bnf-wave-back { animation-duration: 7s; animation-direction: reverse; }
.bnf-wave-front { animation-duration: 4.5s; }
@keyframes bnf-drift { to { transform: translateX(-80px); } }
@media (prefers-reduced-motion: reduce) {
  .bnf-bottle, .bnf-wave { animation: none; }
}
`
