import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import {
  addGroup,
  clearGroups,
  deleteDatabase,
  deleteGroup,
  listGroups,
  saveGroup,
} from "./db";

const makeGroup = (name) => ({
  name,
  count: [1, 2, 3],
  min: 1,
  total: 3,
  next: 0,
  expanded: true,
});

beforeEach(async () => {
  await deleteDatabase();
});

describe("group database", () => {
  it("adds, lists, updates and deletes groups", async () => {
    const id = await addGroup(makeGroup("Team A"));
    expect(typeof id).toBe("number");

    let groups = await listGroups();
    expect(groups).toEqual([{ ...makeGroup("Team A"), id }]);

    await saveGroup({ ...groups[0], next: 1 });
    groups = await listGroups();
    expect(groups[0].next).toBe(1);

    await deleteGroup(id);
    expect(await listGroups()).toEqual([]);
  });

  it("clears every group", async () => {
    await addGroup(makeGroup("Team A"));
    await addGroup(makeGroup("Team B"));

    await clearGroups();

    expect(await listGroups()).toEqual([]);
  });

  it("rejects duplicate group names", async () => {
    await addGroup(makeGroup("Team A"));

    await expect(addGroup(makeGroup("Team A"))).rejects.toThrow();
  });
});
