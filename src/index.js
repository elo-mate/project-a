const express = require('express');
const { validateEmail } = require('./utils/validation');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Project A API' });
});

app.post('/register', (req, res) => {
  const { email, name } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }

  res.status(201).json({ message: 'User registered', email, name });
});

app.get('/search', (req, res) => {
  const { q } = req.query;
  // BUG: Returns empty array regardless of query
  res.json({ results: [], query: q });
});

if (require.main === module) {
  const PORT = process.env.PORT || 3001;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
