import http from "node:http";
import fs from "node:fs";

const server = http.createServer((req, res) => {
  const method = req.method;
  const path = req.url;

  const log = `\n[${Date.now()}]:  ${method} - ${path}`;
  fs.appendFileSync("log.txt", log, "utf-8");

  switch (method) {
    case "GET":
      switch (path) {
        case "/":
          return res.writeHead(200).end("Hello from the server 👋");

        case "/contact-us":
          return res
            .writeHead(200)
            .end("Email: gopalgavas7@gmail.com, Phone: +91 7021597496");
        case "/tweet":
          return res.writeHead(200).end("Tweet-1\nTweet-2\nTweet-3");
      }
      break;
    case "POST":
      switch (path) {
        case "/tweet":
          return res.writeHead(201).end("Your tweet was created");
      }
      break;
  }
  return res.writeHead(404).end("You are lost");
});

server.listen(3000, () => {
  console.log("Server is listening at port 3000");
});
