import { describe, expect, it } from "vitest";
import { createHealthHandler } from "./index.js";

describe("createHealthHandler", () => {
  it("returns ok status", async () => {
    const handler = createHealthHandler();
    const chunks: Buffer[] = [];

    await new Promise<void>((resolve) => {
      const res = {
        writeHead: () => undefined,
        end: (body: string) => {
          chunks.push(Buffer.from(body));
          resolve();
        },
      };

      handler({} as never, res as never);
    });

    expect(JSON.parse(chunks.join(""))).toEqual({ status: "ok" });
  });
});
