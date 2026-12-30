import { describe, expect, it } from 'vitest';
import { createServer } from './server.js';

describe('API foundation', () => {
  it('responds through Fastify and closes cleanly', async () => {
    const server = createServer();
    try {
      const response = await server.inject('/missing');
      expect(response.statusCode).toBe(404);
    } finally {
      await server.close();
    }
  });
});
