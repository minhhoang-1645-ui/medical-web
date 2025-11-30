// Student list
export const mockStudents = [
  {
    id: 1,
    photo: 'https://randomuser.me/api/portraits/children/10.jpg',
    fullName: 'Nguyen Van A',
    studentCode: 'HS123456',
    class: '7A1',
    gender: 'Male',
    dob: '2011-09-15',
    parentPhone: '+84 912 345 678',
    parentEmail: 'parent@example.com',
    school: 'Nguyen Du Secondary School',
    schoolYear: '2023-2024',
    homeroomTeacher: 'Ms. Tran Thi B',
    status: 'Studying',
  },
  {
    id: 2,
    photo: 'https://randomuser.me/api/portraits/children/11.jpg',
    fullName: 'Tran Thi C',
    studentCode: 'HS654321',
    class: '7A2',
    gender: 'Female',
    dob: '2012-03-22',
    parentPhone: '+84 987 654 321',
    parentEmail: 'parent2@example.com',
    school: 'Nguyen Du Secondary School',
    schoolYear: '2023-2024',
    homeroomTeacher: 'Mr. Le Van D',
    status: 'Studying',
  },
  {
    id: 3,
    photo: 'https://randomuser.me/api/portraits/children/12.jpg',
    fullName: 'Le Van E',
    studentCode: 'HS789012',
    class: '7A3',
    gender: 'Male',
    dob: '2011-12-01',
    parentPhone: '+84 912 000 111',
    parentEmail: 'parent3@example.com',
    school: 'Nguyen Du Secondary School',
    schoolYear: '2023-2024',
    homeroomTeacher: 'Ms. Nguyen Thi F',
    status: 'Temporarily Absent',
  },
];

export const mockMedicalHistory = {
  illnesses: ['Chickenpox (2017)', 'Flu (2021)'],
  chronic: ['Asthma'],
  allergies: ['Peanuts', 'Penicillin'],
  family: ['Father: Hypertension'],
};

export const mockMedicalEvents = [
  { date: '2024-05-10', type: 'First Aid', desc: 'Scraped knee during PE. Cleaned and bandaged.', staff: 'Nurse Mai' },
  { date: '2024-03-22', type: 'Doctor Visit', desc: 'Complained of headache. Rested in medical room.', staff: 'Dr. Binh' },
  { date: '2023-12-01', type: 'Incident', desc: 'Fainted in class. Parents notified.', staff: 'Nurse Mai' },
];

export const mockVaccinations = [
  { name: 'MMR', date: '2012-10-10', place: 'School', dose: '1st', status: 'Completed' },
  { name: 'DTP', date: '2013-05-15', place: 'Clinic', dose: '2nd', status: 'Completed' },
  { name: 'Hepatitis B', date: '2014-08-20', place: 'School', dose: 'Booster', status: 'Upcoming' },
];

export const mockCheckups = [
  { year: 2021, height: 135, weight: 32, vision: '10/10', bp: '110/70' },
  { year: 2022, height: 140, weight: 35, vision: '10/10', bp: '112/72' },
  { year: 2023, height: 145, weight: 38, vision: '9/10', bp: '115/75' },
];

export const mockMedications = [
  { name: 'Paracetamol', dosage: '500mg', freq: '2x/day', start: '2024-05-01', end: '2024-05-05', prescriber: 'Dr. Binh', side: 'None' },
  { name: 'Salbutamol', dosage: '2 puffs', freq: 'as needed', start: '2024-01-10', end: '2024-01-20', prescriber: 'Dr. Binh', side: 'Mild tremor' },
];

export const mockNotices = [
  { date: '2024-06-01', type: 'Vaccination Reminder', content: 'Upcoming Hepatitis B booster.', priority: 'Important', status: 'Unread' },
  { date: '2024-05-20', type: 'Health Warning', content: 'Flu outbreak in school.', priority: 'Urgent', status: 'Read' },
];

export const mockDocuments = [
  { name: 'Blood Test Result', type: 'PDF', date: '2024-05-01', url: '#' },
  { name: 'Prescription', type: 'Image', date: '2024-04-15', url: '#' },
]; 