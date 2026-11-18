import { describe, expect, it } from "vitest";
import { getAllowModifier } from "./getAllowModifier.mts";

describe("getAllowModifier", () => {
  it("matches the name", () => {
    expect(getAllowModifier("hola").name).toBe("allow:hola");
  });
});
