export type CampusRole = 'student' | 'delegate' | 'teacher' | 'admin'
export type StudentSignupInput = {
  email: string; firstName: string; lastName: string; universityId: string;
  facultyId: string; programId: string; level: string; studentNumber: string
}
export type PendingStudentProfile = StudentSignupInput & {
  uid: string; displayName: string; role: 'student'; status: 'pending'
}
export function normalizeCampusRole(value: unknown): CampusRole {
  return value === 'delegate' || value === 'teacher' || value === 'admin' ? value : 'student'
}
export function buildPendingStudentProfile(uid: string, input: StudentSignupInput): PendingStudentProfile {
  return {
    uid,
    email: input.email.trim(),
    displayName: `${input.firstName.trim()} ${input.lastName.trim()}`.trim(),
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    universityId: input.universityId.trim(),
    facultyId: input.facultyId.trim(),
    programId: input.programId.trim(),
    level: input.level.trim(),
    studentNumber: input.studentNumber.trim(),
    role: 'student',
    status: 'pending',
  }
}
