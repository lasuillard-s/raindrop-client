import { it } from "^/tests/_helpers/vitest";
import fs from "node:fs";
import path from "node:path";

it("createRaindrop", async ({ client, expect, generateTypeTest }) => {
  const response = await client.raindrop.createRaindrop({
    link: "https://raindrop.io",
    media: [
      {
        link: "https://t3.ftcdn.net/jpg/00/92/53/56/360_F_92535664_IvFsQeHjBzfE6sD4VHdO8u5OHUSc6yHF.jpg",
      },
    ],
    tags: ["createRaindrop"],
  });

  generateTypeTest({ type: "CreateRaindropResponse" });
  expect(response.data).toMatchInlineSnapshot(`
    {
      "item": {
        "__v": 0,
        "_id": "<ID>",
        "collection": {
          "$id": -1,
          "$ref": "collections",
          "oid": -1,
        },
        "collectionId": -1,
        "cover": "https://t3.ftcdn.net/jpg/00/92/53/56/360_F_92535664_IvFsQeHjBzfE6sD4VHdO8u5OHUSc6yHF.jpg",
        "created": "<TIMESTAMP>",
        "creatorRef": {
          "_id": "<ID>",
          "avatar": "",
          "email": "",
          "name": "<NAME>",
        },
        "domain": "raindrop.io",
        "excerpt": "",
        "lastUpdate": "<TIMESTAMP>",
        "link": "https://raindrop.io",
        "media": [
          {
            "link": "https://t3.ftcdn.net/jpg/00/92/53/56/360_F_92535664_IvFsQeHjBzfE6sD4VHdO8u5OHUSc6yHF.jpg",
            "type": "image",
          },
        ],
        "note": "",
        "removed": false,
        "sort": "<ID>",
        "tags": [
          "createRaindrop",
        ],
        "title": "https://raindrop.io",
        "type": "link",
        "user": {
          "$id": "<ID>",
          "$ref": "users",
        },
      },
      "result": true,
    }
  `);
});

it("getRaindrop", async ({ setupTools, client, expect, generateTypeTest }) => {
  const raindrop = await setupTools.createRaindrop({
    media: [
      {
        link: "https://t3.ftcdn.net/jpg/00/92/53/56/360_F_92535664_IvFsQeHjBzfE6sD4VHdO8u5OHUSc6yHF.jpg",
      },
    ],
    highlights: [{ text: "ignore", note: "" }],
    tags: ["getRaindrop"],
  });

  const response = await client.raindrop.getRaindrop(raindrop.item._id);

  generateTypeTest({ type: "GetRaindropResponse" });
  expect(response.data).toMatchInlineSnapshot(`
    {
      "author": true,
      "item": {
        "_id": "<ID>",
        "collection": {
          "$id": -1,
          "$ref": "collections",
          "oid": -1,
        },
        "collectionId": -1,
        "cover": "https://t3.ftcdn.net/jpg/00/92/53/56/360_F_92535664_IvFsQeHjBzfE6sD4VHdO8u5OHUSc6yHF.jpg",
        "created": "<TIMESTAMP>",
        "creatorRef": {
          "_id": "<ID>",
          "avatar": "",
          "email": "",
          "name": "<NAME>",
        },
        "domain": "raindrop.io",
        "excerpt": "",
        "highlights": [
          {
            "_id": "<OBJECT_ID>",
            "created": "<TIMESTAMP>",
            "creatorRef": {
              "_id": "<ID>",
              "avatar": "",
              "email": "",
              "name": "<NAME>",
            },
            "lastUpdate": "<TIMESTAMP>",
            "note": "",
            "text": "ignore",
          },
        ],
        "lastUpdate": "<TIMESTAMP>",
        "link": "https://raindrop.io",
        "media": [
          {
            "link": "https://t3.ftcdn.net/jpg/00/92/53/56/360_F_92535664_IvFsQeHjBzfE6sD4VHdO8u5OHUSc6yHF.jpg",
            "type": "image",
          },
        ],
        "note": "",
        "removed": false,
        "sort": "<ID>",
        "tags": [
          "getRaindrop",
        ],
        "title": "getRaindrop",
        "type": "link",
        "user": {
          "$id": "<ID>",
          "$ref": "users",
        },
      },
      "result": true,
    }
  `);
});

it("updateRaindrop", async ({
  setupTools,
  client,
  expect,
  generateTypeTest,
}) => {
  const raindrop = await setupTools.createRaindrop();

  const response = await client.raindrop.updateRaindrop(raindrop.item._id, {
    excerpt: "updateRaindrop",
    tags: ["updateRaindrop"],
    highlights: [{ text: "ignore", note: "" }],
  });

  generateTypeTest({ type: "UpdateRaindropResponse" });
  expect(response.data).toMatchInlineSnapshot(`
    {
      "item": {
        "__v": 1,
        "_id": "<ID>",
        "collection": {
          "$id": -1,
          "$ref": "collections",
          "oid": -1,
        },
        "collectionId": -1,
        "cover": "",
        "created": "<TIMESTAMP>",
        "creatorRef": {
          "_id": "<ID>",
          "avatar": "",
          "email": "",
          "name": "<NAME>",
        },
        "domain": "raindrop.io",
        "excerpt": "updateRaindrop",
        "highlights": [
          {
            "_id": "<OBJECT_ID>",
            "created": "<TIMESTAMP>",
            "creatorRef": "<ID>",
            "lastUpdate": "<TIMESTAMP>",
            "note": "",
            "text": "ignore",
          },
        ],
        "lastUpdate": "<TIMESTAMP>",
        "link": "https://raindrop.io",
        "media": [],
        "note": "",
        "removed": false,
        "sort": "<ID>",
        "tags": [
          "updateRaindrop",
        ],
        "title": "updateRaindrop",
        "type": "link",
        "user": {
          "$id": "<ID>",
          "$ref": "users",
        },
      },
      "result": true,
    }
  `);
});

it("removeRaindrop", async ({
  setupTools,
  client,
  expect,
  generateTypeTest,
}) => {
  const raindrop = await setupTools.createRaindrop();

  const response = await client.raindrop.removeRaindrop(raindrop.item._id);

  generateTypeTest({ type: "RemoveRaindropResponse" });
  expect(response.data).toMatchInlineSnapshot(`
    {
      "item": {
        "_id": "<ID>",
        "collection": {
          "$id": -99,
          "$ref": "collections",
          "oid": -99,
        },
        "collectionId": -99,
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
        "lastUpdate": "<TIMESTAMP>",
        "link": "https://raindrop.io",
        "media": [],
        "note": "",
        "order": 0,
        "removed": true,
        "sort": "<ID>",
        "tags": [],
        "title": "removeRaindrop",
        "type": "link",
        "user": {
          "$id": "<ID>",
          "$ref": "users",
        },
      },
      "result": true,
    }
  `);
});

it("uploadFile", async ({ client, expect, generateTypeTest }) => {
  const coverBlob = await fs.openAsBlob(path.join(__dirname, "./cover.png"));
  const cover = new File([coverBlob], "cover.png", { type: "image/png" });

  const response = await client.raindrop.uploadFile(cover, 0, {
    headers: {
      "Content-Type": "multipart/form-data; boundary=0000000000",
    },
  });

  generateTypeTest({ type: "UploadFileResponse" });
  expect(response.data).toMatchInlineSnapshot(`
    {
      "item": {
        "__v": 0,
        "_id": "<ID>",
        "collection": {
          "$id": -1,
          "$ref": "collections",
          "oid": -1,
        },
        "collectionId": -1,
        "cover": "https://rdl.ink/render/https%3A%2F%2Fup.raindrop.io%2Fraindrop%2Ffiles%2F<ID>%2Fcover.png",
        "created": "<TIMESTAMP>",
        "creatorRef": {
          "_id": "<ID>",
          "avatar": "",
          "email": "",
          "name": "<NAME>",
        },
        "domain": "up.raindrop.io",
        "excerpt": "",
        "file": {
          "name": "cover.png",
          "size": 111258,
          "type": "image/png",
        },
        "lastUpdate": "<TIMESTAMP>",
        "link": "https://api.raindrop.io/v2/raindrop/<ID>/file?type=image/png",
        "media": [],
        "note": "",
        "removed": false,
        "sort": "<ID>",
        "tags": [],
        "title": "cover.png",
        "type": "image",
        "user": {
          "$id": "<ID>",
          "$ref": "users",
        },
      },
      "result": true,
    }
  `);
});

it("uploadRaindropCover", async ({
  setupTools,
  client,
  expect,
  generateTypeTest,
}) => {
  const raindrop = await setupTools.createRaindrop();
  const coverBlob = await fs.openAsBlob(path.join(__dirname, "./cover.png"));
  const cover = new File([coverBlob], "cover.png", { type: "image/png" });

  const response = await client.raindrop.uploadRaindropCover(
    raindrop.item._id,
    cover,
    {
      headers: {
        "Content-Type": "multipart/form-data; boundary=0000000000",
      },
    },
  );

  generateTypeTest({ type: "UploadRaindropCoverResponse" });
  expect(response.data).toMatchInlineSnapshot(`
    {
      "item": {
        "__v": 1,
        "_id": "<ID>",
        "collection": {
          "$id": -1,
          "$ref": "collections",
          "oid": -1,
        },
        "collectionId": -1,
        "cover": "https://up.raindrop.io/raindrop/thumbs/<ID>/<TIMESTAMP>.webp",
        "created": "<TIMESTAMP>",
        "creatorRef": {
          "_id": "<ID>",
          "avatar": "",
          "email": "",
          "name": "<NAME>",
        },
        "domain": "raindrop.io",
        "excerpt": "",
        "lastUpdate": "<TIMESTAMP>",
        "link": "https://raindrop.io",
        "media": [
          {
            "link": "https://up.raindrop.io/raindrop/thumbs/<ID>/<TIMESTAMP>.webp",
            "type": "image",
          },
        ],
        "note": "",
        "removed": false,
        "sort": "<ID>",
        "tags": [],
        "title": "uploadRaindropCover",
        "type": "link",
        "user": {
          "$id": "<ID>",
          "$ref": "users",
        },
      },
      "result": true,
    }
  `);
});

// ? Pro feature
it.skip("getPermanentCopy");

// ? Pro feature
it.skip("suggestForNewBookmark");

// ? Pro feature
it.skip("suggestForExistingBookmark");

it("getRaindrops", async ({ setupTools, client, expect, generateTypeTest }) => {
  const collection = await setupTools.createCollection();
  await setupTools.createRaindrop({
    collection: { $id: collection.item._id },
  });
  await setupTools.createRaindrop({
    collection: { $id: collection.item._id },
  });
  await setupTools.createRaindrop({
    collection: { $id: collection.item._id },
  });

  const response = await client.raindrop.getRaindrops(collection.item._id);

  generateTypeTest({ type: "GetRaindropsResponse" });
  expect(response.data).toMatchInlineSnapshot(`
    {
      "collectionId": "<ID>",
      "count": 3,
      "items": [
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
          "title": "getRaindrops",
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
          "title": "getRaindrops",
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
          "title": "getRaindrops",
          "type": "link",
          "user": {
            "$id": "<ID>",
            "$ref": "users",
          },
        },
      ],
      "result": true,
    }
  `);
});

it("updateRaindrops", async ({
  setupTools,
  client,
  expect,
  generateTypeTest,
}) => {
  const collection = await setupTools.createCollection();
  const raindrop = await setupTools.createRaindrop({
    collection: { $id: collection.item._id },
  });

  const response = await client.raindrop.updateRaindrops(collection.item._id, {
    ids: [raindrop.item._id],
    tags: ["updateRaindrops"],
  });

  generateTypeTest({ type: "UpdateRaindropsResponse" });
  expect(response.data).toMatchInlineSnapshot(`
		{
		  "matched": 1,
		  "modified": 1,
		  "result": true,
		}
	`);
});

it("removeRaindrops", async ({
  setupTools,
  client,
  expect,
  generateTypeTest,
}) => {
  const collection = await setupTools.createCollection();
  const raindrop = await setupTools.createRaindrop({
    collection: { $id: collection.item._id },
  });

  const response = await client.raindrop.removeRaindrops(
    collection.item._id,
    "",
    {
      ids: [raindrop.item._id],
    },
  );

  generateTypeTest({ type: "RemoveRaindropsResponse" });
  expect(response.data).toMatchInlineSnapshot(`
		{
		  "matched": 1,
		  "modified": 1,
		  "result": true,
		}
	`);
});

it("createRaindrops", async ({ client, expect, generateTypeTest }) => {
  const response = await client.raindrop.createRaindrops({
    items: [
      {
        link: "https://raindrop.io",
        media: [
          {
            link: "https://t3.ftcdn.net/jpg/00/92/53/56/360_F_92535664_IvFsQeHjBzfE6sD4VHdO8u5OHUSc6yHF.jpg",
          },
        ],
        tags: ["createRaindrops"],
      },
    ],
  });

  generateTypeTest({ type: "CreateRaindropsResponse" });
  expect(response.data).toMatchInlineSnapshot(`
    {
      "items": [
        {
          "__v": 0,
          "_id": "<ID>",
          "collection": {
            "$id": -1,
            "$ref": "collections",
            "oid": -1,
          },
          "collectionId": -1,
          "cover": "https://t3.ftcdn.net/jpg/00/92/53/56/360_F_92535664_IvFsQeHjBzfE6sD4VHdO8u5OHUSc6yHF.jpg",
          "created": "<TIMESTAMP>",
          "creatorRef": "<ID>",
          "domain": "raindrop.io",
          "excerpt": "",
          "highlights": [],
          "lastUpdate": "<TIMESTAMP>",
          "link": "https://raindrop.io",
          "media": [
            {
              "link": "https://t3.ftcdn.net/jpg/00/92/53/56/360_F_92535664_IvFsQeHjBzfE6sD4VHdO8u5OHUSc6yHF.jpg",
              "type": "image",
            },
          ],
          "note": "",
          "removed": false,
          "sort": "<ID>",
          "tags": [
            "createRaindrops",
          ],
          "title": "https://raindrop.io",
          "type": "link",
          "user": {
            "$id": "<ID>",
            "$ref": "users",
          },
        },
      ],
      "result": true,
    }
  `);
});
