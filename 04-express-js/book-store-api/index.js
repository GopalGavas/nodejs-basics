import "dotenv/config";
import express from "express";
import { loggerFunction } from "./middlewares/logger.middleware.js";

// NOTE: You can set custom headers but the convention is start with x eg: x-author: "Gopal Gavas"

const app = express();

app.use(express.json());
app.use(loggerFunction);

import BookRouter from "./routes/books.route.js";
import AuthorRouter from "./routes/authors.routes.js";

app.use("/books", BookRouter);
app.use("/authors", AuthorRouter);

app.listen(3000, () => {
  console.log("Server is listening on port 3000");
});
