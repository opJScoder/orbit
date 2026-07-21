import { motion } from 'framer-motion'

const R = 42
const CIRC = 2 * Math.PI * R

export default function GaugeCard({ icon: Icon, label, value, max = 10, suffix = '', helper, color = 'var(--color-accent)' }) {
  const pct = Math.max(0, Math.min(1, value / max))
  const offset = CIRC * (1 - pct)

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="panel panel-glow group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_50px_-20px_rgba(46,111,255,0.5)]"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
          {Icon && <Icon size={13} />}
          {label}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-4">
        <div className="relative h-24 w-24 shrink-0">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            <circle cx="50" cy="50" r={R} fill="none" stroke="var(--color-line)" strokeWidth="7" />
            <motion.circle
              cx="50"
              cy="50"
              r={R}
              fill="none"
              stroke={color}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={CIRC}
              initial={{ strokeDashoffset: CIRC }}
              whileInView={{ strokeDashoffset: offset }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="drop-shadow-[0_0_6px_rgba(46,111,255,0.55)] transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(46,111,255,0.85)]"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-xl font-semibold text-text">{value}{suffix}</span>
          </div>
        </div>
        <p className="text-sm leading-snug text-muted">{helper}</p>
      </div>
    </motion.div>
  )
}
