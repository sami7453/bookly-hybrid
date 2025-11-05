const pg = require('../config/db.postgres.js');

async function listBooks() {
  const { rows } = await pg.query(
    `SELECT id, title, author, year, available
     FROM books
     ORDER BY id`
  );
  return rows;
}

async function getBookById(id) {
  const { rows } = await pg.query(
    `SELECT id, title, author, year, available
     FROM books
     WHERE id=$1`,
    [id]
  );
  return rows[0] || null;
}

async function createBook({ title, author, year, available }) {
  const avail = (available === undefined ? true : available);
  const { rows } = await pg.query(
    `INSERT INTO books(title, author, year, available)
     VALUES ($1,$2,$3,$4)
     RETURNING id, title, author, year, available`,
    [title, author ?? null, year ?? null, avail]
  );
  return rows[0];
}

async function updateBook(id, { title, author, year, available }) {
  const { rows } = await pg.query(
    `UPDATE books
     SET title     = COALESCE($1, title),
         author    = COALESCE($2, author),
         year      = COALESCE($3, year),
         available = COALESCE($4, available)
     WHERE id=$5
     RETURNING id, title, author, year, available`,
    [
      title ?? null,
      author ?? null,
      year ?? null,
      (available === undefined ? null : available),
      id
    ]
  );
  return rows[0] || null;
}

async function deleteBook(id) {
  const { rowCount } = await pg.query('DELETE FROM books WHERE id=$1', [id]);
  return rowCount > 0;
}

module.exports = {
  listBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};
