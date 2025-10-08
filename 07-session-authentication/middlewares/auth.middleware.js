// import { db } from "../db/index.js";
// import { usersTable, userSessions } from "../db/schema.js";
// import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";

// "TOKEN BASED AUTH CHECK"
export const checkLoggedIn = async (req, res, next) => {
  const tokenHeader = req.headers["authorization"];

  if (!tokenHeader) {
    return next();
  }

  if (!tokenHeader.startsWith("Bearer")) {
    return res
      .status(401)
      .json({ error: "Authorization token must start with Bearer" });
  }

  const token = tokenHeader.split(" ")[1];

  const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

  req.user = decodedToken;
  next();
};

// "SESSION BASED AUTH CHECK"
// export const checkLoggedIn = async (req, res, next) => {
//   const sessionId = req.headers["session-id"];

//   if (!sessionId) {
//     next();
//   }

//   const [data] = await db
//     .select({
//       sessionId: userSessions.id,
//       id: usersTable.id,
//       name: usersTable.name,
//       email: usersTable.email,
//     })
//     .from(userSessions)
//     .innerJoin(usersTable, eq(usersTable.id, userSessions.userId))
//     .where((table) => eq(table.sessionId, sessionId));

//   if (!data) {
//     next();
//   }

//   req.user = data;
//   next();
// };
