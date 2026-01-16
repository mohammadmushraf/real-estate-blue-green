const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const VERSION = process.env.VERSION || "BLUE";

const server = http.createServer((req, res) => {

  // Health check (DevOps critical)
  if (req.url === "/health") {
    res.writeHead(200);
    return res.end("OK");
  }

  // CSS file
  if (req.url.startsWith("/assets")) {
    const filePath = path.join(__dirname, req.url);
    const css = fs.readFileSync(filePath);
    res.writeHead(200, { "Content-Type": "text/css" });
    return res.end(css);
  }

  // Main website
  let html = fs.readFileSync("./views/index.html", "utf8");
  html = html.replace("{{VERSION}}", VERSION);

  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(html);
});

server.listen(PORT, () => {
  console.log(`Website running on port ${PORT} (${VERSION})`);
});

