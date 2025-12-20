import { Patient, Gender } from '../src/types';

const patients: Patient[] = [
  {
    id: '1',
    name: 'John Doe',
    ssn: '123-45-6789',
    occupation: 'Engineer',
    gender: Gender.Male,
    dateOfBirth: '1980-01-01',
    entries: []
  },
  {
    id: '2',
    name: 'Mary Smith',
    ssn: '987-65-4321',
    occupation: 'Teacher',
    gender: Gender.Female,
    dateOfBirth: '1990-05-05',
    entries: []
  }
];

export default patients;
