import { createRandom, fmt, polar } from "@/lib/geometry";

/**
 * Conceptual illustration of the Atlas: six concentric layers of nodes,
 * connected across layers. It is generated from a fixed seed and is NOT data.
 *
 * Only a small sector is "documented" (filled); the vast majority of the
 * structure is shown hollow to reflect that the Atlas is yet to be built.
 */

type Ring = { id: string; label: string; radius: number; count: number };

export const atlasRings: Ring[] = [
  { id: "traditions", label: "Traditions", radius: 62, count: 8 },
  { id: "materia", label: "Materia medica", radius: 106, count: 15 },
  { id: "formulations", label: "Formulations", radius: 150, count: 20 },
  { id: "diagnostics", label: "Diagnostics", radius: 194, count: 18 },
  { id: "evidence", label: "Evidence", radius: 238, count: 26 },
  { id: "provenance", label: "Provenance", radius: 282, count: 32 },
];

const rings = atlasRings;

/** Angular window (degrees) where the first documented cluster sits. */
const CLUSTER_START = 10;
const CLUSTER_END = 74;

type Node = {
  ring: number;
  x: number;
  y: number;
  angle: number;
  filled: boolean;
  twinkle: boolean;
};

function build() {
  const rand = createRandom(20260);
  const nodes: Node[] = [];

  rings.forEach((ring, ringIndex) => {
    const offset = rand() * 360;
    for (let i = 0; i < ring.count; i++) {
      let angle = (offset + (i / ring.count) * 360 + (rand() - 0.5) * (180 / ring.count)) % 360;
      // keep the vertical axis clear for ring labels
      const fromTop = Math.abs(((angle + 90 + 540) % 360) - 180);
      if (fromTop < 7) angle += 10;
      const inCluster = angle >= CLUSTER_START && angle <= CLUSTER_END;
      const filled = rand() < (inCluster ? 0.7 : 0.05);
      const { x, y } = polar(ring.radius, angle);
      nodes.push({ ring: ringIndex, x, y, angle, filled, twinkle: filled && rand() < 0.35 });
    }
  });

  const angularGap = (a: number, b: number) => {
    const d = Math.abs(a - b) % 360;
    return d > 180 ? 360 - d : d;
  };

  const edges: Array<{ a: Node; b: Node; strong: boolean }> = [];
  const seen = new Set<string>();
  const connect = (a: Node, b: Node) => {
    const key = `${nodes.indexOf(a)}-${nodes.indexOf(b)}`;
    if (seen.has(key)) return;
    seen.add(key);
    edges.push({ a, b, strong: a.filled && b.filled });
  };

  nodes.forEach((node) => {
    const outer = nodes.filter((n) => n.ring === node.ring + 1);
    if (outer.length) {
      const sorted = [...outer].sort(
        (p, q) => angularGap(p.angle, node.angle) - angularGap(q.angle, node.angle),
      );
      connect(node, sorted[0]);
      if (rand() < 0.5) connect(node, sorted[1]);
    }
    // occasional long-range link across traditions
    if (rand() < 0.1) {
      const far = nodes[Math.floor(rand() * nodes.length)];
      if (
        far.ring !== node.ring &&
        Math.abs(far.ring - node.ring) <= 2 &&
        angularGap(far.angle, node.angle) < 45
      ) {
        connect(node, far);
      }
    }
  });

  return { nodes, edges };
}

const { nodes, edges } = build();

export function AtlasConstellation({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-320 -320 640 640"
      role="img"
      aria-label="Conceptual diagram of the Living Knowledge Atlas: six concentric layers of nodes (traditions, materia medica, formulations, diagnostics, evidence and provenance) joined by connecting lines. Most nodes are hollow, showing knowledge not yet documented."
      className={className}
      fill="none"
    >
      {/* Rings */}
      <g stroke="#f5f0e4" strokeWidth="0.6">
        {rings.map((r) => (
          <circle key={r.id} r={r.radius} strokeOpacity="0.1" />
        ))}
        <circle r="308" strokeOpacity="0.07" strokeDasharray="1 5" />
      </g>

      {/* Documented sector wedge */}
      <path
        d={`M0 0L${fmt(polar(300, CLUSTER_START).x)} ${fmt(polar(300, CLUSTER_START).y)}A300 300 0 0 1 ${fmt(
          polar(300, CLUSTER_END).x,
        )} ${fmt(polar(300, CLUSTER_END).y)}Z`}
        fill="#4a6b57"
        fillOpacity="0.09"
        stroke="#9db3a1"
        strokeOpacity="0.2"
        strokeWidth="0.5"
        strokeDasharray="2 4"
      />

      {/* Axes */}
      <g stroke="#f5f0e4" strokeOpacity="0.07" strokeWidth="0.5">
        <path d="M-310 0H310M0 -310V310" />
      </g>

      {/* Edges */}
      <g strokeWidth="0.7">
        {edges.map((e, i) => (
          <line
            key={i}
            x1={fmt(e.a.x)}
            y1={fmt(e.a.y)}
            x2={fmt(e.b.x)}
            y2={fmt(e.b.y)}
            stroke={e.strong ? "#9db3a1" : "#f5f0e4"}
            strokeOpacity={e.strong ? 0.6 : 0.1}
            strokeDasharray={e.strong ? undefined : "2 3"}
          />
        ))}
      </g>

      {/* Nodes */}
      <g>
        {nodes.map((n, i) =>
          n.filled ? (
            <circle
              key={i}
              cx={fmt(n.x)}
              cy={fmt(n.y)}
              r={3.4}
              fill="#bccabd"
              className={n.twinkle ? "animate-twinkle" : undefined}
              style={n.twinkle ? { animationDelay: `${(i % 7) * 0.8}s` } : undefined}
            />
          ) : (
            <circle
              key={i}
              cx={fmt(n.x)}
              cy={fmt(n.y)}
              r={2.6}
              fill="#060807"
              stroke="#f5f0e4"
              strokeOpacity="0.38"
              strokeWidth="0.8"
            />
          ),
        )}
      </g>

      {/* Centre */}
      <circle r="5" fill="#f5f0e4" />
      <circle r="12" stroke="#f5f0e4" strokeOpacity="0.5" strokeWidth="0.6" />

      {/* Ring labels along the vertical axis */}
      <g
        fontSize="9"
        letterSpacing="1.6"
        className="font-mono max-sm:hidden"
        stroke="#060807"
        strokeWidth="5"
        paintOrder="stroke"
        strokeLinejoin="round"
      >
        {rings.map((r, i) => (
          <text key={r.id} x="0" y={-r.radius + 3} textAnchor="middle" fill="#a5a191">
            {`${String(i + 1).padStart(2, "0")} ${r.label.toUpperCase()}`}
          </text>
        ))}
      </g>
    </svg>
  );
}
