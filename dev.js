const http = require("http");
const fs = require("fs");
const path = require("path");
const build = require("./build");

const PORT = 3000;
const distDir = path.join(__dirname, "dist");

build();

let clients = [];
function notifyClients() {
  clients.forEach((res) => res.write("data: reload\n\n"));
}

let debounceTimer;
function onFileChange(filename) {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    console.log(`\nChange detected in ${filename}. Rebuilding...`);
    try {
      build();
      notifyClients();
    } catch (err) {
      console.error("Build failed:", err);
    }
  }, 50);
}

const watchTargets = [
  "layout.html",
  "style.css",
  "script.js",
  "content",
  "assets",
];
watchTargets.forEach((target) => {
  if (fs.existsSync(target)) {
    fs.watch(target, { recursive: true }, (event, filename) => {
      onFileChange(filename || target);
    });
  }
});

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

const server = http.createServer((req, res) => {
  if (req.url === "/__reload") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    });
    clients.push(res);
    req.on("close", () => {
      clients = clients.filter((c) => c !== res);
    });
    return;
  }

  let parsedUrl = req.url.split("?")[0];
  if (parsedUrl === "/") parsedUrl = "/index.html";
  if (!path.extname(parsedUrl) && !parsedUrl.endsWith("/")) {
    parsedUrl += ".html";
  }

  let filePath = path.join(distDir, parsedUrl);

  let is404 = false;
  if (!fs.existsSync(filePath)) {
    filePath = path.join(distDir, "404.html");
    is404 = true;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end("Internal Server Error");
      return;
    }

    res.writeHead(is404 ? 404 : 200, { "Content-Type": contentType });

    if (contentType.startsWith("text/html")) {
      const injected = data
        .toString()
        .replace(
          "</body>",
          `<script>new EventSource('/__reload').onmessage = () => location.reload();</script></body>`,
        );
      res.end(injected);
    } else {
      res.end(data);
    }
  });
});

server.listen(PORT, () => {
  console.log(`\nDev server ready at: \x1b[36mhttp://localhost:${PORT}\x1b[0m`);
  console.log("Watching for file changes...\n");
});
