import test from 'node:test'
import assert from 'node:assert/strict'
import { CAMPUS_UNIVERSITIES, getFaculty } from './uy1Catalog.ts'
import { DAYS, TIMETABLES as FS_TIMETABLES } from '../../scripts/data/fs-uy1-2026-2027.mjs'
import {
  CLASSROOMS as FSE_CLASSROOMS,
  TIMETABLES as FSE_TIMETABLES,
  expandSession as expandFse,
} from '../../scripts/data/fse-uy1-2025-2026.mjs'
import {
  CLASSROOMS as FALSH_CLASSROOMS,
  TIMETABLES as FALSH_TIMETABLES,
  expandSession as expandFalsh,
} from '../../scripts/data/falsh-uy1-2024-2025.mjs'

const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/
const toMinutes = (t) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

test('FSE 2025-2026 S1 : structure valide, horaires cohérents et filières présentes dans uy1Catalog', () => {
  const fse = getFaculty('uy1', 'fse')
  assert.ok(FSE_TIMETABLES.length >= 15)
  assert.ok(FSE_CLASSROOMS.length >= 8)

  const seenPromoLevel = new Set()
  for (const tt of FSE_TIMETABLES) {
    const key = `${tt.program}::${tt.level}`
    assert.ok(!seenPromoLevel.has(key), `Doublon FSE ${key}`)
    seenPromoLevel.add(key)

    const prog = fse.programs.find((p) => p.id === tt.program)
    assert.ok(prog, `Filière FSE absente de uy1Catalog : ${tt.program}`)
    assert.ok(prog.levels.includes(tt.level), `Niveau ${tt.level} absent de uy1Catalog FSE ${tt.program}`)
    assert.ok(tt.sessions.length >= 1, `Aucune séance pour FSE ${key}`)

    for (const raw of tt.sessions) {
      const s = expandFse(tt, raw)
      assert.ok(DAYS.includes(s.day), `Jour invalide FSE ${key}: ${s.day}`)
      assert.match(s.startTime, HHMM, `Heure début invalide FSE ${key}: ${s.startTime}`)
      assert.match(s.endTime, HHMM, `Heure fin invalide FSE ${key}: ${s.endTime}`)
      assert.ok(toMinutes(s.startTime) < toMinutes(s.endTime), `Plage inversée FSE ${key}: ${s.startTime}-${s.endTime}`)
      assert.ok(s.code.trim().length > 0, `Code UE manquant dans FSE ${key}`)
    }
  }
})

test('FALSH 2024-2025 S1 : structure valide, horaires cohérents et filières présentes dans uy1Catalog', () => {
  const falsh = getFaculty('uy1', 'falsh')
  assert.ok(FALSH_TIMETABLES.length >= 35)
  assert.ok(FALSH_CLASSROOMS.length >= 15)

  const seenPromoLevel = new Set()
  for (const tt of FALSH_TIMETABLES) {
    const key = `${tt.program}::${tt.level}`
    assert.ok(!seenPromoLevel.has(key), `Doublon FALSH ${key}`)
    seenPromoLevel.add(key)

    const prog = falsh.programs.find((p) => p.id === tt.program)
    assert.ok(prog, `Filière FALSH absente de uy1Catalog : ${tt.program}`)
    assert.ok(prog.levels.includes(tt.level), `Niveau ${tt.level} absent de uy1Catalog FALSH ${tt.program}`)
    assert.ok(tt.sessions.length >= 1, `Aucune séance pour FALSH ${key}`)

    for (const raw of tt.sessions) {
      const s = expandFalsh(tt, raw)
      assert.ok(DAYS.includes(s.day), `Jour invalide FALSH ${key}: ${s.day}`)
      assert.match(s.startTime, HHMM, `Heure début invalide FALSH ${key}: ${s.startTime}`)
      assert.match(s.endTime, HHMM, `Heure fin invalide FALSH ${key}: ${s.endTime}`)
      assert.ok(toMinutes(s.startTime) < toMinutes(s.endTime), `Plage inversée FALSH ${key}: ${s.startTime}-${s.endTime}`)
      assert.ok(s.code.trim().length > 0, `Code UE manquant dans FALSH ${key}`)
    }
  }
})

test('Aucune collision de programId entre toutes les facultés UY1 (et FS/FSE/FALSH)', () => {
  const uy1 = CAMPUS_UNIVERSITIES[0]
  const seen = new Map()
  for (const fac of uy1.faculties) {
    for (const prog of fac.programs) {
      assert.ok(
        !seen.has(prog.id),
        `Collision de programId "${prog.id}" entre "${seen.get(prog.id)}" et "${fac.id}"`,
      )
      seen.set(prog.id, fac.id)
    }
  }

  const fsCodes = new Set(FS_TIMETABLES.map((t) => (t.program === 'MIB' ? 'MCB' : t.program === 'GEO' ? 'STU' : t.program)))
  const fseCodes = new Set(FSE_TIMETABLES.map((t) => t.program))
  const falshCodes = new Set(FALSH_TIMETABLES.map((t) => t.program))

  for (const code of fseCodes) {
    assert.ok(!fsCodes.has(code), `Collision FS vs FSE sur ${code}`)
    assert.ok(!falshCodes.has(code), `Collision FALSH vs FSE sur ${code}`)
  }
  for (const code of falshCodes) {
    assert.ok(!fsCodes.has(code), `Collision FS vs FALSH sur ${code}`)
  }
})
