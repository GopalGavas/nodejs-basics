import express from "express";

const app = express();
app.use(express.json());

const DIARY = {};

const EMAILS = new Set();

app.post("/signup", (req, res) => {
  const { name, email, password } = req.body;

  if (EMAILS.has(email)) {
    return res.status(400).json({ error: "Email already exists" });
  }

  // generate token
  const token = `${Date.now()}`;

  // do entry in diary
  DIARY[token] = { name, email, password };

  EMAILS.add(email);

  return res.status(200).json({ message: "success", token });
});

app.post("/me", (req, res) => {
  const { token } = req.body;

  if (!token) {
    return res.status(400).json({ error: "token is missing" });
  }

  if (!(token in DIARY)) {
    return res.status(400).json({ error: "Invlaid token" });
  }

  const entry = DIARY[token];

  return res.status(200).json({ data: entry });
});

app.post("/privatedata", (req, res) => {
  const { token } = req.body;

  if (!token) {
    return res.status(400).json({ error: "token is missing" });
  }

  if (!(token in DIARY)) {
    return res.status(400).json({ error: "Invlaid token" });
  }

  DIARY[token];

  return res.status(200).json({ message: "yes you are authorised" });
});

app.listen(3000, () => {
  console.log("Server is listening at port 3000");
});
