const pg = require('../config/db.postgres.js');

async function listUsers() {
  const { rows } = await pg.query('SELECT id, email, name FROM users ORDER BY id');
  return rows;
}

async function getUserById(id) {
  const { rows } = await pg.query('SELECT id, email, name FROM users WHERE id=$1', [id]);
  return rows[0] || null;
}

async function createUser({ email, name }) {
  const { rows } = await pg.query(
    'INSERT INTO users(email, name) VALUES ($1,$2) RETURNING id, email, name',
    [email, name]
  );
  return rows[0];
}

async function updateUser(id, { email, name }) {
  const { rows } = await pg.query(
    `UPDATE users
     SET email = COALESCE($1,email),
         name  = COALESCE($2,name)
     WHERE id=$3
     RETURNING id, email, name`,
    [email ?? null, name ?? null, id]
  );
  return rows[0] || null;
}

async function deleteUser(id) {
  const { rowCount } = await pg.query('DELETE FROM users WHERE id=$1', [id]);
  return rowCount > 0;
}

module.exports = {
  listUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
