import { describe, expect, it } from "vitest";
import {
  buildChromiumUrl,
  DEFAULT_GOTENBERG_URL,
  measureContent,
} from "./index.js";

describe("render service", () => {
  it("builds Gotenberg chromium endpoint", () => {
    expect(buildChromiumUrl(DEFAULT_GOTENBERG_URL)).toBe(
      "http://gotenberg:3000/forms/chromium/convert/html",
    );
  });

  it("returns measurement dimensions", () => {
    expect(
      measureContent({ html: "<p>hi</p>", widthMm: 210, heightMm: 297 }),
    ).toEqual({ widthMm: 210, heightMm: 297 });
  });
});
