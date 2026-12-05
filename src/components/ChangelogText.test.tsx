// @vitest-environment jsdom
// What's new formatting (added 2026-12-05): bold titles, sub-items, italics and
// code show formatted, and odd text in the changelog never breaks the dialog.
import { describe, it, expect, afterEach } from 'vitest'
import { render, cleanup } from '@testing-library/react'
import ChangelogText from '@/components/ChangelogText'
import changelogRaw from '../../CHANGELOG.md?raw'

afterEach(cleanup)

const show = (text: string) => render(<ChangelogText text={text} />).container

describe('What\'s new formatting', () => {
  it('shows headings, items, sub-items, bold, italic and code', () => {
    const c = show([
      '# Changelog',
      '',
      '## 2026-01-05',
      '',
      '### Fixed',
      '- **Mixed days** — the check is *within* the window, see `monthStartMs()`.',
      '  - First sub-point.',
      '  - Second sub-point with **Same duty** in it.',
      '- **Second item**',
    ].join('\n'))
    expect(c.querySelector('h2')?.textContent).toBe('2026-01-05')
    expect(c.querySelector('h3')?.textContent).toBe('Fixed')
    expect(c.textContent).not.toContain('Changelog')                  // the "# " title is left out
    const items = c.querySelectorAll(':scope > div > ul > li')
    expect(items).toHaveLength(2)
    expect(items[0].querySelector('strong')?.textContent).toBe('Mixed days')
    expect(items[0].querySelector('em')?.textContent).toBe('within')
    expect(items[0].querySelector('code')?.textContent).toBe('monthStartMs()')
    const subs = items[0].querySelectorAll('ul > li')
    expect(subs).toHaveLength(2)
    expect(subs[1].querySelector('strong')?.textContent).toBe('Same duty')
    expect(c.textContent).not.toMatch(/\*|`/)                         // no raw marks left
  })

  it('formats italics and code inside a bold title', () => {
    const c = show('- **Rest must fall *within* the window, via `lookBack()`** — more.')
    const b = c.querySelector('strong')!
    expect(b.querySelector('em')?.textContent).toBe('within')
    expect(b.querySelector('code')?.textContent).toBe('lookBack()')
  })

  it('leaves code contents exactly as typed', () => {
    const c = show('- uses `step={300}` and `<input type="time">` and `**not bold**`')
    const codes = [...c.querySelectorAll('code')].map(e => e.textContent)
    expect(codes).toEqual(['step={300}', '<input type="time">', '**not bold**'])
    expect(c.querySelector('input')).toBeNull()                      // shown as text, not made into a box
    expect(c.querySelector('strong')).toBeNull()
  })

  it('never turns changelog text into page code', () => {
    const c = show('- **<img src=x onerror="alert(1)">** and <script>alert(1)</script>')
    expect(c.querySelector('img')).toBeNull()
    expect(c.querySelector('script')).toBeNull()
    expect(c.textContent).toContain('<script>alert(1)</script>')
  })

  it('keeps stray and unmatched marks as plain text', () => {
    const c = show('- 2 * 3 * 4 is not italic, ** alone is not bold, nor is `this')
    expect(c.querySelector('em, strong, code')).toBeNull()
    expect(c.textContent).toBe('2 * 3 * 4 is not italic, ** alone is not bold, nor is `this')
  })

  it('shows a sub-item with no item above it as an item of its own', () => {
    const c = show('### Added\n  - Orphan point')
    expect(c.querySelectorAll('li')).toHaveLength(1)
    expect(c.querySelector('li')?.textContent).toBe('Orphan point')
  })

  it('handles an empty changelog, Windows line ends and plain lines', () => {
    expect(show('').textContent).toBe('')
    const c = show('## 2026-01-05\r\n- One\r\n  - Sub\r\nA plain **note** line.')
    expect(c.querySelector('h2')?.textContent).toBe('2026-01-05')
    expect(c.querySelector('li li')?.textContent).toBe('Sub')
    expect(c.querySelector('p strong')?.textContent).toBe('note')
  })

  it('shows the real changelog with no raw bold, italic or sub-item marks', () => {
    const c = show(changelogRaw)
    expect(c.querySelectorAll('strong').length).toBeGreaterThan(100)
    expect(c.querySelectorAll('li li').length).toBeGreaterThan(5)
    // Outside code, no ** or leading "- " should survive.
    const outsideCode = [...c.querySelectorAll('li, p')].map(e => {
      const copy = e.cloneNode(true) as HTMLElement
      copy.querySelectorAll('code, ul').forEach(x => x.remove())
      return copy.textContent ?? ''
    })
    expect(outsideCode.filter(t => t.includes('**'))).toEqual([])
    expect(outsideCode.filter(t => /^\s*- /.test(t))).toEqual([])
  })
})
