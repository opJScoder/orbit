
import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Radar } from 'lucide-react'
import { standingFromCpi } from '../../lib/gtu.js'

const IDBeacon = lazy(() => import('../three/IDBeacon.jsx'))

export default function Hero({ student }) {
  const standing = standingFromCpi(student.cpi)
  const firstName = (student.name ?? "Student").split(" ")[0]
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <section id="hero" className="relative mx-auto max-w-6xl px-8 pt-32 ">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-accent-soft ">
            <Radar size={14} className="animate-pulse-soft" />
            {greeting} · Semester {student.semester} active
          </div>
          <h1 className="text-glow font-display text-4xl font-bold leading-[1.1] sm:text-5xl">
            Welcome back, <span className="text-accent-soft">{firstName}</span>.
          </h1>
          <p className="mt-4 max-w-lg text-muted">
            Your console is calibrated. Here's where you stand this semester —
            SPI, CPI, live modules and the trend line behind them.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <FactPill label="Enrollment" value={student.enrollment} mono />
            <FactPill label="Standing" value={standing.label} />
            <FactPill label="Semester" value={`${student.semester} / 8`} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          data-scroll
          data-scroll-speed="1.2"
          className="relative mx-auto h-50 w-50  flex justify-center"
        >
          <Suspense fallback={<div className="h-full w-full animate-pulse-soft rounded-full bg-accent-dim/40" />}>
            <IDBeacon chargeLevel={4} />
          </Suspense>
        </motion.div>
      </div>
    </section>
  )
}

function FactPill({ label, value, mono }) {
  return (
    <div className="hud-corners panel flex items-center gap-2.5 rounded-xl px-4 py-2.5 transition-all duration-300 hover:-translate-y-0.5">
      <span className="font-mono text-[10px] uppercase tracking-widest text-faint">{label}</span>
      <span className={`text-sm text-text ${mono ? 'font-mono tracking-wide' : 'font-medium'}`}>{value}</span>
    </div>
  )
}
