const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 3001;

app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/saferent'; // Placeholder URI
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Could not connect to MongoDB:', err));

app.get('/', (req, res) => {
  res.send('Hello from SafeRent Backend!');
});

// Placeholder routes
const reportRoutes = require('./routes/reports');
const propertyRoutes = require('./routes/properties');
app.use('/api/reports', reportRoutes);
app.use('/api/properties', propertyRoutes);


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
