import { createServer } from "node:http";

export const DEFAULT_GOTENBERG_URL = "http://gotenberg:3000";

export interface RenderRequest {
  html: string;
  widthMm: number;
  heightMm: number;
}

export interface MeasurementResult {
  widthMm: number;
  heightMm: number;
}

export function buildChromiumUrl(baseUrl: string): string {
  return `${baseUrl.replace(/\/$/, "")}/forms/chromium/convert/html`;
}

export function measureContent(request: RenderRequest): MeasurementResult {
  return {
    widthMm: request.widthMm,
    heightMm: request.heightMm,
  };
}

export function startRenderService(
  port = Number(process.env.PORT ?? 3002),
  gotenbergUrl = process.env.GOTENBERG_URL ?? DEFAULT_GOTENBERG_URL,
) {
  const endpoint = buildChromiumUrl(gotenbergUrl);

  createServer((_req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", gotenberg: endpoint }));
  }).listen(port, () => {
    console.log(`Render service listening on http://localhost:${port}`);
    console.log(`Gotenberg endpoint: ${endpoint}`);
  });
}
