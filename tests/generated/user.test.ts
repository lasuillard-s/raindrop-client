import { it } from "^/tests/_helpers/vitest";

it("getCurrentUser", async ({ client, expect, generateTypeTest }) => {
  const response = await client.user.getCurrentUser();

  generateTypeTest({ type: "GetCurrentUserResponse" });
  expect(response.data).toMatchInlineSnapshot(`
    {
      "result": true,
      "user": {
        "_id": "<ID>",
        "avatar": "",
        "config": {
          "acknowledge": [
            "onboard_upgrade",
          ],
          "add_default_collection": -1,
          "ai_assistant": true,
          "ai_suggestions": true,
          "broken_level": "default",
          "default_collection_view": "list",
          "filters_hide": false,
          "font_size": 0,
          "last_collection": -1,
          "nav_counts": true,
          "nav_highlights": true,
          "nav_important": true,
          "nav_reminder": true,
          "nested_view_legacy": true,
          "raindrops_buttons": [
            "select",
            "preview",
            "edit",
            "remove",
          ],
          "raindrops_group": true,
          "raindrops_hide": [
            "list_excerpt",
            "simple_excerpt",
            "grid_excerpt",
            "masonry_excerpt",
          ],
          "raindrops_nested": true,
          "raindrops_search_by_score": true,
          "raindrops_search_incollection": false,
          "raindrops_sort": "title",
        },
        "email": "<EMAIL>",
        "emailConfirmed": true,
        "files": {
          "lastCheckPoint": "<TIMESTAMP>",
          "size": 100000000,
          "used": 111258,
        },
        "fullName": "<NAME>",
        "groups": [
          {
            "collections": [],
            "hidden": false,
            "sort": 0,
            "title": "raindrop-client",
          },
        ],
        "lastAction": "<TIMESTAMP>",
        "lastUpdate": "<TIMESTAMP>",
        "lastVisit": "<TIMESTAMP>",
        "name": "<NAME>",
        "password": true,
        "pro": false,
        "registered": "<TIMESTAMP>",
        "tfa": {
          "enabled": false,
        },
      },
    }
  `);
});

it("updateCurrentUser", async ({ client, expect, generateTypeTest }) => {
  const response = await client.user.updateCurrentUser({
    groups: [
      {
        title: "raindrop-client",
      },
    ],
  });

  generateTypeTest({ type: "UpdateCurrentUserResponse" });
  expect(response.data).toMatchInlineSnapshot(`
    {
      "item": {
        "_id": "<ID>",
        "avatar": "",
        "config": {
          "acknowledge": [
            "onboard_upgrade",
          ],
          "add_default_collection": -1,
          "ai_assistant": true,
          "ai_suggestions": true,
          "broken_level": "default",
          "default_collection_view": "list",
          "filters_hide": false,
          "font_size": 0,
          "last_collection": -1,
          "nav_counts": true,
          "nav_highlights": true,
          "nav_important": true,
          "nav_reminder": true,
          "nested_view_legacy": true,
          "raindrops_buttons": [
            "select",
            "preview",
            "edit",
            "remove",
          ],
          "raindrops_group": true,
          "raindrops_hide": [
            "list_excerpt",
            "simple_excerpt",
            "grid_excerpt",
            "masonry_excerpt",
          ],
          "raindrops_nested": true,
          "raindrops_search_by_score": true,
          "raindrops_search_incollection": false,
          "raindrops_sort": "title",
        },
        "email": "<EMAIL>",
        "emailConfirmed": true,
        "files": {
          "lastCheckPoint": "<TIMESTAMP>",
          "size": 100000000,
          "used": 111258,
        },
        "fullName": "<NAME>",
        "groups": [
          {
            "collections": [],
            "hidden": false,
            "sort": 0,
            "title": "raindrop-client",
          },
        ],
        "lastAction": "<TIMESTAMP>",
        "lastUpdate": "<TIMESTAMP>",
        "lastVisit": "<TIMESTAMP>",
        "name": "<NAME>",
        "password": true,
        "pro": false,
        "registered": "<TIMESTAMP>",
        "tfa": {
          "enabled": false,
        },
      },
      "result": true,
      "user": {
        "_id": "<ID>",
        "avatar": "",
        "config": {
          "acknowledge": [
            "onboard_upgrade",
          ],
          "add_default_collection": -1,
          "ai_assistant": true,
          "ai_suggestions": true,
          "broken_level": "default",
          "default_collection_view": "list",
          "filters_hide": false,
          "font_size": 0,
          "last_collection": -1,
          "nav_counts": true,
          "nav_highlights": true,
          "nav_important": true,
          "nav_reminder": true,
          "nested_view_legacy": true,
          "raindrops_buttons": [
            "select",
            "preview",
            "edit",
            "remove",
          ],
          "raindrops_group": true,
          "raindrops_hide": [
            "list_excerpt",
            "simple_excerpt",
            "grid_excerpt",
            "masonry_excerpt",
          ],
          "raindrops_nested": true,
          "raindrops_search_by_score": true,
          "raindrops_search_incollection": false,
          "raindrops_sort": "title",
        },
        "email": "<EMAIL>",
        "emailConfirmed": true,
        "files": {
          "lastCheckPoint": "<TIMESTAMP>",
          "size": 100000000,
          "used": 111258,
        },
        "fullName": "<NAME>",
        "groups": [
          {
            "collections": [],
            "hidden": false,
            "sort": 0,
            "title": "raindrop-client",
          },
        ],
        "lastAction": "<TIMESTAMP>",
        "lastUpdate": "<TIMESTAMP>",
        "lastVisit": "<TIMESTAMP>",
        "name": "<NAME>",
        "password": true,
        "pro": false,
        "registered": "<TIMESTAMP>",
        "tfa": {
          "enabled": false,
        },
      },
    }
  `);
});

it("getPublicUserByName", async ({ client, expect, generateTypeTest }) => {
  const response = await client.user.getPublicUserByName(2067190);

  generateTypeTest({ type: "GetPublicUserByNameResponse" });
  expect(response.data).toMatchInlineSnapshot(`
    {
      "result": true,
      "user": {
        "_id": "<ID>",
        "avatar": "",
        "config": {
          "nested_view_legacy": true,
          "raindrops_hide": [
            "list_excerpt",
            "simple_excerpt",
            "grid_excerpt",
            "masonry_excerpt",
          ],
        },
        "email": "",
        "emailConfirmed": true,
        "fullName": "<NAME>",
        "lastAction": "<TIMESTAMP>",
        "lastUpdate": "<TIMESTAMP>",
        "name": "<NAME>",
        "pro": false,
        "registered": "<TIMESTAMP>",
      },
    }
  `);
});

it.skip("connectSocialNetworkProvider");
it.skip("disconnectSocialNetworkProvider");
