import { describe, test, expect } from 'vitest';
import request from 'supertest';
import app from '../src/index';

describe('diagnoses', () => {
  test('GET /api/diagnoses returns list', async () => {
    const res = await request(app).get('/api/diagnoses');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).toHaveProperty('code');
  });
});
