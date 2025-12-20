import { describe, test, expect } from 'vitest';
import request from 'supertest';
import app from '../src/index';

describe('patients', () => {
  test('GET /api/patients returns non-sensitive list', async () => {
    const res = await request(app).get('/api/patients');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).not.toHaveProperty('ssn');
    expect(res.body[0]).not.toHaveProperty('entries');
  });

  test('POST /api/patients adds a patient', async () => {
    const newPatient = {
      name: 'Alice New',
      ssn: '111-22-3333',
      occupation: 'Developer',
      gender: 'female',
      dateOfBirth: '1995-05-05'
    };

    const res = await request(app).post('/api/patients').send(newPatient);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe('Alice New');
  });

  test('POST /api/patients fails on bad data', async () => {
    const bad = { name: 'Bad' };
    const res = await request(app).post('/api/patients').send(bad);
    expect(res.status).toBe(400);
  });
});
