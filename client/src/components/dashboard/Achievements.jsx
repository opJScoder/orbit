
import { motion } from 'framer-motion'
import { BadgeCheck, Sparkles, Trophy, Target, Rocket, GraduationCap, Layers } from 'lucide-react'
import { SectionHeading } from './StatsSection.jsx'

function buildBadges(student, subjects) {
  const badges = [
    { icon: BadgeCheck, title: 'Enrolled', desc: 'GTU enrollment verified.' },
  ]
  if (student.cpi >= 9 || student.spi >= 9) {
    badges.push({ icon: Sparkles, title: 'Distinction track', desc: 'CPI or SPI at 9.0 or above.' })
  } else if (student.cpi >= 7.5) {
    badges.push({ icon: Trophy, title: 'First class', desc: 'CPI holding above 7.5.' })
  }
  if (Math.abs(student.spi - student.cpi) < 0.3) {
    badges.push({ icon: Target, title: 'Consistent performer', desc: 'SPI tracks closely with CPI.' })
  }
  if (student.spi > student.cpi) {
    badges.push({ icon: Rocket, title: 'Trending up', desc: 'This semester beats your average.' })
  }
  if (student.semester >= 5) {
    badges.push({ icon: GraduationCap, title: 'Senior cohort', desc: `Semester ${student.semester} of 8.` })
  }
  if (subjects.length >= 5) {
    badges.push({ icon: Layers, title: 'Full course load', desc: `${subjects.length} active modules.` })
  }
  return badges
}

export default function Achievements({ student, subjects }) {
  const badges = buildBadges(student, subjects)

  return (
    <section id="achievements" className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading eyebrow="Recognition" title="Badges earned" subtitle="Computed live from your SPI, CPI and semester." />
      <div className="flex flex-wrap gap-4">
        {badges.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, delay: i * 0.07 }}
            className="panel panel-glow group flex w-full items-start gap-3 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-dim text-accent-soft transition-transform duration-300 group-hover:scale-110">
              <b.icon size={18} />
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold">{b.title}</h3>
              <p className="mt-0.5 text-xs text-muted">{b.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
