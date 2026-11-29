import { it } from "^/tests/_helpers/vitest";

it("getAllHighlights", async ({
  setupTools,
  client,
  expect,
  generateTypeTest,
  resetData: _,
}) => {
  await setupTools.createRaindrop({
    highlights: [
      {
        text: "ignore",
        note: "",
      },
    ],
  });
  const response = await client.highlight.getAllHighlights();

  generateTypeTest({ type: "GetAllHighlightsResponse" });
  expect(response.data).toMatchInlineSnapshot(`
    {
      "count": 1,
      "items": [
        {
          "_id": "<OBJECT_ID>",
          "created": "<TIMESTAMP>",
          "link": "https://raindrop.io",
          "note": "",
          "raindropRef": "<ID>",
          "tags": [],
          "text": "ignore",
          "title": "getAllHighlights",
        },
      ],
      "result": true,
    }
  `);
});

it("getHighlightsInCollection", async ({
  setupTools,
  client,
  expect,
  generateTypeTest,
}) => {
  const collection = await setupTools.createCollection();
  await setupTools.createRaindrop({
    collection: { $id: collection.item._id },
    highlights: [
      {
        text: "ignore",
        note: "",
      },
    ],
  });

  const response = await client.highlight.getHighlightsInCollection(
    collection.item._id,
  );

  generateTypeTest({ type: "GetHighlightsInCollectionResponse" });
  expect(response.data).toMatchInlineSnapshot(`
    {
      "count": 1,
      "items": [
        {
          "_id": "<OBJECT_ID>",
          "created": "<TIMESTAMP>",
          "link": "https://raindrop.io",
          "note": "",
          "raindropRef": "<ID>",
          "tags": [],
          "text": "ignore",
          "title": "getHighlightsInCollection",
        },
      ],
      "result": true,
    }
  `);
});
