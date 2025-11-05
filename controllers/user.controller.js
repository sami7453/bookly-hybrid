const User = require('../models/User.model.js');

exports.list = async (req, res) => { res.json(await User.listUsers()); };

exports.get = async (req, res) => {
  const one = await User.getUserById(Number(req.params.id));
  if (!one) return res.status(404).json({ error: 'User not found' });
  res.json(one);
};

exports.create = async (req, res) => {
  const { email, name } = req.body || {};
  if (!email || !name) return res.status(400).json({ error: 'email and name are required' });
  const created = await User.createUser({ email, name });
  res.status(201).json(created);
};

exports.update = async (req, res) => {
  const updated = await User.updateUser(Number(req.params.id), req.body || {});
  if (!updated) return res.status(404).json({ error: 'User not found' });
  res.json(updated);
};

exports.remove = async (req, res) => {
  const ok = await User.deleteUser(Number(req.params.id));
  if (!ok) return res.status(404).json({ error: 'User not found' });
  res.status(204).end();
};
