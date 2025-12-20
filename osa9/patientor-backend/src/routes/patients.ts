import express from 'express';
import patientService from '../services/patientService';
import { NewPatientSchema } from '../utils/validators';
import { NewEntrySchema } from '../utils/entryValidators';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(patientService.getPatients());
});

router.get('/:id', (req, res) => {
  const patient = patientService.getPatient(req.params.id);
  if (!patient) return res.status(404).send({ error: 'not found' });
  return res.json(patient);
});

router.post('/', (req, res) => {
  try {
    const parsed = NewPatientSchema.parse(req.body);
    const added = patientService.addPatient(parsed);
    return res.status(201).json(added);
  } catch (error: unknown) {
    if (error instanceof Error) return res.status(400).send({ error: error.message });
    return res.status(400).send({ error: 'malformatted data' });
  }
});

router.post('/:id/entries', (req, res) => {
  try {
    const parsed = NewEntrySchema.parse(req.body);
    const added = patientService.addEntry(req.params.id, parsed);
    if (!added) return res.status(404).send({ error: 'patient not found' });
    return res.status(201).json(added);
  } catch (error: unknown) {
    if (error instanceof Error) return res.status(400).send({ error: error.message });
    return res.status(400).send({ error: 'malformatted data' });
  }
});

export default router;
