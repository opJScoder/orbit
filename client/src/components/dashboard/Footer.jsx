import { Satellite } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-6 pb-16 pt-8">
      <div className="flex flex-col items-center gap-3 border-t border-line-soft pt-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-2 text-sm text-muted">
          <Satellite size={14} className="text-accent-soft" />
          Orbit — a console for GTU students, not an official university product.
        </div>
        <p className="font-mono text-xs text-faint">Console synced just now</p>
      </div>
    </footer>
  )
}
