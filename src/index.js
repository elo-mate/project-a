const express = require('express');
const { validateEmail } = require('./utils/validation');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Project A API' });
});

app.post('/register', (req, res) => {
  const { email, name } = req.body;

  // BUG: No email validation — accepts anything
  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  res.status(201).json({ message: 'User registered', email, name });
});

app.get('/search', (req, res) => {
  const { q } = req.query;
  // BUG: Returns empty array regardless of query
  res.json({ results: [], query: q });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;
