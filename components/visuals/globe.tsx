import {
  fmt,
  greatCircle,
  orthographic,
  visiblePath,
  type LonLat,
} from "@/lib/geometry";

/**
 * Original orthographic graticule of the Earth, centred on Eurasia.
 * Generated at render time as static SVG; no client JavaScript.
 *
 * Markers are illustrative. The filled marker is the Kazakh medicinal-plant
 * research initiative; hollow markers suggest regions of medicinal knowledge
 * the Atlas aims to represent over time. They imply no existing dataset.
 */

const R = 100;
const LON0 = 62;
const LAT0 = 32;

const kazakhstan: LonLat = { lon: 68, lat: 48 };

const aspirations: LonLat[] = [
  { lon: 78, lat: 22 }, // South Asia
  { lon: 104, lat: 33 }, // East Asia
  { lon: 44, lat: 33 }, // Western Asia
  { lon: 40, lat: 8 }, // East Africa
  { lon: 104, lat: 12 }, // Southeast Asia
  { lon: 20, lat: 48 }, // Europe
  { lon: 90, lat: 31 }, // Tibetan plateau
];

function buildGraticule() {
  const parallels: string[] = [];
  const meridians: string[] = [];

  for (let lat = -75; lat <= 75; lat += 15) {
    const pts = [];
    for (let lon = -180; lon <= 180; lon += 3) {
      pts.push(orthographic(lon, lat, LON0, LAT0, R));
    }
    parallels.push(visiblePath(pts));
  }
  for (let lon = -180; lon < 180; lon += 15) {
    const pts = [];
    for (let lat = -90; lat <= 90; lat += 3) {
      pts.push(orthographic(lon, lat, LON0, LAT0, R));
    }
    meridians.push(visiblePath(pts));
  }
  return { parallels, meridians };
}

const { parallels, meridians } = buildGraticule();

const arcs = aspirations
  .map((target) =>
    visiblePath(
      greatCircle(kazakhstan, target, 40).map((p) => orthographic(p.lon, p.lat, LON0, LAT0, R)),
    ),
  )
  .filter(Boolean);

const markers = aspirations.map((p) => orthographic(p.lon, p.lat, LON0, LAT0, R));
const kz = orthographic(kazakhstan.lon, kazakhstan.lat, LON0, LAT0, R);

/** Tick marks around the limb, every 5 degrees, longer every 15. */
const ticks = Array.from({ length: 72 }, (_, i) => {
  const a = (i * 5 * Math.PI) / 180;
  const major = i % 3 === 0;
  const r1 = 112;
  const r2 = major ? 120 : 116;
  return {
    d: `M${fmt(Math.cos(a) * r1)} ${fmt(Math.sin(a) * r1)}L${fmt(Math.cos(a) * r2)} ${fmt(Math.sin(a) * r2)}`,
    major,
  };
});

export function Globe({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-132 -132 264 264"
      role="img"
      aria-label="Abstract globe centred on Eurasia, with a graticule, a marker for Central Asia and faint connections to other regions of the world."
      className={className}
      fill="none"
    >
      <defs>
        <radialGradient id="globe-fill" cx="42%" cy="40%" r="75%">
          <stop offset="0%" stopColor="#1b2a21" stopOpacity="0.55" />
          <stop offset="70%" stopColor="#0a0d0b" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#060807" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="globe-limb" cx="50%" cy="50%" r="50%">
          <stop offset="86%" stopColor="#9db3a1" stopOpacity="0" />
          <stop offset="100%" stopColor="#9db3a1" stopOpacity="0.16" />
        </radialGradient>
      </defs>

      {/* Slow rotating survey ring */}
      <g className="animate-spin-slow [transform-box:fill-box] [transform-origin:center]">
        <circle r="124" stroke="#f5f0e4" strokeOpacity="0.12" strokeWidth="0.3" strokeDasharray="0.6 3.2" />
        {ticks.map((t, i) => (
          <path
            key={i}
            d={t.d}
            stroke="#f5f0e4"
            strokeOpacity={t.major ? 0.45 : 0.2}
            strokeWidth={t.major ? 0.5 : 0.3}
          />
        ))}
      </g>

      <circle r="108" stroke="#f5f0e4" strokeOpacity="0.14" strokeWidth="0.3" />

      {/* Sphere */}
      <circle r={R} fill="url(#globe-fill)" />
      <circle r={R} fill="url(#globe-limb)" />
      <circle r={R} stroke="#9db3a1" strokeOpacity="0.5" strokeWidth="0.45" />

      {/* Graticule */}
      <g stroke="#bccabd" strokeWidth="0.28">
        {parallels.map((d, i) => (
          <path key={`p${i}`} d={d} strokeOpacity={i === 5 ? 0.42 : 0.2} />
        ))}
        {meridians.map((d, i) => (
          <path key={`m${i}`} d={d} strokeOpacity="0.17" />
        ))}
      </g>

      {/* Connections */}
      <g stroke="#9db3a1" strokeWidth="0.4" strokeDasharray="1.2 1.6" strokeOpacity="0.7">
        {arcs.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>

      {/* Aspirational regions */}
      <g stroke="#bccabd" strokeWidth="0.5">
        {markers.map((m, i) =>
          m.visible ? <circle key={i} cx={fmt(m.x)} cy={fmt(m.y)} r="1.7" fill="#060807" strokeOpacity="0.9" /> : null,
        )}
      </g>

      {/* Active initiative: Kazakh medicinal-plant knowledge */}
      {kz.visible ? (
        <g>
          <circle
            cx={fmt(kz.x)}
            cy={fmt(kz.y)}
            r="1.8"
            fill="#9db3a1"
            className="animate-ping-soft [transform-box:fill-box] [transform-origin:center]"
          />
          <circle cx={fmt(kz.x)} cy={fmt(kz.y)} r="2.1" fill="#f5f0e4" />
          <circle cx={fmt(kz.x)} cy={fmt(kz.y)} r="5.2" stroke="#f5f0e4" strokeOpacity="0.6" strokeWidth="0.35" />
          {/* Callout text hidden under sm (illegible smudge behind eyebrow on mobile). Marker stays. */}
          <g className="max-sm:hidden">
            <path
              d={`M${fmt(kz.x - 4)} ${fmt(kz.y - 4)}L${fmt(kz.x - 22)} ${fmt(kz.y - 22)}H${fmt(kz.x - 58)}`}
              stroke="#f5f0e4"
              strokeOpacity="0.55"
              strokeWidth="0.35"
            />
            <text
              x={fmt(kz.x - 60)}
              y={fmt(kz.y - 25)}
              fill="#f5f0e4"
              fillOpacity="0.85"
              fontSize="3.4"
              letterSpacing="0.5"
              textAnchor="end"
              className="font-mono"
            >
              48.0°N 68.0°E
            </text>
            <text
              x={fmt(kz.x - 60)}
              y={fmt(kz.y - 17.6)}
              fill="#9db3a1"
              fontSize="2.9"
              letterSpacing="0.4"
              textAnchor="end"
              className="font-mono"
            >
              KAZAKH PLANTS
            </text>
            <text
              x={fmt(kz.x - 60)}
              y={fmt(kz.y - 12.2)}
              fill="#9db3a1"
              fillOpacity="0.85"
              fontSize="2.7"
              letterSpacing="0.4"
              textAnchor="end"
              className="font-mono"
            >
              RESEARCH STAGE
            </text>
          </g>
        </g>
      ) : null}
    </svg>
  );
}
