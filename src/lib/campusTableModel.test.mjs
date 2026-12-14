import test from 'node:test'
import assert from 'node:assert/strict'
import { buildCsv, buildScheduleIcs, buildWeeklyMatrix, computeScheduleStats, paginateRows, sortCampusRows } from './campusTableModel.ts'

const rows = [
  { id: 'fs1', day: 'Lundi', timeRange: '07:30 - 09:30', courseCode: 'INF101', classroom: 'A1', academicYear: '2026-2027', semester: 1, level: 'L1', capacity: 30, courseName: 'Fondamentaux' },
  { id: 'ict1', day: 'Mardi', startsAt: '08:00', endsAt: '11:00', courseCode: 'ICT4D01', courseName: 'Design, with care', classroom: 'ICT' },
  { id: 'ict2', day: 'Mardi', timeRange: '11:30–14:30', courseCode: 'ICT4D02', courseName: 'Second', classroom: 'ICT' },
  { id: 'ict3', day: 'Mardi', timeRange: '15:00 à 18:00', courseCode: 'ICT4D03', courseName: 'Third', classroom: 'ICT' },
  { id: 'enr1', day: 'Samedi', startsAt: '18:00', endsAt: '20:00', courseCode: 'ENR01', courseName: 'Evening', classroom: 'E1' },
  { id: 'sigl1', day: 'Samedi', timeRange: '20h00-22h00', courseCode: 'SIGL01', courseName: 'Night', classroom: 'S1' },
]

test('dynamic slots retain FS, ICT4D and evening Saturday sessions', () => {
  const matrix = buildWeeklyMatrix(rows)
  assert.equal(matrix.slots.length, 6)
  assert.equal(Object.values(matrix.cells).flatMap((day) => Object.values(day)).flat().length, rows.length)
  assert.ok(matrix.slots.some((slot) => slot.label === '08:00–11:00'))
  assert.ok(matrix.slots.some((slot) => slot.label === '20h00–22h00'))
})

test('schedule stats aggregate hours, courses, rooms and editions', () => {
  assert.deepEqual(computeScheduleStats(rows), { totalSessions: 6, totalHours: 15, uniqueCourses: 6, uniqueRooms: 4, editions: ['2026-2027 · S1'] })
})

test('sorting supports direction, numeric capacity, LMD level and schedule order', () => {
  assert.deepEqual(sortCampusRows(rows, 'capacity', 'asc').map((r) => r.capacity), [30, undefined, undefined, undefined, undefined, undefined])
  assert.equal(sortCampusRows(rows, 'capacity', 'desc')[0].capacity, 30)
  assert.deepEqual(sortCampusRows([{ id: 'm', level: 'M1' }, { id: 'l', level: 'L1' }], 'level', 'asc').map((r) => r.level), ['L1', 'M1'])
  assert.equal(sortCampusRows(rows, 'schedule', 'asc')[0].id, 'fs1')
})

test('pagination clamps page values', () => {
  assert.deepEqual(paginateRows([1, 2, 3], 90, 2), { items: [3], totalItems: 3, totalPages: 2, safePage: 2, startIndex: 2, endIndex: 3 })
})

test('CSV uses BOM and RFC-4180 quoting', () => {
  const csv = buildCsv([{ key: 'name', label: 'Nom' }, { key: 'flag', label: 'Actif' }], [{ id: 'x', name: 'Design, with "care"\nnow', flag: true }])
  assert.ok(csv.startsWith('\uFEFFNom,Actif\r\n'))
  assert.ok(csv.includes('"Design, with ""care""\nnow",Oui'))
})

test('ICS emits valid calendar and weekly recurrence', () => {
  const ics = buildScheduleIcs(rows.slice(0, 1))
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n'))
  assert.ok(ics.includes('BEGIN:VEVENT'))
  assert.ok(ics.includes('RRULE:FREQ=WEEKLY;BYDAY=MO'))
  assert.ok(ics.endsWith('END:VCALENDAR\r\n'))
})
