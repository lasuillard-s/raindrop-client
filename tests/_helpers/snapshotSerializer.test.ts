import { describe, expect, it } from "vitest";
import { normalizeSnapshotValue } from "./snapshotSerializer";

describe("normalizeSnapshotValue", () => {
  it("normalizes positive resource IDs and raindrop sort while preserving system IDs", () => {
    const input = {
      collectionId: 73607392,
      ids: [73607410, 73607411],
      id: 1809460511,
      items: [
        {
          _id: 1809459466,
          sort: 1809459466,
          collection: { $id: -1, $ref: "collections", oid: -1 },
          collectionId: -1,
          raindropRef: 1809459646,
        },
        {
          _id: 73607398,
          sort: 0,
          parent: { $id: 73607401, $ref: "collections" },
          count: 3,
          access: { for: 2067190, level: 4 },
        },
        { _id: 0, count: 0 },
        { _id: -1, count: 0 },
        { _id: -99, count: 0 },
      ],
    };

    expect(normalizeSnapshotValue(input)).toEqual({
      collectionId: "<ID>",
      ids: ["<ID>", "<ID>"],
      id: "<ID>",
      items: [
        {
          _id: "<ID>",
          sort: "<ID>",
          collection: { $id: -1, $ref: "collections", oid: -1 },
          collectionId: -1,
          raindropRef: "<ID>",
        },
        {
          _id: "<ID>",
          sort: 0,
          parent: { $id: "<ID>", $ref: "collections" },
          count: 3,
          access: { for: "<ID>", level: 4 },
        },
        { _id: 0, count: 0 },
        { _id: -1, count: 0 },
        { _id: -99, count: 0 },
      ],
    });
  });

  it("normalizes user and creator account fields without affecting non-user name fields", () => {
    const input = {
      user: {
        _id: 2067190,
        name: "miyil99106",
        fullName: "miyil99106",
        email: "14g4m@wshu.net",
      },
      creatorRef: {
        _id: 2067190,
        name: "miyil99106",
        email: "",
      },
      numericCreatorRef: {
        creatorRef: 2067190,
      },
      file: {
        name: "cover.png",
        size: 111258,
        type: "image/png",
      },
    };

    expect(normalizeSnapshotValue(input)).toEqual({
      user: {
        _id: "<ID>",
        name: "<NAME>",
        fullName: "<NAME>",
        email: "<EMAIL>",
      },
      creatorRef: {
        _id: "<ID>",
        name: "<NAME>",
        email: "",
      },
      numericCreatorRef: {
        creatorRef: "<ID>",
      },
      file: {
        name: "cover.png",
        size: 111258,
        type: "image/png",
      },
    });
  });

  it("normalizes timestamps, ObjectIds, year-month IDs, and preserves tag/type IDs", () => {
    const input = {
      created: "2026-08-04T00:50:50.616Z",
      lastUpdate: "2023-03-09T01:22:45.000Z",
      highlight: { _id: "6a71378c6fae3e83cf626adc" },
      filterCreated: [{ _id: "2026-08", count: 3 }],
      tags: [{ _id: "getTagsInCollection-1", count: 1 }],
      types: [{ _id: "link", count: 3 }],
    };

    expect(normalizeSnapshotValue(input)).toEqual({
      created: "<TIMESTAMP>",
      lastUpdate: "<TIMESTAMP>",
      highlight: { _id: "<OBJECT_ID>" },
      filterCreated: [{ _id: "<YEAR_MONTH>", count: 3 }],
      tags: [{ _id: "getTagsInCollection-1", count: 1 }],
      types: [{ _id: "link", count: 3 }],
    });
  });

  it("normalizes dynamic Raindrop URLs and share links while preserving static URLs", () => {
    const input = {
      shareLink:
        "https://app.raindrop.io/join/ca79c323-4d00-45ca-a84e-f509ce413242",
      collectionThumb:
        "https://up.raindrop.io/collection/thumbs/736/074/09/1785804661102.png",
      raindropThumb:
        "https://up.raindrop.io/raindrop/thumbs/180/945/948/1/1785804635872.png",
      fileLink:
        "https://api.raindrop.io/v2/raindrop/1809459476/file?type=image/png",
      renderCover:
        "https://rdl.ink/render/https%3A%2F%2Fup.raindrop.io%2Fraindrop%2Ffiles%2F180%2F945%2F947%2F6%2Fcover.png",
      staticTemplate:
        "https://up.raindrop.io/collection/templates/colors/ios1.png",
      staticIcon:
        "https://api.raindrop.io/icon-finder/pack/things/strawberry-256.png",
    };

    expect(normalizeSnapshotValue(input)).toEqual({
      shareLink: "https://app.raindrop.io/join/<UUID>",
      collectionThumb:
        "https://up.raindrop.io/collection/thumbs/<ID>/<TIMESTAMP>.png",
      raindropThumb:
        "https://up.raindrop.io/raindrop/thumbs/<ID>/<TIMESTAMP>.png",
      fileLink: "https://api.raindrop.io/v2/raindrop/<ID>/file?type=image/png",
      renderCover:
        "https://rdl.ink/render/https%3A%2F%2Fup.raindrop.io%2Fraindrop%2Ffiles%2F<ID>%2Fcover.png",
      staticTemplate:
        "https://up.raindrop.io/collection/templates/colors/ios1.png",
      staticIcon:
        "https://api.raindrop.io/icon-finder/pack/things/strawberry-256.png",
    });
  });
});
