#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import {
  UNIVERSITY,
  ACADEMIC_YEAR as FS_YEAR,
  SEMESTER as FS_SEMESTER,
  CLASSROOMS as FS_CLASSROOMS,
  TIMETABLES as FS_TIMETABLES,
  DAYS,
  expandSession as expandFsSession,
} from './data/fs-uy1-2026-2027.mjs'
import {
  ACADEMIC_YEAR as FSE_YEAR,
  SEMESTER as FSE_SEMESTER,
  SOURCE as FSE_SOURCE,
  SOURCE_URL as FSE_SOURCE_URL,
  CLASSROOMS as FSE_CLASSROOMS,
  TIMETABLES as FSE_TIMETABLES,
  expandSession as expandFseSession,
} from './data/fse-uy1-2025-2026.mjs'
import {
  ACADEMIC_YEAR as FALSH_YEAR,
  SEMESTER as FALSH_SEMESTER,
  SOURCE as FALSH_SOURCE,
  SOURCE_URL as FALSH_SOURCE_URL,
  CLASSROOMS as FALSH_CLASSROOMS,
  TIMETABLES as FALSH_TIMETABLES,
  expandSession as expandFalshSession,
} from './data/falsh-uy1-2024-2025.mjs'

const PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'uniflow-d79e0'
const DATABASE_ID = '(default)'
const COMMIT_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/${DATABASE_ID}/documents:commit`
const DOC_PREFIX = `projects/${PROJECT_ID}/databases/${DATABASE_ID}/documents`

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
    publishedAcademicYear: FS_YEAR,
    sourceUrl: 'https://www.uy1.uninet.cm',
    programIds: ['ICT4D', 'SIGL', 'INF', 'MAT', 'PHY', 'CHM', 'BIOS', 'BCH', 'BOA', 'BOV', 'MCB', 'STU', 'ENR'],
  },
  {
    id: 'falsh',
    shortName: 'FALSH',
    name: 'Faculté des Arts, Lettres et Sciences Humaines (FALSH)',
    hasPublishedTimetables: true,
    publishedAcademicYear: FALSH_YEAR,
    sourceUrl: FALSH_SOURCE_URL,
    programIds: ['ANG', 'LMF', 'BIL', 'ALL', 'ESP', 'HIS', 'GEO', 'SOC', 'ANT', 'PHI', 'PSY', 'ART', 'AGP', 'APH', 'ASC', 'LLA', 'LAL', 'LCC', 'LCA', 'SDL', 'COM'],
  },
  {
    id: 'fmsb',
    shortName: 'FMSB',
    name: 'Faculté de Médecine et des Sciences Biomédicales (FMSB)',
    hasPublishedTimetables: false,
    publishedAcademicYear: '',
    sourceUrl: '',
    programIds: ['MED', 'PHA', 'ODO', 'SBM', 'SPU'],
  },
  {
    id: 'fse',
    shortName: 'FSE',
    name: 'Faculté des Sciences de l’Éducation (FSE)',
    hasPublishedTimetables: true,
    publishedAcademicYear: FSE_YEAR,
    sourceUrl: FSE_SOURCE_URL,
    programIds: ['SED', 'CUR', 'MEDU', 'DID', 'ORI', 'EFE', 'EDS'],
  },
  {
    id: 'enspy',
    shortName: 'ENSPY',
    name: 'École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)',
    hasPublishedTimetables: false,
    publishedAcademicYear: '',
    sourceUrl: '',
    programIds: ['GI', 'GTEL', 'GC', 'GE', 'GM', 'GIND', 'AHN', 'MSP'],
  },
  {
    id: 'ens',
    shortName: 'ENS',
    name: 'École Normale Supérieure de Yaoundé (ENS)',
    hasPublishedTimetables: false,
    publishedAcademicYear: '',
    sourceUrl: '',
    programIds: ['ENS-INF', 'ENS-MAT', 'ENS-PHY', 'ENS-CHM', 'ENS-BIO', 'ENS-BIL', 'ENS-LMF', 'ENS-ANG', 'ENS-HIS', 'ENS-GEO', 'ENS-PHI', 'ENS-CO'],
  },
  {
    id: 'iut-bois',
    shortName: 'IUT Bois',
    name: 'IUT du Bois de Mbalmayo',
    hasPublishedTimetables: false,
    publishedAcademicYear: '',
    sourceUrl: '',
    programIds: ['GCB', 'TIB', 'EAB', 'GEF'],
  },
]

const FACULTY_SEEDS = [
  {
    facultyId: 'fs',
    academicYear: FS_YEAR,
    semester: FS_SEMESTER,
    source: `UY1 Faculté des Sciences — ${FS_YEAR} S${FS_SEMESTER}`,
    sourceUrl: 'https://www.uy1.uninet.cm',
    prefixIds: false,
    normalizeProgram: (code) => {
      const upper = String(code || '').trim().toUpperCase()
      return FS_PROGRAM_CODE_MAP[upper] || upper
    },
    classrooms: FS_CLASSROOMS,
    timetables: FS_TIMETABLES,
    expandSession: expandFsSession,
  },
  {
    facultyId: 'fse',
    academicYear: FSE_YEAR,
    semester: FSE_SEMESTER,
    source: FSE_SOURCE,
    sourceUrl: FSE_SOURCE_URL,
    prefixIds: true,
    normalizeProgram: (code) => String(code || '').trim().toUpperCase(),
    classrooms: FSE_CLASSROOMS,
    timetables: FSE_TIMETABLES,
    expandSession: expandFseSession,
  },
  {
    facultyId: 'falsh',
    academicYear: FALSH_YEAR,
    semester: FALSH_SEMESTER,
    source: FALSH_SOURCE,
    sourceUrl: FALSH_SOURCE_URL,
    prefixIds: true,
    normalizeProgram: (code) => String(code || '').trim().toUpperCase(),
    classrooms: FALSH_CLASSROOMS,
    timetables: FALSH_TIMETABLES,
    expandSession: expandFalshSession,
  },
]

function sanitizeDocId(raw) {
  return String(raw)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '') || 'item'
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
      academicYear: FS_YEAR,
      semester: FS_SEMESTER,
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
        academicYear: fac.publishedAcademicYear || FS_YEAR,
        publishedAcademicYear: fac.publishedAcademicYear,
        semester: FS_SEMESTER,
        hasPublishedTimetables: fac.hasPublishedTimetables,
        sourceUrl: fac.sourceUrl,
        programIds: fac.programIds,
        updatedAt: nowIso,
      }),
    )
  }

  let totalClassrooms = 0
  let totalSchedules = 0
  let totalCourses = 0

  for (const seed of FACULTY_SEEDS) {
    const term = `${seed.academicYear}-S${seed.semester}`
    const idPrefix = seed.prefixIds ? `${seed.facultyId}_` : ''

    // 2. Salles & amphithéâtres officiels
    for (const room of seed.classrooms) {
      const docId = `${idPrefix}${sanitizeDocId(room.code)}`
      const payload = {
        universityId: 'uy1',
        facultyId: seed.facultyId,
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
      totalClassrooms += 1
    }

    // 3. Emplois du temps & Cours/UE uniques par faculté
    const courseMap = new Map()
    const promoSeq = new Map()
    let facSchedules = 0

    for (const timetable of seed.timetables) {
      const programId = seed.normalizeProgram(timetable.program)
      const level = timetable.level
      const promoKey = `${programId}::${level}`

      for (const rawSession of timetable.sessions) {
        const s = seed.expandSession(timetable, rawSession)
        const seq = (promoSeq.get(promoKey) || 0) + 1
        promoSeq.set(promoKey, seq)

        const weekdayIdx = DAYS.indexOf(s.day)
        const weekday = weekdayIdx >= 0 ? weekdayIdx + 1 : 9
        const courseName = s.title || s.code
        const displayTitle = s.title ? `${s.code} — ${s.title}` : s.code
        const scheduleId = `${idPrefix}${sanitizeDocId(programId)}_${sanitizeDocId(level)}_${String(seq).padStart(2, '0')}`

        writes.push(
          toFirestoreDoc(`academic_schedules/${scheduleId}`, {
            universityId: 'uy1',
            facultyId: seed.facultyId,
            programId,
            level,
            term,
            academicYear: seed.academicYear,
            semester: seed.semester,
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
            source: seed.source,
            updatedAt: nowIso,
          }),
        )
        facSchedules += 1
        totalSchedules += 1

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
      }
    }

    let facCourses = 0
    for (const course of courseMap.values()) {
      const courseDocId = `${idPrefix}${sanitizeDocId(course.programId)}_${sanitizeDocId(course.level)}_${sanitizeDocId(course.code)}`
      const teachers = Array.from(course.teacherSet).join(' / ')
      const name = course.officialTitle || course.code
      const title = course.officialTitle ? `${course.code} — ${course.officialTitle}` : course.code
      writes.push(
        toFirestoreDoc(`academic_courses/${courseDocId}`, {
          universityId: 'uy1',
          facultyId: seed.facultyId,
          programId: course.programId,
          level: course.level,
          code: course.code,
          title,
          name,
          teachers,
          academicYear: seed.academicYear,
          semester: seed.semester,
          term,
          isOptional: course.isOptional,
          isPublished: true,
          status: 'published',
          source: seed.source,
          updatedAt: nowIso,
        }),
      )
      facCourses += 1
      totalCourses += 1
    }

    console.log(
      `  • ${seed.facultyId.toUpperCase()} (${seed.academicYear} S${seed.semester}): ${seed.classrooms.length} classrooms, ${facCourses} courses, ${facSchedules} schedules`,
    )
  }

  console.log(`Prepared ${writes.length} total Firestore writes:`)
  console.log(`  - universities/uy1 + ${UY1_FACULTIES.length} faculties`)
  console.log(`  - classrooms: ${totalClassrooms}`)
  console.log(`  - academic_courses: ${totalCourses}`)
  console.log(`  - academic_schedules: ${totalSchedules}`)

  const token = getAccessToken()
  await commitInChunks(writes, token, 'uy1-all-faculties', 200)
  console.log('Done: Firestore UY1 multi-faculty seed completed.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
