import { createRandom, fmt } from "@/lib/geometry";

/**
 * Abstract field of dispersed fragments: short strokes, crosses and stray
 * dotted lines that never quite connect. Used behind the "Why" section.
 */

type Fragment =
  | { kind: "stroke"; x: number; y: number; len: number; angle: number; o: number }
  | { kind: "cross"; x: number; y: number; o: number }
  | { kind: "dot"; x: number; y: number; o: number }
  | { kind: "link"; x1: number; y1: number; x2: number; y2: number; o: number };

function build(): Fragment[] {
  const rand = createRandom(7741);
  const out: Fragment[] = [];
  for (let i = 0; i < 46; i++) {
    const x = rand() * 600;
    const y = rand() * 600;
    const o = 0.2 + rand() * 0.45;
    const roll = rand();
    if (roll < 0.45) {
      out.push({ kind: "stroke", x, y, len: 6 + rand() * 22, angle: rand() * Math.PI, o });
    } else if (roll < 0.65) {
      out.push({ kind: "cross", x, y, o });
    } else if (roll < 0.9) {
      out.push({ kind: "dot", x, y, o });
    } else {
      const angle = rand() * Math.PI * 2;
      const len = 30 + rand() * 50;
      out.push({
        kind: "link",
        x1: x,
        y1: y,
        x2: x + Math.cos(angle) * len,
        y2: y + Math.sin(angle) * len,
        o,
      });
    }
  }
  return out;
}

const fragments = build();

export function Fragments({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 600 600" className={className} fill="none" stroke="#f5f0e4">
      {fragments.map((f, i) => {
        switch (f.kind) {
          case "stroke": {
            const dx = Math.cos(f.angle) * f.len;
            const dy = Math.sin(f.angle) * f.len;
            return (
              <path
                key={i}
                d={`M${fmt(f.x)} ${fmt(f.y)}l${fmt(dx)} ${fmt(dy)}`}
                strokeOpacity={f.o}
                strokeWidth="0.9"
              />
            );
          }
          case "cross":
            return (
              <path
                key={i}
                d={`M${fmt(f.x - 4)} ${fmt(f.y)}h8M${fmt(f.x)} ${fmt(f.y - 4)}v8`}
                strokeOpacity={f.o}
                strokeWidth="0.8"
              />
            );
          case "dot":
            return <circle key={i} cx={fmt(f.x)} cy={fmt(f.y)} r="1.6" fill="#f5f0e4" fillOpacity={f.o} stroke="none" />;
          case "link":
            return (
              <path
                key={i}
                d={`M${fmt(f.x1)} ${fmt(f.y1)}L${fmt(f.x2)} ${fmt(f.y2)}`}
                strokeOpacity={f.o * 0.8}
                strokeWidth="0.7"
                strokeDasharray="1.5 5"
              />
            );
        }
      })}
    </svg>
  );
}
