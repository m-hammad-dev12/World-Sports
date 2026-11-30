// ColorPicker — preset swatches + a native colour input for a custom hex.

const PRESETS = [
  { name: 'Black', hex: '#111111' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Deep Red', hex: '#B51224' },
  { name: 'Navy', hex: '#102B50' },
  { name: 'Royal Blue', hex: '#2563EB' },
  { name: 'Forest Green', hex: '#166534' },
  { name: 'Gold', hex: '#C9A227' },
  { name: 'Grey', hex: '#6B7280' },
]

function ColorPicker({ label, value, onChange }) {
  const normalized = (value || '#111111').toUpperCase()
  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-heading">
        {label}{' '}
        <span className="font-mono font-normal text-neutral-500">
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
              title={preset.name}
              aria-label={`${label}: ${preset.name} ${preset.hex}`}
              aria-pressed={selected}
              onClick={() => onChange(preset.hex)}
              className={`h-11 w-11 rounded-full border-2 transition ${
                selected
                  ? 'scale-110 border-brand-red ring-2 ring-brand-red/30'
                  : 'border-neutral-300 hover:scale-110 hover:border-primary-dark'
              }`}
              style={{ backgroundColor: preset.hex }}
            />
          )
        })}
        <label
          className="relative flex h-11 cursor-pointer items-center gap-2 overflow-hidden rounded-full border-2 border-dashed border-neutral-400 px-3 text-xs font-semibold text-neutral-600 hover:border-primary-dark"
          title="Pick a custom colour"
        >
          <span
            className="h-5 w-5 rounded-full border border-neutral-300"
            style={{ backgroundColor: normalized }}
            aria-hidden="true"
          />
          Custom
          <input
            type="color"
            value={/^#[0-9a-fA-F]{6}$/.test(value || '') ? value : '#111111'}
            onChange={(e) => onChange(e.target.value)}
            aria-label={`${label}: custom colour`}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>
      </div>
    </div>
  )
}

export default ColorPicker
