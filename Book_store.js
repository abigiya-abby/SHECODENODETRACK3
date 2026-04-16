const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

// ===== BOOKS =====
let books = [
  { ID: 1, Name: "The Stranger", Author: "Albert Camus", Price: 500, Amount: 5 },
  { ID: 2, Name: "No longer Human", Author: "Osamu Dazai", Price: 450, Amount: 3 },
  { ID: 3, Name: "A short stay in hell", Author: "Steven L. Peck", Price: 550, Amount: 4 },
  { ID: 4, Name: "Tell me your dreams", Author: "Sidney Sheldon", Price: 300, Amount: 6 },
  { ID: 5, Name: "Eleanor and Park", Author: "Rainbow Rowell", Price: 400, Amount: 2 },
];


const findBookByID = (id) => books.find(book => book.ID === id);
const findBookIndex = (id) => books.findIndex(book => book.ID === id);

// ===== CREATE =====
app.post("/books", (req, res) => {
  const { Name, Author, Price, Amount } = req.body;

  if (!Name || !Author) {
    return res.status(400).json({
      error: "Name and Author are required"
    });
  }

  const newBook = {
    ID: books.length + 1,
    Name,
    Author,
    Price: Price || 0,
    Amount: Amount || 0
  };

  books.push(newBook);

  res.status(201).json({
    message: "Book added successfully",
    book: newBook
  });
});

// ===== READ ALL =====
app.get("/books", (req, res) => {
  res.status(200).json({
    count: books.length,
    books: books
  });
});

// ===== READ ONE =====
app.get("/books/:id", (req, res) => {
  const bookID = parseInt(req.params.id);
  const book = findBookByID(bookID);

  if (!book) {
    return res.status(404).json({
      error: `Book with ID ${bookID} not found`
    });
  }

  res.status(200).json({ book });
});

// ===== UPDATE =====
app.put("/books/:id", (req, res) => {
  const bookID = parseInt(req.params.id);
  const { Price, Amount } = req.body;

  const index = findBookIndex(bookID);

  if (index === -1) {
    return res.status(404).json({
      error: `Book with ID ${bookID} not found`
    });
  }

  if (Price !== undefined) {
    books[index].Price = Price;
  }

  if (Amount !== undefined) {
    books[index].Amount = Amount;
  }

  res.status(200).json({
    message: "Book updated successfully",
    book: books[index]
  });
});

// ===== DELETE =====
app.delete("/books/:id", (req, res) => {
  const bookID = parseInt(req.params.id);
  const index = findBookIndex(bookID);

  if (index === -1) {
    return res.status(404).json({
      error: `Book with ID ${bookID} not found`
    });
  }

  const deletedBook = books[index];
  books.splice(index, 1);

  res.status(200).json({
    message: "Book deleted successfully",
    book: deletedBook
  });
});

// ===== START SERVER =====
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});