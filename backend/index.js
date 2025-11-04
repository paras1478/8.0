const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const routes = require('./routes'); // your main router

const app = express();
app.use(cors());
app.use(express.json());

const mongoURI = 'mongodb+srv://pankaj147878:pankaj%40123@cluster0.6svuivj.mongodb.net/myDatabase';

// ✅ Connect only once here
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/v1', routes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
