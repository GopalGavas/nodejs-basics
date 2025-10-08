import http from "node:http";

const server = http.createServer((req, res) => {
  console.log(`Incoming request at ${Date.now()}`);
  console.log(req.url);

  switch (req.url) {
    case "/":
      res.writeHead(200);
      return res.end("HomePage");
    case "/contact":
      res.writeHead(200);
      return res.end("Contact me at gopalgavas7@gmail.com");
    case "/about":
      res.writeHead(200);
      return res.end("I am a software engineer");
    default:
      res.writeHead(404);
      return res.end("You are lost");
  }
});

server.listen(3000, () => {
  console.log("Server is listening at port 3000");
});
