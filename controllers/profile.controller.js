const Profile = require('../models/Profile.model.js');

exports.list = async (req, res) => {
  const docs = await Profile.find().lean();
  res.json(docs);
};

exports.getByUser = async (req, res) => {
  const userId = Number(req.params.userId);
  const doc = await Profile.findOne({ userId }).lean();
  if (!doc) return res.status(404).json({ error: 'Profile not found' });
  res.json(doc);
};

exports.createOrReplace = async (req, res) => {
  const userId = Number(req.params.userId);
  const { preferences, history } = req.body || {};


  if (!preferences || !preferences.author || !preferences.genre) {
    return res.status(400).json({
      error: 'preferences.author and preferences.genre are required'
    });
  }

  const doc = await Profile.findOneAndUpdate(
    { userId },
    { userId, preferences, history },
    {
      new: true,
      upsert: true,
      setDefaultsOnInsert: true,
      runValidators: true,
      context: 'query'
    }
  );

  res.status(201).json(doc);
};

exports.patch = async (req, res) => {
  const userId = Number(req.params.userId);
  const updateSet = {};
  const updateOps = {};


  if (req.body?.preferences) {
    if (req.body.preferences.author !== undefined) {
      updateSet['preferences.author'] = req.body.preferences.author;
    }
    if (req.body.preferences.genre !== undefined) {
      updateSet['preferences.genre'] = req.body.preferences.genre;
    }
  }


  if (req.body?.history) {
    updateOps.$push = { history: { $each: req.body.history } };
  }

  if (Object.keys(updateSet).length) {
    updateOps.$set = { ...(updateOps.$set || {}), ...updateSet };
  }

  const doc = await Profile.findOneAndUpdate(
    { userId },
    updateOps,
    { new: true, runValidators: true, context: 'query' }
  );

  if (!doc) return res.status(404).json({ error: 'Profile not found' });
  res.json(doc);
};
