import { assertType, it } from "vitest";
import type { UploadCollectionCoverResponse } from "~/generated/api";

it("uploadCollectionCover", () => {
  assertType<UploadCollectionCoverResponse>({
    result: true,
    item: {
      _id: 78088691,
      title: "uploadCollectionCover",
      description: "",
      slug: "upload-collection-cover",
      user: { $ref: "users", $id: 2067190 },
      creatorRef: { _id: 2067190, name: "miyil99106", email: "" },
      parent: null,
      public: false,
      view: "list",
      count: 0,
      cover: [
        "https://up.raindrop.io/collection/thumbs/780/886/91/1796886162516.webp",
      ],
      sort: 0,
      expanded: true,
      lastAction: "2026-12-10T07:02:41.993Z",
      created: "2026-12-10T07:02:41.993Z",
      lastUpdate: "2026-12-10T07:02:42.915Z",
      color: "#cc0000",
      __v: 1,
      access: { for: 2067190, level: 4, root: false, draggable: true },
      author: true,
    },
  });
});
