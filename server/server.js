require('dotenv').config();

const express = require('express');
const app = express();
const cors = require('cors');
const bodyParser = require('body-parser');
const { pool } = require('./config/dbconfig');
const PORT = process.env.PORT || 4000;

// Import routes
const authRoutes = require('./routes/authRoutes');

// Middleware setup
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));



// Use routes
app.use('/api/auth', authRoutes);



app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


