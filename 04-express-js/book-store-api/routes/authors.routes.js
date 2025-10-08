import Router from "express";
import {
  createAuthor,
  deleteAuthorById,
  getAllAuthors,
  getAllBooksByAuthor,
  getAuthorById,
} from "../controllers/author.controller.js";

const router = Router();

router.get("/", getAllAuthors);

router.get("/:id", getAuthorById);

router.post("/", createAuthor);

router.get("/:id/books", getAllBooksByAuthor);

router.delete("/:id", deleteAuthorById);

export default router;
