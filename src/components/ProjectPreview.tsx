import type { ProjectId } from '../data/portfolio';

interface ProjectPreviewProps {
  projectId: ProjectId;
  compact?: boolean;
}

/**
 * Original architectural linework illustrations for each project.
 * Deliberately abstract/editorial so they never masquerade as fake screenshots.
 */
export function ProjectPreview({ projectId, compact = false }: ProjectPreviewProps) {
  const heightClass = compact ? 'h-44 sm:h-48' : 'h-52 sm:h-60';

  if (projectId === 'tripsphere') {
    return (
      <div
        className={`relative w-full overflow-hidden border border-[#cfc2b5] bg-[#351d29] ${heightClass}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 640 260" className="h-full w-full" role="presentation">
          <defs>
            <pattern id="ts-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#e9ba93" strokeOpacity="0.09" strokeWidth="1" />
            </pattern>
            <radialGradient id="ts-glow" cx="85%" cy="20%" r="65%">
              <stop offset="0%" stopColor="#7b3c4e" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#351d29" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="260" fill="url(#ts-glow)" />
          <rect width="640" height="260" fill="url(#ts-grid)" />

          <text x="32" y="34" fill="#e9ba93" fontSize="10" fontFamily="monospace" letterSpacing="2">
            PLATE 01 · 4-JOB PIPELINE &amp; CHECKOUT FLOW
          </text>

          {/* 3 Booking flow pills */}
          {['Flights', 'Hotels', 'Packages'].map((label, i) => (
            <g key={label} transform={`translate(${32 + i * 116}, 56)`}>
              <rect width="102" height="32" rx="2" fill="#2a1620" stroke="#d8b4a3" strokeOpacity="0.55" />
              <circle cx="14" cy="16" r="3" fill="#e9ba93" />
              <text x="26" y="20" fill="#fff2dd" fontSize="11" fontFamily="sans-serif">
                {label}
              </text>
            </g>
          ))}

          {/* Converging server-pricing node */}
          <path d="M 83 88 L 83 108 L 510 108 L 510 92" fill="none" stroke="#e9ba93" strokeOpacity="0.5" strokeDasharray="3 3" />
          <path d="M 199 88 L 199 108" fill="none" stroke="#e9ba93" strokeOpacity="0.5" />
          <path d="M 315 88 L 315 108" fill="none" stroke="#e9ba93" strokeOpacity="0.5" />

          <g transform="translate(418, 52)">
            <rect width="190" height="40" rx="2" fill="#772d3e" stroke="#f3d8b8" strokeOpacity="0.7" />
            <text x="14" y="18" fill="#e9ba93" fontSize="9" fontFamily="monospace" letterSpacing="1">
              SERVER PRICING + STRIPE
            </text>
            <text x="14" y="31" fill="#fff2dd" fontSize="10" fontFamily="sans-serif">
              Recalculated · test mode
            </text>
          </g>

          {/* 4-Job CI/CD pipeline */}
          <line x1="80" y1="184" x2="555" y2="184" stroke="#e9ba93" strokeOpacity="0.45" strokeWidth="1.5" />
          {[
            { x: 32, step: 'JOB 1', title: 'React Build' },
            { x: 184, step: 'JOB 2', title: '14 Checks' },
            { x: 336, step: 'JOB 3', title: '2 GHCR Images' },
            { x: 488, step: 'JOB 4', title: 'Azure VM' },
          ].map((job) => (
            <g key={job.step} transform={`translate(${job.x}, 152)`}>
              <rect width="120" height="64" rx="2" fill="#f4efe6" />
              <rect x="0" y="0" width="120" height="5" fill="#772d3e" />
              <text x="12" y="24" fill="#772d3e" fontSize="9" fontFamily="monospace" fontWeight="600">
                {job.step}
              </text>
              <text x="12" y="42" fill="#251b1c" fontSize="12" fontFamily="Georgia, serif" fontWeight="600">
                {job.title}
              </text>
              <circle cx="106" cy="21" r="3" fill="#c59a61" />
            </g>
          ))}

          <text x="32" y="240" fill="#d8b4a3" fontSize="9.5" fontFamily="monospace" opacity="0.8">
            HTTP 503 on DB outage · graceful bind refusal · clean shutdown
          </text>
        </svg>
      </div>
    );
  }

  if (projectId === 'road-damage') {
    return (
      <div
        className={`relative w-full overflow-hidden border border-[#cfc2b5] bg-[#ede4d6] ${heightClass}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 640 260" className="h-full w-full" role="presentation">
          <defs>
            <pattern id="rd-dots" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#772d3e" fillOpacity="0.14" />
            </pattern>
          </defs>
          <rect width="640" height="260" fill="url(#rd-dots)" />

          <text x="32" y="34" fill="#772d3e" fontSize="10" fontFamily="monospace" letterSpacing="2">
            PLATE 02 · MOBILENETV2 INFERENCE PIPELINE
          </text>

          {/* 224x224 Input Frame */}
          <g transform="translate(32, 62)">
            <rect width="128" height="128" fill="#351d29" stroke="#772d3e" strokeWidth="1.5" />
            {/* Stylized road perspective */}
            <polygon points="34,128 54,48 74,48 94,128" fill="#4f2c3c" />
            <line x1="64" y1="54" x2="64" y2="122" stroke="#e9ba93" strokeDasharray="6 6" strokeWidth="1.5" />
            {/* Subtle crack line */}
            <path d="M 48 92 L 56 84 L 53 76 L 62 70" fill="none" stroke="#fff2dd" strokeWidth="1.5" />
            {/* Crop corners */}
            <path d="M 10 22 V 10 H 22 M 106 10 H 118 V 22 M 118 106 V 118 H 106 M 22 118 H 10 V 106" fill="none" stroke="#e9ba93" strokeWidth="1.5" />
            <text x="64" y="148" textAnchor="middle" fill="#251b1c" fontSize="10" fontFamily="monospace">
              224 × 224 RGB
            </text>
          </g>

          {/* Arrow */}
          <line x1="172" y1="126" x2="210" y2="126" stroke="#772d3e" strokeWidth="1.5" />
          <polygon points="210,122 218,126 210,130" fill="#772d3e" />

          {/* Stacked backbone layers */}
          <g transform="translate(226, 68)">
            <text x="58" y="-8" textAnchor="middle" fill="#5d4f4c" fontSize="9" fontFamily="monospace">
              FINAL 20 LAYERS
            </text>
            {[0, 1, 2, 3, 4].map((layer) => (
              <rect
                key={layer}
                x={layer * 20}
                y={14 - layer * 2}
                width="16"
                height={92 + layer * 4}
                fill={layer >= 2 ? '#772d3e' : '#b7a193'}
                stroke="#f4efe6"
                strokeWidth="1"
              />
            ))}
            <text x="58" y="142" textAnchor="middle" fill="#251b1c" fontSize="10" fontFamily="monospace">
              MobileNetV2
            </text>
          </g>

          {/* Arrow */}
          <line x1="354" y1="126" x2="390" y2="126" stroke="#772d3e" strokeWidth="1.5" />
          <polygon points="390,122 398,126 390,130" fill="#772d3e" />

          {/* Class outputs + uncertainty gate */}
          <g transform="translate(406, 62)">
            {[
              { y: 0, label: 'Crack' },
              { y: 40, label: 'Manhole' },
              { y: 80, label: 'Pothole' },
            ].map((cls) => (
              <g key={cls.label} transform={`translate(0, ${cls.y})`}>
                <rect width="202" height="30" rx="2" fill="#f8f4ec" stroke="#b9a899" />
                <text x="12" y="19" fill="#251b1c" fontSize="11.5" fontFamily="Georgia, serif" fontWeight="600">
                  {cls.label}
                </text>
                <rect x="96" y="12" width="90" height="6" rx="1" fill="#e1d4c5" />
                <line x1="150" y1="8" x2="150" y2="22" stroke="#772d3e" strokeWidth="1.5" />
              </g>
            ))}

            {/* Threshold marker */}
            <rect x="0" y="126" width="202" height="28" rx="2" fill="#351d29" />
            <circle cx="15" cy="140" r="3.5" fill="#e9ba93" />
            <text x="27" y="144" fill="#fff2dd" fontSize="9.5" fontFamily="monospace">
              score &lt; 0.60 → uncertain
            </text>
          </g>

          <text x="32" y="240" fill="#5d4f4c" fontSize="9.5" fontFamily="monospace">
            Flask upload API · best checkpoint by validation loss
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden border border-[#cfc2b5] bg-[#2f1a24] ${heightClass}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 640 260" className="h-full w-full" role="presentation">
        <defs>
          <pattern id="bv-checker" width="32" height="32" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="#fff2dd" fillOpacity="0.03" />
            <rect x="16" y="16" width="16" height="16" fill="#fff2dd" fillOpacity="0.03" />
          </pattern>
        </defs>
        <rect width="640" height="260" fill="url(#bv-checker)" />

        <text x="32" y="34" fill="#e9ba93" fontSize="10" fontFamily="monospace" letterSpacing="2">
          PLATE 03 · THREE-TIER CONTAINER TOPOLOGY
        </text>

        {/* Three tiers */}
        {[
          { x: 32, tier: 'TIER 01', name: 'React + NGINX', meta: 'multi-stage · non-root', accent: '#f4efe6', ink: '#251b1c' },
          { x: 234, tier: 'TIER 02', name: 'Express API', meta: 'multi-stage · non-root', accent: '#772d3e', ink: '#fff2dd' },
          { x: 436, tier: 'TIER 03', name: 'MongoDB', meta: 'application data', accent: '#f4efe6', ink: '#251b1c' },
        ].map((t, i) => (
          <g key={t.tier} transform={`translate(${t.x}, 68)`}>
            <rect width="172" height="106" rx="2" fill={t.accent} stroke="#d8b4a3" strokeOpacity="0.55" />
            <text
              x="16"
              y="26"
              fill={t.ink === '#fff2dd' ? '#e9ba93' : '#772d3e'}
              fontSize="9.5"
              fontFamily="monospace"
              letterSpacing="1.2"
            >
              {t.tier}
            </text>
            <text x="16" y="56" fill={t.ink} fontSize="17" fontFamily="Georgia, serif">
              {t.name}
            </text>
            <line
              x1="16"
              y1="72"
              x2="156"
              y2="72"
              stroke={t.ink}
              strokeOpacity="0.2"
            />
            <text x="16" y="90" fill={t.ink} fillOpacity="0.78" fontSize="9.5" fontFamily="monospace">
              {t.meta}
            </text>

            {i < 2 && (
              <g>
                <line x1="172" y1="53" x2="202" y2="53" stroke="#e9ba93" strokeWidth="1.5" />
                <polygon points="196,49 202,53 196,57" fill="#e9ba93" />
              </g>
            )}
          </g>
        ))}

        {/* Reference strip */}
        <g transform="translate(32, 196)">
          <rect width="576" height="36" rx="2" fill="#23121b" stroke="#e9ba93" strokeOpacity="0.32" />
          <text x="16" y="22" fill="#e9ba93" fontSize="9.5" fontFamily="monospace">
            REPO INCLUDES: K8s manifests · AWS EKS &amp; ECR guide   |   MY ROLE: Updated deployment docs
          </text>
        </g>
      </svg>
    </div>
  );
}
