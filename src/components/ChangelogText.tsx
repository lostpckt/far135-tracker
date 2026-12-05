import type { ReactNode } from 'react'

// Shows CHANGELOG.md in the What's new dialog. It reads only the few pieces of
// Markdown the changelog uses: "## date" and "### section" headings, "- " items,
// "  - " sub-items, **bold**, *italic* and `code`. Text is always shown as text,
// never as page code, so nothing in the file can run in the app.

type Item = { text: string; sub: string[] }
type Block =
  | { kind: 'h2' | 'h3' | 'p'; text: string }
  | { kind: 'list'; items: Item[] }

function parse(raw: string): Block[] {
  const blocks: Block[] = []
  let list: Item[] | null = null
  for (const line of raw.split(/\r?\n/)) {
    const sub = /^\s+- (.*)$/.exec(line)
    const top = /^- (.*)$/.exec(line)
    if (top || sub) {
      if (!list) { list = []; blocks.push({ kind: 'list', items: list }) }
      const text = (top ?? sub)![1]
      // A sub-item with no item above it is shown as an item of its own.
      if (sub && list.length > 0) list[list.length - 1].sub.push(text)
      else list.push({ text, sub: [] })
      continue
    }
    list = null
    if (line.startsWith('# ') || line.trim() === '') continue
    if (line.startsWith('### ')) blocks.push({ kind: 'h3', text: line.slice(4) })
    else if (line.startsWith('## ')) blocks.push({ kind: 'h2', text: line.slice(3) })
    else blocks.push({ kind: 'p', text: line })
  }
  return blocks
}

// `code` first so its contents stay as typed; then **bold** (which may hold
// italics or code); then *italic*, which must hug its text so "2 * 3" stays as is.
const INLINE = /`([^`]+)`|\*\*(.+?)\*\*|\*([^*\s](?:[^*]*[^*\s])?)\*/g

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const k = m.index
    if (m[1] !== undefined) out.push(<code key={k} className="font-mono text-[0.85em] rounded bg-slate-100 dark:bg-slate-800 px-1">{m[1]}</code>)
    else if (m[2] !== undefined) out.push(<strong key={k} className="font-semibold text-slate-800 dark:text-slate-100">{inline(m[2])}</strong>)
    else out.push(<em key={k}>{m[3]}</em>)
    last = k + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

const TEXT = 'text-sm text-slate-600 dark:text-slate-300 leading-snug'

export default function ChangelogText({ text }: { text: string }) {
  return (
    <div className="[overflow-wrap:anywhere]">
      {parse(text).map((b, i) => {
        if (b.kind !== 'list') {
          if (b.kind === 'h2') return <h2 key={i} className="text-sm font-bold text-slate-800 dark:text-slate-100 mt-5 first:mt-0 pb-1 border-b border-slate-200 dark:border-slate-700">{b.text}</h2>
          if (b.kind === 'h3') return <h3 key={i} className="text-[0.68rem] font-bold uppercase tracking-widest text-slate-400 mt-3 mb-1">{b.text}</h3>
          return <p key={i} className={TEXT}>{inline(b.text)}</p>
        }
        return (
          <ul key={i} className={`list-disc pl-5 space-y-1.5 ${TEXT}`}>
            {b.items.map((item, j) => (
              <li key={j}>
                {inline(item.text)}
                {item.sub.length > 0 && (
                  <ul className="list-[circle] pl-5 mt-1 space-y-1">
                    {item.sub.map((s, n) => <li key={n}>{inline(s)}</li>)}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        )
      })}
    </div>
  )
}
