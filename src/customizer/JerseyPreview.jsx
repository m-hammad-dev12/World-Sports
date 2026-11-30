// JerseyPreview — a real interactive 2D SVG jersey (front + back).
// Re-renders instantly from props. Flat fills only, no gradients.
// Text is real SVG <text> so it scales cleanly.

function luminance(hex) {
  const h = (hex || '#1675D1').replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const r = parseInt(full.slice(0, 2), 16) / 255
  const g = parseInt(full.slice(2, 4), 16) / 255
  const b = parseInt(full.slice(4, 6), 16) / 255
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

// Readable text colour for a given fill: white on dark, dark (the
// text-primary token #102A43) on light. Black/white here is contrast
// logic for arbitrary user-chosen fills, not a brand colour choice.
function textOn(hex) {
  return luminance(hex) > 0.5 ? '#102A43' : '#FFFFFF'
}

// Jersey silhouette: body + short sleeves + neck dip. Used both as the
// visible outline and as the clip path for the template panels.
const SILHOUETTE =
  'M145 42 L108 56 L58 92 L76 170 L120 152 L120 402 L280 402 L280 152 L324 170 L342 92 L292 56 L255 42 Q200 80 145 42 Z'

function TemplatePanels({ template, colors }) {
  const { secondary, accent } = colors
  switch (template) {
    case 'modern':
      return (
        <g>
          {/* Diagonal chest panel */}
          <polygon points="120,150 280,70 280,190 120,270" fill={secondary} />
          <polygon points="120,270 280,190 280,206 120,286" fill={accent} />
        </g>
      )
    case 'performance':
      return (
        <g>
          {/* Shoulder yoke */}
          <polygon points="108,56 292,56 284,112 116,112" fill={secondary} />
          {/* Side panels */}
          <rect x="120" y="150" width="26" height="252" fill={accent} />
          <rect x="254" y="150" width="26" height="252" fill={accent} />
        </g>
      )
    case 'striped':
      return (
        <g>
          <rect x="148" y="42" width="20" height="360" fill={secondary} />
          <rect x="190" y="42" width="20" height="360" fill={secondary} />
          <rect x="232" y="42" width="20" height="360" fill={secondary} />
          <rect x="169" y="42" width="20" height="360" fill={accent} />
          <rect x="211" y="42" width="20" height="360" fill={accent} />
        </g>
      )
    case 'geometric':
      return (
        <g>
          {/* Chevron across the chest */}
          <polygon
            points="120,190 200,130 280,190 280,235 200,175 120,235"
            fill={secondary}
          />
          {/* Angled block across the lower body */}
          <polygon points="120,310 280,262 280,312 120,360" fill={accent} />
          <polygon points="120,262 168,246 168,286 120,300" fill={secondary} />
        </g>
      )
    case 'classic':
    default:
      return (
        <g>
          {/* Contrast hem band */}
          <rect x="120" y="386" width="160" height="16" fill={secondary} />
        </g>
      )
  }
}

function JerseyPreview({
  sport,
  template,
  colors,
  playerName,
  playerNumber,
  teamName,
  teamLogoUrl,
  sponsorLogoUrl,
  view = 'front',
}) {
  const { primary, secondary, accent, sleeve, collar } = colors
  const clipId = `jersey-clip-${view}`
  const logoClipId = `logo-clip-${view}`
  const frontText = textOn(primary)
  const hasNumber =
    playerNumber !== '' && playerNumber !== null && playerNumber !== undefined

  return (
    <svg
      viewBox="0 0 400 440"
      width="400"
      height="440"
      role="img"
      aria-label={`${view === 'front' ? 'Front' : 'Back'} view of a custom ${sport} jersey`}
      className="h-auto w-full max-w-[420px]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={SILHOUETTE} />
        </clipPath>
        <clipPath id={logoClipId}>
          <rect x="138" y="92" width="48" height="48" rx="8" />
        </clipPath>
      </defs>

      {/* Base body */}
      <path d={SILHOUETTE} fill={primary} />

      {/* Template panels, clipped to the silhouette */}
      <g clipPath={`url(#${clipId})`}>
        <TemplatePanels template={template} colors={colors} />
      </g>

      {/* Sleeves in the sleeve colour */}
      <polygon points="108,56 58,92 76,170 120,152 120,108" fill={sleeve} />
      <polygon points="292,56 342,92 324,170 280,152 280,108" fill={sleeve} />

      {/* Sleeve cuffs (classic contrast detail, all templates) */}
      <polygon points="70,146 78,172 122,154 120,136" fill={accent} />
      <polygon points="330,146 322,172 278,154 280,136" fill={accent} />

      {/* Collar band */}
      <path
        d="M145 42 Q200 80 255 42 L255 60 Q200 96 145 60 Z"
        fill={collar}
      />
      {/* Collar inner trim */}
      <path
        d="M155 46 Q200 76 245 46"
        fill="none"
        stroke={secondary}
        strokeWidth="3"
      />

      {/* Outline — text-primary token, not a hardcoded black */}
      <path d={SILHOUETTE} fill="none" stroke="#102A43" strokeWidth="2" />

      {view === 'front' ? (
        <g fontFamily="Oswald, sans-serif" textAnchor="middle">
          {teamLogoUrl && (
            <g clipPath={`url(#${logoClipId})`}>
              <image
                href={teamLogoUrl}
                x="138"
                y="92"
                width="48"
                height="48"
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
          )}
          {teamName && (
            <text
              x="200"
              y={teamLogoUrl ? 178 : 160}
              fontSize="30"
              fontWeight="600"
              letterSpacing="3"
              fill={frontText}
            >
              {teamName.toUpperCase()}
            </text>
          )}
          {playerName && (
            <text
              x="200"
              y={
                sponsorLogoUrl
                  ? 250
                  : teamName
                    ? teamLogoUrl
                      ? 202
                      : 184
                    : 160
              }
              fontSize="16"
              fontWeight="600"
              letterSpacing="3"
              fill={frontText}
            >
              {playerName.toUpperCase()}
            </text>
          )}
          {sponsorLogoUrl && (
            <image
              href={sponsorLogoUrl}
              x="155"
              y="196"
              width="90"
              height="34"
              preserveAspectRatio="xMidYMid meet"
            />
          )}
          {hasNumber && (
            <text
              x="258"
              y="372"
              fontSize="30"
              fontWeight="700"
              fill={frontText}
            >
              {playerNumber}
            </text>
          )}
          <text
            x="200"
            y="424"
            fontSize="12"
            fontWeight="500"
            letterSpacing="4"
            fill={frontText}
            opacity="0.75"
          >
            {sport.toUpperCase()}
          </text>
        </g>
      ) : (
        <g fontFamily="Oswald, sans-serif" textAnchor="middle">
          {playerName && (
            <text
              x="200"
              y="128"
              fontSize="30"
              fontWeight="600"
              letterSpacing="4"
              fill={frontText}
            >
              {playerName.toUpperCase()}
            </text>
          )}
          {hasNumber && (
            <text
              x="200"
              y="300"
              fontSize="150"
              fontWeight="700"
              fill={frontText}
            >
              {playerNumber}
            </text>
          )}
          {teamName && (
            <text
              x="200"
              y="350"
              fontSize="22"
              fontWeight="500"
              letterSpacing="3"
              fill={frontText}
              opacity="0.85"
            >
              {teamName.toUpperCase()}
            </text>
          )}
        </g>
      )}
    </svg>
  )
}

export default JerseyPreview
