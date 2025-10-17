require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 8000;
const MONGODB_URI = process.env.MONGODB_URI;
connectDB(MONGODB_URI);

app.use(cors());
app.use(express.json());

console.log('✅ Routes initialized');

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

app.get('/', (req, res) => res.json({ message: 'Auth API is running' }));

app.get('/test', (req, res) => {
  res.json({ message: 'Server is running fine ✅' });
});

app.use((err, req, res, next) => {
    console.error('Unhandled error', err);
    res.status(500).json({ message: 'Server error' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
