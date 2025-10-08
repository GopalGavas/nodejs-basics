import "dotenv/config";
import { db } from "./db/index.js";
import { userTable } from "./drizzle/schema.js";

const getAllUsers = async () => {
  const users = await db.select().from(userTable);
  console.log("Users in DB: ", users);
  return users;
};

const createUser = async ({ id, name, email }) => {
  await db.insert(userTable).values({
    id,
    name,
    email,
  });
};
getAllUsers();

// createUser({ id: 1, name: "Gopal", email: "gopal@gmail.com" });
// createUser({ id: 2, name: "Aakash", email: "aakash@gmail.com" });
