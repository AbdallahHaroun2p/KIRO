import request from 'supertest';
import app from './server';

describe('Express Server API Tests', () => {
  test('POST /api/command endpoint exists and accepts requests', async () => {
    const response = await request(app)
      .post('/api/command')
      .send({ input: 'help' });

    expect(response.status).toBe(200);
  });

  test('endpoint returns correct HTTP status codes for valid requests', async () => {
    const response = await request(app)
      .post('/api/command')
      .send({ input: 'whoami' });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('output');
    expect(response.body).toHaveProperty('status');
    expect(response.body).toHaveProperty('timestamp');
  });

  test('endpoint returns 400 for malformed requests', async () => {
    const response = await request(app)
      .post('/api/command')
      .send({ wrongField: 'test' });

    expect(response.status).toBe(400);
    expect(response.body.status).toBe('error');
  });

  test('endpoint returns CommandResponse structure', async () => {
    const response = await request(app)
      .post('/api/command')
      .send({ input: 'ls' });

    expect(response.body).toHaveProperty('output');
    expect(response.body).toHaveProperty('status');
    expect(response.body).toHaveProperty('timestamp');
    expect(typeof response.body.output).toBe('string');
    expect(['success', 'error']).toContain(response.body.status);
    expect(typeof response.body.timestamp).toBe('number');
  });
});
