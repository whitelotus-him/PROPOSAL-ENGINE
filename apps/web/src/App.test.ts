import { describe, expect, it } from "vitest";
import { healthSchema } from "@proposal-engine/schema";

describe("web scaffold", () => {
  it("uses shared schema package", () => {
    expect(healthSchema.parse({ status: "ok" })).toEqual({ status: "ok" });
  });
});
