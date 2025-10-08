import http from "node:http";

const server = http.createServer(function (req, res) {
  console.log("I got an incoming request");
  res.writeHead(200);
  res.end("Req resolved, thanks for visiting the server :)");
});

server.listen(3000, () => {
  console.log("http server is up and running on port 3000");
});
