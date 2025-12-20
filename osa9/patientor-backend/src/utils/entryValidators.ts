import { z } from 'zod';
import { HealthCheckRating } from '../types';

const base = z.object({
  date: z.string().refine((d) => !Number.isNaN(Date.parse(d)), { message: 'Invalid date' }),
  specialist: z.string(),
  description: z.string(),
  diagnosisCodes: z.array(z.string()).optional()
});

const healthCheck = base.extend({
  type: z.literal('HealthCheck'),
  healthCheckRating: z.nativeEnum(HealthCheckRating)
});

const occupational = base.extend({
  type: z.literal('OccupationalHealthcare'),
  employerName: z.string().optional(),
  sickLeave: z
    .object({ startDate: z.string(), endDate: z.string() })
    .optional()
});

const hospital = base.extend({
  type: z.literal('Hospital'),
  discharge: z.object({ date: z.string(), criteria: z.string() }).optional()
});

export const NewEntrySchema = z.discriminatedUnion('type', [healthCheck, occupational, hospital]);
export type NewEntry = z.infer<typeof NewEntrySchema>;
