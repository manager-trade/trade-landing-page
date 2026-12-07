/** Rotas tracejadas animadas + pinos pulsando (mesma animação da landing atual). */
export function MapRoutes({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const line = tone === "light" ? "rgba(234,88,12,0.35)" : "var(--map-line)";
  const line2 = tone === "light" ? "rgba(22,163,74,0.30)" : "rgba(36,166,79,0.35)";
  const halo = tone === "light" ? "rgba(234,88,12,0.22)" : "rgba(249,115,22,0.35)";
  return (
    <svg className={className} viewBox="0 0 1200 700" fill="none" aria-hidden preserveAspectRatio="xMidYMid slice">
      <path className="route-draw" d="M80 520 C220 480, 280 360, 420 340 S620 380, 700 280 S880 140, 1080 180" stroke={line} strokeWidth="2.5" />
      <path className="route-draw" d="M140 160 C300 200, 360 300, 520 320 S760 260, 900 400 S1020 560, 1140 520" stroke={line2} strokeWidth="2" />
      {[[180, 500], [420, 340], [700, 280], [900, 400], [1080, 180]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle className="pin-pulse" r="18" fill={halo} style={{ transformBox: "fill-box", transformOrigin: "center" }} />
          <circle r="7" fill={i % 2 ? "#16A34A" : "#EA580C"} />
          <circle r="2.5" fill="#fff" />
        </g>
      ))}
    </svg>
  );
}
