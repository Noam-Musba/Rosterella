import { createServer } from './server.js';

const server = createServer();
server.listen({ port: 3001, host: '127.0.0.1' }).catch((error: unknown) => {
  server.log.error(error);
  process.exitCode = 1;
});
