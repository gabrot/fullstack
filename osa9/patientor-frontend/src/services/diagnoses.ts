import axios from 'axios';
import { Diagnosis } from '../types';

const baseUrl = 'http://localhost:3004/api';

export const getDiagnoses = async (): Promise<Diagnosis[]> => {
  const res = await axios.get(`${baseUrl}/diagnoses`);
  return res.data;
};
