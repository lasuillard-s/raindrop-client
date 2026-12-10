import { assertType, it } from "vitest";
import type { GetCollectionResponse } from "~/generated/api";

it("getCollection", () => {
  assertType<GetCollectionResponse>({
    result: true,
    item: {
      _id: 78088686,
      title: "getCollection",
      description: "",
      user: { $ref: "users", $id: 2067190 },
      public: false,
      view: "list",
      count: 0,
      cover: [],
      sort: 0,
      expanded: true,
      creatorRef: { _id: 2067190, name: "miyil99106", email: "" },
      lastAction: "2026-12-10T07:02:39.115Z",
      created: "2026-12-10T07:02:39.115Z",
      lastUpdate: "2026-12-10T07:02:39.115Z",
      parent: null,
      slug: "get-collection",
      access: { for: 2067190, level: 4, root: false, draggable: true },
      author: true,
    },
  });
});
