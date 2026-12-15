import type { Method } from '../prisma/generated/enums'

const roles = [
  {
    name: 'Super Admin',
    description:
      'Super Admins have the highest level of access and authority in the system.',
    type: 'SUPER_ADMIN',
  },
  {
    name: 'Admin',
    description: 'Admins have substantial access and control over the system.',
    type: 'ADMIN',
  },
  {
    name: 'Student',
    description:
      'Students are users with access to educational resources and specific features within the system.',
    type: 'STUDENT',
  },
  {
    name: 'Instructor',
    description:
      'Instructors have specialized access and control within the system to facilitate teaching and learning.',
    type: 'INSTRUCTOR',
  },
  {
    name: 'Finance',
    description:
      'Finance personnel have access to financial features and settings within the system.',
    type: 'FINANCE',
  },
  {
    name: 'Exam',
    description:
      'Exam personnel have access to exam-related features and settings in the system.',
    type: 'EXAM',
  },
]

const users = {
  name: 'Ahmed Ibrahim',
  email: 'info@ahmedibra.com',
  password: '123456',
  confirmed: true,
  blocked: false,
  mobile: 615301507,
  address: 'Mogadishu',
  image: 'https://github.com/ahmedibra28.png',
  bio: 'Full Stack Developer',
}

const sponsors = {
  name: 'SaMTEC',
  status: 'ACTIVE',
}

const locations = {
  name: 'Main Campus',
  status: 'ACTIVE',
}

const sort = {
  hidden: 0,
  profile: 1,
  normal: 2,
  admin: 3,
  setting: 4,
  finance: 5,
  report: 6,
}

const clientPermissions = [
  {
    name: 'Home',
    path: '/',
    menu: 'hidden',
    sort: sort.hidden,
    description: 'Home page',
  },
  {
    name: 'Users',
    path: '/admin/users',
    menu: 'admin',
    sort: sort.admin,
    description: 'Users page',
  },
  {
    name: 'Roles',
    path: '/admin/roles',
    menu: 'admin',
    sort: sort.admin,
    description: 'Roles page',
  },
  {
    name: 'Profile',
    path: '/account/profile',
    menu: 'profile',
    sort: sort.profile,
    description: 'Profile page',
  },
  {
    name: 'Permissions',
    path: '/admin/permissions',
    menu: 'admin',
    sort: sort.admin,
    description: 'Permissions page',
  },
  {
    name: 'Client Permissions',
    path: '/admin/client-permissions',
    menu: 'admin',
    sort: sort.admin,
    description: 'Client Permissions page',
  },
  {
    name: 'Database',
    path: '/admin/database',
    menu: 'admin',
    sort: sort.admin,
    description: 'Database page',
  },
  {
    name: 'Sponsor',
    path: '/setting/sponsors',
    menu: 'setting',
    sort: sort.setting,
    description: 'Sponsor page',
  },
  {
    name: 'Location',
    path: '/setting/locations',
    menu: 'setting',
    sort: sort.setting,
    description: 'Location page',
  },
  {
    name: 'School',
    path: '/setting/schools',
    menu: 'setting',
    sort: sort.setting,
    description: 'School page',
  },
  {
    name: 'Course',
    path: '/setting/courses',
    menu: 'setting',
    sort: sort.setting,
    description: 'Course page',
  },
  {
    name: 'Subject',
    path: '/setting/subjects',
    menu: 'setting',
    sort: sort.setting,
    description: 'Subject page',
  },
  {
    name: 'Student',
    path: '/students',
    menu: 'normal',
    sort: sort.normal,
    description: 'Student page',
  },
  {
    name: 'Instructor',
    path: '/instructors',
    menu: 'normal',
    sort: sort.normal,
    description: 'Instructor page',
  },
  {
    name: 'Student Details',
    path: '/students/[id]/assign-course',
    menu: 'hidden',
    sort: sort.hidden,
    description: 'Student Details & Assign to Course page',
  },
  {
    name: 'Instructor Details',
    path: '/instructors/[id]/assign-subject',
    menu: 'hidden',
    sort: sort.hidden,
    description: 'Instructor Details & Assign to Subject page',
  },
  {
    name: 'Notice',
    path: '/admin/notices',
    menu: 'admin',
    sort: sort.admin,
    description: 'Notice page',
  },
  {
    name: 'Generate Tuition Fee',
    path: '/finance/generate-tuition-fee',
    menu: 'finance',
    sort: sort.finance,
    description: 'Generate Tuition Fee page',
  },
  {
    name: 'Generate Clearance Card',
    path: '/finance/generate-clearance-card',
    menu: 'finance',
    sort: sort.finance,
    description: 'Generate Clearance Card page',
  },
  {
    name: 'Admission Fee',
    path: '/finance/admission-fee',
    menu: 'finance',
    sort: sort.finance,
    description: 'Admission Fee page',
  },
  {
    name: 'Tuition Fee',
    path: '/finance/tuition-fee',
    menu: 'finance',
    sort: sort.finance,
    description: 'Tuition Fee page',
  },
  {
    name: 'Print Clearance Card',
    path: '/finance/print-clearance-card',
    menu: 'finance',
    sort: sort.finance,
    description: 'Print Clearance Card page',
  },
  {
    name: 'Lesson Plan',
    path: '/lesson-plans',
    menu: 'normal',
    sort: sort.normal,
    description: 'Lesson Plan page',
  },
  {
    name: 'Resource',
    path: '/resources',
    menu: 'normal',
    sort: sort.normal,
    description: 'Resource page',
  },
  {
    name: 'Suggestion',
    path: '/suggestions',
    menu: 'normal',
    sort: sort.normal,
    description: 'Suggestion page',
  },
  {
    name: 'Examination',
    path: '/examination/[id]',
    menu: 'hidden',
    sort: sort.hidden,
    description: 'Examination page',
  },
  {
    name: 'Attendance',
    path: '/attendance',
    menu: 'hidden',
    sort: sort.hidden,
    description: 'Attendance page',
  },
  {
    name: 'Payment Transaction',
    path: '/report/payment-transaction',
    menu: 'report',
    sort: sort.report,
    description: 'Payment Transaction page',
  },
  {
    name: 'Attendance Report',
    path: '/report/attendance',
    menu: 'report',
    sort: sort.report,
    description: 'Attendance page',
  },
  {
    name: 'Transcript Report',
    path: '/report/transcript',
    menu: 'report',
    sort: sort.report,
    description: 'Transcript page',
  },
  {
    name: 'Temporary Transaction',
    path: '/report/temporary-transaction',
    menu: 'report',
    sort: sort.report,
    description: 'Temporary Transaction page',
  },
]

const permissions = [
  // Users
  {
    description: 'Users',
    route: '/api/users',
    name: 'Users',
    method: 'GET',
  },
  {
    description: 'User Client Permissions',
    route: '/api/users/:id',
    name: 'Users',
    method: 'GET',
  },
  {
    description: 'User',
    route: '/api/users',
    name: 'Users',
    method: 'POST',
  },
  {
    description: 'User',
    route: '/api/users/:id',
    name: 'Users',
    method: 'PUT',
  },
  {
    description: 'User',
    route: '/api/users/:id',
    name: 'Users',
    method: 'DELETE',
  },

  //   Profile
  {
    description: 'Profile',
    route: '/api/profile',
    name: 'Profile',
    method: 'GET',
  },
  {
    description: 'Profile',
    route: '/api/profile/:id',
    name: 'Profile',
    method: 'PUT',
  },

  //   Role
  {
    description: 'Roles',
    route: '/api/roles',
    name: 'Roles',
    method: 'GET',
  },
  {
    description: 'Role',
    route: '/api/roles',
    name: 'Roles',
    method: 'POST',
  },
  {
    description: 'Role',
    route: '/api/roles/:id',
    name: 'Roles',
    method: 'PUT',
  },
  {
    description: 'Role',
    route: '/api/roles/:id',
    name: 'Roles',
    method: 'DELETE',
  },

  //   Permission
  {
    description: 'Permissions',
    route: '/api/permissions',
    name: 'Permissions',
    method: 'GET',
  },
  {
    description: 'Permission',
    route: '/api/permissions',
    name: 'Permissions',
    method: 'POST',
  },
  {
    description: 'Permission',
    route: '/api/permissions/:id',
    name: 'Permissions',
    method: 'PUT',
  },
  {
    description: 'Permission',
    route: '/api/permissions/:id',
    name: 'Permissions',
    method: 'DELETE',
  },

  //   Client Permission
  {
    description: 'Client Permissions',
    route: '/api/client-permissions',
    name: 'ClientPermissions',
    method: 'GET',
  },
  {
    description: 'Client Permission',
    route: '/api/client-permissions',
    name: 'ClientPermissions',
    method: 'POST',
  },
  {
    description: 'Client Permission',
    route: '/api/client-permissions/:id',
    name: 'ClientPermissions',
    method: 'PUT',
  },
  {
    description: 'Client Permission',
    route: '/api/client-permissions/:id',
    name: 'ClientPermissions',
    method: 'DELETE',
  },
  //  Upload
  {
    description: 'Upload',
    route: '/api/uploads',
    name: 'Upload',
    method: 'POST',
  },
  //   Database
  {
    description: 'Download database',
    route: '/api/databases/download',
    name: 'Database',
    method: 'POST',
  },
  {
    description: 'Get databases',
    route: '/api/databases',
    name: 'Database',
    method: 'GET',
  },
  {
    description: 'Database',
    route: '/api/databases/backup',
    name: 'Backup database',
    method: 'POST',
  },

  // Sponsor
  {
    description: 'Sponsor',
    route: '/api/sponsors',
    name: 'Sponsor',
    method: 'GET',
  },
  {
    description: 'Sponsor',
    route: '/api/sponsors',
    name: 'Sponsor',
    method: 'POST',
  },
  {
    description: 'Sponsor',
    route: '/api/sponsors/:id',
    name: 'Sponsor',
    method: 'PUT',
  },
  {
    description: 'Sponsor',
    route: '/api/sponsors/:id',
    name: 'Sponsor',
    method: 'DELETE',
  },

  // Location
  {
    description: 'Location',
    route: '/api/locations',
    name: 'Location',
    method: 'GET',
  },
  {
    description: 'Location',
    route: '/api/locations',
    name: 'Location',
    method: 'POST',
  },
  {
    description: 'Location',
    route: '/api/locations/:id',
    name: 'Location',
    method: 'PUT',
  },
  {
    description: 'Location',
    route: '/api/locations/:id',
    name: 'Location',
    method: 'DELETE',
  },

  // School
  {
    description: 'School',
    route: '/api/schools',
    name: 'School',
    method: 'GET',
  },
  {
    description: 'School',
    route: '/api/schools',
    name: 'School',
    method: 'POST',
  },
  {
    description: 'School',
    route: '/api/schools/:id',
    name: 'School',
    method: 'PUT',
  },
  {
    description: 'School',
    route: '/api/schools/:id',
    name: 'School',
    method: 'DELETE',
  },

  // Course
  {
    description: 'Course',
    route: '/api/courses',
    name: 'Course',
    method: 'GET',
  },
  {
    description: 'Course',
    route: '/api/courses',
    name: 'Course',
    method: 'POST',
  },
  {
    description: 'Course',
    route: '/api/courses/:id',
    name: 'Course',
    method: 'PUT',
  },
  {
    description: 'Course',
    route: '/api/courses/:id',
    name: 'Course',
    method: 'DELETE',
  },

  // Subject
  {
    description: 'Subject',
    route: '/api/subjects',
    name: 'Subject',
    method: 'GET',
  },
  {
    description: 'Subject',
    route: '/api/subjects',
    name: 'Subject',
    method: 'POST',
  },
  {
    description: 'Subject',
    route: '/api/subjects/:id',
    name: 'Subject',
    method: 'PUT',
  },
  {
    description: 'Subject',
    route: '/api/subjects/:id',
    name: 'Subject',
    method: 'DELETE',
  },

  // Student
  {
    description: 'Student',
    route: '/api/students',
    name: 'Student',
    method: 'GET',
  },
  {
    description: 'Student',
    route: '/api/students',
    name: 'Student',
    method: 'POST',
  },
  {
    description: 'Student',
    route: '/api/students/:id',
    name: 'Student',
    method: 'PUT',
  },
  {
    description: 'Student',
    route: '/api/students/:id',
    name: 'Student',
    method: 'DELETE',
  },
  {
    description: 'Get Student Details',
    route: '/api/students/:id',
    name: 'Student',
    method: 'GET',
  },
  {
    description: 'Student pay with EVC Wallet',
    route: '/api/students/pay',
    name: 'Student',
    method: 'POST',
  },

  // Instructor
  {
    description: 'Instructor',
    route: '/api/instructors',
    name: 'Instructor',
    method: 'GET',
  },
  {
    description: 'Instructor',
    route: '/api/instructors',
    name: 'Instructor',
    method: 'POST',
  },
  {
    description: 'Instructor',
    route: '/api/instructors/:id',
    name: 'Instructor',
    method: 'PUT',
  },
  {
    description: 'Instructor',
    route: '/api/instructors/:id',
    name: 'Instructor',
    method: 'DELETE',
  },
  {
    description: 'Get Instructor Details',
    route: '/api/instructors/:id',
    name: 'Instructor',
    method: 'GET',
  },

  // Notice
  {
    description: 'Notice',
    route: '/api/notices',
    name: 'Notice',
    method: 'GET',
  },
  {
    description: 'Notice',
    route: '/api/notices',
    name: 'Notice',
    method: 'POST',
  },
  {
    description: 'Notice',
    route: '/api/notices/:id',
    name: 'Notice',
    method: 'PUT',
  },
  {
    description: 'Notice',
    route: '/api/notices/:id',
    name: 'Notice',
    method: 'DELETE',
  },

  // Assign Student to Course
  {
    description: 'Assign Student to Course',
    route: '/api/assign-student-to-course',
    name: 'Assign Student to Course',
    method: 'GET',
  },
  {
    description: 'Assign Student to Course',
    route: '/api/assign-student-to-course',
    name: 'Assign Student to Course',
    method: 'POST',
  },
  {
    description: 'Assign Student to Course',
    route: '/api/assign-student-to-course/:id',
    name: 'Assign Student to Course',
    method: 'PUT',
  },
  {
    description: 'Assign Student to Course',
    route: '/api/assign-student-to-course/:id',
    name: 'Assign Student to Course',
    method: 'DELETE',
  },
  {
    description: 'Get Assign Course by Student Id',
    route: '/api/assign-student-to-course/:id',
    name: 'Assign Student to Course',
    method: 'GET',
  },

  // Assign Instructor to Subject
  {
    description: 'Assign Instructor to Subject',
    route: '/api/assign-instructor-to-subject',
    name: 'Assign Instructor to Subject',
    method: 'GET',
  },
  {
    description: 'Assign Instructor to Subject',
    route: '/api/assign-instructor-to-subject',
    name: 'Assign Instructor to Subject',
    method: 'POST',
  },
  {
    description: 'Assign Instructor to Subject',
    route: '/api/assign-instructor-to-subject/:id',
    name: 'Assign Instructor to Subject',
    method: 'PUT',
  },
  {
    description: 'Assign Instructor to Subject',
    route: '/api/assign-instructor-to-subject/:id',
    name: 'Assign Instructor to Subject',
    method: 'DELETE',
  },
  {
    description: 'Get Assign Subject by Instructor Id',
    route: '/api/assign-instructor-to-subject/:id',
    name: 'Assign Instructor to Subject',
    method: 'GET',
  },

  // Generate Tuition Fee
  {
    description: 'Get Classes To Generate Tuition Fee',
    route: '/api/generate-tuition-fee',
    name: 'Finance',
    method: 'GET',
  },
  {
    description: 'Generate Tuition Fee',
    route: '/api/generate-tuition-fee',
    name: 'Finance',
    method: 'POST',
  },
  {
    description: 'Generate Tuition Fee by Student',
    route: '/api/generate-tuition-fee/student',
    name: 'Finance',
    method: 'POST',
  },
  // Generate Clearance Card
  {
    description: 'Get Classes To Generate Clearance Card',
    route: '/api/generate-clearance-card',
    name: 'Finance',
    method: 'GET',
  },
  {
    description: 'Generate Clearance Card',
    route: '/api/generate-clearance-card/:id',
    name: 'Finance',
    method: 'PUT',
  },

  // Admission Fee
  {
    description: 'Admission Fee',
    route: '/api/admission-fee',
    name: 'Finance',
    method: 'GET',
  },
  {
    description: 'Admission Fee',
    route: '/api/admission-fee/:id',
    name: 'Finance',
    method: 'PUT',
  },
  {
    description: 'Admission Fee',
    route: '/api/admission-fee/:id',
    name: 'Finance',
    method: 'DELETE',
  },

  // Tuition Fee
  {
    description: 'Tuition Fee',
    route: '/api/tuition-fee',
    name: 'Finance',
    method: 'GET',
  },
  {
    description: 'Tuition Fee',
    route: '/api/tuition-fee/:id',
    name: 'Finance',
    method: 'PUT',
  },
  {
    description: 'Tuition Fee',
    route: '/api/tuition-fee/:id',
    name: 'Finance',
    method: 'DELETE',
  },

  // Lesson Plan
  {
    description: 'Lesson Plan',
    route: '/api/lesson-plans',
    name: 'Lesson Plan',
    method: 'GET',
  },
  {
    description: 'Lesson Plan',
    route: '/api/lesson-plans',
    name: 'Lesson Plan',
    method: 'POST',
  },
  {
    description: 'Lesson Plan',
    route: '/api/lesson-plans/:id',
    name: 'Lesson Plan',
    method: 'PUT',
  },
  {
    description: 'Lesson Plan',
    route: '/api/lesson-plans/:id',
    name: 'Lesson Plan',
    method: 'DELETE',
  },

  // Resource
  {
    description: 'Resource',
    route: '/api/resources',
    name: 'Resource',
    method: 'GET',
  },
  {
    description: 'Resource',
    route: '/api/resources',
    name: 'Resource',
    method: 'POST',
  },
  {
    description: 'Resource',
    route: '/api/resources/:id',
    name: 'Resource',
    method: 'PUT',
  },
  {
    description: 'Resource',
    route: '/api/resources/:id',
    name: 'Resource',
    method: 'DELETE',
  },

  // Examination
  {
    description: 'Examination',
    route: '/api/examinations',
    name: 'Examination',
    method: 'GET',
  },
  {
    description: 'Examination',
    route: '/api/examinations',
    name: 'Examination',
    method: 'POST',
  },
  {
    description: 'Examination',
    route: '/api/examinations/:id',
    name: 'Examination',
    method: 'PUT',
  },
  {
    description: 'Examination',
    route: '/api/examinations/:id',
    name: 'Examination',
    method: 'DELETE',
  },
  {
    description: 'Get examination by student id',
    route: '/api/examinations/:id',
    name: 'Examination',
    method: 'GET',
  },
  {
    description: 'Upgrade Class To Next Level',
    route: '/api/upgrade-class-to-next-level',
    name: 'Examination',
    method: 'POST',
  },

  // Suggestion
  {
    description: 'Suggestion',
    route: '/api/suggestions',
    name: 'Suggestion',
    method: 'GET',
  },
  {
    description: 'Suggestion',
    route: '/api/suggestions',
    name: 'Suggestion',
    method: 'POST',
  },
  {
    description: 'Suggestion',
    route: '/api/suggestions/:id',
    name: 'Suggestion',
    method: 'PUT',
  },
  {
    description: 'Suggestion',
    route: '/api/suggestions/:id',
    name: 'Suggestion',
    method: 'DELETE',
  },

  // Attendance - Get & Post
  {
    description: 'Attendance',
    route: '/api/attendances',
    name: 'Attendance',
    method: 'GET',
  },
  {
    description: 'Attendance',
    route: '/api/attendances',
    name: 'Attendance',
    method: 'POST',
  },
  {
    description: 'Attendance',
    route: '/api/attendances/:id',
    name: 'Attendance',
    method: 'PUT',
  },
  {
    description: 'Attendance',
    route: '/api/attendances/:id',
    name: 'Attendance',
    method: 'DELETE',
  },

  // Reports
  {
    description: 'Payment Transaction Reports',
    route: '/api/reports/payment-transactions',
    name: 'Reports',
    method: 'GET',
  },
  {
    description: 'Attendance Reports',
    route: '/api/reports/attendances',
    name: 'Reports',
    method: 'GET',
  },
  {
    description: 'Transcript Reports',
    route: '/api/reports/transcripts',
    name: 'Reports',
    method: 'GET',
  },

  // Temporary transaction
  {
    description: 'Temporary Transaction',
    route: '/api/reports/temporary-transactions',
    name: 'Reports',
    method: 'GET',
  },
  {
    description: 'Temporary Transaction',
    route: '/api/reports/temporary-transactions/:id',
    name: 'Reports',
    method: 'PUT',
  },
  {
    description: 'Temporary Transaction',
    route: '/api/reports/temporary-transactions/:id',
    name: 'Reports',
    method: 'DELETE',
  },
] satisfies { name: string; description: string; route: string; method: Method }[]

export {
  roles,
  users,
  permissions,
  clientPermissions,
  sponsors,
  locations,
}
