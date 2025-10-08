import "dotenv/config";
import express from "express";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());

import userRouter from "./routes/user.routes.js";
app.use("/users", userRouter);

app.get("/", (req, res) => {
  return res.status(200).json({ success: "Server is up and running" });
});

app.listen(PORT, (req, res) => {
  console.log(`Server is running on Port ${PORT}`);
});
