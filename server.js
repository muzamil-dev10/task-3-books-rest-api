// Task 3: REST API to manage a list of books (Node.js + Express, in-memory storage)
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware: parse JSON request bodies
app.use(express.json());

// Middleware: simple request logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// In-memory "database"
let books = [
  { id: 1, title: 'The Alchemist', author: 'Paulo Coelho' },
  { id: 2, title: 'Wings of Fire', author: 'A. P. J. Abdul Kalam' },
];
let nextId = 3;

// Helper: validate title and author
const isValid = (value) => typeof value === 'string' && value.trim() !== '';

// Home route
app.get('/', (req, res) => {
  res.json({ message: 'Books API is running. Use /books' });
});

// GET /books - return all books
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// GET /books/:id - return one book (bonus)
app.get('/books/:id', (req, res) => {
  const book = books.find((b) => b.id === parseInt(req.params.id, 10));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.status(200).json(book);
});

// POST /books - add a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body || {};
  if (!isValid(title) || !isValid(author)) {
    return res.status(400).json({ error: 'title and author are required' });
  }
  const book = { id: nextId++, title: title.trim(), author: author.trim() };
  books.push(book);
  res.status(201).json(book);
});

// PUT /books/:id - update a book by ID
app.put('/books/:id', (req, res) => {
  const book = books.find((b) => b.id === parseInt(req.params.id, 10));
  if (!book) return res.status(404).json({ error: 'Book not found' });

  const { title, author } = req.body || {};
  if (title !== undefined && !isValid(title)) {
    return res.status(400).json({ error: 'title must be a non-empty string' });
  }
  if (author !== undefined && !isValid(author)) {
    return res.status(400).json({ error: 'author must be a non-empty string' });
  }
  if (title !== undefined) book.title = title.trim();
  if (author !== undefined) book.author = author.trim();
  res.status(200).json(book);
});

// DELETE /books/:id - remove a book
app.delete('/books/:id', (req, res) => {
  const index = books.findIndex((b) => b.id === parseInt(req.params.id, 10));
  if (index === -1) return res.status(404).json({ error: 'Book not found' });
  const [deleted] = books.splice(index, 1);
  res.status(200).json({ message: 'Book deleted', book: deleted });
});

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error-handling middleware (e.g. malformed JSON)
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON in request body' });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
