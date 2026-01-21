const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Sample data store (in production, use a database)
let savedData = [];

// Routes

/**
 * GET /api/data
 * Retrieve all saved data
 */
app.get('/api/data', (req, res) => {
  res.json({ success: true, data: savedData });
});

/**
 * POST /api/data
 * Save new data
 */
app.post('/api/data', (req, res) => {
  const { selectedOptions } = req.body;
  
  if (!selectedOptions) {
    return res.status(400).json({ success: false, error: 'selectedOptions is required' });
  }

  const newEntry = {
    id: Date.now(),
    selectedOptions,
    createdAt: new Date()
  };

  savedData.push(newEntry);
  res.json({ success: true, data: newEntry });
});

/**
 * GET /api/data/:id
 * Retrieve specific data by ID
 */
app.get('/api/data/:id', (req, res) => {
  const { id } = req.params;
  const data = savedData.find(item => item.id === parseInt(id));

  if (!data) {
    return res.status(404).json({ success: false, error: 'Data not found' });
  }

  res.json({ success: true, data });
});

/**
 * DELETE /api/data/:id
 * Delete data by ID
 */
app.delete('/api/data/:id', (req, res) => {
  const { id } = req.params;
  const index = savedData.findIndex(item => item.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Data not found' });
  }

  const deletedData = savedData.splice(index, 1);
  res.json({ success: true, data: deletedData[0] });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
