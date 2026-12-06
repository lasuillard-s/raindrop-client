import { assertType, it } from "vitest";
import type { UploadCollectionCoverResponse } from "~/generated/api";

it("uploadCollectionCover", () => {
  assertType<UploadCollectionCoverResponse>({
    result: true,
    item: {
      _id: 77961330,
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
        "https://up.raindrop.io/collection/thumbs/779/613/30/1796528759880.webp",
      ],
      sort: 0,
      expanded: true,
      lastAction: "2026-12-06T03:45:59.334Z",
      created: "2026-12-06T03:45:59.334Z",
      lastUpdate: "2026-12-06T03:46:00.601Z",
      color: "#cc0000",
      __v: 1,
      access: { for: 2067190, level: 4, root: false, draggable: true },
      author: true,
    },
  });
});
