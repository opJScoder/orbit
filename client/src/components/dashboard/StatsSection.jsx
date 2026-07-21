
import { TrendingUp, Award, CalendarClock, BookOpen } from 'lucide-react'
import GaugeCard from './GaugeCard.jsx'

export default function StatsSection({ student, subjects }) {
  const avgGrade = subjects.length
    ? (subjects.reduce((sum, s) => sum + s.gradePoint, 0) / subjects.length).toFixed(1)
    : '—'

  return (
    <section id="stats" className="mx-auto max-w-6xl px-6 py-6">
      <SectionHeading eyebrow="Live instruments" title="Where your numbers stand" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <GaugeCard
          icon={TrendingUp}
          label="SPI"
          value={student.spi.toFixed(2)}
          helper="Semester Performance Index, this term."
          color="var(--color-accent)"
        />
        <GaugeCard
          icon={Award}
          label="CPI"
          value={student.cpi.toFixed(2)}
          helper="Cumulative, across every semester so far."
          color="var(--color-glow)"
        />
        <GaugeCard
          icon={CalendarClock}
          label="Semester"
          value={student.semester}
          max={8}
          suffix="/8"
          helper="Estimated from your enrollment year."
          color="var(--color-accent-soft)"
        />
        <GaugeCard
          icon={BookOpen}
          label="Modules"
          value={avgGrade}
          helper={`${subjects.length} active subjects this term.`}
          color="var(--color-warm)"
        />
      </div>
    </section>
  )
}

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8">
      <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent-soft">{eyebrow}</span>
      <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-1.5 max-w-lg text-sm text-muted">{subtitle}</p>}
    </div>
  )
}
