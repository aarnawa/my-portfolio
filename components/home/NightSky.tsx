// A full-width night sky behind the top of the homepage. It runs from deep
// navy down through the site's blues and lands on the page colour, so the
// next section starts as if at the horizon.

// Seeded, so the server and every visit draw the same stars.
function scatter(seed: number, count: number, w: number, h: number) {
  let s = seed;
  const rand = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return Array.from({ length: count }, () => ({
    x: +(4 + rand() * (w - 8)).toFixed(1),
    y: +(4 + rand() * (h - 8)).toFixed(1),
    // Cubed, so most stars are faint pinpricks and only a few are bright.
    r: +(0.45 + rand() ** 3 * 1.15).toFixed(2),
    o: +(0.3 + rand() * 0.6).toFixed(2),
  }));
}

// Two tiles of different sizes, so the repeat never lines up.
const tiles = [
  { id: "stars-far", w: 613, h: 541, stars: scatter(7, 110, 613, 541), fill: "#adbbda" },
  { id: "stars-near", w: 887, h: 701, stars: scatter(25, 70, 887, 701), fill: "#f9f7fd" },
];

// A few four-point stars that twinkle, kept clear of the text.
const sparkles = [
  { x: 24, y: 5, size: 13 },
  { x: 47, y: 9, size: 18 },
  { x: 63, y: 4, size: 10 },
  { x: 92, y: 13, size: 12 },
  { x: 3, y: 33, size: 12 },
  { x: 64, y: 57, size: 16 },
  { x: 96, y: 42, size: 18 },
  { x: 66, y: 64, size: 11 },
  { x: 2.5, y: 68, size: 15 },
  { x: 40, y: 76, size: 12 },
];

export default function NightSky() {
  return (
    <div
      aria-hidden
      className="night-sky pointer-events-none absolute inset-y-0 left-[calc(50%-50vw)] -z-10 w-screen overflow-hidden"
    >
      <div className="night-stars absolute inset-0">
        <svg width="100%" height="100%">
          <defs>
            {tiles.map((t) => (
              <pattern key={t.id} id={t.id} width={t.w} height={t.h} patternUnits="userSpaceOnUse">
                {t.stars.map((s, i) => (
                  <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={t.fill} opacity={s.o} />
                ))}
              </pattern>
            ))}
          </defs>
          {tiles.map((t) => (
            <rect key={t.id} width="100%" height="100%" fill={`url(#${t.id})`} />
          ))}
        </svg>
        {sparkles.map((s, i) => (
          <svg
            key={i}
            viewBox="0 0 20 20"
            width={s.size}
            height={s.size}
            className="twinkle absolute"
            style={{ left: `${s.x}%`, top: `${s.y}%`, animationDelay: `${-i * 1.3}s` }}
          >
            <path d="M10 0Q10.8 9.2 20 10Q10.8 10.8 10 20Q9.2 10.8 0 10Q9.2 9.2 10 0Z" fill="#f9f7fd" />
          </svg>
        ))}
      </div>
    </div>
  );
}
