import { it } from "^/tests/_helpers/vitest";
import fs from "node:fs";
import path from "node:path";

it("parseURL", async ({ client, expect, generateTypeTest }) => {
  const response = await client.import.parseURL("https://example.com");

  generateTypeTest({ type: "ParseURLResponse" });
  expect(response.data).toMatchInlineSnapshot(`
		{
		  "item": {
		    "cover": "<screenshot>",
		    "excerpt": "",
		    "media": [],
		    "meta": {
		      "tags": [],
		    },
		    "title": "Example Domain",
		    "type": "link",
		  },
		  "result": true,
		}
	`);
});

it("checkURLsExist", async ({
  setupTools,
  client,
  expect,
  generateTypeTest,
}) => {
  await setupTools.createRaindrop({
    link: "https://raindrop.com",
  });
  const response = await client.import.checkURLsExist({
    urls: ["https://raindrop.com"],
  });

  generateTypeTest({ type: "CheckURLsExistResponse" });
  expect(response.data).toMatchInlineSnapshot(`
    {
      "duplicates": [
        {
          "_id": "<ID>",
          "link": "https://raindrop.com",
        },
      ],
      "id": "<ID>",
      "ids": [
        "<ID>",
      ],
      "result": true,
    }
  `);
});

it("importHTMLBookmarkFile", async ({ client, expect, generateTypeTest }) => {
  const blob = await fs.openAsBlob(
    path.join(__dirname, "./chrome-bookmarks.html"),
  );
  const file = new File([blob], "chrome-bookmarks.html", {
    type: "text/html",
  });

  const response = await client.import.importHTMLBookmarkFile(file, {
    headers: {
      "Content-Type": "multipart/form-data; boundary=0000000000",
    },
  });

  generateTypeTest({ type: "ImportHTMLBookmarkFileResponse" });
  expect(response.data).toMatchInlineSnapshot(`
    {
      "_id": "133e3d8c-e5fe-4ad4-9252-d1d243f87a7b",
      "count": {
        "bookmarks": 8,
        "duplicates": 0,
        "folders": 2,
        "highlights": 0,
        "tags": 0,
      },
      "folders": [
        {
          "_id": "<ID>",
          "count": 1,
          "created": "<TIMESTAMP>",
          "lastUpdate": "<TIMESTAMP>",
          "parent": null,
          "title": "Keyboard Shortcuts",
          "type": "folder",
        },
        {
          "_id": "<ID>",
          "count": 7,
          "created": "<TIMESTAMP>",
          "lastUpdate": "<TIMESTAMP>",
          "parent": null,
          "title": "Import",
          "type": "folder",
        },
      ],
      "result": true,
    }
  `);
});
