import { describe, expect, it } from "vitest";
import { health, router } from "./router";

describe("health", () => {
  const call = health.callable({});

  it("returns ok status", async () => {
    const result = await call({});
    expect(result).toEqual({ status: "ok" });
  });
});

describe("router", () => {
  it("exposes health endpoint", () => {
    expect(router).toHaveProperty("health");
  });
});
