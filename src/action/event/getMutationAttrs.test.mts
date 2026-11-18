import { describe, expect, it, vi } from "vitest";

vi.mock("./getEventModifier.mts", () => ({
  getEventModifier: () => "event modifier",
}));
vi.mock("./getAllowModifier.mts", () => ({
  getAllowModifier: () => "allow modifier",
}));

import { getMutationAttrs } from "./getMutationAttrs.mts";

describe("getMutationAttrs", () => {
  it("returns 3 items", () => {
    const result = getMutationAttrs("hola");
    expect(result.length).toBe(3);
    expect(result[0]?.name).toBe("on:attr:hola");
    expect(result[1]).toBe("event modifier");
    expect(result[2]).toBe("allow modifier");
  });
});
