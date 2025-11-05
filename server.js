require('dotenv').config();
const express = require('express');
const cors = require('cors');

const pg = require('./config/db.postgres.js');
const mongo = require('./config/db.mongo.js');

const app = express();
app.use(cors());
app.use(express.json());

const userRoutes = require('./routes/user.routes.js');
const bookRoutes = require('./routes/book.routes.js');
const profileRoutes = require('./routes/profile.routes.js');

const bridgeRoutes = require('./routes/bridge.routes.js');

app.use('/api/users', userRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/profiles', profileRoutes);

app.use('/api', bridgeRoutes);



app.get('/health', async (req, res) => {
  try {
    const pgNow = await pg.check();
    const mongoName = await mongo.check();
    res.json({ status: 'ok', postgres_now: pgNow, mongo_db: mongoName });
  } catch (err) {
    res.status(500).json({ status: 'error', error: err.message });
  }
});

const port = process.env.PORT || 3000;

app.listen(port, async () => {
  console.log(`Server listening on port ${port}`);
  try {
    await mongo.connect();
    await pg.check();
    console.log('Connected to PostgreSQL & MongoDB');
  } catch (e) {
    console.error('DB connection failed at startup:', e.message);
  }
});


process.on('SIGINT', async () => {
  console.log('\nShutting down...');
  try {
    await Promise.all([pg.close(), mongo.close()]);
  } finally {
    process.exit(0);
  }
});
