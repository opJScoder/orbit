import { useState } from 'react'
import { motion } from 'framer-motion'
import { Satellite, LogOut, RotateCcw, Menu, X } from 'lucide-react'
import { initials } from '../../lib/gtu.js'

const LINKS = [
  { href: '#hero', label: 'Overview' },
  { href: '#stats', label: 'Instruments' },
  { href: '#trend', label: 'Trend' },
  { href: '#achievements', label: 'Badges' },
]

export default function Navbar({ student, onSignOut, onRecalibrate }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <div className="panel mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 shadow-[0_10px_40px_-16px_rgba(0,0,0,0.6)] backdrop-blur-xl">
        <a href="#hero" data-scroll-to className="flex items-center gap-2 pr-2">
          <Satellite size={18} className="text-accent-soft" />
          <span className="font-display text-sm font-semibold tracking-wide">ORBIT</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-scroll-to
              className="rounded-lg px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-muted transition-all duration-300 hover:bg-panel-2 hover:text-accent-soft"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRecalibrate}
            title="Recalibrate profile"
            className="hidden items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 font-mono text-xs text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-soft hover:text-accent-soft sm:flex"
          >
            <RotateCcw size={13} /> Recalibrate
          </button>
          <button
            type="button"
            onClick={onSignOut}
            title="Sign out"
            className="flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 font-mono text-xs text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-danger hover:text-danger"
          >
            <LogOut size={13} />
            <span className="hidden sm:inline">Sign out</span>
          </button>

          {student.picture ? (
  <img
    src={student.picture}
    alt={student.name}
    className="h-8 w-8 rounded-full object-cover ring-1 ring-line"
  />
) : (
  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-dim font-mono text-xs font-semibold text-accent-soft ring-1 ring-line">
    {initials(student.name)}
  </div>
)}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-muted md:hidden"
          >
            {open ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="panel mx-auto mt-2 flex max-w-5xl flex-col gap-1 rounded-2xl p-3 md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-scroll-to
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:bg-panel-2 hover:text-accent-soft"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </motion.header>
  )
}
