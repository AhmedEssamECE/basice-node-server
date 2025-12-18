const fs = require("fs");
const http = require("http");
const url = require("url");

const index = fs.readFileSync(`${__dirname}/index.html`);
const about = fs.readFileSync(`${__dirname}/about.html`);
const erroPage = fs.readFileSync(`${__dirname}/404.html`);
const server = http.createServer((req, res) => {
  const { query, pathname } = url.parse(req.url, true);
  if (pathname === "/") {
    res.writeHead(200, {
      "content-type": "text/html",
    });
    res.end(index);
  } else if (pathname === "/about") {
    res.writeHead(200, {
      "content-type": "text/html",
    });
    res.end(about);
  } else {
    res.writeHead(404, {
      "content-type": "text/html",
    });
    res.end(erroPage);
  }
});
server.listen(8000, () => {
  console.log(`Server running now  `);
});
