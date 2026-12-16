/**
 * Restrained animated ecosystem (plan 04/01). Pure SVG + CSS: dashed
 * connectors drift slowly; prefers-reduced-motion freezes them (globals.css),
 * giving the static alternative. Colours come from theme variables.
 */

const nodes = [
  { label: 'Dynamics 365', x: 200, y: 52 },
  { label: 'Power Platform', x: 322, y: 132 },
  { label: 'Copilot & AI', x: 322, y: 288 },
  { label: 'Azure', x: 200, y: 368 },
  { label: 'Microsoft 365', x: 78, y: 288 },
  { label: 'Replit', x: 78, y: 132, secondary: true },
]

const center = { x: 200, y: 210 }

export function EcosystemVisual() {
  return (
    <figure className="relative mx-auto w-full max-w-md">
      <svg
        viewBox="0 0 400 420"
        className="h-auto w-full"
        role="img"
        aria-labelledby="eco-title eco-desc"
      >
        <title id="eco-title">Connected Microsoft ecosystem</title>
        <desc id="eco-desc">
          Dynamics 365, Power Platform, Copilot and AI, Azure and Microsoft 365 connected around your business data, with
          Replit as a connected engineering capability.
        </desc>

        <circle cx={center.x} cy={center.y} r="150" fill="none" stroke="var(--border)" strokeDasharray="2 6" />
        <circle cx={center.x} cy={center.y} r="98" fill="none" stroke="var(--border)" />

        {nodes.map((n) => (
          <line
            key={`l-${n.label}`}
            x1={center.x}
            y1={center.y}
            x2={n.x}
            y2={n.y}
            stroke={n.secondary ? 'var(--muted)' : 'var(--accent)'}
            strokeWidth="1.5"
            strokeOpacity={n.secondary ? 0.6 : 0.8}
            className="eco-line"
          />
        ))}

        <g>
          <circle cx={center.x} cy={center.y} r="66" fill="var(--accent-soft)" className="eco-node-pulse" />
          <circle cx={center.x} cy={center.y} r="54" fill="var(--elevated)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x={center.x} y={center.y - 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
            Your business
          </text>
          <text x={center.x} y={center.y + 13} textAnchor="middle" fontSize="10" fill="var(--muted)">
            data &amp; processes
          </text>
        </g>

        {nodes.map((n) => {
          const w = n.label.length * 7 + 44
          return (
            <g key={n.label}>
              <rect
                x={n.x - w / 2}
                y={n.y - 17}
                width={w}
                height="34"
                rx="17"
                fill="var(--elevated)"
                stroke={n.secondary ? 'var(--muted)' : 'var(--border)'}
                strokeDasharray={n.secondary ? '3 3' : undefined}
              />
              <circle cx={n.x - w / 2 + 15} cy={n.y} r="3.5" fill={n.secondary ? 'var(--muted)' : 'var(--accent)'} />
              <text x={n.x + 8} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--text)">
                {n.label}
              </text>
            </g>
          )
        })}
      </svg>
    </figure>
  )
}
