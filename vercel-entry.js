// Root Vercel entry point for Swim Bangar.
// This avoids relying only on /api folder routing.
process.env.NODE_ENV = process.env.NODE_ENV || 'production';
process.env.LOG_DIR = process.env.LOG_DIR || '/tmp/swimbangar-logs';
process.env.APP_ROOT_DIR = process.env.APP_ROOT_DIR || process.cwd();

// First deploy can run in temporary demo mode without database variables.
// For real production data, add DATABASE_URL and DB_PROVIDER=postgres in Vercel.
if (!process.env.DB_PROVIDER) {
  process.env.DB_PROVIDER = process.env.DATABASE_URL ? 'postgres' : 'json';
}
if (process.env.DB_PROVIDER === 'json') {
  process.env.DB_JSON_PATH = process.env.DB_JSON_PATH || '/tmp/swimbangar-db.json';
}
if (process.env.DB_PROVIDER === 'postgres') {
  process.env.PGSSL = process.env.PGSSL || 'require';
}

const { app } = require('./server');
const { bootstrapDb } = require('./lib/store');

let bootstrapPromise;
function ensureBootstrap() {
  if (!bootstrapPromise) {
    bootstrapPromise = bootstrapDb().catch((error) => {
      bootstrapPromise = null;
      throw error;
    });
  }
  return bootstrapPromise;
}

module.exports = async function handler(req, res) {
  try {
    await ensureBootstrap();
    return app(req, res);
  } catch (error) {
    console.error('Vercel bootstrap error:', error);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({
      error: 'Server belum siap. Pastikan file GitHub lengkap. Untuk data permanen, isi DATABASE_URL PostgreSQL di Vercel.',
      detail: process.env.NODE_ENV === 'production' ? undefined : error.message
    }));
  }
};
