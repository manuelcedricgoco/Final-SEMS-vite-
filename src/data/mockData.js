// src/data/mockData.js

export const DEMO_USERS = [
  {
    id: 1, firstName: 'Sofe', middleName: 'Santos', lastName: 'Koupal',
    name: 'Sofe Santos Koupal', email: 'sofia@gmail.com', password: 'admin123',
    role: 'admin', phone: '09878767778', department: null, joined: 'May 2026', avatar: null, studentNo: null,
  },
  {
    id: 2, firstName: 'Khay', middleName: 'E.', lastName: 'Goco',
    name: 'Khay E. Goco', email: 'khaya@gmail.com', password: 'org123',
    role: 'organizer', phone: '09876754554', department: 'BS Information Technology',
    joined: 'May 2026', organization: 'Programmers Animators Developers Clan',
    orgId: 4, position: 'Vice Mayor', studentNo: '24-2-05578', avatar: null,
  },
  {
    id: 3, firstName: 'Trisha', middleName: '', lastName: 'dela pena',
    name: 'Trisha dela pena', email: 'trisha@gmail.com', password: 'student123',
    role: 'student', phone: '', department: 'BS Information Technology',
    joined: 'May 2026', avatar: null, studentNo: '24-1-05569', yearLevel: '3rd Year', section: 'Section D',
  },
  {
    id: 4, firstName: 'Noel', middleName: '', lastName: 'Aguilar',
    name: 'Noel Aguilar', email: 'noel@gmail.com', password: 'student123',
    role: 'student', phone: '', department: 'BS Information Technology',
    joined: 'May 2026', avatar: null, studentNo: '24-1-05568', yearLevel: '2nd Year', section: 'Section E',
  },
  {
    id: 5, firstName: 'Johzel', middleName: '', lastName: 'Masangkay',
    name: 'Johzel Masangkay', email: 'johzel@gmail.com', password: 'student123',
    role: 'student', phone: '', department: 'BS Information Technology',
    joined: 'May 2026', avatar: null, studentNo: '24-1-05567', yearLevel: '3rd Year', section: 'Section B',
  },
  {
    id: 6, firstName: 'Karen', middleName: 'Marimar', lastName: 'Robles',
    name: 'Karen Marimar Robles', email: 'karen@gmail.com', password: 'org123',
    role: 'organizer', phone: '', department: 'BS Operational Management',
    joined: 'May 2026', organization: 'Supreme Students Government',
    orgId: 5, position: 'President', studentNo: '24-1-05560', avatar: null,
  },
  {
    id: 7, firstName: 'Tracy', middleName: '', lastName: 'Milaflores',
    name: 'Tracy Milaflores', email: 'tracy@gmail.com', password: 'student123',
    role: 'student', phone: '', department: 'BS Information Technology',
    joined: 'May 2026', avatar: null, studentNo: '24-1-07789', yearLevel: '4th Year', section: 'Section C',
  },
  {
    id: 8, firstName: 'Manuel', middleName: 'Paguagan', lastName: 'Goco',
    name: 'Manuel Paguagan Goco', email: 'manuelcedricgoco64@gmail.com', password: 'student123',
    role: 'student', phone: '', department: 'Bachelor of Elementary Education',
    joined: 'May 2026', avatar: null, studentNo: '24-1-05570', yearLevel: '1st Year', section: 'Section A',
  },
  {
    id: 9, firstName: 'Jaymark', middleName: '', lastName: 'Sucmad',
    name: 'Jaymark Sucmad', email: 'jaymark@gmail.com', password: 'student123',
    role: 'student', phone: '', department: 'BS Financial Management',
    joined: 'Apr 2026', avatar: null, studentNo: '24-1-05571', yearLevel: '2nd Year', section: 'Section A',
  },
];

export const INITIAL_EVENTS = [
  {
    id: 1, name: 'PADCCV', description: 'Programmers Animators Developers Clan Campus Visit',
    organizer: 'Programmers Animators Developers Clan', organizerId: 2, organizerName: 'Khay E. Goco',
    date: '2026-05-12', time: '09:26', endTime: '09:26', venue: 'Covered Court', status: 'approved',
    type: 'Seminar', department: 'BS Information Technology', attendees: 2, maxAttendees: 500,
    isRequired: true, archived: false, createdAt: '2026-05-12', registeredStudents: [3,4,5,7],
  },
  {
    id: 2, name: 'emee', description: 'Programmers Animators Developers Clan Event',
    organizer: 'Programmers Animators Developers Clan', organizerId: 2, organizerName: 'Khay E. Goco',
    date: '2026-05-08', time: '20:10', endTime: '20:10', venue: 'Auditorium', status: 'approved',
    type: 'Seminar', department: 'BS Information Technology', attendees: 1, maxAttendees: 300,
    isRequired: true, archived: false, createdAt: '2026-05-08', registeredStudents: [3,4,5,7],
  },
  {
    id: 3, name: 'LSC', description: 'Library Student Council Commencement',
    organizer: 'Library Student Council', organizerId: 6, organizerName: 'Karen Marimar Robles',
    date: '2026-05-13', time: '10:00', endTime: '12:00', venue: 'Auditorium', status: 'approved',
    type: 'Commencement Exercises', department: 'BS Operational Management', attendees: 0, maxAttendees: 500,
    isRequired: true, archived: false, createdAt: '2026-05-11', registeredStudents: [],
  },
  {
    id: 4, name: 'hdcvdfhu', description: 'Supreme Students Exam',
    organizer: 'Supreme Students Government', organizerId: 6, organizerName: 'Karen Marimar Robles',
    date: '2026-05-12', time: '08:00', endTime: '10:00', venue: 'Room 321', status: 'approved',
    type: 'Mr. & Ms. OMSC', department: 'BS Operational Management', attendees: 0, maxAttendees: 50,
    isRequired: false, archived: false, createdAt: '2026-05-11', registeredStudents: [],
  },
  {
    id: 5, name: 'vdfgfd', description: 'Board Exam Send-off Ceremony',
    organizer: 'Supreme Students Government', organizerId: 6, organizerName: 'Karen Marimar Robles',
    date: '2026-05-11', time: '14:00', endTime: '16:00', venue: 'Auditorium', status: 'approved',
    type: 'Board Exam Send-off', department: 'BS Operational Management', attendees: 0, maxAttendees: 200,
    isRequired: false, archived: false, createdAt: '2026-05-11', registeredStudents: [],
  },
];

export const INITIAL_REGISTRATIONS = [
  { id: 1, eventId: 1, eventName: 'PADCCV', studentId: 7, studentName: 'Tracy Milaflores', studentNo: '24-1-07789', email: 'tracy@gmail.com', qrValue: 'USER_39', registeredAt: '2026-05-12 09:26 AM', status: 'Pending' },
  { id: 2, eventId: 1, eventName: 'PADCCV', studentId: 5, studentName: 'Johzel Masangkay', studentNo: '24-1-05567', email: 'johzel@gmail.com', qrValue: 'USER_47', registeredAt: '2026-05-12 09:26 AM', status: 'Pending' },
  { id: 3, eventId: 1, eventName: 'PADCCV', studentId: 4, studentName: 'Noel Aguilar', studentNo: '24-1-05568', email: 'noel@gmail.com', qrValue: 'USER_48', registeredAt: '2026-05-12 09:26 AM', status: 'Confirmed' },
  { id: 4, eventId: 1, eventName: 'PADCCV', studentId: 3, studentName: 'Trisha dela pena', studentNo: '24-1-05569', email: 'trisha@gmail.com', qrValue: 'USER_49', registeredAt: '2026-05-12 09:26 AM', status: 'Confirmed' },
  { id: 5, eventId: 2, eventName: 'emee', studentId: 7, studentName: 'Tracy Milaflores', studentNo: '24-1-07789', email: 'tracy@gmail.com', qrValue: 'USER_39', registeredAt: '2026-05-08 08:10 PM', status: 'Confirmed' },
  { id: 6, eventId: 2, eventName: 'emee', studentId: 5, studentName: 'Johzel Masangkay', studentNo: '24-1-05567', email: 'johzel@gmail.com', qrValue: 'USER_47', registeredAt: '2026-05-08 08:10 PM', status: 'Absent' },
  { id: 7, eventId: 2, eventName: 'emee', studentId: 4, studentName: 'Noel Aguilar', studentNo: '24-1-05568', email: 'noel@gmail.com', qrValue: 'USER_48', registeredAt: '2026-05-08 08:10 PM', status: 'Absent' },
  { id: 8, eventId: 2, eventName: 'emee', studentId: 3, studentName: 'Trisha dela pena', studentNo: '24-1-05569', email: 'trisha@gmail.com', qrValue: 'USER_49', registeredAt: '2026-05-08 08:10 PM', status: 'Absent' },
];

export const INITIAL_ATTENDANCE = [
  { id: 1, eventId: 1, eventName: 'PADCCV', studentId: 3, studentName: 'Trisha dela pena', studentNo: '24-1-05569', loginTime: 'May 12, 2026 9:45 AM', logoutTime: null, status: 'ABSENT', department: 'BS Information Technology', yearLevel: '3rd Year', section: 'Section D' },
  { id: 2, eventId: 1, eventName: 'PADCCV', studentId: 4, studentName: 'Noel Aguilar', studentNo: '24-1-05568', loginTime: 'May 12, 2026 9:28 AM', logoutTime: 'May 12, 2026 9:29 AM', status: 'PRESENT', department: 'BS Information Technology', yearLevel: '2nd Year', section: 'Section E' },
  { id: 3, eventId: 2, eventName: 'emee', studentId: 7, studentName: 'Tracy Milaflores', studentNo: '24-1-07789', loginTime: 'May 8, 2026 8:04 PM', logoutTime: 'May 8, 2026 8:04 PM', status: 'PRESENT', department: 'BS Information Technology', yearLevel: '4th Year', section: 'Section C' },
];

export const INITIAL_ANNOUNCEMENTS = [
  { id: 1, title: 'dcvhh', body: 'quhglurt', organizerId: 2, isPinned: true, department: 'BS Information Technology', createdAt: '2026-05-10', createdBy: 'Khay' },
];

export const INITIAL_ORGS = [
  { id: 1, name: 'Junior Financial Managers Society', type: 'Organization', members: 0, events: 0, image: null },
  { id: 2, name: 'Junior Operations Executive Society', type: 'Organization', members: 1, events: 0, image: null },
  { id: 3, name: 'Library Student Council', type: 'Organization', members: 1, events: 1, image: null },
  { id: 4, name: 'Programmers Animators Developers Clan', type: 'Organization', members: 7, events: 2, image: null },
  { id: 5, name: 'Supreme Students Government', type: 'Organization', members: 2, events: 2, image: null },
  { id: 6, name: 'Youth Mentors Organization', type: 'Organization', members: 1, events: 0, image: null },
  { id: 7, name: 'Campus Youth Ministry in Action', type: 'Club', members: 0, events: 0, image: null },
  { id: 8, name: 'English Club', type: 'Club', members: 0, events: 0, image: null },
  { id: 9, name: 'Peer to Peer Facilitator', type: 'Club', members: 1, events: 1, image: null },
  { id: 10, name: 'Science Enthusiasts Circle', type: 'Club', members: 3, events: 0, image: null },
  { id: 11, name: 'Mathematics Alliance', type: 'Club', members: 2, events: 0, image: null },
  { id: 12, name: 'Green Campus Initiative', type: 'Club', members: 5, events: 0, image: null },
  { id: 13, name: 'Debate Society', type: 'Club', members: 4, events: 0, image: null },
];

export const EVENT_TYPES = ['Seminar','Workshop','Commencement Exercises','Mr. & Ms. OMSC','Board Exam Send-off','Sports Fest','Cultural Night','Other'];
export const DEPARTMENTS = ['BS Information Technology','BS Operational Management','BS Financial Management','Bachelor of Elementary Education','BS Nursing','BS Accountancy'];
export const MONTHLY_EVENTS = [
  {month:'Jan',events:0},{month:'Feb',events:0},{month:'Mar',events:0},{month:'Apr',events:0},
  {month:'May',events:2},{month:'Jun',events:0},{month:'Jul',events:0},{month:'Aug',events:0},
  {month:'Sep',events:0},{month:'Oct',events:0},{month:'Nov',events:0},{month:'Dec',events:0},
];