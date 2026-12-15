import { createRandom, fmt } from "@/lib/geometry";
import type { GlyphId } from "@/lib/content";

/**
 * Three original abstract glyphs, one per initiative. All are generated
 * deterministically and are illustrative, not data.
 */

const STROKE = "#bccabd";

/* Eczema: stratified skin-like layers, one highlighted ------------------ */
function strataPaths() {
  const rows = 9;
  return Array.from({ length: rows }, (_, row) => {
    const y = 28 + row * 17;
    const amp = 2.5 + row * 0.9;
    const wavelength = 52 - row * 2.4;
    let d = "";
    for (let x = 0; x <= 320; x += 4) {
      const yy = y + Math.sin((x / wavelength) * Math.PI * 2 + row * 0.9) * amp;
      d += `${x === 0 ? "M" : "L"}${x} ${fmt(yy)}`;
    }
    return { d, highlight: row === 2 };
  });
}

function Strata() {
  const paths = strataPaths();
  return (
    <>
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          stroke={p.highlight ? "#b9a46f" : STROKE}
          strokeOpacity={p.highlight ? 0.85 : 0.18 + i * 0.03}
          strokeWidth={p.highlight ? 0.9 : 0.6}
        />
      ))}
      <path d="M24 12v176" stroke={STROKE} strokeOpacity="0.3" strokeWidth="0.5" strokeDasharray="1 3" />
    </>
  );
}

/* Kazakh plants: recursive botanical branching -------------------------- */
function botanical() {
  const rand = createRandom(4821);
  const segments: string[] = [];
  const tips: Array<{ x: number; y: number }> = [];

  const grow = (x: number, y: number, len: number, angle: number, depth: number) => {
    const x2 = x + Math.cos(angle) * len;
    const y2 = y + Math.sin(angle) * len;
    segments.push(`M${fmt(x)} ${fmt(y)}L${fmt(x2)} ${fmt(y2)}`);
    if (depth === 0 || len < 6) {
      tips.push({ x: x2, y: y2 });
      return;
    }
    const spread = 0.38 + rand() * 0.28;
    grow(x2, y2, len * (0.72 + rand() * 0.08), angle - spread, depth - 1);
    grow(x2, y2, len * (0.72 + rand() * 0.08), angle + spread, depth - 1);
    if (depth > 2 && rand() < 0.5) {
      grow(x2, y2, len * 0.55, angle + (rand() - 0.5) * 0.3, depth - 2);
    }
  };

  grow(160, 196, 44, -Math.PI / 2, 6);
  return { d: segments.join(""), tips };
}

const plant = botanical();

function Botanical() {
  return (
    <>
      <path d={plant.d} stroke={STROKE} strokeOpacity="0.55" strokeWidth="0.7" strokeLinecap="round" />
      {plant.tips.map((t, i) => (
        <circle
          key={i}
          cx={fmt(t.x)}
          cy={fmt(t.y)}
          r={i % 5 === 0 ? 1.9 : 1.2}
          fill={i % 5 === 0 ? "#f5f0e4" : "none"}
          stroke={STROKE}
          strokeOpacity="0.7"
          strokeWidth="0.5"
        />
      ))}
      <path d="M96 196H224" stroke={STROKE} strokeOpacity="0.35" strokeWidth="0.5" />
    </>
  );
}

/* Index: catalogue of cards -------------------------------------------- */
function indexCells() {
  const rand = createRandom(913);
  const cells: Array<{ x: number; y: number; hot: boolean; lines: number }> = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 10; c++) {
      cells.push({
        x: 20 + c * 29,
        y: 18 + r * 28,
        hot: rand() < 0.1,
        lines: 1 + Math.floor(rand() * 3),
      });
    }
  }
  return cells;
}

const cells = indexCells();

function Index() {
  return (
    <>
      {cells.map((c, i) => (
        <g key={i}>
          <rect
            x={c.x}
            y={c.y}
            width="23"
            height="21"
            stroke={c.hot ? "#b9a46f" : STROKE}
            strokeOpacity={c.hot ? 0.9 : 0.22}
            strokeWidth="0.6"
            fill={c.hot ? "#b9a46f" : "none"}
            fillOpacity={c.hot ? 0.08 : 0}
            strokeDasharray={c.hot ? undefined : "2 2.2"}
          />
          {Array.from({ length: c.lines }, (_, l) => (
            <path
              key={l}
              d={`M${c.x + 3} ${c.y + 6 + l * 4.5}h${l === 0 ? 12 : 17}`}
              stroke={STROKE}
              strokeOpacity={c.hot ? 0.8 : 0.3}
              strokeWidth="0.6"
            />
          ))}
        </g>
      ))}
    </>
  );
}

const glyphs: Record<GlyphId, () => React.JSX.Element> = {
  strata: Strata,
  botanical: Botanical,
  index: Index,
};

export function Glyph({ id, className }: { id: GlyphId; className?: string }) {
  const Component = glyphs[id];
  return (
    <svg aria-hidden viewBox="0 0 320 200" fill="none" className={className} preserveAspectRatio="xMidYMid meet">
      <Component />
    </svg>
  );
}
