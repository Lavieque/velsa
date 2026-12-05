import type { Content, ServiceIcon as ServiceIconKey } from "@/lib/content";

/**
 * A service, drawn as the thing it actually is, and running.
 *
 * The photographs were stock — a laptop, a server room, a meeting — and
 * they said "technology" in general and nothing about this service in
 * particular. So each one is drawn instead: a browser for the websites,
 * two systems and the traffic between them for the integrations, a
 * pipeline for the automation, a store and its readings for the data, an
 * editor for the bespoke software, an uptime trace for the maintenance, a
 * route with a decision on it for the consulting.
 *
 * And each one moves. Requests run along the wires, the pipeline carries a
 * pulse, the caret blinks, the heartbeat keeps being drawn. That is the
 * part a photograph could never do: these are things that run, and the
 * drawing says so. The loops are CSS, slow and endless, so nothing has to
 * be started when a panel fades in; with reduced motion asked for they do
 * not run at all.
 *
 * It is markup — no image request, nothing to decode, sharp at any size.
 */

const INK = "var(--color-ink)";
const INK_SOFT = "var(--color-ink-soft)";
const AMBER = "var(--color-amber)";
const AMBER_SOFT = "var(--color-amber-soft)";
const LINE = "var(--color-line)";
const TEXT = "rgba(243,237,226,0.62)";
const TEXT_DIM = "rgba(243,237,226,0.26)";

/** Every drawing is composed on the same 480 × 360 stage. */
function Frame({
  id,
  title,
  alt,
  className,
  children,
}: {
  id: string;
  title: string;
  alt: Content["ui"]["alt"];
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 480 360"
      className={`h-full w-full ${className ?? ""}`}
      role="img"
      aria-label={alt.visualComposition(title)}
    >
      <defs>
        <radialGradient id={`sv-sky-${id}`} cx="50%" cy="38%" r="78%">
          <stop offset="0%" stopColor={INK_SOFT} />
          <stop offset="100%" stopColor={INK} />
        </radialGradient>
        <radialGradient id={`sv-glow-${id}`} cx="50%" cy="46%" r="42%">
          <stop offset="0%" stopColor={AMBER} stopOpacity="0.18" />
          <stop offset="100%" stopColor={AMBER} stopOpacity="0" />
        </radialGradient>
        <pattern id={`sv-grid-${id}`} width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M 30 0 L 0 0 0 30" fill="none" stroke={LINE} strokeWidth="0.6" />
        </pattern>
        <linearGradient id={`sv-sheen-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={AMBER} stopOpacity="0" />
          <stop offset="50%" stopColor={AMBER} stopOpacity="0.5" />
          <stop offset="100%" stopColor={AMBER} stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="480" height="360" fill={`url(#sv-sky-${id})`} />
      <rect width="480" height="360" fill={`url(#sv-grid-${id})`} opacity="0.45" />
      <rect width="480" height="360" fill={`url(#sv-glow-${id})`} />
      {children}
      {/* The subject stands on something. */}
      <ellipse cx="240" cy="330" rx="150" ry="10" fill={INK} opacity="0.55" />
    </svg>
  );
}

type DrawingProps = { id: string };

/* -------------------------------------------------------------------------- */
/* The seven drawings                                                         */
/* -------------------------------------------------------------------------- */

/** Websites and applications: a browser, with a page laid out in it. */
function Browser({ id }: DrawingProps) {
  return (
    <g>
      <defs>
        <clipPath id={`sv-clip-${id}`}>
          <rect x="34" y="92" width="412" height="196" />
        </clipPath>
      </defs>

      {/* The window. */}
      <rect x="34" y="44" width="412" height="244" rx="12" fill={INK_SOFT} stroke={LINE} />
      <rect x="34" y="44" width="412" height="34" rx="12" fill={INK} stroke={LINE} />
      <circle cx="56" cy="61" r="4.5" fill={AMBER} />
      <circle cx="72" cy="61" r="4.5" fill={TEXT_DIM} />
      <circle cx="88" cy="61" r="4.5" fill={TEXT_DIM} />
      <rect x="108" y="53" width="184" height="16" rx="8" fill={INK_SOFT} stroke={LINE} />
      <rect x="118" y="59" width="86" height="4" rx="2" fill={TEXT_DIM} />
      <rect x="396" y="53" width="34" height="16" rx="8" fill={INK_SOFT} stroke={LINE} />

      {/* The page. */}
      <g clipPath={`url(#sv-clip-${id})`}>
        <rect x="56" y="110" width="178" height="18" rx="4" fill={TEXT} />
        <rect x="56" y="138" width="138" height="18" rx="4" fill={TEXT} opacity="0.55" />
        <rect x="56" y="174" width="96" height="30" rx="15" fill={AMBER} />
        <rect x="164" y="174" width="70" height="30" rx="15" fill="none" stroke={LINE} />

        <rect x="266" y="110" width="156" height="158" rx="10" fill={AMBER} opacity="0.14" stroke={AMBER} strokeOpacity="0.45" />
        <rect x="286" y="146" width="116" height="8" rx="4" fill={AMBER} opacity="0.5" />
        <rect x="286" y="164" width="78" height="8" rx="4" fill={AMBER} opacity="0.3" />
        <circle cx="344" cy="216" r="26" fill="none" stroke={AMBER} strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="344" cy="216" r="9" fill={AMBER} className="sv-pulse" />

        <rect x="56" y="226" width="62" height="46" rx="8" fill={INK} stroke={LINE} />
        <rect x="128" y="226" width="62" height="46" rx="8" fill={INK} stroke={LINE} />
        <rect x="200" y="226" width="34" height="46" rx="8" fill={INK} stroke={LINE} />

        {/* Something passing over the page: it is alive, not a mock-up. */}
        <rect
          x="34"
          y="92"
          width="120"
          height="196"
          fill={`url(#sv-sheen-${id})`}
          className="sv-sweep"
          opacity="0"
        />
      </g>
    </g>
  );
}

/** APIs and integrations: two systems and the traffic between them. */
function Integration() {
  return (
    <g>
      {[46, 322].map((x, side) => (
        <g key={x}>
          <rect x={x} y="104" width="112" height="152" rx="12" fill={INK_SOFT} stroke={LINE} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect
                x={x + 16}
                y={124 + i * 34}
                width="80"
                height="22"
                rx="5"
                fill={INK}
                stroke={LINE}
              />
              <circle
                cx={x + 28}
                cy={135 + i * 34}
                r="3.5"
                fill={i === side ? AMBER : TEXT_DIM}
                className={i === side ? "sv-pulse" : undefined}
              />
              <rect x={x + 40} y={132 + i * 34} width={46 - i * 8} height="6" rx="3" fill={TEXT_DIM} />
            </g>
          ))}
        </g>
      ))}

      {/* The handshake: a request out, a response back, both in traffic. */}
      <path d="M 158 150 C 210 150 262 150 322 150" fill="none" stroke={LINE} strokeWidth="2" />
      <path
        d="M 158 150 C 210 150 262 150 322 150"
        fill="none"
        stroke={AMBER}
        strokeWidth="2.5"
        className="sv-flow"
      />
      <polygon points="322,150 311,144 311,156" fill={AMBER} />

      <path d="M 322 212 C 262 212 210 212 158 212" fill="none" stroke={LINE} strokeWidth="2" />
      <path
        d="M 322 212 C 262 212 210 212 158 212"
        fill="none"
        stroke={AMBER_SOFT}
        strokeWidth="2.5"
        className="sv-flow sv-delay-2"
      />
      <polygon points="158,212 169,206 169,218" fill={AMBER_SOFT} />

      <rect x="202" y="160" width="76" height="42" rx="10" fill={INK} stroke={AMBER} strokeOpacity="0.55" />
      <text
        x="240"
        y="187"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="17"
        fill={AMBER}
      >
        {"{ }"}
      </text>
    </g>
  );
}

/** Automation: a pipeline that runs without anyone standing over it. */
function Pipeline() {
  const nodes = [70, 183, 296, 409];
  return (
    <g>
      {/* The trigger: what starts the run, every time, unattended. */}
      <circle cx="70" cy="92" r="20" fill={INK_SOFT} stroke={LINE} />
      <path d="M 70 80 L 70 92 L 79 98" fill="none" stroke={AMBER} strokeWidth="2" strokeLinecap="round" />
      <path d="M 70 112 L 70 160" stroke={AMBER} strokeWidth="2" strokeDasharray="5 6" className="sv-flow" />

      <path d="M 70 196 L 409 196" stroke={LINE} strokeWidth="3" />
      <path d="M 70 196 L 409 196" stroke={AMBER} strokeWidth="3" className="sv-flow" />

      {nodes.map((x, i) => (
        <g key={x}>
          <rect x={x - 34} y="162" width="68" height="68" rx="14" fill={INK_SOFT} stroke={LINE} />
          <circle cx={x} cy="196" r="16" fill="none" stroke={AMBER} strokeOpacity="0.4" strokeWidth="2" />
          <circle cx={x} cy="196" r="8" fill={AMBER} className={`sv-pulse sv-delay-${i + 1}`} />
          <rect x={x - 26} y="246" width="52" height="7" rx="3.5" fill={TEXT_DIM} />
          <rect x={x - 26} y="259" width="34" height="7" rx="3.5" fill={TEXT_DIM} opacity="0.6" />
        </g>
      ))}

      {/* The rule the run is measured against. */}
      <rect x="296" y="96" width="134" height="44" rx="10" fill={INK_SOFT} stroke={LINE} />
      <path
        d="M 314 118 L 330 118 M 340 118 L 356 118 M 366 118 L 412 118"
        stroke={TEXT}
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.4"
      />
    </g>
  );
}

/** Data and dashboards: what is stored, and what it is read as. */
function DataStore() {
  const bars = [54, 92, 70, 124, 100, 148];
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <ellipse cx="128" cy={128 + i * 48} rx="68" ry="20" fill={INK_SOFT} stroke={LINE} />
          <path
            d={`M 60 ${128 + i * 48} L 60 ${148 + i * 48} A 68 20 0 0 0 196 ${148 + i * 48} L 196 ${128 + i * 48}`}
            fill={INK}
            stroke={LINE}
          />
        </g>
      ))}
      <ellipse
        cx="128"
        cy="128"
        rx="68"
        ry="20"
        fill={AMBER}
        opacity="0.22"
        stroke={AMBER}
        strokeOpacity="0.55"
      />
      <circle cx="128" cy="128" r="7" fill={AMBER} className="sv-pulse" />

      {/* What is read out of it, going up. */}
      <rect x="236" y="96" width="198" height="176" rx="12" fill={INK_SOFT} stroke={LINE} />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={256 + i * 29}
          y={248 - h}
          width="19"
          height={h}
          rx="4"
          fill={i === bars.length - 1 ? AMBER : TEXT}
          opacity={i === bars.length - 1 ? 1 : 0.32}
          className={`sv-grow sv-delay-${(i % 5) + 1}`}
        />
      ))}
      <path d="M 248 252 L 422 252" stroke={LINE} strokeWidth="1.5" />
      <rect x="256" y="114" width="74" height="8" rx="4" fill={TEXT_DIM} />
    </g>
  );
}

/** Software to measure: an editor, with something being written in it. */
function Editor() {
  const rows = [132, 92, 164, 112, 70, 144];
  return (
    <g>
      <rect x="36" y="52" width="408" height="240" rx="12" fill={INK_SOFT} stroke={LINE} />
      <rect x="36" y="52" width="110" height="240" rx="12" fill={INK} stroke={LINE} />
      <rect x="146" y="52" width="298" height="30" fill={INK} />
      <rect x="166" y="62" width="64" height="10" rx="5" fill={AMBER} opacity="0.55" />
      <rect x="244" y="62" width="52" height="10" rx="5" fill={TEXT_DIM} />

      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect
            x={56 + (i % 2) * 10}
            y={92 + i * 30}
            width={i === 2 ? 48 : 62}
            height="10"
            rx="5"
            fill={i === 2 ? AMBER : TEXT}
            opacity={i === 2 ? 0.8 : 0.26}
          />
        </g>
      ))}

      {rows.map((w, i) => (
        <g key={i}>
          <text
            x="168"
            y={110 + i * 30}
            fontFamily="monospace"
            fontSize="12"
            fill={TEXT}
            opacity="0.3"
          >
            {String(i + 1).padStart(2, "0")}
          </text>
          <rect
            x={196 + (i % 3) * 16}
            y={100 + i * 30}
            width={w}
            height="11"
            rx="5.5"
            fill={i === 2 ? AMBER : TEXT}
            opacity={i === 2 ? 0.9 : 0.3}
          />
        </g>
      ))}

      {/* The caret: the line being written now. */}
      <rect x="196" y="280" width="3" height="14" rx="1.5" fill={AMBER} className="sv-blink" />
      <rect x="204" y="284" width="46" height="7" rx="3.5" fill={TEXT_DIM} />
    </g>
  );
}

/** Maintenance: the thing is up, and someone is watching that it stays up. */
function Monitor() {
  return (
    <g>
      <rect x="40" y="70" width="400" height="190" rx="14" fill={INK_SOFT} stroke={LINE} />
      <rect x="62" y="92" width="92" height="11" rx="5.5" fill={TEXT} opacity="0.45" />
      <rect x="338" y="88" width="80" height="20" rx="10" fill={AMBER} opacity="0.18" stroke={AMBER} strokeOpacity="0.5" />
      <circle cx="354" cy="98" r="4" fill={AMBER} className="sv-pulse" />
      <rect x="364" y="94" width="42" height="8" rx="4" fill={AMBER} opacity="0.6" />

      <path d="M 62 230 L 418 230" stroke={LINE} strokeWidth="1.5" />
      <path
        d="M 62 196 L 118 196 L 140 148 L 170 232 L 198 170 L 224 196 L 282 196 L 302 162 L 330 214 L 352 196 L 418 196"
        fill="none"
        stroke={AMBER}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="sv-trace"
        style={{ ["--sv-len" as string]: "640" }}
      />
      <circle cx="418" cy="196" r="6" fill={AMBER} />
      <circle cx="418" cy="196" r="14" fill="none" stroke={AMBER} strokeOpacity="0.4" className="sv-pulse" />

      {/* Upkeep is versions shipped, not a man with a spanner. */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x={40 + i * 104}
            y="282"
            width="88"
            height="30"
            rx="8"
            fill={INK}
            stroke={i === 3 ? AMBER : LINE}
            strokeOpacity={i === 3 ? 0.6 : 1}
          />
          <rect
            x={56 + i * 104}
            y="293"
            width="46"
            height="8"
            rx="4"
            fill={i === 3 ? AMBER : TEXT_DIM}
            opacity={i === 3 ? 0.8 : 1}
          />
        </g>
      ))}
    </g>
  );
}

/** Consulting: the route, and the decision taken along it. */
function Route() {
  const stops: [number, number][] = [
    [66, 276],
    [206, 186],
    [414, 96],
  ];

  return (
    <g>
      <path
        d="M 66 276 C 146 276 134 186 206 186 C 282 186 274 96 414 96"
        fill="none"
        stroke={LINE}
        strokeWidth="3"
      />
      <path
        d="M 66 276 C 146 276 134 186 206 186 C 282 186 274 96 414 96"
        fill="none"
        stroke={AMBER}
        strokeWidth="3"
        className="sv-trace"
        style={{ ["--sv-len" as string]: "460" }}
      />

      {stops.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === 1 ? 15 : 10} fill={INK} stroke={AMBER} strokeWidth="2.5" />
          {i === 1 && <circle cx={x} cy={y} r="6" fill={AMBER} className="sv-pulse" />}
        </g>
      ))}

      {/* The fork: the choice the work is actually about. */}
      <path
        d="M 206 186 L 296 136"
        stroke={AMBER_SOFT}
        strokeWidth="2.5"
        strokeDasharray="7 6"
        className="sv-flow"
      />
      <circle cx="296" cy="136" r="9" fill={INK} stroke={AMBER_SOFT} strokeWidth="2.5" />

      <rect x="56" y="86" width="124" height="14" rx="7" fill={TEXT} opacity="0.4" />
      <rect x="56" y="110" width="84" height="14" rx="7" fill={TEXT} opacity="0.2" />
      <rect x="56" y="134" width="56" height="14" rx="7" fill={TEXT} opacity="0.12" />
    </g>
  );
}

const drawings: Record<ServiceIconKey, (props: DrawingProps) => React.ReactElement> = {
  globe: Browser,
  plug: Integration,
  zap: Pipeline,
  database: DataStore,
  code: Editor,
  wrench: Monitor,
  lightbulb: Route,
};

export function ServiceVisual({
  id,
  icon,
  title,
  alt,
  className,
  instance = "a",
}: {
  id: string;
  /** Picks the drawing: the same key the service's icon comes from. */
  icon: ServiceIconKey;
  title: string;
  alt: Content["ui"]["alt"];
  className?: string;
  /**
   * Distinguishes the gradient ids when the same service is drawn twice on
   * one page — the ring and the reading band both show all of them, and two
   * elements cannot share an id.
   */
  instance?: string;
}) {
  const Drawing = drawings[icon];
  const key = `${id}-${instance}`;

  return (
    <Frame id={key} title={title} alt={alt} className={className}>
      <Drawing id={key} />
    </Frame>
  );
}
