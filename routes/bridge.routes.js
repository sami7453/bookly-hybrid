const router = require('express').Router();
const pg = require('../config/db.postgres.js');
const Profile = require('../models/Profile.model.js');

router.get('/user-full/:id', async (req, res) => {
  const id = Number(req.params.id);
  const { rows } = await pg.query('SELECT id, email, name FROM users WHERE id=$1', [id]);
  const user = rows[0];
  if (!user) return res.status(404).json({ error: 'User not found' });

  const profile = await Profile.findOne({ userId: id }).lean();
  res.json({ user, profile: profile ?? null });
});

module.exports = router;
