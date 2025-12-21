import axios from 'axios';
import { Patient, NonSensitivePatient, NewEntry } from '../types';

const baseUrl = 'http://127.0.0.1:3004/api';

export const getPatients = async (): Promise<NonSensitivePatient[]> => {
  const res = await axios.get(`${baseUrl}/patients`);
  return res.data;
};

export const getPatient = async (id: string): Promise<Patient> => {
  const res = await axios.get(`${baseUrl}/patients/${id}`);
  return res.data;
};

export const addEntry = async (id: string, entry: NewEntry): Promise<any> => {
  const res = await axios.post(`${baseUrl}/patients/${id}/entries`, entry);
  return res.data;
};
