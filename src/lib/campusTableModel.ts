export type CampusRecord = Record<string, unknown> & { id: string }

export const WEEKDAYS_FR = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'] as const
export const LEVEL_ORDER = ['L1', 'L2', 'L3', 'M1', 'M2', 'D1', 'D2', 'D3'] as const

const DAY_NAMES = [...WEEKDAYS_FR, 'Dimanche']
const DAY_ICS: Record<string, string> = { Lundi: 'MO', Mardi: 'TU', Mercredi: 'WE', Jeudi: 'TH', Vendredi: 'FR', Samedi: 'SA', Dimanche: 'SU' }
const text = (value: unknown) => value == null ? '' : String(value).trim()

export function parseTimeToMinutes(raw: unknown): number {
  const value = text(raw)
  const match = value.match(/(?:^|\b)(\d{1,2})\s*(?::|h|H|\.)\s*(\d{2})(?:\b|$)/)
  if (!match) return 9999
  const hours = Number(match[1]); const minutes = Number(match[2])
  return hours <= 23 && minutes <= 59 ? hours * 60 + minutes : 9999
}

function times(row: CampusRecord): { startsAt: string; endsAt: string } {
  const start = text(row.startsAt) || text(row.startTime)
  const end = text(row.endsAt) || text(row.endTime)
  if (start && end) return { startsAt: start, endsAt: end }
  const range = text(row.timeRange).replace(/[–—]/g, '-')
  const match = range.match(/(\d{1,2}\s*(?::|h|H|\.)\s*\d{2})\s*(?:-|à|to)\s*(\d{1,2}\s*(?::|h|H|\.)\s*\d{2})/i)
  return { startsAt: start || match?.[1] || '', endsAt: end || match?.[2] || '' }
}

export function getScheduleSlotKey(row: CampusRecord) {
  const { startsAt, endsAt } = times(row)
  const label = startsAt && endsAt ? `${startsAt}–${endsAt}` : text(row.timeRange) || 'Horaire à confirmer'
  return { key: `${startsAt || label}|${endsAt}`, label, startsAt, endsAt, startMinutes: parseTimeToMinutes(startsAt || label) }
}

function dayName(row: CampusRecord): string {
  const raw = row.day ?? row.weekday
  if (typeof raw === 'number' || /^\d+$/.test(text(raw))) {
    const n = Number(raw)
    return DAY_NAMES[n >= 1 && n <= 7 ? n - 1 : n] || text(raw)
  }
  const normalized = text(raw).toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  return DAY_NAMES.find((day) => day.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '') === normalized) || (normalized.startsWith('dim') ? 'Dimanche' : text(raw))
}

const fr = new Intl.Collator('fr', { numeric: true, sensitivity: 'base' })
export function buildWeeklyMatrix(rows: CampusRecord[]) {
  const days = [...WEEKDAYS_FR, ...(rows.some((row) => dayName(row) === 'Dimanche') ? ['Dimanche'] : [])]
  const slotsByKey = new Map<string, ReturnType<typeof getScheduleSlotKey>>()
  const cells: Record<string, Record<string, CampusRecord[]>> = {}
  for (const row of rows) {
    const day = dayName(row)
    if (!days.includes(day)) continue
    const slot = getScheduleSlotKey(row)
    slotsByKey.set(slot.key, slot)
    ;(cells[day] ||= {})[slot.key] ||= []
    cells[day][slot.key].push(row)
  }
  for (const day of days) for (const entries of Object.values(cells[day] || {})) entries.sort((a, b) => fr.compare(text(a.courseCode || a.title), text(b.courseCode || b.title)) || fr.compare(text(a.type), text(b.type)))
  const slots = [...slotsByKey.values()].sort((a, b) => a.startMinutes - b.startMinutes || fr.compare(a.key, b.key))
  return { days, slots, cells }
}

export function computeScheduleStats(rows: CampusRecord[]) {
  let minutes = 0
  for (const row of rows) {
    const slot = getScheduleSlotKey(row)
    const end = parseTimeToMinutes(slot.endsAt)
    if (slot.startMinutes !== 9999 && end !== 9999 && end > slot.startMinutes) minutes += end - slot.startMinutes
  }
  const courses = new Set(rows.map((r) => text(r.courseCode) || text(r.courseName || r.title)).filter(Boolean))
  const rooms = new Set(rows.map((r) => text(r.classroom)).filter(Boolean))
  const editions = [...new Set(rows.map((r) => {
    const year = text(r.academicYear); const semester = text(r.semester)
    return year && semester ? `${year} · ${/^s/i.test(semester) ? semester.toUpperCase() : `S${semester}`}` : year || (semester ? `Semestre ${semester}` : '')
  }).filter(Boolean))].sort(fr.compare)
  return { totalSessions: rows.length, totalHours: Math.round(minutes / 60 * 10) / 10, uniqueCourses: courses.size, uniqueRooms: rooms.size, editions }
}

function weekdayOrder(row: CampusRecord) { const i = DAY_NAMES.indexOf(dayName(row)); return i < 0 ? 99 : i }
function rowCodeTitle(row: CampusRecord) { return text(row.courseCode || row.code || row.title || row.name) }
function scheduleCompare(a: CampusRecord, b: CampusRecord) {
  const dayDifference = weekdayOrder(a) - weekdayOrder(b)
  const aMinutes = getScheduleSlotKey(a).startMinutes
  const bMinutes = getScheduleSlotKey(b).startMinutes
  const timeDifference = aMinutes - bMinutes
  if (dayDifference || timeDifference) return dayDifference || timeDifference
  if (weekdayOrder(a) === 99 && aMinutes === 9999) return fr.compare(rowCodeTitle(a), rowCodeTitle(b))
  return fr.compare(rowCodeTitle(a), rowCodeTitle(b))
}
const COMPOSITE_SORT_KEYS = new Set(['facultyId', 'programId', 'academicYear', 'courseCode', 'code', 'courseName', 'name', 'classroom', 'type', 'day', 'timeRange', 'kind', 'building', 'capacity', 'status'])
function sortValue(row: CampusRecord, key: string): unknown {
  if (key === 'facultyId') return row.facultyId ?? row.faculty
  if (key === 'programId') return row.programId ?? row.program
  if (key === 'courseCode') return row.courseCode ?? row.code
  if (key === 'courseName') return row.courseName ?? row.name ?? row.title
  if (key === 'day') return row.day ?? row.weekday
  if (key === 'timeRange') return row.timeRange ?? `${text(row.startsAt || row.startTime)} ${text(row.endsAt || row.endTime)}`
  return row[key]
}
export function sortCampusRows(rows: CampusRecord[], sortKey: string, direction: 'asc' | 'desc'): CampusRecord[] {
  const sign = direction === 'asc' ? 1 : -1
  const ordered = [...rows]
  ordered.sort((a, b) => {
    if (sortKey !== 'default' && sortKey !== 'schedule') {
      const valueA = COMPOSITE_SORT_KEYS.has(sortKey) ? sortValue(a, sortKey) : a[sortKey]
      const valueB = COMPOSITE_SORT_KEYS.has(sortKey) ? sortValue(b, sortKey) : b[sortKey]
      const missingA = valueA == null || valueA === ''
      const missingB = valueB == null || valueB === ''
      if (missingA || missingB) return missingA === missingB ? 0 : missingA ? 1 : -1
      if (sortKey === 'level') {
        const ai = LEVEL_ORDER.indexOf(text(a.level) as typeof LEVEL_ORDER[number])
        const bi = LEVEL_ORDER.indexOf(text(b.level) as typeof LEVEL_ORDER[number])
        return ((ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi)) * sign
      }
      if (['capacity', 'weekday', 'semester', 'credits', 'score', 'grade', 'amount'].includes(sortKey)) {
        return (Number(valueA) - Number(valueB)) * sign
      }
      return fr.compare(text(valueA), text(valueB)) * sign
    }
    if (sortKey === 'default' || sortKey === 'schedule') return scheduleCompare(a, b) * sign
    const av = a[sortKey]; const bv = b[sortKey]
    const ae = av == null || av === ''; const be = bv == null || bv === ''
    if (ae || be) return ae === be ? 0 : ae ? 1 : -1
    let result = 0
    if (sortKey === 'level') result = LEVEL_ORDER.indexOf(text(av) as typeof LEVEL_ORDER[number]) - LEVEL_ORDER.indexOf(text(bv) as typeof LEVEL_ORDER[number])
    else if (['capacity', 'weekday', 'semester', 'credits', 'score', 'grade', 'amount'].includes(sortKey)) result = Number(av) - Number(bv)
    else result = fr.compare(text(av), text(bv))
    return (Number.isNaN(result) ? fr.compare(text(av), text(bv)) : result) * sign
  })
  return ordered
}

export function paginateRows<T>(rows: T[], page: number, pageSize: number) {
  const safeSize = Math.max(1, Math.floor(pageSize) || 1)
  const totalItems = rows.length; const totalPages = Math.ceil(totalItems / safeSize)
  const safePage = totalPages ? Math.min(Math.max(1, Math.floor(page) || 1), totalPages) : 1
  const startIndex = totalItems ? (safePage - 1) * safeSize : 0
  const endIndex = Math.min(startIndex + safeSize, totalItems)
  return { items: rows.slice(startIndex, endIndex), totalItems, totalPages, safePage, startIndex, endIndex }
}

function formatValue(value: unknown): string {
  if (value == null || value === '') return ''
  if (typeof value === 'boolean') return value ? 'Oui' : 'Non'
  if (typeof value === 'object') {
    const maybe = value as { toDate?: () => Date }
    if (typeof maybe.toDate === 'function') return maybe.toDate().toISOString()
    if (value instanceof Date) return value.toISOString()
    return JSON.stringify(value) || ''
  }
  return String(value)
}
const csvCell = (value: string) => /[",\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value
export function buildCsv(headers: Array<{ key: string; label: string }>, rows: CampusRecord[]): string {
  return `\uFEFF${[headers.map((h) => csvCell(h.label)).join(','), ...rows.map((row) => headers.map((h) => csvCell(formatValue(row[h.key]))).join(','))].join('\r\n')}`
}

function icsEscape(value: string) { return value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;') }
function icsDate(day: string, time: string) {
  const monday = new Date(Date.UTC(2026, 0, 5)); const index = Math.max(0, DAY_NAMES.indexOf(day)); monday.setUTCDate(monday.getUTCDate() + index)
  const hhmm = time.match(/(\d{1,2})\s*(?::|h|H|\.)\s*(\d{2})/)
  if (!hhmm) return ''
  return `${monday.getUTCFullYear()}${String(monday.getUTCMonth() + 1).padStart(2, '0')}${String(monday.getUTCDate()).padStart(2, '0')}T${hhmm[1].padStart(2, '0')}${hhmm[2]}00`
}
export function buildScheduleIcs(rows: CampusRecord[], calendarName = 'UniFlow — Emploi du temps'): string {
  const events = rows.map((row, i) => {
    const day = dayName(row); const slot = getScheduleSlotKey(row); const start = icsDate(day, slot.startsAt); const end = icsDate(day, slot.endsAt)
    if (!start || !end || !DAY_ICS[day]) return ''
    const teachers = Array.isArray(row.teachers) ? row.teachers.map(text).join(', ') : text(row.teachers)
    const description = [`Enseignant(s) : ${teachers}`, `Faculté : ${text(row.faculty) || text(row.facultyId)}`, `Filière : ${text(row.program) || text(row.programId)}`, `Niveau : ${text(row.level)}`].filter((x) => !x.endsWith(': ')).join('\n')
    const uid = `${text(row.id) || i}@uniflow-campus`
    return ['BEGIN:VEVENT', `UID:${icsEscape(uid)}`, `DTSTAMP:20260101T000000Z`, `DTSTART:${start}`, `DTEND:${end}`, `RRULE:FREQ=WEEKLY;BYDAY=${DAY_ICS[day]}`, `SUMMARY:${icsEscape([text(row.courseCode), text(row.courseName || row.title), text(row.type)].filter(Boolean).join(' — '))}`, `LOCATION:${icsEscape(text(row.classroom))}`, `DESCRIPTION:${icsEscape(description)}`, 'END:VEVENT'].join('\r\n')
  }).filter(Boolean)
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//UniFlow//Campus Schedule//FR', 'CALSCALE:GREGORIAN', `X-WR-CALNAME:${icsEscape(calendarName)}`, ...events, 'END:VCALENDAR', ''].join('\r\n')
}
