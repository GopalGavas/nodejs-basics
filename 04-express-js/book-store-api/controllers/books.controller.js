import { booksTable } from "../models/books.model.js";
import { authorsTable } from "../models/author.model.js";
import { db } from "../db/index.js";
import { eq, ilike } from "drizzle-orm";

const getAllBooks = async (req, res) => {
  const search = req.query.search;

  if (search) {
    const books = await db
      .select()
      .from(booksTable)
      .where(ilike(booksTable.title, `%${search}%`));

    return res.json(books);
  }

  const books = await db.select().from(booksTable);
  return res.status(200).json(books);
};

const getBookById = async (req, res) => {
  const id = req.params.id;

  const [book] = await db
    .select()
    .from(booksTable)
    .where((table) => eq(table.id, id))
    .leftJoin(authorsTable, eq(booksTable.authorId, authorsTable.id))
    .limit(1);

  if (!book) {
    return res
      .status(404)
      .json({ message: `Book with id-${id} does not exists` });
  }

  return res.status(200).json(book);
};

const createNewBook = async (req, res) => {
  const { title, description, authorId } = req.body;

  if (!title || title === "") {
    return res.status(400).json({ message: "title is required" });
  }

  const [result] = await db
    .insert(booksTable)
    .values({
      title,
      description,
      authorId,
    })
    .returning({
      id: booksTable.id,
    });

  return res
    .status(201)
    .json({ message: "New book created successfully", id: result.id });
};

const deleteBookById = async (req, res) => {
  const id = req.params.id;

  const deletedCount = await db.delete(booksTable).where(eq(booksTable.id, id));

  if (!deletedCount) {
    return res.status(404).json({ message: `Book with id-${id} not found` });
  }

  return res.status(200).json({ message: "Book deleted successfully" });
};

export { getAllBooks, getBookById, createNewBook, deleteBookById };
