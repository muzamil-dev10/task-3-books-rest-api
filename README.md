# Task 3: Books REST API (Node.js + Express)

A simple REST API for CRUD operations on books. Data is stored **in memory** (no database), so it resets when the server restarts.

## Setup & Run
```bash
npm install
npm start        # or: node server.js
```
Server runs at `http://localhost:3000`.

## Endpoints
| Method | URL | Description | Success |
|--------|-----|-------------|---------|
| GET | `/books` | Get all books | 200 |
| GET | `/books/:id` | Get one book | 200 |
| POST | `/books` | Add a book (`{title, author}`) | 201 |
| PUT | `/books/:id` | Update a book | 200 |
| DELETE | `/books/:id` | Delete a book | 200 |

Errors: `400` invalid/missing input or bad JSON, `404` book/route not found.

## Testing (Postman or curl)
```bash
curl http://localhost:3000/books
curl -X POST http://localhost:3000/books -H "Content-Type: application/json" -d '{"title":"Clean Code","author":"Robert C. Martin"}'
curl -X PUT http://localhost:3000/books/1 -H "Content-Type: application/json" -d '{"title":"New Title"}'
curl -X DELETE http://localhost:3000/books/2
```
In Postman, set the body to **raw -> JSON** for POST and PUT.

## Screenshots
See the `screenshots/` folder.

## Concepts used
REST API, Express routing, HTTP methods, JSON parsing (`express.json()`), middleware (logger, error handler), CRUD, status codes.
