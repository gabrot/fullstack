import patientsData from '../../data/patients';
import { Patient, NonSensitivePatient, NewPatient } from '../types';
import { v4 as uuid } from 'uuid';

const getPatients = (): NonSensitivePatient[] => patientsData.map(({ id, name, dateOfBirth, gender, occupation }) => ({ id, name, dateOfBirth, gender, occupation }));

const getPatient = (id: string): Patient | undefined => patientsData.find(p => p.id === id);

const addPatient = (patient: NewPatient): Patient => {
  const newPatient: Patient = { id: uuid(), entries: [], ...patient };
  patientsData.push(newPatient);
  return newPatient;
};

export default { getPatients, getPatient, addPatient };
