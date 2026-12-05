import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog'
import ChangelogText from '@/components/ChangelogText'
import changelogRaw from '../../CHANGELOG.md?raw'

// The bundled copy is from the build that's currently running. When an update is
// waiting, the deployed CHANGELOG.md is newer, so fetch it on open and fall back
// to the bundled copy when offline or in dev (where the file isn't served).
async function fetchDeployedChangelog(): Promise<string | null> {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}CHANGELOG.md`, { cache: 'no-store' })
    if (!res.ok) return null
    const text = await res.text()
    // Guard against an HTML fallback page being served in place of a missing file.
    return text.startsWith('# Changelog') ? text : null
  } catch { return null }
}

// Opens from `children` (a trigger), or is controlled with `open` / `onOpenChange`.
export default function ChangelogModal({ children, open, onOpenChange }: {
  children?: React.ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const [text, setText] = useState(changelogRaw)

  useEffect(() => {
    if (open) fetchDeployedChangelog().then(t => { if (t) setText(t) })
  }, [open])

  function handleOpenChange(o: boolean) {
    if (o && open === undefined) fetchDeployedChangelog().then(t => { if (t) setText(t) })
    onOpenChange?.(o)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {children && <DialogTrigger asChild>{children}</DialogTrigger>}
      <DialogContent className="sm:max-w-lg max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Changelog</DialogTitle>
        </DialogHeader>
        <div className="overflow-y-auto flex-1 pr-1">
          <ChangelogText text={text} />
        </div>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  )
}
