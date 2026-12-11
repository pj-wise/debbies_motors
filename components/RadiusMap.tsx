import { serviceRadiusMiles } from "@/content/areas";
import { areasByDistance } from "@/lib/geo";

const SIZE = 640;
const C = SIZE / 2;
const R = 280; // px for the full radius
/** Square-root radial scale: true bearings, compressed distance, so the dense centre stays legible. */
/** Hand-placed labels where neighbours would collide. */
const labelTweaks: Record<string, { side?: "l" | "r"; dy?: number }> = {
  "Sherman Oaks": { dy: -6 },
  Encino: { dy: 12 },
  "Studio City": { side: "l" },
  "West Hollywood": { dy: 12 },
  "Pacific Palisades": { dy: -8 },
  Brentwood: { dy: 14 },
  Westwood: { side: "r", dy: -10 },
  "Century City": { side: "r", dy: 8 },
  Venice: { side: "l", dy: -4 },
  "Marina del Rey": { side: "r", dy: 6 },
};

const rad = (mi: number) => R * Math.sqrt(mi / serviceRadiusMiles);

/**
 * Catalogue-style radius diagram: Beverly Hills at the centre, rings at 5/10/15 mi,
 * each neighbourhood plotted at its true bearing and distance. Decorative: the
 * accessible version is the list beside it.
 */
export function RadiusMap() {
  const points = areasByDistance.map((a) => {
    const r = rad(a.miles);
    const t = (a.bearing * Math.PI) / 180;
    const x = C + r * Math.sin(t);
    const y = C - r * Math.cos(t);
    const t2 = labelTweaks[a.name] ?? {};
    const right = t2.side ? t2.side === "r" : x >= C;
    return { ...a, x, y, right, dy: t2.dy ?? 0 };
  });

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      aria-hidden
      className="h-auto w-full overflow-visible font-sans"
    >
      {/* rings */}
      {[2, 5, 10, 15].map((mi) => (
        <g key={mi}>
          <circle
            cx={C}
            cy={C}
            r={rad(mi)}
            fill="none"
            stroke="var(--color-rule)"
            strokeWidth={mi === 15 ? 1.25 : 1}
            strokeDasharray={mi === 15 ? undefined : "2 5"}
            className="rule-draw"
          />
          <text
            x={C + 6}
            y={C - rad(mi) - 6}
            fontSize="11"
            letterSpacing="1.5"
            fill="var(--color-brass)"
          >
            {mi} MI
          </text>
        </g>
      ))}
      {/* compass ticks */}
      {[0, 90, 180, 270].map((deg) => {
        const t = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={C + (R + 6) * Math.sin(t)}
            y1={C - (R + 6) * Math.cos(t)}
            x2={C + (R + 18) * Math.sin(t)}
            y2={C - (R + 18) * Math.cos(t)}
            stroke="var(--color-stone)"
          />
        );
      })}
      <text
        x={C}
        y={C - R - 26}
        textAnchor="middle"
        fontSize="11"
        letterSpacing="2"
        fill="var(--color-stone)"
      >
        N
      </text>
      {/* neighbourhoods */}
      {points.map((p) => (
        <g key={p.name} className="pop" style={{ transformOrigin: `${p.x}px ${p.y}px` }}>
          <circle cx={p.x} cy={p.y} r={3.5} fill="var(--color-ink)" />
          <text
            className="max-sm:hidden"
            x={p.x + (p.right ? 8 : -8)}
            y={p.y + 5 + p.dy}
            textAnchor={p.right ? "start" : "end"}
            fontSize="15"
            fill="var(--color-ink)"
          >
            {p.name}
          </text>
        </g>
      ))}
      {/* centre */}
      <g>
        <circle cx={C} cy={C} r={14} fill="none" stroke="var(--color-rosso)" strokeWidth="1" />
        <rect
          x={C - 5}
          y={C - 5}
          width={10}
          height={10}
          fill="var(--color-rosso)"
          transform={`rotate(45 ${C} ${C})`}
        />
        <text
          x={C}
          y={C + 34}
          textAnchor="middle"
          fontSize="13"
          letterSpacing="2.5"
          fontWeight="600"
          fill="var(--color-rosso)"
        >
          BEVERLY HILLS
        </text>
      </g>
    </svg>
  );
}
