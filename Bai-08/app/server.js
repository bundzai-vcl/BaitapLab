const express = require('express');
const { hostname } = require('node:os');
const { createClient } = require('redis');

async function main() {
  const app = express();
  const port = Number(process.env.PORT || 3000);
  const redis = process.env.REDIS_HOST
    ? createClient({
        url: `redis://${process.env.REDIS_HOST}:6379`,
        socket: { connectTimeout: 5000, reconnectStrategy: false },
      })
    : null;
  if (redis) {
    redis.on('error', error => console.error(error.message));
    await redis.connect();
  }

  app.disable('x-powered-by');
  app.get('/', async (_req, res) => {
    const visits = redis?.isReady ? await redis.incr('devops-lab8:visits') : null;
    res.json({
      message: 'DevOps Lab 8 — CD Pipeline',
      version: '2.0.0',
      env: process.env.NODE_ENV || 'development',
      host: hostname(),
      visits,
    });
  });
  app.get('/health', (_req, res) => {
    const healthy = !redis || redis.isReady;
    res.status(healthy ? 200 : 503).json({ status: healthy ? 'OK' : 'DEGRADED' });
  });
  app.listen(port, '0.0.0.0', () => console.log(`Lab 8 running on port ${port}`));
}

main().catch(error => {
  console.error(error.message);
  process.exit(1);
});
