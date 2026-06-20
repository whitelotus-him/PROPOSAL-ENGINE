import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { healthSchema } from "@proposal-engine/schema";

export function createHealthHandler() {
  return (_req: IncomingMessage, res: ServerResponse) => {
    const body = healthSchema.parse({ status: "ok" });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(body));
  };
}

export function createApiServer() {
  return createServer((req, res) => {
    if (req.url === "/health") {
      createHealthHandler()(req, res);
      return;
    }
    res.writeHead(404);
    res.end();
  });
}

export function startApi(port = Number(process.env.PORT ?? 3001)) {
  createApiServer().listen(port, () => {
    console.log(`API listening on http://localhost:${port}`);
  });
}
