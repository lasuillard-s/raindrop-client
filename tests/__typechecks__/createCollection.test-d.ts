import { assertType, it } from "vitest";
import type { CreateCollectionResponse } from "~/generated/api";

it("createCollection", () => {
  assertType<CreateCollectionResponse>({
    result: true,
    item: {
      title: "createCollectionTest",
      description: "",
      user: { $ref: "users", $id: 2067190 },
      public: false,
      view: "list",
      count: 0,
      cover: [],
      sort: 0,
      expanded: true,
      creatorRef: { _id: 2067190, name: "miyil99106", email: "" },
      lastAction: "2026-12-10T07:02:41.561Z",
      created: "2026-12-10T07:02:41.561Z",
      lastUpdate: "2026-12-10T07:02:41.561Z",
      _id: 78088690,
      parent: null,
      slug: "create-collection-test",
      __v: 0,
      access: { for: 2067190, level: 4, root: false, draggable: true },
      author: true,
    },
  });
});
