require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.postgres_db,
});

pool.on('error', (err) => {
  console.error('Unexpected PG error', err);
  process.exit(1);
});

async function query(text, params) {
  return pool.query(text, params);
}

async function check() {
  const { rows } = await pool.query('SELECT NOW()');
  return rows[0].now;
}

async function close() {
  await pool.end();
}

module.exports = { query, check, close, pool };
