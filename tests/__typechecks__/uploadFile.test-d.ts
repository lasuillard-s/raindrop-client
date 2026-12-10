import { assertType, it } from "vitest";
import type { UploadFileResponse } from "~/generated/api";

it("uploadFile", () => {
  assertType<UploadFileResponse>({
    result: true,
    item: {
      _id: 1961848101,
      link: "https://api.raindrop.io/v2/raindrop/1961848101/file?type=image/png",
      domain: "up.raindrop.io",
      title: "cover.png",
      excerpt: "",
      note: "",
      type: "image",
      user: { $ref: "users", $id: 2067190 },
      creatorRef: { _id: 2067190, name: "miyil99106", avatar: "", email: "" },
      cover:
        "https://rdl.ink/render/https%3A%2F%2Fup.raindrop.io%2Fraindrop%2Ffiles%2F196%2F184%2F810%2F1%2Fcover.png",
      media: [],
      tags: [],
      file: { name: "cover.png", size: 111258, type: "image/png" },
      removed: false,
      sort: 1961848101,
      created: "2026-12-10T07:02:58.086Z",
      lastUpdate: "2026-12-10T07:02:58.423Z",
      __v: 0,
      collection: { $ref: "collections", $id: -1, oid: -1 },
      collectionId: -1,
    },
  });
});
