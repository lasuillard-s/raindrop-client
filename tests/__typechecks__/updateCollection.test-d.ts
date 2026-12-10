import { assertType, it } from "vitest";
import type { UpdateCollectionResponse } from "~/generated/api";

it("updateCollection", () => {
  assertType<UpdateCollectionResponse>({
    result: true,
    item: {
      _id: 78088687,
      title: "updatedCollection",
      description: "",
      slug: "updated-collection",
      user: { $ref: "users", $id: 2067190 },
      creatorRef: { _id: 2067190, name: "miyil99106", email: "" },
      parent: null,
      public: true,
      view: "list",
      count: 0,
      cover: [],
      sort: 0,
      expanded: true,
      lastAction: "2026-12-10T07:02:39.899Z",
      created: "2026-12-10T07:02:39.899Z",
      lastUpdate: "2026-12-10T07:02:40.325Z",
      access: { for: 2067190, level: 4, root: false, draggable: true },
      author: true,
    },
  });
});
