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
      "count": {
        "bookmarks": 8,
        "duplicates": 0,
        "folders": 2,
        "highlights": 0,
        "tags": 0,
      },
      "items": [
        {
          "bookmarks": [
            {
              "cover": "",
              "created": "<TIMESTAMP>",
              "excerpt": "",
              "highlights": [],
              "important": false,
              "lastUpdate": "<TIMESTAMP>",
              "link": "https://support.google.com/chrome/answer/157179?co=GENIE.Platform%3DDesktop&hl=en",
              "media": [],
              "note": "",
              "tags": [],
              "title": "Chrome keyboard shortcuts",
            },
          ],
          "created": "<TIMESTAMP>",
          "folders": [],
          "lastUpdate": "<TIMESTAMP>",
          "title": "Keyboard Shortcuts",
        },
        {
          "bookmarks": [
            {
              "cover": "",
              "created": "<TIMESTAMP>",
              "excerpt": "",
              "highlights": [],
              "important": false,
              "lastUpdate": "<TIMESTAMP>",
              "link": "https://chat.openai.com/chat",
              "media": [],
              "note": "",
              "tags": [],
              "title": "ChatGPT",
            },
            {
              "cover": "",
              "created": "<TIMESTAMP>",
              "excerpt": "",
              "highlights": [],
              "important": false,
              "lastUpdate": "<TIMESTAMP>",
              "link": "https://gemini.google.com/",
              "media": [],
              "note": "",
              "tags": [],
              "title": "Gemini",
            },
            {
              "cover": "",
              "created": "<TIMESTAMP>",
              "excerpt": "",
              "highlights": [],
              "important": false,
              "lastUpdate": "<TIMESTAMP>",
              "link": "https://stackoverflow.com/",
              "media": [],
              "note": "",
              "tags": [],
              "title": "Stack Overflow",
            },
            {
              "cover": "",
              "created": "<TIMESTAMP>",
              "excerpt": "",
              "highlights": [],
              "important": false,
              "lastUpdate": "<TIMESTAMP>",
              "link": "https://www.reddit.com/",
              "media": [],
              "note": "",
              "tags": [],
              "title": "Reddit",
            },
            {
              "cover": "",
              "created": "<TIMESTAMP>",
              "excerpt": "",
              "highlights": [],
              "important": false,
              "lastUpdate": "<TIMESTAMP>",
              "link": "https://devv.ai/en",
              "media": [],
              "note": "",
              "tags": [],
              "title": "Devv",
            },
            {
              "cover": "",
              "created": "<TIMESTAMP>",
              "excerpt": "",
              "highlights": [],
              "important": false,
              "lastUpdate": "<TIMESTAMP>",
              "link": "https://containers.dev/features",
              "media": [],
              "note": "",
              "tags": [],
              "title": "Dev Container Features",
            },
            {
              "cover": "",
              "created": "<TIMESTAMP>",
              "excerpt": "",
              "highlights": [],
              "important": false,
              "lastUpdate": "<TIMESTAMP>",
              "link": "https://hub.docker.com/",
              "media": [],
              "note": "",
              "tags": [],
              "title": "Docker Hub",
            },
          ],
          "created": "<TIMESTAMP>",
          "folders": [],
          "lastUpdate": "<TIMESTAMP>",
          "title": "Import",
        },
      ],
      "result": true,
    }
  `);
});
