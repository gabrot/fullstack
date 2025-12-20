/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-argument */

import { describe, test, expect } from 'vitest';
import request from 'supertest';
import app from './index';

describe('web-exercises endpoints', () => {
  test('GET /hello', async () => {
    const res = await request(app).get('/hello');
    expect(res.status).toBe(200);
    expect(res.text).toBe('Hello Full Stack!');
  });

  test('GET /bmi valid', async () => {
    const res = await request(app).get('/bmi').query({ height: 180, weight: 72 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ weight: 72, height: 180, bmi: 'Normal range' });
  });

  test('GET /bmi missing params', async () => {
    const res = await request(app).get('/bmi');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'malformatted parameters' });
  });

  test('POST /exercises valid', async () => {
    const body = { daily_exercises: [1, 0, 2, 0, 3, 0, 2.5], target: 2.5 };
    const res = await request(app).post('/exercises').send(body);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('periodLength');
    expect(res.body.target).toBe(2.5);
  });

  test('POST /exercises missing', async () => {
    const res = await request(app).post('/exercises').send({});
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'parameters missing' });
  });

  test('POST /exercises malformatted', async () => {
    const res = await request(app).post('/exercises').send({ daily_exercises: ['a', 'b'], target: 'x' });
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'malformatted parameters' });
  });
});
