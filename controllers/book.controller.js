const Book = require('../models/Book.model.js');

exports.list = async (req, res) => {
  res.json(await Book.listBooks());
};

exports.get = async (req, res) => {
  const one = await Book.getBookById(Number(req.params.id));
  if (!one) return res.status(404).json({ error: 'Book not found' });
  res.json(one);
};

exports.create = async (req, res) => {
  const { title } = req.body || {};
  if (!title) return res.status(400).json({ error: 'title is required' });


  const created = await Book.createBook({
    title,
    author: req.body.author,
    year: req.body.year,
    available: req.body.available,
  });
  res.status(201).json(created);
};

exports.update = async (req, res) => {
  const id = Number(req.params.id);


  const payload = {
    title: req.body?.title,
    author: req.body?.author,
    year: req.body?.year,
  };
  if ('available' in (req.body || {})) {
    payload.available = req.body.available;
  }

  const updated = await Book.updateBook(id, payload);
  if (!updated) return res.status(404).json({ error: 'Book not found' });
  res.json(updated);
};

exports.remove = async (req, res) => {
  const ok = await Book.deleteBook(Number(req.params.id));
  if (!ok) return res.status(404).json({ error: 'Book not found' });
  res.status(204).end();
};
