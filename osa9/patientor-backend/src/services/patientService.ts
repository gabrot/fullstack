import patientsData from '../../data/patients';
import { Patient, NonSensitivePatient, NewPatient, Entry } from '../types';
import { v4 as uuid } from 'uuid';

const getPatients = (): NonSensitivePatient[] => patientsData.map(({ id, name, dateOfBirth, gender, occupation }) => ({ id, name, dateOfBirth, gender, occupation }));

const getPatient = (id: string): Patient | undefined => patientsData.find(p => p.id === id);

const addPatient = (patient: NewPatient): Patient => {
  const newPatient: Patient = { id: uuid(), entries: [], ...patient };
  patientsData.push(newPatient);
  return newPatient;
};

const addEntry = (patientId: string, entry: Omit<Entry, 'id'>): Entry | undefined => {
  const patient = patientsData.find(p => p.id === patientId);
  if (!patient) return undefined;
  const newEntry: Entry = { id: uuid(), ...entry } as Entry;
  patient.entries.push(newEntry);
  return newEntry;
};

export default { getPatients, getPatient, addPatient, addEntry };
