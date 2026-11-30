// Presets built on the brand tokens from :root (src/index.css).
// Black and white are neutral options, labelled as such below; the rest
// are the AR Sports brand colours. A custom hex is still available via
// the native colour input.
const PRESETS = [
  { name: 'Brand Blue', hex: '#1675D1' },
  { name: 'Deep Blue', hex: '#0B4F91' },
  { name: 'Brand Red', hex: '#E52E26' },
  { name: 'Green', hex: '#22A653' },
  { name: 'Gold', hex: '#F5B51B' },
  { name: 'Black', hex: '#111111', neutral: true },
  { name: 'White', hex: '#FFFFFF', neutral: true },
]

function ColorPicker({ label, value, onChange }) {
  const normalized = (value || '#1675D1').toUpperCase()
  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-heading">
        {label}{' '}
        <span className="font-mono font-normal text-muted">
          {normalized}
        </span>
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {PRESETS.map((preset) => {
          const selected =
            preset.hex.toUpperCase() === normalized.toUpperCase()
          return (
            <button
              key={preset.hex}
              type="button"
              title={preset.neutral ? `${preset.name} (neutral)` : preset.name}
              aria-label={`${label}: ${preset.name}${preset.neutral ? ' (neutral)' : ''} ${preset.hex}`}
              aria-pressed={selected}
              onClick={() => onChange(preset.hex)}
              className={`h-11 w-11 rounded-full border-2 transition ${
                selected
                  ? 'scale-110 border-brand-red ring-2 ring-brand-red/30'
                  : 'border-borderline hover:scale-110 hover:border-primary-dark'
              }`}
              style={{ backgroundColor: preset.hex }}
            />
          )
        })}
        <label
          className="relative flex h-11 cursor-pointer items-center gap-2 overflow-hidden rounded-full border-2 border-dashed border-borderline px-3 text-xs font-semibold text-bodytext hover:border-primary-dark"
          title="Pick a custom colour"
        >
          <span
            className="h-5 w-5 rounded-full border border-borderline"
            style={{ backgroundColor: normalized }}
            aria-hidden="true"
          />
          Custom
          <input
            type="color"
            value={/^#[0-9a-fA-F]{6}$/.test(value || '') ? value : '#1675D1'}
            onChange={(e) => onChange(e.target.value)}
            aria-label={`${label}: custom colour`}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>
      </div>
      <p className="mt-2 text-xs text-muted">
        Blue, red, green and gold are the AR Sports brand colours; black and
        white are neutral options.
      </p>
    </div>
  )
}

export default ColorPicker
