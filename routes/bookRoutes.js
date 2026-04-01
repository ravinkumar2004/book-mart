const express = require("express");
const Book = require("../models/Book");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Add Book
router.post("/", auth, async (req, res) => {
  const book = new Book({
    ...req.body,
    user: req.user.id
  });

  await book.save();
  res.json(book);
});

// Get Books
router.get("/", async (req, res) => {
  const books = await Book.find().populate("user", "name");
  res.json(books);
});

// Delete Book
router.delete("/:id", auth, async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;