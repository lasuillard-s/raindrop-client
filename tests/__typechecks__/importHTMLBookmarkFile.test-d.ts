import { assertType, it } from "vitest";
import type { ImportHTMLBookmarkFileResponse } from "~/generated/api";

it("importHTMLBookmarkFile", () => {
  assertType<ImportHTMLBookmarkFileResponse>({
    result: true,
    _id: "133e3d8c-e5fe-4ad4-9252-d1d243f87a7b",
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
        created: "2026-12-06T03:46:57.049Z",
        lastUpdate: "2026-12-06T03:46:57.049Z",
      },
    ],
  });
});
