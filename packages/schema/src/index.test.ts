import { describe, expect, it } from "vitest";
import { healthSchema, parseHealth } from "./index.js";

describe("healthSchema", () => {
  it("parses a valid health payload", () => {
    expect(parseHealth({ status: "ok" })).toEqual({ status: "ok" });
  });

  it("rejects invalid status", () => {
    expect(() => healthSchema.parse({ status: "bad" })).toThrow();
  });
});
