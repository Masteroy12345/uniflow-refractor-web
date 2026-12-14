import test from 'node:test'
import assert from 'node:assert/strict'
import {
  buildActiveStudentProfile,
  buildCampusQueryPlan,
  buildPendingStudentProfile,
  dashboardModulesForRole,
  normalizeCampusRole,
} from './firebaseCampusModel.ts'

test('inscription campus produit un profil étudiant activé automatiquement', () => {
  const profile = buildActiveStudentProfile('uid-1', {
    email: '  etudiant@example.edu ', firstName: '  Amira ', lastName: ' Nguema ',
    universityId: ' U-01 ', facultyId: ' F-02 ', programId: ' P-03 ', level: ' L2 ', studentNumber: ' 24A99 ',
  })
  assert.equal(profile.uid, 'uid-1')
  assert.equal(profile.role, 'student')
  assert.equal(profile.status, 'active')
  assert.equal(profile.displayName, 'Amira Nguema')
  assert.equal(profile.universityId, 'U-01')
  assert.equal(profile.studentNumber, '24A99')
  assert.equal(buildPendingStudentProfile('uid-2', {
    email: 'e@example.edu', firstName: 'Ali', lastName: 'Bello',
    universityId: 'uy1', facultyId: 'fs', programId: 'ICT4D', level: 'L1', studentNumber: '25X01',
  }).status, 'active')
})

test('les rôles inconnus ne sont jamais promus depuis une valeur client', () => {
  assert.equal(normalizeCampusRole('admin'), 'admin')
  assert.equal(normalizeCampusRole('teacher'), 'teacher')
  assert.equal(normalizeCampusRole('superadmin'), 'student')
  assert.equal(normalizeCampusRole('ADMIN'), 'student')
  assert.equal(normalizeCampusRole(null), 'student')
})

test('buildCampusQueryPlan applique les filtres requis par firestore.rules pour un étudiant', () => {
  const student = { uid: 'u-stu', role: 'student', universityId: 'uy1', programId: 'ict4d', level: 'L2' }
  assert.deepEqual(buildCampusQueryPlan('courses', student), {
    collection: 'academic_courses',
    filters: [
      { field: 'universityId', op: '==', value: 'uy1' },
      { field: 'programId', op: '==', value: 'ict4d' },
      { field: 'level', op: '==', value: 'L2' },
      { field: 'isPublished', op: '==', value: true },
    ],
  })
  assert.deepEqual(buildCampusQueryPlan('grades', student), {
    collection: 'academic_grades',
    filters: [{ field: 'studentUid', op: '==', value: 'u-stu' }],
  })
  assert.deepEqual(buildCampusQueryPlan('tuition', student), {
    collection: 'tuition_payments',
    filters: [{ field: 'studentUid', op: '==', value: 'u-stu' }],
  })
  assert.deepEqual(buildCampusQueryPlan('library', student), {
    collection: 'academic_library',
    filters: [
      { field: 'universityId', op: '==', value: 'uy1' },
      { field: 'isPublished', op: '==', value: true },
    ],
  })
  assert.deepEqual(buildCampusQueryPlan('notifications', student), {
    collection: 'notifications',
    filters: [{ field: 'recipientUid', op: '==', value: 'u-stu' }],
  })
  assert.equal(buildCampusQueryPlan('students', student), null)
})

test('buildCampusQueryPlan adapte le périmètre pour enseignant et administrateur', () => {
  const teacher = { uid: 'u-tea', role: 'teacher', universityId: 'uy1' }
  const admin = { uid: 'u-adm', role: 'admin', universityId: 'uy1' }

  assert.deepEqual(buildCampusQueryPlan('grades', teacher), {
    collection: 'academic_grades',
    filters: [{ field: 'universityId', op: '==', value: 'uy1' }],
  })
  assert.equal(buildCampusQueryPlan('tuition', teacher), null)
  assert.equal(buildCampusQueryPlan('students', teacher), null)

  assert.deepEqual(buildCampusQueryPlan('tuition', admin), {
    collection: 'tuition_payments',
    filters: [{ field: 'universityId', op: '==', value: 'uy1' }],
  })
  assert.deepEqual(buildCampusQueryPlan('students', admin), {
    collection: 'users',
    filters: [
      { field: 'universityId', op: '==', value: 'uy1' },
      { field: 'role', op: '==', value: 'student' },
    ],
  })
})

test('dashboardModulesForRole exclut tuition pour teacher/delegate mais inclut enrollments', () => {
  assert.equal(dashboardModulesForRole('student').includes('tuition'), true)
  assert.equal(dashboardModulesForRole('student').includes('enrollments'), true)
  assert.equal(dashboardModulesForRole('admin').includes('tuition'), true)
  assert.equal(dashboardModulesForRole('teacher').includes('tuition'), false)
  assert.equal(dashboardModulesForRole('delegate').includes('tuition'), false)
})
