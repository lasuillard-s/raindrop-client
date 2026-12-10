import { assertType, it } from "vitest";
import type { GetRootCollectionsResponse } from "~/generated/api";

it("getRootCollections", () => {
  assertType<GetRootCollectionsResponse>({
    result: true,
    items: [
      {
        _id: 78088682,
        title: "getRootCollections",
        description: "",
        user: { $ref: "users", $id: 2067190 },
        public: false,
        view: "list",
        count: 0,
        cover: [],
        sort: 0,
        expanded: true,
        creatorRef: { _id: 2067190, name: "miyil99106", email: "" },
        lastAction: "2026-12-10T07:02:32.808Z",
        created: "2026-12-10T07:02:32.808Z",
        lastUpdate: "2026-12-10T07:02:32.808Z",
        parent: null,
        slug: "get-root-collections",
        access: { for: 2067190, level: 4, root: false, draggable: true },
        author: true,
      },
      {
        _id: 78088681,
        title: "getRootCollections",
        description: "",
        user: { $ref: "users", $id: 2067190 },
        public: false,
        view: "list",
        count: 0,
        cover: [],
        sort: 1,
        expanded: true,
        creatorRef: { _id: 2067190, name: "miyil99106", email: "" },
        lastAction: "2026-12-10T07:02:32.374Z",
        created: "2026-12-10T07:02:32.374Z",
        lastUpdate: "2026-12-10T07:02:32.824Z",
        parent: null,
        slug: "get-root-collections",
        access: { for: 2067190, level: 4, root: false, draggable: true },
        author: true,
      },
    ],
  });
});
