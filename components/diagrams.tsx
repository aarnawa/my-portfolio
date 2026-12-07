// Mechanism diagrams for the featured projects, drawn to the site's design system.
// Keyed by project slug; Work.tsx and the case-study pages look them up here.

function PintosDiagram() {
  return (
    <svg viewBox="0 0 620 150" className="w-full max-w-[620px]" role="img" aria-label="Priority donation: thread H donates its priority through a lock to thread L">
      <rect x="10" y="18" width="150" height="40" rx="3" fill="none" stroke="#1c2452" strokeWidth="1.2" />
      <text x="85" y="38" textAnchor="middle" fontSize="13" fill="#1c2452" fontWeight="600">Thread H</text>
      <text x="85" y="52" textAnchor="middle" fontSize="11" fill="#8697c4">priority 31 · blocked</text>
      <rect x="250" y="18" width="110" height="40" rx="3" fill="#dfe4f4" stroke="#1c2452" strokeWidth="1.2" />
      <text x="305" y="42" textAnchor="middle" fontSize="13" fill="#1c2452">lock</text>
      <rect x="450" y="18" width="150" height="40" rx="3" fill="none" stroke="#1c2452" strokeWidth="1.2" />
      <text x="525" y="38" textAnchor="middle" fontSize="13" fill="#1c2452" fontWeight="600">Thread L</text>
      <text x="525" y="52" textAnchor="middle" fontSize="11" fill="#8697c4">priority 1 · holds it</text>
      <line x1="160" y1="38" x2="244" y2="38" stroke="#1c2452" strokeWidth="1.2" />
      <path d="M244 38 l-8 -4 v8 z" fill="#1c2452" />
      <line x1="450" y1="38" x2="366" y2="38" stroke="#1c2452" strokeWidth="1.2" />
      <path d="M366 38 l8 -4 v8 z" fill="#1c2452" />
      <path d="M85 58 C 85 120, 525 120, 525 62" fill="none" stroke="#3d52a0" strokeWidth="1.4" strokeDasharray="5 4" />
      <path d="M525 62 l-5 8 h10 z" fill="#3d52a0" />
      <text x="305" y="128" textAnchor="middle" fontSize="12" fill="#3d52a0" fontWeight="600">H donates priority 31 → L runs, releases, H proceeds</text>
    </svg>
  );
}

function AllocatorDiagram() {
  return (
    <svg viewBox="0 0 620 150" className="w-full max-w-[620px]" role="img" aria-label="Explicit free list linking free blocks, which coalesce into one free block">
      <rect x="10" y="30" width="110" height="36" rx="3" fill="#dfe4f4" stroke="#1c2452" strokeWidth="1.2" />
      <text x="65" y="52" textAnchor="middle" fontSize="12" fill="#3a4675">allocated</text>
      <rect x="120" y="30" width="120" height="36" rx="3" fill="none" stroke="#3d52a0" strokeWidth="1.4" />
      <text x="180" y="52" textAnchor="middle" fontSize="12" fill="#3d52a0">free</text>
      <rect x="240" y="30" width="100" height="36" rx="3" fill="none" stroke="#3d52a0" strokeWidth="1.4" />
      <text x="290" y="52" textAnchor="middle" fontSize="12" fill="#3d52a0">free</text>
      <rect x="340" y="30" width="120" height="36" rx="3" fill="#dfe4f4" stroke="#1c2452" strokeWidth="1.2" />
      <text x="400" y="52" textAnchor="middle" fontSize="12" fill="#3a4675">allocated</text>
      <path d="M180 30 C 200 8, 270 8, 290 30" fill="none" stroke="#3d52a0" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="235" y="12" textAnchor="middle" fontSize="11" fill="#3d52a0">explicit free list</text>
      <line x1="235" y1="66" x2="235" y2="96" stroke="#1c2452" strokeWidth="1.2" />
      <path d="M235 96 l-4 -8 h8 z" fill="#1c2452" />
      <text x="330" y="88" fontSize="11" fill="#8697c4">boundary tags → coalesce</text>
      <rect x="120" y="100" width="220" height="36" rx="3" fill="none" stroke="#3d52a0" strokeWidth="1.4" />
      <text x="230" y="122" textAnchor="middle" fontSize="12" fill="#3d52a0">one free block</text>
    </svg>
  );
}

function EducanationDiagram() {
  return (
    <svg viewBox="0 0 620 110" className="w-full max-w-[620px]" role="img" aria-label="Request path from React through the Flask API to PostgreSQL, averaging under 300 milliseconds">
      <rect x="10" y="20" width="150" height="42" rx="3" fill="none" stroke="#1c2452" strokeWidth="1.2" />
      <text x="85" y="45" textAnchor="middle" fontSize="13" fill="#1c2452" fontWeight="600">React</text>
      <rect x="235" y="20" width="150" height="42" rx="3" fill="none" stroke="#1c2452" strokeWidth="1.2" />
      <text x="310" y="40" textAnchor="middle" fontSize="13" fill="#1c2452" fontWeight="600">Flask API</text>
      <text x="310" y="54" textAnchor="middle" fontSize="10" fill="#8697c4">paginate · filter</text>
      <rect x="460" y="20" width="150" height="42" rx="3" fill="none" stroke="#1c2452" strokeWidth="1.2" />
      <text x="535" y="45" textAnchor="middle" fontSize="13" fill="#1c2452" fontWeight="600">PostgreSQL</text>
      <line x1="160" y1="41" x2="229" y2="41" stroke="#1c2452" strokeWidth="1.2" />
      <path d="M229 41 l-8 -4 v8 z" fill="#1c2452" />
      <line x1="385" y1="41" x2="454" y2="41" stroke="#1c2452" strokeWidth="1.2" />
      <path d="M454 41 l-8 -4 v8 z" fill="#1c2452" />
      <path d="M10 78 h600" stroke="#3d52a0" strokeWidth="1" strokeDasharray="4 3" />
      <text x="310" y="98" textAnchor="middle" fontSize="12" fill="#3d52a0" fontWeight="600">average round trip under 300 ms · payloads ~70% smaller</text>
    </svg>
  );
}

function MomentumDiagram() {
  return (
    <svg viewBox="0 0 620 150" className="w-full max-w-[620px]" role="img" aria-label="The Mac and iPhone apps each keep their own SQLite store and exchange JSON snapshots over local Wi-Fi, merged with last-write-wins and tombstones">
      <text x="310" y="20" textAnchor="middle" fontSize="11" fill="#8697c4">local Wi-Fi · Bonjour · pairing code</text>
      <rect x="10" y="30" width="170" height="48" rx="3" fill="none" stroke="#1c2452" strokeWidth="1.2" />
      <text x="95" y="51" textAnchor="middle" fontSize="13" fill="#1c2452" fontWeight="600">Mac app</text>
      <text x="95" y="67" textAnchor="middle" fontSize="11" fill="#8697c4">SQLite · sync server</text>
      <rect x="440" y="30" width="170" height="48" rx="3" fill="none" stroke="#1c2452" strokeWidth="1.2" />
      <text x="525" y="51" textAnchor="middle" fontSize="13" fill="#1c2452" fontWeight="600">iPhone app</text>
      <text x="525" y="67" textAnchor="middle" fontSize="11" fill="#8697c4">SQLite · sync client</text>
      <line x1="180" y1="46" x2="434" y2="46" stroke="#1c2452" strokeWidth="1.2" />
      <path d="M434 46 l-8 -4 v8 z" fill="#1c2452" />
      <line x1="440" y1="62" x2="186" y2="62" stroke="#1c2452" strokeWidth="1.2" />
      <path d="M186 62 l8 -4 v8 z" fill="#1c2452" />
      <text x="310" y="40" textAnchor="middle" fontSize="11" fill="#3a4675">JSON snapshot</text>
      <text x="310" y="77" textAnchor="middle" fontSize="11" fill="#3a4675">JSON snapshot</text>
      <path d="M10 102 h600" stroke="#3d52a0" strokeWidth="1" strokeDasharray="4 3" />
      <text x="310" y="124" textAnchor="middle" fontSize="12" fill="#3d52a0" fontWeight="600">merge: last-write-wins, one-way fields, tombstones for deletes</text>
    </svg>
  );
}

function InterfaceDiagram() {
  return (
    <svg viewBox="0 0 620 150" className="w-full max-w-[620px]" role="img" aria-label="The FastAPI backend reads and writes the Obsidian vault, serves the web app, and reaches Momentum on the Mac over Tailscale">
      <rect x="10" y="24" width="150" height="46" rx="3" fill="none" stroke="#1c2452" strokeWidth="1.2" />
      <text x="85" y="44" textAnchor="middle" fontSize="13" fill="#1c2452" fontWeight="600">Obsidian vault</text>
      <text x="85" y="59" textAnchor="middle" fontSize="10" fill="#8697c4">markdown planner</text>
      <rect x="235" y="24" width="150" height="46" rx="3" fill="#dfe4f4" stroke="#1c2452" strokeWidth="1.2" />
      <text x="310" y="44" textAnchor="middle" fontSize="13" fill="#1c2452" fontWeight="600">FastAPI</text>
      <text x="310" y="59" textAnchor="middle" fontSize="10" fill="#8697c4">rank · dailies</text>
      <rect x="460" y="24" width="150" height="46" rx="3" fill="none" stroke="#1c2452" strokeWidth="1.2" />
      <text x="535" y="44" textAnchor="middle" fontSize="13" fill="#1c2452" fontWeight="600">Web app</text>
      <text x="535" y="59" textAnchor="middle" fontSize="10" fill="#8697c4">any device</text>
      <line x1="160" y1="40" x2="229" y2="40" stroke="#1c2452" strokeWidth="1.2" />
      <path d="M229 40 l-8 -4 v8 z" fill="#1c2452" />
      <line x1="235" y1="55" x2="166" y2="55" stroke="#1c2452" strokeWidth="1.2" />
      <path d="M166 55 l8 -4 v8 z" fill="#1c2452" />
      <text x="197" y="16" textAnchor="middle" fontSize="10" fill="#8697c4">read · write back</text>
      <line x1="385" y1="47" x2="454" y2="47" stroke="#1c2452" strokeWidth="1.2" />
      <path d="M454 47 l-8 -4 v8 z" fill="#1c2452" />
      <path d="M310 70 V 102" stroke="#3d52a0" strokeWidth="1.4" strokeDasharray="5 4" />
      <text x="322" y="91" fontSize="11" fill="#3d52a0" fontWeight="600">over Tailscale</text>
      <rect x="235" y="104" width="150" height="38" rx="3" fill="none" stroke="#3d52a0" strokeWidth="1.4" />
      <text x="310" y="127" textAnchor="middle" fontSize="13" fill="#3d52a0" fontWeight="600">Momentum (Mac)</text>
    </svg>
  );
}

function EpisodicDiagram() {
  const svcs = ["identity", "catalog", "journal", "discussion", "insight"];
  return (
    <svg viewBox="0 0 620 160" className="w-full max-w-[620px]" role="img" aria-label="The Next.js website calls a Fastify gateway, which routes to five services that share Postgres and Redis">
      <rect x="10" y="14" width="130" height="46" rx="3" fill="none" stroke="#1c2452" strokeWidth="1.2" />
      <text x="75" y="34" textAnchor="middle" fontSize="13" fill="#1c2452" fontWeight="600">Website</text>
      <text x="75" y="49" textAnchor="middle" fontSize="10" fill="#8697c4">Next.js</text>
      <line x1="140" y1="37" x2="209" y2="37" stroke="#1c2452" strokeWidth="1.2" />
      <path d="M209 37 l-8 -4 v8 z" fill="#1c2452" />
      <rect x="215" y="14" width="130" height="46" rx="3" fill="#dfe4f4" stroke="#1c2452" strokeWidth="1.2" />
      <text x="280" y="34" textAnchor="middle" fontSize="13" fill="#1c2452" fontWeight="600">Gateway</text>
      <text x="280" y="49" textAnchor="middle" fontSize="10" fill="#8697c4">Fastify</text>
      <text x="177" y="9" textAnchor="middle" fontSize="10" fill="#3a4675">REST · live posts over SSE</text>
      <line x1="280" y1="60" x2="280" y2="80" stroke="#1c2452" strokeWidth="1.2" />
      <line x1="66" y1="80" x2="554" y2="80" stroke="#1c2452" strokeWidth="1.2" />
      {svcs.map((s, i) => (
        <g key={s}>
          <line x1={66 + i * 122} y1="80" x2={66 + i * 122} y2="92" stroke="#1c2452" strokeWidth="1.2" />
          <rect x={10 + i * 122} y="92" width="112" height="30" rx="3" fill="none" stroke="#1c2452" strokeWidth="1.2" />
          <text x={66 + i * 122} y="112" textAnchor="middle" fontSize="12" fill="#1c2452" fontWeight="600">{s}</text>
        </g>
      ))}
      <text x="310" y="148" textAnchor="middle" fontSize="12" fill="#3d52a0" fontWeight="600">one Postgres, a schema per service · events on Redis Streams</text>
    </svg>
  );
}

function AdventDiagram() {
  return (
    <svg viewBox="0 0 620 150" className="w-full max-w-[620px]" role="img" aria-label="Twenty-five doors; the server sends only the doors that have unlocked by midnight Central">
      {Array.from({ length: 25 }, (_, i) => {
        const open = i < 7;
        return (
          <g key={i}>
            <rect x={10 + i * 24} y="22" width="20" height="44" rx="2" fill={open ? "#dfe4f4" : "none"} stroke={open ? "#1c2452" : "#8697c4"} strokeWidth="1.2" strokeDasharray={open ? undefined : "3 2"} />
            <text x={20 + i * 24} y="49" textAnchor="middle" fontSize="9" fill={open ? "#1c2452" : "#8697c4"} fontWeight="600">{i + 1}</text>
          </g>
        );
      })}
      <text x="94" y="14" textAnchor="middle" fontSize="11" fill="#3a4675">sent to the browser</text>
      <text x="400" y="14" textAnchor="middle" fontSize="11" fill="#8697c4">never sent until midnight Central</text>
      <path d="M10 92 h600" stroke="#3d52a0" strokeWidth="1" strokeDasharray="4 3" />
      <text x="310" y="114" textAnchor="middle" fontSize="12" fill="#3d52a0" fontWeight="600">the server checks the date, so a future door can&apos;t be peeked at</text>
    </svg>
  );
}

export const diagrams: Record<string, () => React.ReactElement> = {
  pintos: PintosDiagram,
  "memory-allocator": AllocatorDiagram,
  educanation: EducanationDiagram,
  momentum: MomentumDiagram,
  interface: InterfaceDiagram,
  episodic: EpisodicDiagram,
  "advent-2026": AdventDiagram,
};
