import * as bookService from "../services/bookService.js";

export const getBooks = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const search = req.query.search || '';

  try {
    const { rows: books, count } = await bookService.getAllBooks(page, limit, search);
    res.json({
      books,
      totalItems: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
    });
  } catch (err) {
    console.error('Error in getBooks:', err); // Log full error on server console

    res.status(500).json({
      message: "Server error",
      error: err.message,       // Basic error message
      stack: err.stack,         // Stack trace (for dev only; remove in prod)
      ...(err.errors && {       // Sequelize validation errors (if any)
        details: err.errors.map(e => e.message),
      }),
    });
  }
};


  

export const getBookById = async (req, res) => {
  try {
    const book = await bookService.getBookById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const createBook = async (req, res) => {
    try {
      const data = req.body;
      if (req.file) {
        data.imageUrl = `/uploads/${req.file.filename}`; // save relative path
      }
      const newBook = await bookService.createBook(data);
      res.status(201).json(newBook);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };
  

export const updateBook = async (req, res) => {
    try {
      const data = req.body;
      if (req.file) {
        data.imageUrl = `/uploads/${req.file.filename}`;
      }
      const updatedBook = await bookService.updateBook(req.params.id, data);
      res.json(updatedBook);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };
  

export const deleteBook = async (req, res) => {
  try {
    await bookService.deleteBook(req.params.id);
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
