import { it } from "^/tests/_helpers/vitest";
import { describe, expect } from "vitest";

// Skip test for deprecated function
describe("raindrop.getAllRaindrops", () => {
  it("fetch full pagination results", async ({ setupTools, client }) => {
    const collection = await setupTools.createCollection();
    const collectionId = collection.item._id;
    await setupTools.createRaindrop({ collection: { $id: collectionId } });
    await setupTools.createRaindrop({ collection: { $id: collectionId } });
    await setupTools.createRaindrop({ collection: { $id: collectionId } });

    const result = await client.raindrop.getAllRaindrops(collectionId, {
      pageSize: 1,
    });
    expect(result.length).toBe(3);
    expect(new Set(result.map(({ _id }) => _id)).size).toBe(3);
    expect(result).toMatchInlineSnapshot(`
      [
        {
          "_id": "<ID>",
          "collection": {
            "$id": "<ID>",
            "$ref": "collections",
            "oid": "<ID>",
          },
          "collectionId": "<ID>",
          "cover": "",
          "created": "<TIMESTAMP>",
          "creatorRef": {
            "_id": "<ID>",
            "avatar": "",
            "email": "",
            "name": "<NAME>",
          },
          "domain": "raindrop.io",
          "excerpt": "",
          "highlights": [],
          "lastUpdate": "<TIMESTAMP>",
          "link": "https://raindrop.io",
          "media": [],
          "note": "",
          "removed": false,
          "sort": "<ID>",
          "tags": [],
          "title": "fetch full pagination results",
          "type": "link",
          "user": {
            "$id": "<ID>",
            "$ref": "users",
          },
        },
        {
          "_id": "<ID>",
          "collection": {
            "$id": "<ID>",
            "$ref": "collections",
            "oid": "<ID>",
          },
          "collectionId": "<ID>",
          "cover": "",
          "created": "<TIMESTAMP>",
          "creatorRef": {
            "_id": "<ID>",
            "avatar": "",
            "email": "",
            "name": "<NAME>",
          },
          "domain": "raindrop.io",
          "excerpt": "",
          "highlights": [],
          "lastUpdate": "<TIMESTAMP>",
          "link": "https://raindrop.io",
          "media": [],
          "note": "",
          "removed": false,
          "sort": "<ID>",
          "tags": [],
          "title": "fetch full pagination results",
          "type": "link",
          "user": {
            "$id": "<ID>",
            "$ref": "users",
          },
        },
        {
          "_id": "<ID>",
          "collection": {
            "$id": "<ID>",
            "$ref": "collections",
            "oid": "<ID>",
          },
          "collectionId": "<ID>",
          "cover": "",
          "created": "<TIMESTAMP>",
          "creatorRef": {
            "_id": "<ID>",
            "avatar": "",
            "email": "",
            "name": "<NAME>",
          },
          "domain": "raindrop.io",
          "excerpt": "",
          "highlights": [],
          "lastUpdate": "<TIMESTAMP>",
          "link": "https://raindrop.io",
          "media": [],
          "note": "",
          "removed": false,
          "sort": "<ID>",
          "tags": [],
          "title": "fetch full pagination results",
          "type": "link",
          "user": {
            "$id": "<ID>",
            "$ref": "users",
          },
        },
      ]
    `);
  });
});
