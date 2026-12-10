import { assertType, it } from "vitest";
import type { GetHighlightsInCollectionResponse } from "~/generated/api";

it("getHighlightsInCollection", () => {
  assertType<GetHighlightsInCollectionResponse>({
    result: true,
    items: [
      {
        link: "https://raindrop.io",
        title: "getHighlightsInCollection",
        tags: [],
        _id: "6b1a4eb93f3a7ae047133ad8",
        text: "ignore",
        note: "",
        created: "2026-12-10T07:03:21.980Z",
        raindropRef: 1961848703,
      },
    ],
    count: 1,
  });
});
