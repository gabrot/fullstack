import { describe, test, expect } from 'vitest';
import request from 'supertest';
import app from '../src/index';

describe('entries', () => {
  test('POST /api/patients/:id/entries adds a healthcheck entry', async () => {
    const entry = {
      type: 'HealthCheck',
      date: '2025-01-01',
      specialist: 'Dr Test',
      description: 'All good',
      healthCheckRating: 0
    };

    const res = await request(app).post('/api/patients/1/entries').send(entry);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.type).toBe('HealthCheck');

    // fetch patient and verify entry in list
    const patient = await request(app).get('/api/patients/1');
    expect(patient.body.entries.some((e: any) => e.description === 'All good')).toBe(true);
  });

  test('POST /api/patients/:id/entries fails on invalid data', async () => {
    const bad = { type: 'HealthCheck', date: 'invalid-date', specialist: 'X', description: 'bad' };
    const res = await request(app).post('/api/patients/1/entries').send(bad);
    expect(res.status).toBe(400);
  });

  test('POST /api/patients/:id/entries returns 404 for unknown patient', async () => {
    const entry = {
      type: 'HealthCheck',
      date: '2025-01-01',
      specialist: 'Dr Test',
      description: 'All good',
      healthCheckRating: 0
    };

    const res = await request(app).post('/api/patients/unknown/entries').send(entry);
    expect(res.status).toBe(404);
  });
});