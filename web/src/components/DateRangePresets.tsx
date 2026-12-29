import type { DatePreset } from '../utils'

const PRESETS: { preset: DatePreset; label: string }[] = [
  { preset: 'all', label: 'All time' },
  { preset: 'thisYear', label: 'This year' },
  { preset: '6months', label: '6 months' },
  { preset: '2months', label: '2 months' },
  { preset: 'month', label: 'Last month' },
  { preset: '2weeks', label: 'Last 2 weeks' },
  { preset: 'lastEvent', label: 'Last event' },
]

export interface DateRangePresetsProps {
  onSelect: (preset: DatePreset) => void
  /** Years offered in the dropdown, in display order */
  years: number[]
  /** Year the current filter covers exactly, or null */
  selectedYear: number | null
  compact?: boolean
}

/** Date-range quick filters: preset buttons plus a year dropdown. The caller supplies the flex container. */
export default function DateRangePresets({ onSelect, years, selectedYear, compact = false }: DateRangePresetsProps) {
  const controlStyle = compact
    ? { padding: '0.2rem 0.4rem', fontSize: '0.8rem' }
    : { padding: '0.25rem 0.5rem', fontSize: '0.875rem' }
  return (
    <>
      <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Date range:</span>
      {PRESETS.map(({ preset, label }) => (
        <button key={preset} type="button" className="btn" style={controlStyle} onClick={() => onSelect(preset)}>
          {label}
        </button>
      ))}
      <select
        aria-label="Year"
        value={selectedYear ?? ''}
        onChange={(e) => onSelect(e.target.value ? `year:${Number(e.target.value)}` : 'all')}
        style={{ ...controlStyle, width: 'auto' }}
      >
        <option value="">Year</option>
        {years.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </>
  )
}
