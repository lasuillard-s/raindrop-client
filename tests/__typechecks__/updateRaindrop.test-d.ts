import { assertType, it } from "vitest";
import type { UpdateRaindropResponse } from "~/generated/api";

it("updateRaindrop", () => {
  assertType<UpdateRaindropResponse>({
    result: true,
    item: {
      _id: 1961848093,
      link: "https://raindrop.io",
      domain: "raindrop.io",
      title: "updateRaindrop",
      excerpt: "updateRaindrop",
      note: "",
      type: "link",
      user: { $ref: "users", $id: 2067190 },
      creatorRef: { _id: 2067190, name: "miyil99106", avatar: "", email: "" },
      cover: "",
      media: [],
      tags: ["updateRaindrop"],
      highlights: [
        {
          text: "ignore",
          note: "",
          created: "2026-12-10T07:02:56.848Z",
          lastUpdate: "2026-12-10T07:02:56.848Z",
          creatorRef: 2067190,
          _id: "6b1a4ea03f3a7ae047133aae",
        },
      ],
      removed: false,
      sort: 1961848093,
      created: "2026-12-10T07:02:56.453Z",
      lastUpdate: "2026-12-10T07:02:56.848Z",
      collection: { $ref: "collections", $id: -1, oid: -1 },
      __v: 1,
      collectionId: -1,
    },
  });
});
