#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import {
  UNIVERSITY,
  ACADEMIC_YEAR,
  SEMESTER,
  CLASSROOMS,
  TIMETABLES,
  DAYS,
  expandSession,
} from './data/fs-uy1-2026-2027.mjs'

const PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'uniflow-d79e0'
const DATABASE_ID = '(default)'
const COMMIT_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/${DATABASE_ID}/documents:commit`
const DOC_PREFIX = `projects/${PROJECT_ID}/databases/${DATABASE_ID}/documents`
const TERM = `${ACADEMIC_YEAR}-S${SEMESTER}`
const SOURCE = `UY1 Faculté des Sciences — ${ACADEMIC_YEAR} S${SEMESTER}`

// Aligne les codes de filières FS des scans avec ceux du catalogue UY1 (`src/lib/uy1Catalog.ts`)
const FS_PROGRAM_CODE_MAP = {
  MIB: 'MCB',
  GEO: 'STU',
}

const UY1_FACULTIES = [
  {
    id: 'fs',
    shortName: 'FS',
    name: 'Faculté des Sciences (FS)',
    hasPublishedTimetables: true,
    programIds: ['ICT4D', 'SIGL', 'INF', 'MAT', 'PHY', 'CHM', 'BIOS', 'BCH', 'BOA', 'BOV', 'MCB', 'STU', 'ENR'],
  },
  {
    id: 'falsh',
    shortName: 'FALSH',
    name: 'Faculté des Arts, Lettres et Sciences Humaines (FALSH)',
    hasPublishedTimetables: false,
    programIds: ['ANG', 'LMF', 'BIL', 'ALL', 'ESP', 'HIS', 'GEO', 'SOC', 'ANT', 'PHI', 'PSY', 'ART', 'LLA', 'COM'],
  },
  {
    id: 'fmsb',
    shortName: 'FMSB',
    name: 'Faculté de Médecine et des Sciences Biomédicales (FMSB)',
    hasPublishedTimetables: false,
    programIds: ['MED', 'PHA', 'ODO', 'SBM', 'SPU'],
  },
  {
    id: 'fse',
    shortName: 'FSE',
    name: 'Faculté des Sciences de l’Éducation (FSE)',
    hasPublishedTimetables: false,
    programIds: ['SED', 'CUR', 'MEDU', 'DID', 'ORI'],
  },
  {
    id: 'enspy',
    shortName: 'ENSPY',
    name: 'École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)',
    hasPublishedTimetables: false,
    programIds: ['GI', 'GTEL', 'GC', 'GE', 'GM', 'GIND', 'AHN', 'MSP'],
  },
  {
    id: 'ens',
    shortName: 'ENS',
    name: 'École Normale Supérieure de Yaoundé (ENS)',
    hasPublishedTimetables: false,
    programIds: ['ENS-INF', 'ENS-MAT', 'ENS-PHY', 'ENS-CHM', 'ENS-BIO', 'ENS-BIL', 'ENS-LMF', 'ENS-ANG', 'ENS-HIS', 'ENS-GEO', 'ENS-PHI', 'ENS-CO'],
  },
  {
    id: 'iut-bois',
    shortName: 'IUT Bois',
    name: 'IUT du Bois de Mbalmayo',
    hasPublishedTimetables: false,
    programIds: ['GCB', 'TIB', 'EAB', 'GEF'],
  },
]

function sanitizeDocId(raw) {
  return String(raw)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '') || 'item'
}

function normalizeFsProgramCode(code) {
  const upper = String(code || '').trim().toUpperCase()
  return FS_PROGRAM_CODE_MAP[upper] || upper
}

function toFirestoreValue(value, isTimestamp = false) {
  if (value === null || value === undefined) return { nullValue: null }
  if (isTimestamp) return { timestampValue: String(value) }
  if (typeof value === 'boolean') return { booleanValue: value }
  if (typeof value === 'number') {
    return Number.isInteger(value) ? { integerValue: String(value) } : { doubleValue: value }
  }
  if (Array.isArray(value)) {
    return { arrayValue: { values: value.map((item) => toFirestoreValue(item)) } }
  }
  if (typeof value === 'object') {
    const fields = {}
    for (const [k, v] of Object.entries(value)) {
      if (v !== undefined) fields[k] = toFirestoreValue(v)
    }
    return { mapValue: { fields } }
  }
  return { stringValue: String(value) }
}

function toFirestoreDoc(docPath, data, timestampKeys = new Set(['updatedAt'])) {
  const fields = {}
  for (const [key, value] of Object.entries(data)) {
    if (value === undefined) continue
    fields[key] = toFirestoreValue(value, timestampKeys.has(key))
  }
  return {
    update: {
      name: `${DOC_PREFIX}/${docPath}`,
      fields,
    },
  }
}

function getAccessToken() {
  const gcloudBin = process.env.GCLOUD_BIN || '/root/google-cloud-sdk/bin/gcloud'
  return execFileSync(gcloudBin, ['auth', 'print-access-token'], { encoding: 'utf8' }).trim()
}

async function commitBatch(writes, token, label) {
  const res = await fetch(COMMIT_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ writes }),
  })
  const text = await res.text()
  if (!res.ok) {
    throw new Error(`Firestore commit failed (${label}, HTTP ${res.status}): ${text}`)
  }
  return JSON.parse(text)
}

async function commitInChunks(writes, token, label, chunkSize = 200) {
  let batchNo = 0
  for (let i = 0; i < writes.length; i += chunkSize) {
    batchNo += 1
    const chunk = writes.slice(i, i + chunkSize)
    await commitBatch(chunk, token, `${label}#${batchNo}`)
    console.log(`  ✓ ${label} batch ${batchNo}: ${chunk.length} writes (HTTP 200)`)
  }
}

async function main() {
  const nowIso = new Date().toISOString()
  const writes = []

  // 1. Structure Université de Yaoundé I + 7 facultés / écoles
  writes.push(
    toFirestoreDoc('universities/uy1', {
      id: 'uy1',
      code: UNIVERSITY.code,
      name: UNIVERSITY.name,
      shortName: UNIVERSITY.shortName,
      city: UNIVERSITY.city,
      country: UNIVERSITY.country,
      website: UNIVERSITY.website,
      academicYear: ACADEMIC_YEAR,
      semester: SEMESTER,
      facultyCount: UY1_FACULTIES.length,
      updatedAt: nowIso,
    }),
  )

  for (const fac of UY1_FACULTIES) {
    writes.push(
      toFirestoreDoc(`universities/uy1/faculties/${fac.id}`, {
        id: fac.id,
        universityId: 'uy1',
        shortName: fac.shortName,
        name: fac.name,
        academicYear: ACADEMIC_YEAR,
        semester: SEMESTER,
        hasPublishedTimetables: fac.hasPublishedTimetables,
        programIds: fac.programIds,
        updatedAt: nowIso,
      }),
    )
  }

  // 2. Salles & amphithéâtres officiels (39)
  for (const room of CLASSROOMS) {
    const docId = sanitizeDocId(room.code)
    const payload = {
      universityId: 'uy1',
      facultyId: 'fs',
      code: room.code,
      name: room.name,
      kind: room.kind,
      status: 'active',
      isPublished: true,
      updatedAt: nowIso,
    }
    if (typeof room.capacity === 'number') payload.capacity = room.capacity
    if (room.building) payload.building = room.building
    writes.push(toFirestoreDoc(`classrooms/${docId}`, payload))
  }

  // 3. Emplois du temps (584 séances) & Cours/UE uniques (325)
  const courseMap = new Map()
  let scheduleCount = 0

  for (const timetable of TIMETABLES) {
    const programId = normalizeFsProgramCode(timetable.program)
    const level = timetable.level
    timetable.sessions.forEach((rawSession, idx) => {
      const s = expandSession(timetable, rawSession)
      const weekdayIdx = DAYS.indexOf(s.day)
      const weekday = weekdayIdx >= 0 ? weekdayIdx + 1 : 9
      const courseName = s.title || s.code
      const displayTitle = s.title ? `${s.code} — ${s.title}` : s.code
      const scheduleId = `${sanitizeDocId(programId)}_${sanitizeDocId(level)}_${String(idx + 1).padStart(2, '0')}`

      writes.push(
        toFirestoreDoc(`academic_schedules/${scheduleId}`, {
          universityId: 'uy1',
          facultyId: 'fs',
          programId,
          level,
          term: TERM,
          academicYear: ACADEMIC_YEAR,
          semester: SEMESTER,
          weekday,
          day: s.day,
          startsAt: s.startTime,
          endsAt: s.endTime,
          timeRange: `${s.startTime}-${s.endTime}`,
          courseCode: s.code,
          courseName,
          title: displayTitle,
          type: s.type,
          teachers: s.teachers,
          classroom: s.room,
          group: s.group,
          isOptional: s.optional,
          isPublished: true,
          status: 'published',
          source: SOURCE,
          updatedAt: nowIso,
        }),
      )
      scheduleCount += 1

      const courseKey = `${programId}::${level}::${s.code}`
      const existing = courseMap.get(courseKey)
      const teacherList = s.teachers
        ? s.teachers.split('/').map((t) => t.trim()).filter(Boolean)
        : []
      if (!existing) {
        courseMap.set(courseKey, {
          programId,
          level,
          code: s.code,
          officialTitle: s.title || '',
          teacherSet: new Set(teacherList),
          isOptional: s.optional,
        })
      } else {
        if (!existing.officialTitle && s.title) existing.officialTitle = s.title
        for (const t of teacherList) existing.teacherSet.add(t)
        existing.isOptional = existing.isOptional && s.optional
      }
    })
  }

  let courseCount = 0
  for (const course of courseMap.values()) {
    const courseDocId = `${sanitizeDocId(course.programId)}_${sanitizeDocId(course.level)}_${sanitizeDocId(course.code)}`
    const teachers = Array.from(course.teacherSet).join(' / ')
    const name = course.officialTitle || course.code
    const title = course.officialTitle ? `${course.code} — ${course.officialTitle}` : course.code
    writes.push(
      toFirestoreDoc(`academic_courses/${courseDocId}`, {
        universityId: 'uy1',
        facultyId: 'fs',
        programId: course.programId,
        level: course.level,
        code: course.code,
        title,
        name,
        teachers,
        academicYear: ACADEMIC_YEAR,
        semester: SEMESTER,
        term: TERM,
        isOptional: course.isOptional,
        isPublished: true,
        status: 'published',
        source: SOURCE,
        updatedAt: nowIso,
      }),
    )
    courseCount += 1
  }

  console.log(`Prepared ${writes.length} Firestore writes:`)
  console.log(`  - universities/uy1 + ${UY1_FACULTIES.length} faculties`)
  console.log(`  - classrooms: ${CLASSROOMS.length}`)
  console.log(`  - academic_courses: ${courseCount}`)
  console.log(`  - academic_schedules: ${scheduleCount}`)

  const token = getAccessToken()
  await commitInChunks(writes, token, 'uy1-fs-2026-2027', 200)
  console.log('Done: Firestore UY1 2026-2027 S1 seed completed.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
