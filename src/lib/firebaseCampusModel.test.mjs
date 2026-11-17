import test from 'node:test'
import assert from 'node:assert/strict'
import { buildPendingStudentProfile, normalizeCampusRole } from './firebaseCampusModel.ts'

test('inscription campus produit toujours un profil étudiant en attente', () => {
  const profile = buildPendingStudentProfile('uid-1', {
    email: '  etudiant@example.edu ', firstName: '  Amira ', lastName: ' Nguema ',
    universityId: ' U-01 ', facultyId: ' F-02 ', programId: ' P-03 ', level: ' L2 ', studentNumber: ' 24A99 ',
  })
  assert.equal(profile.uid, 'uid-1')
  assert.equal(profile.role, 'student')
  assert.equal(profile.status, 'pending')
  assert.equal(profile.displayName, 'Amira Nguema')
  assert.equal(profile.universityId, 'U-01')
  assert.equal(profile.studentNumber, '24A99')
})

test('les rôles inconnus ne sont jamais promus depuis une valeur client', () => {
  assert.equal(normalizeCampusRole('admin'), 'admin')
  assert.equal(normalizeCampusRole('teacher'), 'teacher')
  assert.equal(normalizeCampusRole('superadmin'), 'student')
  assert.equal(normalizeCampusRole('ADMIN'), 'student')
  assert.equal(normalizeCampusRole(null), 'student')
})
