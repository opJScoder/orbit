const SUBJECT_POOLS = {
  '09': ['Data Structures', 'Operating Systems', 'Database Management', 'Computer Networks', 'Software Engineering', 'Web Technologies'],
  '19': ['Data Structures', 'Cloud Computing', 'Information Security', 'Computer Networks', 'Software Engineering', 'Mobile App Dev'],
  '06': ['Signals & Systems', 'Analog Electronics', 'Digital Communication', 'Microprocessors', 'Control Systems', 'VLSI Design'],
  '05': ['Thermodynamics', 'Fluid Mechanics', 'Machine Design', 'Manufacturing Tech', 'Heat Transfer', 'CAD/CAM'],
  default: ['Engineering Mathematics', 'Data Structures', 'Digital Electronics', 'Applied Mechanics', 'Technical Communication', 'Environmental Science'],
}

function seededRandom(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function hashString(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i)
    h |= 0
  }
  return Math.abs(h) || 1
}

export function generateSubjects(branchCode, spi, seedKey) {
  const pool = SUBJECT_POOLS[branchCode] ?? SUBJECT_POOLS.default
  const rand = seededRandom(hashString(seedKey || 'gtu') + Math.round(spi * 100))
  return pool.map((name, i) => {
    const wobble = (rand() - 0.5) * 1.6
    const gradePoint = Math.min(10, Math.max(4, Math.round((spi + wobble) * 10) / 10))
    const credits = [3, 4, 4, 3, 4, 2][i % 6]
    return {
      id: `${i}-${name}`,
      name,
      credits,
      gradePoint,
      grade: gradeLetter(gradePoint),
    }
  })
}

function gradeLetter(gp) {
  if (gp >= 9) return 'AA'
  if (gp >= 8) return 'AB'
  if (gp >= 7) return 'BB'
  if (gp >= 6) return 'BC'
  if (gp >= 5) return 'CC'
  return 'CD'
}

export function generateTrend(currentSemester, spi, cpi) {
  const semCount = Math.max(1, Math.min(8, currentSemester))
  const rand = seededRandom(Math.round(spi * 97) + Math.round(cpi * 61) + semCount)
  const points = []
  let running = cpi - (rand() - 0.5) * 0.6
  for (let i = 1; i < semCount; i++) {
    const drift = (rand() - 0.5) * 1.1
    const value = Math.min(10, Math.max(4.5, Number((cpi + drift - (semCount - i) * 0.05).toFixed(2))))
    points.push({ semester: `S${i}`, spi: value })
  }
  points.push({ semester: `S${semCount}`, spi: Number(spi.toFixed(2)) })
  return points
}
