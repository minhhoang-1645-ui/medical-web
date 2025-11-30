const mockEvents = [
  {
    id: 1,
    name: 'Annual Health Checkup',
    description: 'Comprehensive health checkup for all students.',
    start: '2024-09-10 08:00',
    end: '2024-09-10 16:00',
    location: 'School Gymnasium',
    inCharge: 'Dr. John Doe',
    status: 'upcoming',
    participants: [
      { id: 1, name: 'Nguyen Van A', status: 'confirmed' },
      { id: 2, name: 'Tran Thi B', status: 'absent', reason: 'Sick' },
      { id: 3, name: 'Le Van C', status: 'confirmed' },
    ],
    attachments: [],
    notes: '',
  },
  {
    id: 2,
    name: 'Flu Vaccination',
    description: 'Annual flu vaccination for grade 6-9.',
    start: '2024-10-05 09:00',
    end: '2024-10-05 12:00',
    location: 'School Clinic',
    inCharge: 'Nurse Mai',
    status: 'upcoming',
    participants: [
      { id: 4, name: 'Pham Thi D', status: 'confirmed' },
      { id: 5, name: 'Hoang Van E', status: 'confirmed' },
    ],
    attachments: [],
    notes: '',
  },
  {
    id: 3,
    name: 'Mental Health Seminar',
    description: 'Seminar on mental health awareness for students and parents.',
    start: '2024-05-20 14:00',
    end: '2024-05-20 16:00',
    location: 'Auditorium',
    inCharge: 'Dr. Binh',
    status: 'finished',
    participants: [
      { id: 6, name: 'Nguyen Van F', status: 'confirmed' },
      { id: 7, name: 'Tran Thi G', status: 'absent', reason: 'Family emergency' },
    ],
    attachments: ['minutes.pdf', 'photo1.jpg'],
    notes: 'Discussed stress management. No health abnormalities detected.',
  },
];

export default mockEvents; 