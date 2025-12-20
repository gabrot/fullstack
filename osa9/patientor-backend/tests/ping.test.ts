import { describe, test, expect } from 'vitest';
import request from 'supertest';
import app from '../src/index';

describe('ping', () => {
  test('/api/ping returns pong', async () => {
    const res = await request(app).get('/api/ping');
    expect(res.status).toBe(200);
    expect(res.text).toBe('pong');
  });
});
