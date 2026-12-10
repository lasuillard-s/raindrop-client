import { assertType, it } from "vitest";
import type { RemoveRaindropResponse } from "~/generated/api";

it("removeRaindrop", () => {
  assertType<RemoveRaindropResponse>({
    result: true,
    item: {
      _id: 1961848095,
      link: "https://raindrop.io",
      title: "removeRaindrop",
      excerpt: "",
      note: "",
      type: "link",
      user: { $ref: "users", $id: 2067190 },
      cover: "",
      tags: [],
      removed: true,
      media: [],
      created: "2026-12-10T07:02:57.201Z",
      lastUpdate: "2026-12-10T07:02:57.626Z",
      domain: "raindrop.io",
      collection: { $ref: "collections", $id: -99, oid: -99 },
      creatorRef: { _id: 2067190, name: "miyil99106", avatar: "", email: "" },
      sort: 1961848095,
      collectionId: -99,
      order: 0,
    },
  });
});
