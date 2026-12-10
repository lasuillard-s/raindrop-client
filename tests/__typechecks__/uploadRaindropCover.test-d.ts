import { assertType, it } from "vitest";
import type { UploadRaindropCoverResponse } from "~/generated/api";

it("uploadRaindropCover", () => {
  assertType<UploadRaindropCoverResponse>({
    result: true,
    item: {
      _id: 1961848105,
      link: "https://raindrop.io",
      domain: "raindrop.io",
      title: "uploadRaindropCover",
      excerpt: "",
      note: "",
      type: "link",
      user: { $ref: "users", $id: 2067190 },
      creatorRef: { _id: 2067190, name: "miyil99106", avatar: "", email: "" },
      cover:
        "https://up.raindrop.io/raindrop/thumbs/196/184/810/5/1796886179264.webp",
      media: [
        {
          link: "https://up.raindrop.io/raindrop/thumbs/196/184/810/5/1796886179264.webp",
          type: "image",
        },
      ],
      tags: [],
      removed: false,
      sort: 1961848105,
      created: "2026-12-10T07:02:58.792Z",
      lastUpdate: "2026-12-10T07:03:00.046Z",
      collection: { $ref: "collections", $id: -1, oid: -1 },
      __v: 1,
      collectionId: -1,
    },
  });
});
