import Router from "express";
import {
  createNewBook,
  deleteBookById,
  getAllBooks,
  getBookById,
} from "../controllers/books.controller.js";

const router = Router();

router.get("/", getAllBooks);

router.get("/:id", getBookById);

router.post("/", createNewBook);

router.delete("/:id", deleteBookById);

export default router;
