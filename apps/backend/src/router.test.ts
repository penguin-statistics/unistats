import { call } from "@orpc/server";
import { describe, expect, it } from "vitest";

import { health, router } from "./router";

describe("health", () => {
  it("returns ok status", async () => {
    const result = await call(health, undefined);
    expect(result).toEqual({ status: "ok" });
  });
});

describe("router", () => {
  it("exposes health endpoint", () => {
    expect(router).toHaveProperty("health");
  });
});
