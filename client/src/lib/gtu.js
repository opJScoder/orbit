// Lightweight helpers for GTU-style student data.
// GTU enrollment numbers are 12 digits: YY + college(3) + branch(2) + serial(5)

export function isValidEnrollment(value) {
  return /^\d{12}$/.test(value.trim())
}

export function isValidScore(value) {
  if (value.trim() === '') return false
  const n = Number(value)
  return !Number.isNaN(n) && n >= 0 && n <= 10
}

export function admissionYearFrom(enrollment) {
  const yy = enrollment.slice(0, 2)
  const n = Number(yy)
  if (Number.isNaN(n)) return null
  // Treat as 2000s admission year
  return 2000 + n
}

export function branchCodeFrom(enrollment) {
  return enrollment.slice(5, 7)
}

// Rough current-semester estimate assuming an ~August intake, two semesters/year.
export function estimateSemester(admissionYear, now = new Date()) {
  if (!admissionYear) return null
  const intake = new Date(admissionYear, 6, 1) // 1 Jul
  const monthsElapsed = (now.getFullYear() - intake.getFullYear()) * 12 + (now.getMonth() - intake.getMonth())
  const sem = Math.floor(monthsElapsed / 6) + 1
  return Math.min(Math.max(sem, 1), 8)
}

export function standingFromCpi(cpi) {
  if (cpi >= 9) return { label: 'Distinction track', tone: 'glow' }
  if (cpi >= 8) return { label: 'First class, comfortably', tone: 'accent' }
  if (cpi >= 7) return { label: 'Solid & steady', tone: 'accent' }
  if (cpi >= 6) return { label: 'Passing, room to climb', tone: 'warm' }
  return { label: 'Focus semester ahead', tone: 'warm' }
}

export function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('')
}
