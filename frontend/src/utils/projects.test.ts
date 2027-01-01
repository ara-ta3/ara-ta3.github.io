import { describe, expect, it } from "vitest";
import {
  getAllProjectIds,
  getAllProjects,
  getProjectById,
} from "@/utils/projects";

describe("projects utils", () => {
  it("全プロジェクト一覧とID一覧が整合している", () => {
    const all = getAllProjects();
    const ids = getAllProjectIds();

    expect(all.length).toBeGreaterThan(0);
    expect(ids).toEqual(all.map((project) => project.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("getProjectById は存在するIDを返し、存在しないIDはundefinedを返す", () => {
    const project = getProjectById("nekometry");
    expect(project?.title).toBe("Nekometry");
    expect(getProjectById("does-not-exist")).toBeUndefined();
  });
});
