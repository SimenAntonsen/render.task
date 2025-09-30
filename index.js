const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Hello, Express!');
});

app.get('/message', (req, res) => {
  res.json({ message: 'Welcome to the API!' });
});

app.get('/about', (req, res) => {
  res.json({
    name: 'Simen',
    project: 'This is a simple Express.js API with a few example routes.'
  });
});

app.get('/random-number', (req, res) => {
  const randomNumber = Math.floor(Math.random() * 10) + 1;
  res.json({ number: randomNumber });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
