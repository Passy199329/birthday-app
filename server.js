require('dotenv').config();

const express = require('express');
const path = require('path');
const connectDB = require('./config/db');
const { startCronJob } = require('./cron/birthdayCron');
const userRoutes = require('./routes/userRoutes');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/users', userRoutes);

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start cron job
startCronJob();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🎂 Birthday Reminder App running on http://localhost:${PORT}`);
  console.log(`   Gmail: ${process.env.GMAIL_USER || 'NOT SET (mock mode active)'}`);
});