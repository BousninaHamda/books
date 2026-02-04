import Book from "../models/book.model.js";

export const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    if (books.length === 0) {
      return res.status(404).json({ message: "No books found" });
    }
    return res.status(200).json({
      success: true,
      message: "Books retrieved successfully",
      data: books,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching books",
      error: error.message,
    });
  }
};

export const getSingleBook = async (req, res) => {
  const { id } = req.params;
  try {
    const book = await Book.findById(id);
    return res.status(200).json({
      success: true,
      message: "book retrieved successfully",
      data: book,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching books",
      error: error.message,
    });
  }
};

export const addBook = async (req, res) => {
  try {
    const { title, author, releaseYear, pages, genre } = req.body;

    if (!title || !author || !releaseYear || !pages || !genre) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    const newBook = new Book({
      title,
      author,
      releaseYear,
      pages,
      genre,
    });

    const savedBook = await newBook.save();

    return res.status(201).json({
      success: true,
      message: `Book titled ${title} added successfully`,
      data: savedBook,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Book with this title already exists",
      });
    }
    return res.status(500).json({
      success: false,
      message: "Error adding book",
      error: error.message,
    });
  }
};

export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;

    const updatedBook = await Book.findByIdAndUpdate(id, updatedData, {
      new: true,
    });

    if (!updatedBook) {
      return res.status(404).json({
        success: false,
        message: `Book with ID ${id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      message: `Book with ID ${id} updated successfully`,
      data: updatedBook,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Book with this title already exists",
      });
    }
    return res.status(500).json({
      success: false,
      message: "Error updating book",
      error: error.message,
    });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBook = await Book.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: `Book with ID ${id} deleted successfully`,
      data: deletedBook,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error deleting book",
      error: error.message,
    });
  }
};
