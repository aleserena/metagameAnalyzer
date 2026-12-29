import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import EventSelector from './EventSelector'

const mockEvents = [
  { event_id: 1, event_name: 'Event One', date: '01/01/26', format_id: 'EDH' },
  { event_id: 2, event_name: 'Event Two', date: '15/02/26', format_id: 'EDH' },
]

describe('EventSelector', () => {
  it('renders label and event options when opened', () => {
    const onChange = vi.fn()
    render(
      <EventSelector events={mockEvents} selectedIds={[]} onChange={onChange} />
    )
    expect(screen.getByText('Events')).toBeInTheDocument()
    const button = screen.getByRole('button', { name: /select events/i })
    fireEvent.click(button)
    expect(screen.getByText(/Event One/)).toBeInTheDocument()
    expect(screen.getByText(/Event Two/)).toBeInTheDocument()
  })

  it('calls onChange when an event is toggled', () => {
    const onChange = vi.fn()
    render(
      <EventSelector events={mockEvents} selectedIds={[]} onChange={onChange} />
    )
    fireEvent.click(screen.getByRole('button', { name: /select events/i }))
    fireEvent.click(screen.getByText(/Event One/))
    expect(onChange).toHaveBeenCalledWith([1])
  })

  describe('year filter', () => {
    const events = [
      { event_id: 1, event_name: 'A', date: '10/03/24', format_id: 'EDH' },
      { event_id: 2, event_name: 'B', date: '31/12/24', format_id: 'EDH' },
      { event_id: 3, event_name: 'C', date: '01/01/26', format_id: 'EDH' },
      { event_id: 4, event_name: 'D', date: '15/02/26', format_id: 'EDH' },
    ]
    const renderSelector = (selectedIds: (number | string)[]) => {
      const onChange = vi.fn()
      render(
        <EventSelector events={events} selectedIds={selectedIds} onChange={onChange} showDatePresets maxDate="15/02/26" lastEventDate="15/02/26" />
      )
      return { onChange, select: screen.getByRole('combobox', { name: 'Year' }) as HTMLSelectElement }
    }

    it('offers only years that have events, newest first', () => {
      const { select } = renderSelector([])
      expect([...select.options].map((o) => o.text)).toEqual(['Year', '2026', '2024'])
      expect(select.value).toBe('')
    })

    it('selects the events of the chosen year', () => {
      const { onChange, select } = renderSelector([])
      fireEvent.change(select, { target: { value: '2024' } })
      expect(onChange).toHaveBeenCalledWith([1, 2])
    })

    it('shows the year while exactly its events are selected', () => {
      expect(renderSelector([2, 1]).select.value).toBe('2024')
    })

    it('matches ids that come from the URL as text', () => {
      expect(renderSelector(['1', '2']).select.value).toBe('2024')
    })

    it('shows no year for any other selection', () => {
      expect(renderSelector([1, 3]).select.value).toBe('')
    })

    it('goes back to all events when the year is cleared', () => {
      const { onChange, select } = renderSelector([1, 2])
      fireEvent.change(select, { target: { value: '' } })
      expect(onChange).toHaveBeenCalledWith([])
    })
  })
})
