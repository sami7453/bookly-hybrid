require('dotenv').config();
const mongoose = require('mongoose');

let connecting;

async function connect() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!connecting) {
    connecting = mongoose.connect(process.env.mongo_db, {
      serverSelectionTimeoutMS: 5000,
    });
  }
  await connecting;
  return mongoose.connection;
}

async function check() {
  await connect();
  const res = await mongoose.connection.db.admin().command({ ping: 1 });
  return res.ok === 1 ? mongoose.connection.name : 'unknown';
}

async function close() {
  if (mongoose.connection.readyState !== 0) await mongoose.disconnect();
}

module.exports = { connect, check, close };
