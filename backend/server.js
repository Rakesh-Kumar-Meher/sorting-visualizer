const express = require('express');
const app = express();
const cors = require('cors');

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));

app.use(express.json());

const sortRoutes = require('./routes/sortRoutes');
app.use('/api', sortRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Sorting Visualizer API is running!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
