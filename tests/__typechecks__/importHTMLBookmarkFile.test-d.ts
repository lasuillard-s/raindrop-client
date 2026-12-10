import { assertType, it } from "vitest";
import type { ImportHTMLBookmarkFileResponse } from "~/generated/api";

it("importHTMLBookmarkFile", () => {
  assertType<ImportHTMLBookmarkFileResponse>({
    result: true,
    _id: "4d14cf53-1362-454b-853c-b70708ff6c0f",
    count: { bookmarks: 8, duplicates: 0, folders: 2, tags: 0, highlights: 0 },
    folders: [
      {
        type: "folder",
        _id: 1,
        parent: null,
        title: "Keyboard Shortcuts",
        count: 1,
        created: "2024-06-27T11:34:03.000Z",
        lastUpdate: "2024-06-27T11:34:06.000Z",
      },
      {
        type: "folder",
        _id: 2,
        parent: null,
        title: "Import",
        count: 7,
        created: "2026-12-10T07:03:31.247Z",
        lastUpdate: "2026-12-10T07:03:31.247Z",
      },
    ],
  });
});
