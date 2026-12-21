const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const taskRoutes = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Task tracker is running');
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.use('/api/tasks', taskRoutes);

async function startServer() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err.message);
    console.error('Check MONGO_URI in server/.env or make sure MongoDB is running.');
    process.exit(1);
  }
}

startServer();
