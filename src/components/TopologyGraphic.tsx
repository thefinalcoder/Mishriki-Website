const nodes = [
  { x: 136, y: 118, label: "Infrastructure", side: "left" },
  { x: 426, y: 112, label: "Automation", side: "right" },
  { x: 470, y: 314, label: "Applied AI", side: "right" },
  { x: 122, y: 350, label: "Security", side: "left" },
] as const;

export function TopologyGraphic() {
  return (
    <div className="topology" aria-hidden="true">
      <svg viewBox="0 0 600 480" role="presentation">
        <defs>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6f91ff" />
            <stop offset="100%" stopColor="#5fd2c9" />
          </linearGradient>
          <radialGradient id="coreGradient">
            <stop offset="0%" stopColor="#7292ff" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#111a25" stopOpacity="0" />
          </radialGradient>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="300" cy="236" r="116" fill="url(#coreGradient)" />
        <circle
          className="topology__orbit topology__orbit--outer"
          cx="300"
          cy="236"
          r="174"
        />
        <circle
          className="topology__orbit topology__orbit--inner"
          cx="300"
          cy="236"
          r="110"
        />

        {nodes.map((node, index) => (
          <g key={node.label}>
            <path
              className={`topology__line topology__line--${index + 1}`}
              d={`M300 236 C ${node.x > 300 ? 370 : 230} ${node.y}, ${
                node.x > 300 ? node.x - 20 : node.x + 20
              } ${node.y}, ${node.x} ${node.y}`}
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth="1.5"
            />
            <circle
              className="topology__node"
              cx={node.x}
              cy={node.y}
              r="8"
              fill="#111a25"
              stroke={index % 2 === 0 ? "#6f91ff" : "#5fd2c9"}
              strokeWidth="2"
            />
            <circle
              className="topology__pulse"
              cx={node.x}
              cy={node.y}
              r="15"
            />
            <text
              x={node.side === "left" ? node.x - 18 : node.x + 18}
              y={node.y + 5}
              textAnchor={node.side === "left" ? "end" : "start"}
            >
              {node.label}
            </text>
          </g>
        ))}

        <g filter="url(#softGlow)">
          <circle cx="300" cy="236" r="49" fill="#111a25" stroke="#6f91ff" />
          <circle cx="300" cy="236" r="39" className="topology__core" />
        </g>
        <text x="300" y="232" textAnchor="middle" className="topology__core-label">
          SYSTEMS
        </text>
        <text x="300" y="250" textAnchor="middle" className="topology__core-sub">
          ENGINEERING
        </text>
      </svg>
      <div className="topology__caption">
        <span>Design</span>
        <i />
        <span>Coordinate</span>
        <i />
        <span>Automate</span>
      </div>
    </div>
  );
}
