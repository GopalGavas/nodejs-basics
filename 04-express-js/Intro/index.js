import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("HomePage");
});

app.get("/contact-us", (req, res) => {
  res.send("You can contact me at my email address");
});

app.post("/tweets", (req, res) => {
  res.status(201).send("Tweets created successfully");
});

app.get("/tweets", (req, res) => {
  res.send("Tweets fetched successfully");
});

app.listen(3000, () => {
  console.log("Server is listening on port 3000");
});
