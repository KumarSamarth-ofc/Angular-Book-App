const Book = require("../models/Book");

// GET all books
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADD book
exports.addBook = async (req, res) => {
  try {
    const { name, description } = req.body;

    const newBook = new Book({ name, description });
    await newBook.save();

    res.status(201).json(newBook);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
