import { useMemo } from 'react'
import { useLocomotiveScroll } from '../../hooks/useLocomotiveScroll.js'
import { generateSubjects, generateTrend } from '../../data/mockAcademic.js'
import Navbar from './Navbar.jsx'
import Hero from './Hero.jsx'
import StatsSection from './StatsSection.jsx'
import TrendChart from './TrendChart.jsx'
import Achievements from './Achievements.jsx'
import Footer from './Footer.jsx'

export default function Dashboard({ student, onSignOut, onRecalibrate }) {
//  useLocomotiveScroll(true)

  const subjects = useMemo(
    () => generateSubjects(student.branch, student.spi, student.enrollment),
    [student.branch, student.spi, student.enrollment]
  )
  const trend = useMemo(
    () => generateTrend(student.semester, student.spi, student.cpi),
    [student.semester, student.spi, student.cpi]
  )

  return (
    <div className="relative min-h-screen bg-void text-text">
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-[0.15]" />
      <div className="pointer-events-none fixed inset-0 noise-veil" />

      <Navbar student={student} onSignOut={onSignOut} onRecalibrate={onRecalibrate} />

      <main className="relative z-10">
        <Hero student={student} />
        <StatsSection student={student} subjects={subjects} />
        <TrendChart data={trend} />
        <Achievements student={student} subjects={subjects} />
      </main>

      <Footer />
    </div>
  )
}
