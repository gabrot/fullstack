import { z } from 'zod';
import { Gender } from '../types';

export const NewPatientSchema = z.object({
  name: z.string(),
  ssn: z.string(),
  occupation: z.string(),
  gender: z.nativeEnum(Gender),
  dateOfBirth: z.string().refine((d) => !Number.isNaN(Date.parse(d)), { message: 'Invalid date' })
});

export type NewPatient = z.infer<typeof NewPatientSchema>;
