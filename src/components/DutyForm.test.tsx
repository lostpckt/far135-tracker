// @vitest-environment jsdom
// Duty form, Exceedance Reason (screen-side check, added 2026-11-02): an
// exceedance can't be saved without a reason, and the one reason is saved on
// every leg of the duty.
import { describe, it, expect, vi, afterEach, beforeAll } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import DutyForm, { type DutyFormState } from '@/components/DutyForm'
import EditDutyDialog from '@/components/EditDutyDialog'
import { duty } from '@/lib/test-helpers'
import type { Entry } from '@/types/entry'

beforeAll(() => { Element.prototype.scrollIntoView = () => {} })   // jsdom has no layout
afterEach(cleanup)

// Single pilot, 07:00–19:00 UTC, two Part 135 legs totalling `flights` hours.
function form(flights: [number, number], extra: Partial<DutyFormState> = {}): DutyFormState {
  return {
    tailNumber: 'N135AB', entity: 'ACME', crew: 'S',
    showDate: '2026-01-05', showTime: '07:00', relDate: '2026-01-05', relTime: '19:00',
    showTz: 'UTC', relTz: 'UTC', reason: '', invoiceOn: false, invoiceNote: '',
    legs: [
      { key: 'a', dep: 'KAPA', arr: 'KCOS', offHobbs: '1000.0', onHobbs: (1000 + flights[0]).toFixed(1), part91: false },
      { key: 'b', dep: 'KCOS', arr: 'KAPA', offHobbs: (1000 + flights[0]).toFixed(1), onHobbs: (1000 + flights[0] + flights[1]).toFixed(1), part91: false },
    ],
    ...extra,
  }
}

function add(state: DutyFormState, entries: Entry[] = []) {
  const onSubmit = vi.fn()
  render(<DutyForm initial={state} entries={entries} tz="UTC" onSubmit={onSubmit} />)
  return { onSubmit, save: () => fireEvent.click(screen.getByRole('button', { name: 'Add to Flight Log' })) }
}

describe('Exceedance Reason on the duty form', () => {
  it('8.9 h single pilot: the reason is required, then saved on every leg', () => {
    const { onSubmit, save } = add(form([4.5, 4.4]))
    expect(screen.getByText('Over the flight time limit by 0h 54m. Required to save.')).toBeTruthy()

    save()
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByText('Enter the reason for the exceedance.')).toBeTruthy()

    fireEvent.change(screen.getByPlaceholderText('e.g. Weather divert'), { target: { value: '  Weather divert ' } })
    save()
    expect(onSubmit).toHaveBeenCalledTimes(1)
    const legs: Entry[] = onSubmit.mock.calls[0][0]
    expect(legs).toHaveLength(2)
    expect(legs.map(l => l.reason)).toEqual(['Weather divert', 'Weather divert'])
  })

  it('8.0 h single pilot is at the limit, not over: no reason box, saves with no reason', () => {
    const { onSubmit, save } = add(form([4.0, 4.0]))
    expect(screen.queryByPlaceholderText('e.g. Weather divert')).toBeNull()
    save()
    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onSubmit.mock.calls[0][0].map((l: Entry) => l.reason)).toEqual(['', ''])
  })

  it('the exceedance counts earlier flying in the 24-hour window, too', () => {
    // 3.0 h flown earlier the same day plus 5.5 h on this duty = 8.5 h in the window.
    // (Another aircraft, so its Hobbs readings aren't compared with this one's.)
    const earlier = duty('2026-01-04T22:00Z', '2026-01-05T02:00Z', [3.0], { tailNumber: 'N999ZZ' })
    const { onSubmit, save } = add(form([3.0, 2.5]), earlier)
    expect(screen.getByText('Over the flight time limit by 0h 30m. Required to save.')).toBeTruthy()
    save()
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByText('Enter the reason for the exceedance.')).toBeTruthy()
  })
})

// Sanity check (added 2026-11-17): a duty entry over 14 h, Part 91 or 135, is saved only
// after the user confirms its Show and Release times.
describe('Duty entry over 14 hours', () => {
  const confirm = () => fireEvent.click(screen.getByRole('button', { name: 'Times are correct — Save' }))
  const part91 = (s: DutyFormState): DutyFormState => ({ ...s, legs: s.legs.map(l => ({ ...l, part91: true })) })

  it('a Part 91 duty a week long asks first, then saves on confirm', () => {
    const { onSubmit, save } = add(part91(form([1.0, 1.0], { showDate: '2026-11-10', relDate: '2026-11-17' })))
    save()
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByText(/This duty entry is 180h 00m long, from Show 11\/10 07:00Z to Release 11\/17 19:00Z/)).toBeTruthy()
    confirm()
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it('exactly 14 h saves without asking', () => {
    const { onSubmit, save } = add(form([1.0, 1.0], { showTime: '05:00' }))
    save()
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it('changing the times after confirming asks again', () => {
    const { onSubmit, save } = add(part91(form([1.0, 1.0], { relDate: '2026-01-06', reason: '' })))
    save()
    fireEvent.click(screen.getByRole('button', { name: 'Fix times' }))
    expect(screen.queryByRole('button', { name: 'Times are correct — Save' })).toBeNull()
    save()
    confirm()
    expect(onSubmit).toHaveBeenCalledTimes(1)
    // 36 h → 37 h: a new span to confirm.
    const time = screen.getAllByDisplayValue('19:00')[0]
    fireEvent.change(time, { target: { value: '20:00' } })
    save()
    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(screen.getByText(/This duty entry is 37h 00m long/)).toBeTruthy()
  })

  it('editing a long duty without changing Show or Release does not ask', () => {
    const legs = duty('2026-01-05T07:00Z', '2026-01-06T07:00Z', [1.0], { part91: true })
    const onSubmit = vi.fn()
    const state = part91(form([1.0, 0], { relDate: '2026-01-06', relTime: '07:00' }))
    render(<DutyForm initial={{ ...state, legs: [{ ...state.legs[0], id: legs[0].id, offHobbs: legs[0].offBlocks, onHobbs: legs[0].onBlocks }] }}
      entries={legs} tz="UTC" editing={legs} onSubmit={onSubmit} onCancel={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }))
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })
})

// Invoice note (added 2026-12-03): free text for the pilot's invoice tool, required while
// ticked, saved trimmed on one line on every leg of the duty, and left out when not ticked.
describe('Invoice note on the duty form', () => {
  const tick = () => fireEvent.click(screen.getByRole('checkbox', { name: /Invoice note/ }))
  const savedNotes = (onSubmit: ReturnType<typeof vi.fn>) =>
    (onSubmit.mock.calls.at(-1)![0] as Entry[]).map(l => ('invoiceNote' in l ? l.invoiceNote : 'absent'))

  it('ticked and blank: not saved until a note is entered, then saved on every leg', () => {
    const { onSubmit, save } = add(form([2.0, 2.0]))
    expect(screen.queryByLabelText('Invoice note', { selector: 'input' })).toBeNull()
    tick()
    fireEvent.change(screen.getByLabelText('Invoice note', { selector: 'input' }), { target: { value: '   ' } })
    save()
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByText('Enter the invoice note, or untick Invoice note.')).toBeTruthy()

    fireEvent.change(screen.getByLabelText('Invoice note', { selector: 'input' }), { target: { value: '  XYZ, ferry ' } })
    save()
    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(savedNotes(onSubmit)).toEqual(['XYZ, ferry', 'XYZ, ferry'])
  })

  it('kept to one line of at most 200 characters', () => {
    const { onSubmit, save } = add(form([2.0, 2.0], { invoiceOn: true, invoiceNote: ' XYZ,\r\nferry ' + 'x'.repeat(300) }))
    save()
    const [note] = savedNotes(onSubmit)
    expect(note).toMatch(/^XYZ, ferry x+$/)
    expect(note).toHaveLength(200)
  })

  it('not ticked: no invoiceNote field at all, even with text left in the draft', () => {
    const { onSubmit, save } = add(form([2.0, 2.0], { invoiceNote: 'XYZ' }))
    save()
    expect(savedNotes(onSubmit)).toEqual(['absent', 'absent'])
  })

  it('editing a duty with a note shows it ticked and filled in; unticking removes it from every leg', () => {
    const legs = duty('2026-01-05T07:00Z', '2026-01-05T19:00Z', [1.0, 1.5], { tailNumber: 'N135AB', entity: 'ACME', invoiceNote: 'XYZ' })
    const onSave = vi.fn()
    render(<EditDutyDialog legs={legs} entries={legs} tz="UTC" onSave={onSave} onClose={() => {}} />)
    expect(screen.getByRole('checkbox', { name: /Invoice note/ }).getAttribute('aria-checked')).toBe('true')
    expect((screen.getByLabelText('Invoice note', { selector: 'input' }) as HTMLInputElement).value).toBe('XYZ')

    tick()
    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }))
    expect(savedNotes(onSave)).toEqual(['absent', 'absent'])
  })
})
