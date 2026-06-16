const http = require("http");
const fs = require("fs");
const path = require("path");

const port = Number(process.env.PORT || 3000);
const file = path.join(__dirname, "static", "index.html");

const server = http.createServer((request, response) => {
  if (request.url === "/" || request.url === "/index.html") {
    fs.readFile(file, "utf8", (error, html) => {
      if (error) {
        response.writeHead(500, { "Content-Type": "text/plain" });
        response.end("Unable to load Flex.");
        return;
      }

      response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      response.end(html);
    });
    return;
  }

  response.writeHead(404, { "Content-Type": "text/plain" });
  response.end("Not found");
});

server.listen(port, () => {
  console.log(`Flex static website running at http://localhost:${port}`);
});
