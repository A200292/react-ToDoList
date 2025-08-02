const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const todoRouter = require('./routes/ToDoRoute'); // check this path is correct

app.use(cors());
app.use(express.json());

// Optional: log all incoming requests to debug
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Mount router at root
app.use('/', todoRouter);

// Optional 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Connect to MongoDB
mongoose.connect(process.env.mongo_URL)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.log(err));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
