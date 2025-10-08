import { authorsTable } from "../models/author.model.js";
import { booksTable } from "../models/books.model.js";
import { db } from "../db/index.js";
import { eq } from "drizzle-orm";

const getAllAuthors = async (req, res) => {
  const authors = await db.select().from(authorsTable);
  return res.status(200).json(authors);
};

const getAuthorById = async (req, res) => {
  const id = req.params.id;

  const [author] = await db
    .select()
    .from(authorsTable)
    .where(eq(authorsTable.id, id));

  if (!author) {
    return res
      .status(404)
      .json({ message: `author with id-${id} does not exists` });
  }

  return res.status(200).json({
    author,
    message: `author data with id-${id} fetched successfully`,
  });
};

const createAuthor = async (req, res) => {
  const { firstName, lastName, email } = req.body;

  if (!firstName || !email) {
    return res
      .status(401)
      .json({ message: "firstName and email are required" });
  }

  const [result] = await db
    .insert(authorsTable)
    .values({ firstName, lastName, email })
    .returning({ id: authorsTable.id });

  return res
    .status(201)
    .json({ message: "author created successfully", id: result.id });
};

const getAllBooksByAuthor = async (req, res) => {
  const id = req.params.id;

  const [author] = await db
    .select()
    .from(authorsTable)
    .where(eq(authorsTable.id, id));

  if (!author) {
    return res
      .status(404)
      .json({ message: `author with id-${id} does not exists` });
  }

  const books = await db
    .select()
    .from(booksTable)
    .where(eq(booksTable.authorId, author.id));

  if (!books || books.length === 0) {
    return res
      .status(200)
      .json({ message: "Author has not written any books yet" });
  }

  return res.status(200).json({
    message: `Books written by author with id-${author.id} fetched successully`,
    books,
  });
};

const deleteAuthorById = async (req, res) => {
  const id = req.params.id;

  const result = await db
    .delete(authorsTable)
    .where(eq(authorsTable.id, id))
    .returning({ id: authorsTable.id });

  if (!result || result.length === 0) {
    return res
      .status(404)
      .json({ message: `Author with id-${id} does not exists` });
  }

  return res
    .status(200)
    .json({ message: `Author with id-${id} deleted successfully` });
};

export {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  getAllBooksByAuthor,
  deleteAuthorById,
};
