import Router from "express";
import { db } from "../db/index.js";
import { usersTable, userSessions } from "../db/schema.js";
import { eq } from "drizzle-orm";
import { randomBytes } from "node:crypto";
import { createHmac } from "node:crypto";
import { checkLoggedIn } from "../middlewares/auth.middleware.js";
import jwt from "jsonwebtoken";

const router = Router();

router.patch("/", checkLoggedIn, async (req, res) => {
  const user = req.user;
  const { name } = req.body;

  if (!user) {
    return res.status(401).json({ message: "you are not logged in" });
  }

  await db.update(usersTable).set({ name }).where(eq(usersTable.id, user.id));

  return res.status(200).json({ status: "name updated successfully" });
});

router.get("/", checkLoggedIn, async (req, res) => {
  const user = req.user;

  if (!user) {
    return res.status(401).json({ error: "you are not logged in" });
  }

  return res
    .status(200)
    .json({ message: "user fetched successfully", data: user });
});

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  const [existingUser] = await db
    .select({
      email: usersTable.email,
    })
    .from(usersTable)
    .where((table) => eq(table.email, email));

  if (existingUser) {
    return res
      .status(400)
      .json({ error: "user with this email already exists" });
  }

  const salt = randomBytes(256).toString("hex");
  const hashedPassword = createHmac("sha256", salt)
    .update(password)
    .digest("hex");

  const [user] = await db
    .insert(usersTable)
    .values({
      name,
      email,
      password: hashedPassword,
      salt,
    })
    .returning({ id: usersTable.id });

  return res.status(201).json({
    status: "success",
    data: {
      userId: user.id,
    },
  });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const [existingUser] = await db
    .select({
      id: usersTable.id,
      email: usersTable.email,
      salt: usersTable.salt,
      password: usersTable.password,
      name: usersTable.name,
    })
    .from(usersTable)
    .where((table) => eq(table.email, email));

  if (!existingUser) {
    return res
      .status(404)
      .json({ error: "user with this email does not exists" });
  }

  const salt = existingUser.salt;
  const oldHash = existingUser.password;

  const newHash = createHmac("sha256", salt).update(password).digest("hex");

  if (newHash !== oldHash) {
    return res.status(404).json({ error: "Invalid password" });
  }

  const payload = {
    id: existingUser.id,
    email: existingUser.email,
    name: existingUser.name,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET);

  return res.status(200).json({
    status: "user logged in successfully",
    token,
  });
});

export default router;
