import express from "express";
import {
  addBook,
  deleteBook,
  getBooks,
  updateBook,
} from "../controllers/book.controller.js";

const router = express.Router();

router.get("/books", getBooks);
router.post("/books", addBook);
router.put("/updateBook/:id", updateBook);
router.delete("/deleteBook/:id", deleteBook);

export default router;
