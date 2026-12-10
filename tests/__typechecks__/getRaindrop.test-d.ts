import { assertType, it } from "vitest";
import type { GetRaindropResponse } from "~/generated/api";

it("getRaindrop", () => {
  assertType<GetRaindropResponse>({
    result: true,
    item: {
      _id: 1961848088,
      link: "https://raindrop.io",
      title: "getRaindrop",
      excerpt: "",
      note: "",
      type: "link",
      user: { $ref: "users", $id: 2067190 },
      cover:
        "https://t3.ftcdn.net/jpg/00/92/53/56/360_F_92535664_IvFsQeHjBzfE6sD4VHdO8u5OHUSc6yHF.jpg",
      media: [
        {
          link: "https://t3.ftcdn.net/jpg/00/92/53/56/360_F_92535664_IvFsQeHjBzfE6sD4VHdO8u5OHUSc6yHF.jpg",
          type: "image",
        },
      ],
      tags: ["getRaindrop"],
      removed: false,
      highlights: [
        {
          text: "ignore",
          note: "",
          created: "2026-12-10T07:02:55.726Z",
          lastUpdate: "2026-12-10T07:02:55.726Z",
          creatorRef: {
            _id: 2067190,
            name: "miyil99106",
            avatar: "",
            email: "",
          },
          _id: "6b1a4e9f3f3a7ae047133aad",
        },
      ],
      created: "2026-12-10T07:02:55.726Z",
      lastUpdate: "2026-12-10T07:02:55.726Z",
      domain: "raindrop.io",
      collection: { $ref: "collections", $id: -1, oid: -1 },
      creatorRef: { _id: 2067190, name: "miyil99106", avatar: "", email: "" },
      sort: 1961848088,
      collectionId: -1,
    },
    author: true,
  });
});
