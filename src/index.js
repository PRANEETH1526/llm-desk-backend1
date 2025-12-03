const express = require('express');
const cors = require('cors');
require('dotenv').config();

const healthRoutes = require('./routes/health');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/health', healthRoutes);
app.use('/api', apiRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    name: 'LLM Desk Backend',
    version: '1.0.0',
    status: 'running'
  });
});

// Start server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`LLM Desk Backend running on port ${PORT}`);
  });
}

module.exports = app;
