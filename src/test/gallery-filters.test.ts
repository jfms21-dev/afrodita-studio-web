import { describe, expect, it } from "vitest";
import { GALLERY } from "@/data/gallery";

describe("Gallery filters", () => {
  const count = (c: string) => GALLERY.filter((p) => p.category === c).length;
  it("groups photos by category", () => {
    expect(GALLERY).toHaveLength(32);
    expect(count("manicura")).toBe(23);
    expect(count("pedicura")).toBe(2);
    expect(count("pestanas-cejas")).toBe(7);
  });
});
