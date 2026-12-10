import { assertType, it } from "vitest";
import type { GetChildCollectionsResponse } from "~/generated/api";

it("getChildCollections", () => {
  assertType<GetChildCollectionsResponse>({
    result: true,
    items: [
      {
        _id: 78088684,
        title: "getChildCollections",
        description: "",
        user: { $ref: "users", $id: 2067190 },
        public: false,
        view: "list",
        count: 0,
        cover: [],
        sort: 0,
        expanded: true,
        creatorRef: { _id: 2067190, name: "miyil99106", email: "" },
        lastAction: "2026-12-10T07:02:37.901Z",
        created: "2026-12-10T07:02:37.901Z",
        lastUpdate: "2026-12-10T07:02:37.901Z",
        parent: null,
        slug: "get-child-collections",
        access: { for: 2067190, level: 4, root: false, draggable: true },
        author: true,
      },
      {
        _id: 78088685,
        title: "getChildCollections",
        description: "",
        user: { $ref: "users", $id: 2067190 },
        parent: { $ref: "collections", $id: 78088684 },
        public: false,
        view: "list",
        count: 0,
        cover: [],
        sort: 0,
        expanded: true,
        creatorRef: { _id: 2067190, name: "miyil99106", email: "" },
        lastAction: "2026-12-10T07:02:38.331Z",
        created: "2026-12-10T07:02:38.332Z",
        lastUpdate: "2026-12-10T07:02:38.332Z",
        slug: "get-child-collections",
        access: { for: 2067190, level: 4, root: false, draggable: true },
        author: true,
      },
    ],
  });
});
