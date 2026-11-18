import { describe, expect, it, vi } from "vitest";

vi.mock("./getEventModifier.mts", () => ({
  getEventModifier: () => "event modifier",
}));
vi.mock("./getAllowModifier.mts", () => ({
  getAllowModifier: () => "allow modifier",
}));

import { getEventAttrs } from "./getEventAttrs.mts";

describe("getEventAttrs", () => {
  it("returns 3 items", () => {
    const result = getEventAttrs("hola");
    expect(result.length).toBe(3);
    expect(result[0]?.name).toBe("on:hola");
    expect(result[1]).toBe("event modifier");
    expect(result[2]).toBe("allow modifier");
  });
});
