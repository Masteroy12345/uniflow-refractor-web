import test from 'node:test'
import assert from 'node:assert/strict'
import {
  getAdminValidationActions,
  isPendingValidation,
  resolveCollectionForModule,
  sanitizeAdminUserPatch,
} from './adminValidationModel.ts'

const row = (status = 'pending', extra = {}) => ({ id: 'target-user', status, ...extra })

test('module names resolve to their Firestore collections', () => {
  const expected = {
    validations: 'users', users_all: 'users', students: 'users', enrollments: 'academic_enrollments',
    tuition: 'tuition_payments', grades: 'academic_grades', submissions: 'academic_submissions',
    courses: 'academic_courses', schedule: 'academic_schedules', assignments: 'academic_assignments',
    attendance: 'attendance_records', attendance_sessions: 'attendance_sessions', classrooms: 'classrooms',
    scholarships: 'scholarships', library: 'academic_library',
  }
  for (const [module, collection] of Object.entries(expected)) assert.equal(resolveCollectionForModule(module), collection)
  assert.equal(resolveCollectionForModule('unknown'), null)
})

test('user patches drop protected fields and normalize role and status', () => {
  assert.deepEqual(sanitizeAdminUserPatch({ uid: 'x', email: 'x@y.z', universityId: 'other', displayName: '  A  ', role: 'owner', status: 'blocked' }), {
    displayName: 'A', role: 'student', status: 'pending',
  })
  assert.deepEqual(sanitizeAdminUserPatch({ role: 'delegate', status: 'suspended' }), { role: 'delegate', status: 'suspended' })
})

test('admin cannot suspend or demote own profile', () => {
  assert.deepEqual(getAdminValidationActions('users', row('active', { uid: 'admin-1' }), 'admin', 'admin-1'), [])
  assert.deepEqual(getAdminValidationActions('users', row('active'), 'admin', 'target-user'), [])
  assert.deepEqual(getAdminValidationActions('users', row('active'), 'admin', 'admin-1').map((a) => a.patch), [{ status: 'suspended' }])
})

test('admin receives the status transitions defined for every validation collection', () => {
  const expectations = {
    academic_enrollments: ['approved', 'rejected', 'pending'],
    tuition_payments: ['paid', 'overdue', 'rejected'],
    academic_grades: ['validated', 'published', 'draft'],
    academic_submissions: ['validated', 'late', 'rejected'],
    academic_courses: ['published'], academic_schedules: ['published'], academic_assignments: ['published'],
    attendance_records: ['present', 'late', 'absent'], attendance_sessions: ['validated', 'active'],
    classrooms: ['active', 'suspended'], scholarships: ['published', 'active', 'archived'],
    academic_library: ['published', 'active', 'archived'],
  }
  for (const [collection, statuses] of Object.entries(expectations)) {
    const actions = getAdminValidationActions(collection, row('other'), 'admin', 'admin-1')
    assert.deepEqual(actions.map((action) => action.id), statuses, collection)
    assert.ok(actions.every((action) => Object.keys(action.patch).length > 0), collection)
  }
  assert.ok(getAdminValidationActions('academic_enrollments', row('approved'), 'admin', 'admin-1').every((a) => a.patch.status !== 'approved'))
})

test('scholarship and library actions never unpublish documents', () => {
  for (const collection of ['scholarships', 'academic_library']) {
    for (const action of getAdminValidationActions(collection, row(), 'admin', 'admin-1')) {
      assert.notEqual(action.patch.isPublished, false)
    }
  }
})

test('teacher, delegate, and student permissions match staff rules', () => {
  const teacherAllowed = ['academic_courses', 'academic_schedules', 'academic_assignments', 'academic_grades', 'academic_submissions', 'attendance_records', 'attendance_sessions']
  for (const collection of teacherAllowed) assert.ok(getAdminValidationActions(collection, row(), 'teacher', 'teacher-1').length, collection)
  for (const collection of ['users', 'academic_enrollments', 'tuition_payments', 'classrooms', 'scholarships', 'academic_library']) {
    assert.deepEqual(getAdminValidationActions(collection, row(), 'teacher', 'teacher-1'), [], collection)
  }
  for (const collection of ['attendance_records', 'attendance_sessions']) assert.ok(getAdminValidationActions(collection, row(), 'delegate', 'delegate-1').length)
  assert.deepEqual(getAdminValidationActions('academic_grades', row(), 'delegate', 'delegate-1'), [])
  for (const collection of ['attendance_records', 'attendance_sessions', 'academic_courses']) assert.deepEqual(getAdminValidationActions(collection, row(), 'student', 'student-1'), [])
})

test('pending status and unpublished academic content are identified', () => {
  for (const status of ['pending', 'submitted', 'draft']) assert.equal(isPendingValidation('academic_submissions', row(status.toUpperCase())), true)
  assert.equal(isPendingValidation('academic_courses', row('active', { isPublished: false })), true)
  assert.equal(isPendingValidation('academic_schedules', row('active', { isPublished: false })), true)
  assert.equal(isPendingValidation('academic_assignments', row('active', { isPublished: false })), true)
  assert.equal(isPendingValidation('academic_library', row('active', { isPublished: false })), false)
  assert.equal(isPendingValidation('academic_courses', row('active', { isPublished: true })), false)
})
