const mongoose = require('mongoose');

const HistorySchema = new mongoose.Schema({
  book: { type: String, required: true },
  rating: { type: Number, min: 0, max: 5 },
  comment: { type: String },
  at: { type: Date, default: Date.now }
}, { _id: false });

const PreferencesSchema = new mongoose.Schema({
  author: { type: String, trim: true },
  genre:  { type: String, trim: true },
}, { _id: false });

const ProfileSchema = new mongoose.Schema({
  userId: { type: Number, index: true, required: true, unique: true },
  preferences: { type: PreferencesSchema },
  history: { type: [HistorySchema], default: () => [] }
}, { timestamps: true });


ProfileSchema.index({ 'preferences.author': 1 });
ProfileSchema.index({ 'preferences.genre': 1 });

module.exports = mongoose.model('Profile', ProfileSchema);
