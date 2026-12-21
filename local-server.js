// Local dev server that mimics the API Gateway (non-proxy "AWS" integration)
// in front of the vjsdev-chat Lambda: the POST body is passed as the event,
// and the handler's return value is sent back as the JSON response body.
//
// Usage: node --env-file=.env local-server.js   (or: npm start)

const http = require("http");
const { handler } = require("./index");

const PORT = process.env.PORT || 3001;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

http
  .createServer((req, res) => {
    if (req.method === "OPTIONS") {
      res.writeHead(204, CORS);
      return res.end();
    }
    if (req.method !== "POST") {
      res.writeHead(405, CORS);
      return res.end();
    }

    let raw = "";
    req.on("data", (chunk) => (raw += chunk));
    req.on("end", async () => {
      let event;
      try {
        event = JSON.parse(raw || "{}");
      } catch {
        res.writeHead(400, { ...CORS, "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "Invalid JSON body" }));
      }
      try {
        const result = await handler(event);
        res.writeHead(200, { ...CORS, "Content-Type": "application/json" });
        res.end(JSON.stringify(result));
      } catch (e) {
        console.error(e);
        res.writeHead(502, { ...CORS, "Content-Type": "application/json" });
        res.end(JSON.stringify({ errorMessage: e.message }));
      }
    });
  })
  .listen(PORT, () => console.log(`vjsdev-chat local API on http://localhost:${PORT}`));
