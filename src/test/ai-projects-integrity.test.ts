import { describe, it, expect } from "vitest";
import { aiProjects } from "@/data/aiProjectsData";

describe("aiProjects integrity", () => {
  it("has no duplicate slugs", () => {
    const slugs = aiProjects.map((p) => p.slug);
    expect(slugs.filter((s, i) => slugs.indexOf(s) !== i)).toEqual([]);
  });

  it("has no duplicate titles", () => {
    const titles = aiProjects.map((p) => p.title);
    expect(titles.filter((t, i) => titles.indexOf(t) !== i)).toEqual([]);
  });
});
